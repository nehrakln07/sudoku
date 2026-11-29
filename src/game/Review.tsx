import { useEffect, useMemo, useState } from 'preact/hooks';
import { parseGrid } from '../engine/grid';
import { TECHNIQUE_ORDER, type Puzzle } from '../engine/types';
import type { GameLabels, Messages } from '../i18n';
import { format } from '../i18n/format';
import { Board } from './Board';
import type { SiteLinks } from './links';
import { analyseSolve, cellOf, replayCells, type Analysis } from './solveAnalysis';
import { formatSpan } from '../i18n/intl';
import { createGameState, type LogEntry } from './state';
import { formatTime } from './stats';

export interface ReviewProps {
  puzzle: Puzzle;
  log: LogEntry[];
  elapsedMs: number;
  mistakes: number;
  hints: number;
  gameLabels: GameLabels;
  labels: Messages['features'];
  links: SiteLinks;
  lang: string;
  onClose: () => void;
}

/** Post-game analysis: timeline, longest stall, techniques used and a replay scrubber. Loaded on demand. */
export default function Review(props: ReviewProps) {
  const { puzzle, log, labels, gameLabels } = props;
  const t = labels.review;
  const givens = useMemo(() => parseGrid(puzzle.givens), [puzzle]);
  const solution = useMemo(() => parseGrid(puzzle.solution), [puzzle]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [step, setStep] = useState(log.length);

  useEffect(() => {
    // Let the panel paint first; the analysis runs the solver once per digit.
    const id = setTimeout(() => setAnalysis(analyseSolve(givens, solution, log)), 20);
    return () => clearTimeout(id);
  }, [givens, solution, log]);

  const cellName = (cell: number) => format(labels.hint.cellShort, cellOf(cell));

  const replay = useMemo(() => {
    const state = createGameState(puzzle);
    state.cells = replayCells(givens, log, step);
    const last = step > 0 ? log[step - 1] : null;
    state.selected = last ? last.cell : -1;
    return { state, last };
  }, [puzzle, givens, log, step]);

  if (log.length === 0) {
    return (
      <section class="review" aria-labelledby="review-title">
        <h2 id="review-title">{t.title}</h2>
        <p>{t.noLog}</p>
        <button type="button" class="btn" onClick={props.onClose}>
          {t.close}
        </button>
      </section>
    );
  }

  const maxGap = analysis ? Math.max(1, ...analysis.placements.map((p) => p.gap)) : 1;
  const last = replay.last;
  let lastText = t.atStart;
  if (last) {
    lastText = last.value === 0 ? format(t.lastErase, { cell: cellName(last.cell) }) : format(t.lastMove, { cell: cellName(last.cell), digit: last.value });
    if (last.wrong) lastText += ` ${t.lastWrong}`;
    else if (last.hinted) lastText += ` ${t.lastHint}`;
  }

  return (
    <section class="review" aria-labelledby="review-title">
      <div class="review__head">
        <h2 id="review-title">{t.title}</h2>
        <button type="button" class="btn btn--quiet" onClick={props.onClose}>
          {t.close}
        </button>
      </div>

      <h3>{t.summaryHeading}</h3>
      <dl class="dialog__stats">
        <div>
          <dt>{t.time}</dt>
          <dd>{formatTime(props.elapsedMs)}</dd>
        </div>
        <div>
          <dt>{t.mistakes}</dt>
          <dd>{props.mistakes}</dd>
        </div>
        <div>
          <dt>{t.hints}</dt>
          <dd>{props.hints}</dd>
        </div>
      </dl>

      {!analysis ? (
        <p class="message" role="status">
          {t.analysing}
        </p>
      ) : (
        <>
          <h3>{t.timelineHeading}</h3>
          <p class="muted">{t.timelineHelp}</p>
          <ol class="timeline" style={`--bars: ${analysis.placements.length}`}>
            {analysis.placements.map((p) => (
              <li key={p.n} class={analysis.stuck?.n === p.n ? 'timeline__bar timeline__bar--stuck' : 'timeline__bar'}>
                <span class="timeline__fill" style={`height: ${Math.max(4, Math.round((p.gap / maxGap) * 100))}%`} />
                <span class="visually-hidden">{format(t.barLabel, { n: p.n, cell: cellName(p.cell), time: formatSpan(p.gap, props.lang) })}</span>
              </li>
            ))}
          </ol>

          {analysis.stuck && (
            <>
              <h3>{t.stuckHeading}</h3>
              <p>{format(t.stuckText, { cell: cellName(analysis.stuck.cell), time: formatSpan(analysis.stuck.gap, props.lang) })}</p>
              <p>
                {analysis.stuckTechnique && analysis.stuckTechnique !== 'advanced' ? (
                  <>
                    {format(t.unlock, { technique: gameLabels.techniques[analysis.stuckTechnique] })}{' '}
                    <a href={props.links.strategyTech[analysis.stuckTechnique]}>
                      {format(t.unlockLink, { technique: gameLabels.techniques[analysis.stuckTechnique] })}
                    </a>
                  </>
                ) : (
                  t.unlockAdvanced
                )}
              </p>
              <button
                type="button"
                class="btn"
                onClick={() => {
                  const index = log.findIndex((e) => e.cell === analysis.stuck!.cell && e.value === analysis.stuck!.digit && e.t === analysis.stuck!.t);
                  setStep(Math.max(0, index));
                }}
              >
                {t.jump}
              </button>
            </>
          )}

          <h3>{t.techniquesHeading}</h3>
          {analysis.hardest ? (
            <>
              <ul class="tech-list">
                {TECHNIQUE_ORDER.filter((id) => analysis.techniques[id]).map((id) => (
                  <li key={id}>
                    <a href={props.links.strategyTech[id]}>{format(labels.info.times, { technique: gameLabels.techniques[id], count: analysis.techniques[id]! })}</a>
                  </li>
                ))}
              </ul>
              <p>{format(t.hardestUsed, { technique: gameLabels.techniques[analysis.hardest] })}</p>
              {props.hints > 0 && <p class="muted">{t.hintedNote}</p>}
            </>
          ) : (
            <p>{t.techniquesNone}</p>
          )}
        </>
      )}

      <h3>{t.replayHeading}</h3>
      <div class="review__replay">
        <Board
          state={replay.state}
          labels={{ ...gameLabels, boardLabel: t.board }}
          showMistakes={false}
          paused={false}
          onSelect={() => undefined}
          onResume={() => undefined}
        />
        <div class="review__scrub">
          <button type="button" class="btn" onClick={() => setStep(0)}>
            {t.startButton}
          </button>
          <input
            type="range"
            min={0}
            max={log.length}
            value={step}
            aria-label={t.replayLabel}
            aria-valuetext={format(t.step, { n: step, total: log.length })}
            onInput={(e) => setStep(Number((e.target as HTMLInputElement).value))}
          />
          <button type="button" class="btn" onClick={() => setStep(log.length)}>
            {t.endButton}
          </button>
        </div>
        <p role="status" aria-live="polite">
          <strong>{format(t.step, { n: step, total: log.length })}</strong> · {lastText}
        </p>
      </div>
    </section>
  );
}
