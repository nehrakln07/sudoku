import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { COL_OF, ROW_OF } from '../engine/grid';
import { drillKey, prepareDrill, type Drill, type PreparedDrill } from '../engine/drill';
import { TECHNIQUE_ORDER, type Difficulty, type TechniqueId } from '../engine/types';
import type { GameLabels, Messages } from '../i18n';
import { format } from '../i18n/format';
import { Board } from './Board';
import { explainFacts } from './hintText';
import { HintPanel } from './HintPanel';
import type { SiteLinks } from './links';
import { NumberPad } from './NumberPad';
import { recordDrill, recordLessonDone } from './skills';
import { createGameState, digitCounts, type GameState } from './state';

export interface TrainerProps {
  technique: TechniqueId;
  mode: 'lesson' | 'practice';
  lang: string;
  gameLabels: GameLabels;
  labels: Messages['features'];
  techniqueSummaries: Record<TechniqueId, string>;
  links: SiteLinks;
}

const LESSON_POSITIONS = 5;
const isSingle = (t: TechniqueId) => t === 'naked-single' || t === 'hidden-single';

function boardState(p: PreparedDrill, drill: Drill): GameState {
  const state = createGameState({ id: 'drill', givens: drill.b, solution: drill.s, difficulty: 'easy' as Difficulty });
  state.notes = Uint16Array.from(p.cand);
  return state;
}

interface Round {
  drill: Drill;
  prepared: PreparedDrill;
  state: GameState;
  wrong: number;
  hinted: boolean;
  solved: boolean;
  message: string;
  tone: 'ok' | 'error' | 'info';
}

function newRound(drill: Drill, technique: TechniqueId): Round | null {
  const prepared = prepareDrill(drill, technique);
  return prepared ? { drill, prepared, state: boardState(prepared, drill), wrong: 0, hinted: false, solved: false, message: '', tone: 'info' } : null;
}

