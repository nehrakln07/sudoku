import { ALL_DIGITS_MASK, PEERS, POPCOUNT, ROW_OF, COL_OF, BOX_OF } from './grid';
import type { TechniqueId } from './types';

export interface Placement {
  cell: number;
  digit: number;
}

/** One logical deduction: either placements (singles) or candidate eliminations. */
export interface Step {
  technique: TechniqueId;
  placements: Placement[];
  eliminations: Placement[];
  /** Cells that form the pattern (for highlighting and explanations). */
  cells: number[];
  /** Digits that form the pattern. */
  digits: number[];
  /** Index into UNITS for unit-based techniques, when there is one. */
  unit?: number;
}

export interface HumanState {
  /** Digits placed so far, 0 = empty. */
  cells: Uint8Array;
  /** Candidate bitmask per cell (bit d set = digit d is possible), 0 for filled cells. */
  cand: Uint16Array;
}

/** Builds a state from a grid, computing candidates from the placed digits. */
export function createState(grid: ArrayLike<number>): HumanState {
  const cells = Uint8Array.from(grid as ArrayLike<number>);
  const cand = new Uint16Array(81);
  for (let i = 0; i < 81; i++) {
    if (cells[i] !== 0) continue;
    let mask = ALL_DIGITS_MASK;
    for (const p of PEERS[i]) if (cells[p] !== 0) mask &= ~(1 << cells[p]);
    cand[i] = mask;
  }
  return { cells, cand };
}

/**
 * Builds a state from explicit candidate lists (index = cell). Cells missing
 * from `overrides` get all nine candidates. Used by tests and diagrams.
 */
export function stateFromCandidates(overrides: Record<number, number[]>): HumanState {
  const cells = new Uint8Array(81);
  const cand = new Uint16Array(81);
  for (let i = 0; i < 81; i++) {
    const list = overrides[i];
    cand[i] = list ? list.reduce((m, d) => m | (1 << d), 0) : ALL_DIGITS_MASK;
  }
  return { cells, cand };
}

export function placeDigit(state: HumanState, cell: number, digit: number): void {
  state.cells[cell] = digit;
  state.cand[cell] = 0;
  const bit = ~(1 << digit);
  for (const p of PEERS[cell]) state.cand[p] &= bit;
}

export function applyStep(state: HumanState, step: Step): void {
  for (const e of step.eliminations) state.cand[e.cell] &= ~(1 << e.digit);
  for (const p of step.placements) placeDigit(state, p.cell, p.digit);
}

export function candidateDigits(mask: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= 9; d++) if (mask & (1 << d)) out.push(d);
  return out;
}

export function popcount(mask: number): number {
  return POPCOUNT[mask];
}

/** True when some empty cell has no candidates left (the position is contradictory). */
export function isContradiction(state: HumanState): boolean {
  for (let i = 0; i < 81; i++) if (state.cells[i] === 0 && state.cand[i] === 0) return true;
  return false;
}

export function isComplete(state: HumanState): boolean {
  for (let i = 0; i < 81; i++) if (state.cells[i] === 0) return false;
  return true;
}

export { ROW_OF, COL_OF, BOX_OF };
