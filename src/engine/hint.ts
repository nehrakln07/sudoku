import { findNextStep } from './human';
import { POPCOUNT } from './grid';
import { applyStep, createState, type Step } from './state';
import type { TechniqueId } from './types';

export interface Hint {
  cell: number;
  digit: number;
  technique: TechniqueId | 'advanced';
  /** Cells that make up the pattern behind the hint (including the target cell). */
  cells: number[];
}

/**
 * Finds one cell the player can fill next and names the technique that
 * finds it. Wrong entries on the board are ignored, so a hint always agrees
 * with the real solution. Returns null when the board is already complete.
 */
export function findHint(cells: ArrayLike<number>, solution: ArrayLike<number>): Hint | null {
  const base = new Uint8Array(81);
  let empty = 0;
  for (let i = 0; i < 81; i++) {
    base[i] = cells[i] === solution[i] ? cells[i] : 0;
    if (base[i] === 0) empty++;
  }
  if (empty === 0) return null;

  const state = createState(base);
  const eliminationSteps: Step[] = [];

  for (let guard = 0; guard < 500; guard++) {
    const step = findNextStep(state);
    if (!step) break;
    if (step.placements.length > 0) {
      const { cell, digit } = step.placements[0];
      if (solution[cell] === digit) {
        const cause = [...eliminationSteps].reverse().find((s) =>
          s.eliminations.some((e) => e.cell === cell || (e.digit === digit && step.unit !== undefined)),
        ) ?? eliminationSteps[eliminationSteps.length - 1];
        const technique = cause ? cause.technique : step.technique;
        const patternCells = cause ? [...cause.cells, cell] : step.cells;
        return { cell, digit, technique, cells: [...new Set(patternCells)] };
      }
    }
    applyStep(state, step);
    if (step.eliminations.length > 0) eliminationSteps.push(step);
  }

  // Logic ran dry (or hit a contradiction): fall back to the tightest empty cell.
  let best = -1;
  let bestCount = 10;
  for (let i = 0; i < 81; i++) {
    if (base[i] !== 0) continue;
    const n = POPCOUNT[state.cand[i]] || 9;
    if (n < bestCount) {
      best = i;
      bestCount = n;
    }
  }
  return { cell: best, digit: solution[best], technique: 'advanced', cells: [best] };
}