export default function Trainer(props: TrainerProps) {
  const { technique, mode, labels, gameLabels, lang } = props;
  const t = labels.trainer;
  const [drills, setDrills] = useState<Drill[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  // Lesson: watch, then practise; practice mode skips straight to drills.
  const [phase, setPhase] = useState<'watch' | 'practice' | 'done'>(mode === 'lesson' ? 'watch' : 'practice');
  const [stage, setStage] = useState<1 | 2 | 3 | 0>(mode === 'lesson' ? 1 : 0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [session, setSession] = useState({ solved: 0, clean: 0 });
  const order = useRef<number[]>([]);
  const cursor = useRef(0);
  const roundRef = useRef<Round | null>(null);
  roundRef.current = round;

  const single = isSingle(technique);
  const name = gameLabels.techniques[technique];

  const next = (list: Drill[]): Round | null => {
    for (let guard = 0; guard < list.length; guard++) {
      const idx = order.current[cursor.current % order.current.length];
      cursor.current++;
      const r = newRound(list[idx], technique);
      if (r) return r;
    }
    return null;
  };

  useEffect(() => {
    let cancelled = false;
    fetch(`/drills/${technique}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('bad response');
        return res.json() as Promise<Drill[]>;
      })
      .then((list) => {
        if (cancelled) return;
        // Position 0 is the lesson's fixed worked example; the rest are shuffled for practice.
        const rest = list.map((_, i) => i).slice(mode === 'lesson' ? 1 : 0);
        for (let i = rest.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [rest[i], rest[j]] = [rest[j], rest[i]];
        }
        order.current = mode === 'lesson' ? [0, ...rest] : rest;
        cursor.current = 0;
        setDrills(list);
        setRound(next(list));
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [technique]);

  const update = (patch: Partial<Round>) => setRound((r) => (r ? { ...r, ...patch } : r));

  const finish = (r: Round, solvedBy: Round) => {
    const clean = solvedBy.wrong === 0 && !solvedBy.hinted;
    if (phase === 'practice') {
      recordDrill(technique, clean);
      setSession((s) => ({ solved: s.solved + 1, clean: s.clean + (clean ? 1 : 0) }));
      const count = solvedCount + 1;
      setSolvedCount(count);
      if (mode === 'lesson' && count >= LESSON_POSITIONS) {
        recordLessonDone(technique);
      }
    }
    void r;
  };

  const markSolved = (r: Round, state: GameState) => {
    const solved: Round = {
      ...r,
      state,
      solved: true,
      tone: 'ok',
      message: `${t.correct} ${explainFacts(r.prepared.hint.facts!, labels.hint, labels.explain, lang)}`,
    };
    setRound(solved);
    finish(r, solved);
  };

  const attempt = (cell: number, digit: number) => {
    const r = roundRef.current;
    if (!r || r.solved || phase === 'watch') return;
    const { prepared, state } = r;
    if (state.cells[cell] !== 0) return;
    const bit = 1 << digit;

    if (single) {
      if (prepared.singles!.get(cell) === digit) {
        const cells = Uint8Array.from(state.cells);
        cells[cell] = digit;
        const notes = Uint16Array.from(state.notes);
        notes[cell] = 0;
        markSolved(r, { ...state, cells, notes, selected: cell });
      } else {
        update({ wrong: r.wrong + 1, tone: 'error', message: format(t.wrongSingle, { technique: name }), state: { ...state, selected: cell } });
      }
      return;
    }

    if (!(state.notes[cell] & bit)) return; // already removed or never a candidate
    if (prepared.eliminations!.has(drillKey(cell, digit))) {
      const notes = Uint16Array.from(state.notes);
      notes[cell] &= ~bit;
      const left = prepared.required.filter((e) => notes[e.cell] & (1 << e.digit)).length;
      const nextState = { ...state, notes, selected: cell };
      if (left === 0) markSolved(r, nextState);
      else update({ state: nextState, tone: 'ok', message: format(t.partial, { left }) });
    } else {
      update({ wrong: r.wrong + 1, tone: 'error', message: format(t.wrongEliminate, { technique: name }), state: { ...state, selected: cell } });
    }
  };

  /** "Apply it for me" / "Show me": performs the intended step. */
  const applyStep = () => {
    const r = roundRef.current;
    if (!r || r.solved) return;
    const { prepared, state } = r;
    const cells = Uint8Array.from(state.cells);
    const notes = Uint16Array.from(state.notes);
    for (const p of prepared.step.placements) {
      cells[p.cell] = p.digit;
      notes[p.cell] = 0;
    }
    for (const e of prepared.step.eliminations) notes[e.cell] &= ~(1 << e.digit);
    const done = { ...r, hinted: true, state: { ...state, cells, notes, hint: null } };
    if (phase === 'watch') {
      setRound({ ...done, solved: true, tone: 'ok', message: explainFacts(prepared.hint.facts!, labels.hint, labels.explain, lang) });
      return;
    }
    markSolved({ ...r, hinted: true }, done.state);
  };

  const startPractice = () => {
    if (!drills) return;
    setPhase('practice');
    setStage(0);
    setRound(next(drills));
  };

  const nextPosition = () => {
    if (!drills) return;
    if (mode === 'lesson' && solvedCount >= LESSON_POSITIONS) {
      setPhase('done');
      return;
    }
    setRound(next(drills));
    setStage(0);
  };

  const showHint = () => {
    const r = roundRef.current;
    if (!r || r.solved) return;
    if (stage === 0) {
      setStage(1);
      update({ hinted: true });
    } else if (stage < 3) setStage((stage + 1) as 1 | 2 | 3);
  };

  // Keyboard: digits act on the selected cell, arrows move the selection.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = roundRef.current;
      const target = e.target as HTMLElement | null;
      if (!r || e.ctrlKey || e.metaKey || e.altKey || target?.closest('input, textarea, select')) return;
      if (e.key >= '1' && e.key <= '9' && e.key.length === 1) {
        if (r.state.selected >= 0) {
          e.preventDefault();
          attempt(r.state.selected, Number(e.key));
        }
      } else if (e.key.startsWith('Arrow') && (r.state.selected >= 0 || target?.closest('.board'))) {
        e.preventDefault();
        const from = r.state.selected < 0 ? 40 : r.state.selected;
        const dr = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
        const dc = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
        const row = Math.min(8, Math.max(0, ROW_OF[from] + dr));
        const col = Math.min(8, Math.max(0, COL_OF[from] + dc));
        update({ state: { ...r.state, selected: row * 9 + col } });
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [phase, technique, drills]);

  const hintView = useMemo(() => {
    if (!round || stage === 0 || round.solved) return null;
    return { hint: round.prepared.hint, stage: stage as 1 | 2 | 3 };
  }, [round, stage]);

  if (failed) return <p class="message message--error" role="alert">{t.loadError}</p>;
  if (!round) return <div class="trainer trainer--loading" aria-busy="true" style="min-height: 480px" />;

  const boardWithHint: GameState = { ...round.state, hint: hintView };
  const nextTechnique = TECHNIQUE_ORDER[TECHNIQUE_ORDER.indexOf(technique) + 1] ?? null;

  if (phase === 'done') {
    return (
      <div class="trainer trainer--done">
        <h2>{t.lessonDone}</h2>
        <p>{format(t.lessonDoneText, { technique: name })}</p>
        <p class="muted">{t.cleanNote}</p>
        <p class="trainer__links">
          {nextTechnique ? (
            <a class="btn btn--primary" href={props.links.learnTech[nextTechnique]}>
              {format(t.nextLesson, { technique: gameLabels.techniques[nextTechnique] })}
            </a>
          ) : (
            <span>{t.allDone}</span>
          )}
          <a class="btn" href={props.links.practiceTech[technique]}>
            {t.moreDrills}
          </a>
          <a class="btn btn--quiet" href={props.links.learn}>
            {t.allLessons}
          </a>
        </p>
      </div>
    );
  }

  const counts = digitCounts(round.state.cells);
  const total = mode === 'lesson' ? LESSON_POSITIONS : 0;
  const heading =
    phase === 'watch'
      ? t.watchHeading
      : mode === 'lesson'
        ? format(t.positionOf, { n: Math.min(solvedCount + 1, total), total })
        : format(t.positionNumber, { n: session.solved + 1 });

  return (
    <div class="trainer">
      <h2 class="trainer__heading">{heading}</h2>
      <p class="trainer__task">
        {phase === 'watch' ? t.watchHelp : format(single ? t.taskSingle : t.taskEliminate, { technique: name })}
      </p>

      <div class="game trainer__game">
        <Board
          state={boardWithHint}
          labels={{ ...gameLabels, boardLabel: t.boardLabel }}
          showMistakes={false}
          paused={false}
          onSelect={(cell) => update({ state: { ...round.state, selected: cell } })}
          onCandidate={(cell, digit) => attempt(cell, digit)}
          onResume={() => undefined}
        />

        <p class={`game__status trainer__status trainer__status--${round.tone}`} role="status" aria-live="polite">
          {round.message}
        </p>

        {hintView && (
          <HintPanel
            view={hintView}
            lang={lang}
            labels={labels}
            techniqueNames={gameLabels.techniques}
            techniqueSummaries={props.techniqueSummaries}
            links={props.links}
            onMore={showHint}
            onApply={applyStep}
            onClose={() => setStage(0)}
          />
        )}

        {phase !== 'watch' && (
          <NumberPad
            counts={counts}
            labels={gameLabels}
            notesMode={false}
            ariaTemplate={single ? t.padEnter : t.padRemove}
            disabled={round.solved}
            onDigit={(digit) => round.state.selected >= 0 && attempt(round.state.selected, digit)}
          />
        )}

        <div class="trainer__actions">
          {phase === 'watch' ? (
            round.solved ? (
              <button type="button" class="btn btn--primary" onClick={startPractice}>
                {t.startPractice}
              </button>
            ) : (
              <button type="button" class="btn btn--primary" onClick={() => (stage === 0 ? setStage(1) : showHint())}>
                {stage === 0 ? t.hint : labels.hint.moreHelp}
              </button>
            )
          ) : round.solved ? (
            <button type="button" class="btn btn--primary" onClick={nextPosition}>
              {mode === 'lesson' && solvedCount >= LESSON_POSITIONS ? t.lessonDone : t.nextPosition}
            </button>
          ) : (
            <>
              <button type="button" class="btn" onClick={showHint}>
                {t.hint}
              </button>
              <button type="button" class="btn btn--quiet" onClick={() => setRound(next(drills!))}>
                {t.skip}
              </button>
            </>
          )}
          {round.hinted && phase === 'practice' && <span class="muted">{t.hintUsed}</span>}
        </div>

        {phase === 'practice' && (
          <p class="muted trainer__session">
            {format(t.session, session)} · {t.cleanNote}
          </p>
        )}
      </div>
    </div>
  );
}
