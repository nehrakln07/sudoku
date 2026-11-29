import { COL_OF, ROW_OF } from '../engine/grid';
import { techniqueForCell } from '../engine/teach';
import { TECHNIQUE_ORDER, type TechniqueId } from '../engine/types';
import type { LogEntry } from './state';

export interface Placement {
  /** Order the correct digits were found in, starting at 1. */
  n: number;
  cell: number;
  digit: number;
  /** Clock time the digit went in. */
  t: number;
  /** Time since the previous correct digit (or the start). */
  gap: number;
  hinted: boolean;
}

/** The last correct value entered in each cell, in the order they were found. */
export function finalPlacements(log: LogEntry[], solution: ArrayLike<number>): Placement[] {
  const last = new Map<number, LogEntry>();
  for (const entry of log) {
    if (entry.value !== 0 && entry.value === solution[entry.cell]) last.set(entry.cell, entry);
    else if (entry.value === 0) last.delete(entry.cell);
  }
  const sorted = [...last.values()].sort((a, b) => a.t - b.t);
  let previous = 0;
  return sorted.map((e, i) => {
    const placement: Placement = { n: i + 1, cell: e.cell, digit: e.value, t: e.t, gap: Math.max(0, e.t - previous), hinted: !!e.hinted };
    previous = e.t;
    return placement;
  });
}

/** Board after the first `steps` log entries. */
export function replayCells(givens: ArrayLike<number>, log: LogEntry[], steps: number): Uint8Array {
  const cells = Uint8Array.from(givens as ArrayLike<number>);
  for (let i = 0; i < Math.min(steps, log.length); i++) cells[log[i].cell] = log[i].value;
  return cells;
}

/** The placement that followed the longest pause. Null when there is nothing to compare. */
export function longestStuck(placements: Placement[]): Placement | null {
  if (placements.length === 0) return null;
  return placements.reduce((best, p) => (p.gap > best.gap ? p : best));
}

export interface Analysis {
  placements: Placement[];
  stuck: Placement | null;
  stuckTechnique: TechniqueId | 'advanced' | null;
  /** How many digits each technique found (hint-filled digits excluded). */
  techniques: Partial<Record<TechniqueId, number>>;
  hardest: TechniqueId | null;
}

/**
 * Works out, for every correct digit, which technique would have found it from
 * the position the player was in, then aggregates. Pure and synchronous.
 */
export function analyseSolve(givens: ArrayLike<number>, solution: ArrayLike<number>, log: LogEntry[]): Analysis {
  const placements = finalPlacements(log, solution);
  const board = Uint8Array.from(givens as ArrayLike<number>);
  const techniques: Partial<Record<TechniqueId, number>> = {};
  const stuck = longestStuck(placements);
  let stuckTechnique: Analysis['stuckTechnique'] = null;
  let hardestIdx = -1;

  for (const p of placements) {
    const technique = techniqueForCell(board, solution, p.cell);
    if (stuck && p.n === stuck.n) stuckTechnique = technique;
    if (!p.hinted && technique && technique !== 'advanced') {
      techniques[technique] = (techniques[technique] ?? 0) + 1;
      hardestIdx = Math.max(hardestIdx, TECHNIQUE_ORDER.indexOf(technique));
    }
    board[p.cell] = p.digit;
  }
  return { placements, stuck, stuckTechnique, techniques, hardest: hardestIdx >= 0 ? TECHNIQUE_ORDER[hardestIdx] : null };
}

export const cellOf = (cell: number) => ({ row: ROW_OF[cell] + 1, col: COL_OF[cell] + 1 });
