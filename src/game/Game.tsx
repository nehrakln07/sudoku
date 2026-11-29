import type { ComponentType } from 'preact';
import { useCallback, useEffect, useReducer, useRef, useState } from 'preact/hooks';
import { dailyChoice, utcDateString } from '../engine/daily';
import { candidateMasks, teachingHint } from '../engine/teach';
import { COL_OF, ROW_OF } from '../engine/grid';
import type { Difficulty, Puzzle, TechniqueId } from '../engine/types';
import type { GameLabels, Messages } from '../i18n';
import { format } from '../i18n/format';
import { Board } from './Board';
import { HintPanel } from './HintPanel';
import type { SiteLinks } from './links';
import { PuzzleInfo } from './PuzzleInfo';
import { applySettings, loadSettings, saveSettings, type Settings } from './settings';
import { BulbIcon, EraseIcon, PauseIcon, PencilIcon, PlayIcon, RedoIcon, ResultsIcon, UndoIcon } from './Icons';
import { NumberPad } from './NumberPad';
import { clearGame, gameKey, loadDone, loadGame, markDone, saveGame } from './persist';
import { loadPuzzleAt, loadRandomPuzzle, prefetchNext } from './puzzles';
import { copyText } from './share';
import { formatDate, formatSpan } from '../i18n/intl';
import { buildShareUrl } from '../lib/puzzleCode';
import { StatsPanel } from './StatsPanel';
import { createGameState, digitCounts, reducer, type Action } from './state';
import { formatTime, loadStats, recordStart, recordWin, type Stats } from './stats';
import { isStorageBlocked } from './storage';
import { Timer } from './Timer';
import { WinDialog } from './WinDialog';

export interface GameProps {
  mode: 'practice' | 'daily' | 'custom';
  puzzle: Puzzle;
  /** Daily mode only: the puzzle's date, and whether the page is the live "today" page. */
  daily?: { date: string; live: boolean };
  lang: string;
  siteName: string;
  /** Full canonical URL of the page, used in the shared result text. */
  pageUrl: string;
  /** Embedded widget: hides statistics, settings and long help text. */
  compact?: boolean;
  /** Absolute URL of the play page, used for puzzle and challenge links. */
  playUrl: string;
  /** A friend's time to beat, when the page was opened from a challenge link. */
  challenge?: { ms: number };
  labels: GameLabels;
  features: Messages['features'];
  techniqueSummaries: Record<TechniqueId, string>;
  links: SiteLinks;
}

interface Outcome {
  newBest: boolean;
  streak: number | null;
}

