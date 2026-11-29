import { useEffect, useRef } from 'preact/hooks';
import { BOX_OF, COL_OF, ROW_OF } from '../engine/grid';
import { format } from '../i18n/format';
import type { GameLabels } from '../i18n';
import type { GameState } from './state';
import { regionCells } from '../engine/explain';
import { PlayIcon } from './Icons';

interface Props {
  state: GameState;
  labels: GameLabels;
  showMistakes: boolean;
  paused: boolean;
  /** Cells where the focused digit can still go (focus mode). */
  focusCells?: Set<number> | null;
  onSelect: (cell: number) => void;
  /** Trainer only: called when a small candidate number is tapped. */
  onCandidate?: (cell: number, digit: number) => void;
  onResume: () => void;
}

function notesDigits(mask: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= 9; d++) if (mask & (1 << d)) out.push(d);
  return out;
}

export function Board({ state, labels, showMistakes, paused, focusCells, onSelect, onCandidate, onResume }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { cells, notes, givens, solution, selected } = state;
  const view = state.hint;

  // Keep keyboard focus on the selected cell when navigating with arrow keys.
  useEffect(() => {
    const root = ref.current;
    if (!root || selected < 0 || !root.contains(document.activeElement)) return;
    root.querySelector<HTMLElement>(`[data-cell="${selected}"]`)?.focus();
  }, [selected]);

  if (paused) {
    return (
      <div class="board board--paused">
        <h2 class="paused-title">{labels.pausedTitle}</h2>
        <p>{labels.pausedHelp}</p>
        <button type="button" class="btn btn--primary" onClick={onResume}>
          <PlayIcon />
          {labels.resume}
        </button>
      </div>
    );
  }

  const selectedDigit = selected >= 0 ? cells[selected] : 0;
  // Hint stages 1-2 shade the region to look at; stage 3 colours the exact pattern.
  const regionSet = view && view.stage < 3 ? new Set(regionCells(view.hint.region)) : null;
  const detail = view && view.stage === 3 ? view.hint : null;
  const facts = detail?.facts ?? null;
  const patternSet = new Set<number>(facts ? facts.cells : detail ? [detail.cell] : []);
  const patternDigits = new Set<number>(facts ? facts.digits : []);
  const elimMasks: Record<number, number> = {};
  for (const e of facts?.eliminations ?? []) elimMasks[e.cell] = (elimMasks[e.cell] ?? 0) | (1 << e.digit);
  const targetCell = detail?.placement && detail.placement.digit !== 0 ? detail.placement.cell : detail?.kind === 'mistake' ? detail.cell : -1;
  const focusCell = selected >= 0 ? selected : 0;

  const rows = [];
  for (let r = 0; r < 9; r++) {
    const row = [];
    for (let c = 0; c < 9; c++) {
      const i = r * 9 + c;
      const value = cells[i];
      const isGiven = givens[i] !== 0;
      const wrong = showMistakes && value !== 0 && !isGiven && value !== solution[i];
      const classes = ['cell'];
      if (isGiven) classes.push('cell--given');
      if (c % 3 === 2 && c < 8) classes.push('cell--edge-r');
      if (r % 3 === 2 && r < 8) classes.push('cell--edge-b');
      if (selected >= 0) {
        if (i === selected) classes.push('cell--selected');
        else if (ROW_OF[i] === ROW_OF[selected] || COL_OF[i] === COL_OF[selected] || BOX_OF[i] === BOX_OF[selected]) {
          classes.push('cell--peer');
        }
        if (selectedDigit !== 0 && value === selectedDigit && i !== selected) classes.push('cell--same');
      }
      if (wrong) classes.push('cell--wrong');
      if (regionSet?.has(i)) classes.push('cell--region');
      if (detail) {
        if (i === targetCell) classes.push(detail.kind === 'mistake' ? 'cell--tone-x' : 'cell--tone-t');
        else if (patternSet.has(i)) classes.push('cell--tone-a');
        else if (elimMasks[i]) classes.push('cell--tone-x');
      }
      if (focusCells?.has(i)) classes.push('cell--focus');

      const vars = { row: r + 1, col: c + 1, digit: value };
      const shown = detail && value === 0 && detail.cand[i] !== undefined ? detail.cand[i] : notes[i];
      const marked = detail && value === 0 && detail.cand[i] !== undefined;
      let label: string;
      if (isGiven) label = format(labels.cellGiven, vars);
      else if (value !== 0) label = format(wrong ? labels.cellWrong : labels.cellFilled, vars);
      else if (shown !== 0) label = format(labels.cellNotes, { ...vars, digits: notesDigits(shown).join(', ') });
      else label = format(labels.cellEmpty, vars);

      row.push(
        <button
          type="button"
          role="gridcell"
          key={i}
          class={classes.join(' ')}
          data-cell={i}
          tabIndex={i === focusCell ? 0 : -1}
          aria-label={label}
          aria-selected={i === selected}
          onClick={(e) => {
            const small = onCandidate ? (e.target as HTMLElement).closest('i[data-d]') : null;
            if (small) onCandidate!(i, Number((small as HTMLElement).dataset.d));
            else onSelect(i);
          }}
        >
          {value !== 0 ? (
            <span class="cell__value" aria-hidden="true">
              {value}
            </span>
          ) : shown !== 0 ? (
            <span class="notes" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
                const bit = 1 << d;
                let cls: string | undefined;
                if (marked && elimMasks[i] & bit) cls = 'note--elim';
                else if (marked && patternDigits.has(d) && patternSet.has(i)) cls = 'note--pattern';
                else if (selectedDigit === d && shown & bit) cls = 'note--match';
                else if (focusCells && state.focusDigit === d && shown & bit) cls = 'note--match';
                return (
                  <i key={d} class={cls} data-d={shown & bit ? d : undefined}>
                    {shown & bit ? d : ''}
                  </i>
                );
              })}
            </span>
          ) : null}
        </button>,
      );
    }
    rows.push(
      <div role="row" class="board__row" key={r}>
        {row}
      </div>,
    );
  }

  return (
    <div class="board" role="grid" aria-label={labels.boardLabel} ref={ref}>
      {rows}
    </div>
  );
}