export default function Game(props: GameProps) {
  const { mode, labels, siteName, features } = props;
  const [state, dispatch] = useReducer(reducer, props.puzzle, createGameState);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const showMistakes = settings.showMistakes;
  const [message, setMessage] = useState('');
  const [winOpen, setWinOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const [outcome, setOutcome] = useState<Outcome>({ newBest: false, streak: null });
  const [stats, setStats] = useState<Stats | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [dailyDate, setDailyDate] = useState(props.daily?.date ?? '');
  const [epoch, setEpoch] = useState(0);
  const [today, setToday] = useState('');
  const [reviewOpen, setReviewOpen] = useState(false);
  const [ReviewView, setReviewView] = useState<ComponentType<import('./Review').ReviewProps> | null>(null);

  const clock = useRef({ ms: 0 });
  const stateRef = useRef(state);
  stateRef.current = state;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const saveKey = useRef(
    mode === 'daily' ? gameKey('daily', '', dailyDate) : mode === 'custom' ? gameKey('custom', '', props.puzzle.id) : gameKey('practice', props.puzzle.difficulty),
  );
  const wonHandled = useRef(false);
  const startCounted = useRef(false);

  const difficulty: Difficulty = state.puzzle.difficulty;

  /** Dispatches with the clock time so moves can be logged for the solve review. */
  const act = useCallback((action: Action) => {
    if (action.type !== 'hintApply') setMessage('');
    dispatch({ ...action, t: clock.current.ms } as Action);
  }, []);

  const persist = useCallback(() => {
    const s = stateRef.current;
    // Solved practice and imported games are cleared on purpose; only solved daily games stay saved.
    if (s.won && mode !== 'daily') return;
    if (s.started || s.won) saveGame(saveKey.current, s, clock.current.ms);
  }, [mode]);

  /** Swap in a different puzzle and reset the clock and bookkeeping. */
  const startPuzzle = useCallback((puzzle: Puzzle) => {
    dispatch({ type: 'load', state: createGameState(puzzle) });
    if (settingsRef.current.autoNotes) dispatch({ type: 'setAutoNotes', on: true });
    clock.current.ms = 0;
    wonHandled.current = false;
    startCounted.current = false;
    setPaused(false);
    setWinOpen(false);
    setReviewOpen(false);
    setShareStatus('');
    setMessage('');
    setEpoch((e) => e + 1);
  }, []);

  // Restore settings and any saved game after hydration (never during render).
  useEffect(() => {
    let cancelled = false;
    const loadedSettings = loadSettings();
    setSettings(loadedSettings);
    applySettings(loadedSettings);

    (async () => {
      let puzzle = props.puzzle;
      let date = props.daily?.date ?? '';
      const todayDate = utcDateString(new Date());
      setToday(todayDate);

      if (mode === 'daily' && props.daily?.live && todayDate !== date) {
        try {
          const choice = dailyChoice(todayDate);
          puzzle = await loadPuzzleAt(choice.difficulty, choice.chunk, choice.offset);
          date = todayDate;
        } catch {
          // Offline and today's chunk is not cached: keep the embedded puzzle.
        }
      }
      if (cancelled) return;
      setDailyDate(date);
      saveKey.current =
        mode === 'daily' ? gameKey('daily', '', date) : mode === 'custom' ? gameKey('custom', '', puzzle.id) : gameKey('practice', puzzle.difficulty);

      const saved = loadGame(saveKey.current);
      const resumable =
        saved && (mode === 'daily' ? saved.state.puzzle.id === puzzle.id : !saved.state.won && (mode !== 'custom' || saved.state.puzzle.id === puzzle.id));
      if (saved && resumable) {
        dispatch({ type: 'load', state: saved.state });
        clock.current.ms = saved.elapsedMs;
        wonHandled.current = saved.state.won;
        startCounted.current = saved.state.started;
      } else {
        let next = puzzle;
        if (mode === 'practice' && (loadDone()[puzzle.difficulty] ?? []).includes(puzzle.id)) {
          try {
            next = await loadRandomPuzzle(puzzle.difficulty, new Set(loadDone()[puzzle.difficulty]));
          } catch {
            // keep the embedded puzzle
          }
        }
        if (cancelled) return;
        if (next !== props.puzzle) dispatch({ type: 'load', state: createGameState(next) });
      }
      if (loadedSettings.autoNotes) dispatch({ type: 'setAutoNotes', on: true });
      setStats(loadStats());
      setBlocked(isStorageBlocked());
      setEpoch((e) => e + 1);
      setReady(true);
      if (mode === 'practice') {
        const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
        (idle ?? ((cb: () => void) => setTimeout(cb, 1500)))(() => prefetchNext(puzzle.difficulty));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Count a game as played on the first move.
  useEffect(() => {
    if (ready && state.started && !startCounted.current) {
      startCounted.current = true;
      if (mode !== 'custom') setStats(recordStart(difficulty));
    }
  }, [ready, state.started, difficulty]);

  // Autosave on every change, on a slow timer, and when the page is hidden.
  useEffect(() => {
    if (ready) persist();
  }, [ready, state, persist]);

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') persist();
    };
    const id = setInterval(persist, 10_000);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', persist);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', persist);
    };
  }, [persist]);

  // Record a win exactly once.
  useEffect(() => {
    if (!ready || !state.won || wonHandled.current) return;
    wonHandled.current = true;
    const elapsed = clock.current.ms;
    if (mode !== 'custom') {
      const result = recordWin(difficulty, elapsed, {
        hints: state.hints,
        mistakes: state.mistakes,
        ...(mode === 'daily' ? { dailyDate, today: utcDateString(new Date()) } : {}),
      });
      setStats(result.stats);
      setOutcome({ newBest: result.newBest, streak: mode === 'daily' ? result.streak : null });
    }
    if (mode === 'daily') {
      saveGame(saveKey.current, state, elapsed);
    } else {
      if (mode === 'practice') markDone(difficulty, state.puzzle.id);
      clearGame(saveKey.current);
    }
    setWinOpen(true);
  }, [ready, state.won]);

  const changeSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    saveSettings(next);
    applySettings(next);
    if (key === 'autoNotes') act({ type: 'setAutoNotes', on: value as boolean });
  };

  const hint = () => {
    // A hint that is already open reveals its next stage instead of starting over.
    if (state.hint) {
      act({ type: 'hintMore' });
      return;
    }
    const found = teachingHint(state.cells, state.solution, state.eliminated);
    if (!found) setMessage(labels.hintNone);
    else {
      setMessage('');
      act({ type: 'hintShow', hint: found });
    }
  };

  const applyHint = () => {
    const view = state.hint;
    if (!view) return;
    const t = features.hint;
    const { hint: h } = view;
    if (h.kind === 'mistake') setMessage(format(t.applied.erased, { cell: format(t.cellShort, { row: ROW_OF[h.cell] + 1, col: COL_OF[h.cell] + 1 }) }));
    else if (h.placement && h.placement.digit !== 0) {
      const c = h.placement.cell;
      setMessage(format(t.applied.placed, { cell: format(t.cellShort, { row: ROW_OF[c] + 1, col: COL_OF[c] + 1 }), digit: h.placement.digit }));
    } else {
      setMessage(format(t.applied.eliminated, { count: h.facts?.eliminations.length ?? 0 }, props.lang));
      if (!settings.autoNotes) {
        const next = { ...settings, autoNotes: true };
        setSettings(next);
        saveSettings(next);
      }
    }
    act({ type: 'hintApply' });
  };

  const newPuzzle = async () => {
    if (mode !== 'practice') return;
    const s = stateRef.current;
    if (s.started && !s.won && !window.confirm(labels.confirmNew)) return;
    setWinOpen(false);
    try {
      const done = new Set(loadDone()[difficulty] ?? []);
      done.add(s.puzzle.id);
      const puzzle = await loadRandomPuzzle(difficulty, done);
      clearGame(saveKey.current);
      startPuzzle(puzzle);
    } catch {
      setMessage(labels.newPuzzleError);
    }
  };

  /** The review code is a separate chunk, fetched only when the player asks for it. */
  const openReview = () => {
    setWinOpen(false);
    setReviewOpen(true);
    if (!ReviewView) {
      import('./Review').then((m) => setReviewView(() => m.default)).catch(() => setMessage(labels.newPuzzleError));
    }
    setTimeout(() => document.getElementById('review-anchor')?.scrollIntoView({ block: 'start' }), 60);
  };

  const share = async () => {
    const time = formatTime(clock.current.ms);
    let text: string;
    if (mode === 'daily') {
      // Spoiler-free: time, hints, mistakes and streak only. Never the grid.
      const head = format(features.share.dailyHead, { site: siteName, date: dailyDate, difficulty: labels.difficulties[difficulty], time });
      const counts = format(features.share.dailyCounts, { hints: state.hints, mistakes: state.mistakes, streak: outcome.streak ?? 0 });
      text = `${head}\n${counts}\n${props.pageUrl}`;
    } else {
      const head = format(labels.win.shareText, { site: siteName, difficulty: labels.difficulties[difficulty], time });
      const extras = [
        state.mistakes > 0 ? format(labels.win.shareMistakes, { count: state.mistakes }, props.lang) : '',
        state.hints > 0 ? format(labels.win.shareHints, { count: state.hints }, props.lang) : '',
      ].filter(Boolean);
      text = `${[head, ...extras].join(' · ')}\n${props.pageUrl}`;
    }
    setShareStatus((await copyText(text)) ? labels.win.copied : labels.win.copyFailed);
  };

  const copyPuzzleLink = async () => {
    const ok = await copyText(buildShareUrl(props.playUrl, state.puzzle.givens));
    setMessage(ok ? features.share.linkCopied : features.share.linkFailed);
  };

  const copyChallenge = async () => {
    const ok = await copyText(buildShareUrl(props.playUrl, state.puzzle.givens, clock.current.ms));
    setShareStatus(ok ? features.share.challengeCopied : features.share.linkFailed);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (e.defaultPrevented) return;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.closest('dialog'))) return;
    const key = e.key;
    const mod = e.ctrlKey || e.metaKey;

    if (mod && !e.altKey) {
      const k = key.toLowerCase();
      if (k === 'z') {
        e.preventDefault();
        act({ type: e.shiftKey ? 'redo' : 'undo' });
      } else if (k === 'y') {
        e.preventDefault();
        act({ type: 'redo' });
      }
      return;
    }
    if (e.altKey) return;

    if (key === 'p' || key === 'P') {
      if (!state.won) setPaused((p) => !p);
      return;
    }
    if (paused) return;

    if (key >= '1' && key <= '9' && key.length === 1) {
      e.preventDefault();
      act({ type: 'digit', digit: Number(key) });
    } else if (key === 'Backspace' || key === 'Delete' || key === '0') {
      e.preventDefault();
      act({ type: 'erase' });
    } else if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
      // Leave page scrolling alone until the player has picked a cell.
      if (state.selected < 0 && !target?.closest('.game')) return;
      e.preventDefault();
      act({
        type: 'move',
        dr: key === 'ArrowUp' ? -1 : key === 'ArrowDown' ? 1 : 0,
        dc: key === 'ArrowLeft' ? -1 : key === 'ArrowRight' ? 1 : 0,
      });
    } else if (key === 'n' || key === 'N') {
      act({ type: 'toggleNotes' });
    } else if ((key === 'h' || key === 'H') && !state.won) {
      hint();
    }
  };

  // Keys work anywhere on the page, not only while focus is inside the game.
  const keyHandler = useRef(onKeyDown);
  keyHandler.current = onKeyDown;
  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandler.current(e);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, []);

  const counts = digitCounts(state.cells);
  const running = ready && !paused && !state.won;
  const solvedTime = formatTime(clock.current.ms);

  let status = message;
  if (!status && state.won) status = format(labels.solvedStatus, { time: solvedTime });

  // Focus mode: every empty cell where the chosen digit can still go.
  let focusCells: Set<number> | null = null;
  if (state.focusMode && state.focusDigit !== 0) {
    const masks = candidateMasks(state.cells, state.eliminated);
    focusCells = new Set<number>();
    for (let i = 0; i < 81; i++) if (state.cells[i] === 0 && masks[i] & (1 << state.focusDigit)) focusCells.add(i);
  }
  const focusMessage = state.focusMode
    ? state.focusDigit
      ? format(features.settings.focusActive, { digit: state.focusDigit })
      : features.settings.focusIdle
    : '';

  const dateLabel = dailyDate
    ? formatDate(new Date(`${dailyDate}T00:00:00Z`), props.lang, { dateStyle: 'long' })
    : '';

  return (
    <div class="game">
      <div class="game__bar">
        <div class="game__meta">
          <span class="badge">{labels.difficulties[difficulty]}</span>
          {mode === 'daily' && dateLabel && <span class="game__caption">{format(labels.dailyCaption, { date: dateLabel })}</span>}
        </div>
        <div class="game__clock">
          {showMistakes && (
            <span class="game__mistakes">
              {labels.mistakes}: <strong>{state.mistakes}</strong>
            </span>
          )}
          <Timer key={epoch} clock={clock} running={running} label={labels.timer} />
          <button
            type="button"
            class="icon-btn"
            onClick={() => setPaused((p) => !p)}
            disabled={state.won}
            aria-label={paused ? labels.resume : labels.pause}
            title={paused ? labels.resume : labels.pause}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
      </div>

      <Board
        state={state}
        labels={labels}
        showMistakes={showMistakes}
        paused={paused}
        focusCells={focusCells}
        onSelect={(cell) => act({ type: 'select', cell })}
        onResume={() => setPaused(false)}
      />

      <p class="game__status" role="status" aria-live="polite">
        {status || focusMessage}
      </p>

      {state.hint && (
        <HintPanel
          view={state.hint}
          lang={props.lang}
          labels={features}
          techniqueNames={labels.techniques}
          techniqueSummaries={props.techniqueSummaries}
          links={props.links}
          onMore={() => act({ type: 'hintMore' })}
          onApply={applyHint}
          onClose={() => act({ type: 'hintClose' })}
        />
      )}

      <div class="game__side">
      <div class="controls">
        <button type="button" class="tool" onClick={() => act({ type: 'undo' })} disabled={paused || state.past.length === 0}>
          <UndoIcon />
          <span>{labels.undo}</span>
        </button>
        <button type="button" class="tool" onClick={() => act({ type: 'redo' })} disabled={paused || state.future.length === 0}>
          <RedoIcon />
          <span>{labels.redo}</span>
        </button>
        <button type="button" class="tool" onClick={() => act({ type: 'erase' })} disabled={paused || state.won}>
          <EraseIcon />
          <span>{labels.erase}</span>
        </button>
        <button
          type="button"
          class={`tool${state.notesMode ? ' tool--on' : ''}`}
          aria-pressed={state.notesMode}
          onClick={() => act({ type: 'toggleNotes' })}
          disabled={paused || state.won}
        >
          <PencilIcon />
          <span>{labels.notes}</span>
        </button>
        {state.won ? (
          <button type="button" class="tool" onClick={() => setWinOpen(true)}>
            <ResultsIcon />
            <span>{labels.results}</span>
          </button>
        ) : (
          <button type="button" class="tool" onClick={hint} disabled={paused}>
            <BulbIcon />
            <span>{labels.hint}</span>
          </button>
        )}
      </div>

      <NumberPad
        counts={counts}
        labels={labels}
        notesMode={state.notesMode}
        focusMode={state.focusMode}
        focusDigit={state.focusDigit}
        padFocusLabel={features.settings.padFocus}
        disabled={paused || state.won}
        onDigit={(digit) => act({ type: 'digit', digit })}
      />
      </div>

      <div class="game__options">
        <label class="check">
          <input type="checkbox" checked={showMistakes} onChange={(e) => changeSetting('showMistakes', (e.target as HTMLInputElement).checked)} />
          <span>{labels.showMistakes}</span>
        </label>
        <label class="check">
          <input type="checkbox" checked={state.autoNotes} onChange={(e) => changeSetting('autoNotes', (e.target as HTMLInputElement).checked)} />
          <span>{features.settings.autoNotes}</span>
        </label>
        <button type="button" class="btn" aria-pressed={state.focusMode} onClick={() => act({ type: 'toggleFocus' })}>
          {features.settings.focus}
        </button>
        {!props.compact && (
          <button type="button" class="btn" onClick={copyPuzzleLink}>
            {features.share.copyLink}
          </button>
        )}
        {mode === 'practice' && (
          <button type="button" class="btn" onClick={newPuzzle}>
            {labels.newPuzzle}
          </button>
        )}
      </div>

      {!props.compact && <p class="game__help">{labels.keyboardHelp}</p>}

      {!props.compact && <PuzzleInfo
        puzzle={state.puzzle}
        labels={features.info}
        techniqueNames={labels.techniques}
        links={props.links}
        custom={mode === 'custom'}
      />}

      {!props.compact && <details class="settings">
        <summary>{features.settings.title}</summary>
        <div class="settings__body">
          {(
            [
              ['autoNotes', features.settings.autoNotes, features.settings.autoNotesHelp],
              ['largePrint', features.settings.largePrint, features.settings.largePrintHelp],
              ['colorBlind', features.settings.colorBlind, features.settings.colorBlindHelp],
              ['leftHanded', features.settings.leftHanded, features.settings.leftHandedHelp],
              ['reduceMotion', features.settings.reduceMotion, features.settings.reduceMotionHelp],
            ] as const
          ).map(([key, label, help]) => (
            <div key={key}>
              <label class="check">
                <input type="checkbox" checked={settings[key]} onChange={(e) => changeSetting(key, (e.target as HTMLInputElement).checked)} />
                <span>{label}</span>
              </label>
              <p class="help">{help}</p>
            </div>
          ))}
        </div>
      </details>}

      {!props.compact && <StatsPanel stats={stats} labels={labels} features={features} today={today} blocked={blocked} links={props.links} lang={props.lang} />}

      <div id="review-anchor" />
      {reviewOpen && ReviewView && (
        <ReviewView
          puzzle={state.puzzle}
          log={state.log}
          elapsedMs={clock.current.ms}
          mistakes={state.mistakes}
          hints={state.hints}
          lang={props.lang}
          gameLabels={labels}
          labels={features}
          links={props.links}
          onClose={() => setReviewOpen(false)}
        />
      )}

      <WinDialog
        open={winOpen}
        labels={labels}
        elapsedMs={clock.current.ms}
        mistakes={state.mistakes}
        hints={state.hints}
        newBest={outcome.newBest}
        streak={outcome.streak}
        shareStatus={shareStatus}
        practiceHref={mode === 'daily' ? props.links.levels.medium : null}
        reviewLabel={features.review.open}
        onReview={openReview}
        onShare={share}
        onNew={newPuzzle}
        onClose={() => setWinOpen(false)}
      >
        {props.challenge && (
          <p class="dialog__challenge">
            {(() => {
              const diff = props.challenge.ms - clock.current.ms;
              const verdict =
                Math.abs(diff) < 1000 ? features.share.tied : diff > 0 ? format(features.share.beat, { diff: formatSpan(diff, props.lang) }) : format(features.share.lost, { diff: formatSpan(-diff, props.lang) });
              return (
                <>
                  <strong>
                    {features.share.friendTime}: {formatTime(props.challenge.ms)} · {features.share.yourTime}: {formatTime(clock.current.ms)}
                  </strong>
                  <br />
                  {verdict}
                </>
              );
            })()}
          </p>
        )}
        <p>
          <button type="button" class="btn" onClick={copyChallenge}>
            {features.share.challenge}
          </button>
        </p>
      </WinDialog>
    </div>
  );
}
