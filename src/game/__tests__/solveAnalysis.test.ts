import { describe, expect, it } from 'vitest';
import { parseGrid } from '../../engine/grid';
import { analyseSolve, finalPlacements, longestStuck, replayCells } from '../solveAnalysis';
import type { LogEntry } from '../state';

const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
const givens = parseGrid(GIVENS);
const solution = parseGrid(SOLUTION);

/** A solve that fills the empty cells in reading order, taking longer on cell 2. */
function sampleLog(): LogEntry[] {
  const log: LogEntry[] = [];
  let t = 0;
  for (let i = 0; i < 81; i++) {
    if (givens[i] !== 0) continue;
    t += i === 2 ? 60_000 : 2_000;
    log.push({ t, cell: i, value: solution[i] });
  }
  return log;
}

describe('solve review', () => {
  it('keeps only the final correct digit per cell and measures gaps', () => {
    const log: LogEntry[] = [
      { t: 1000, cell: 2, value: 9, wrong: true },
      { t: 2000, cell: 2, value: 0 },
      { t: 5000, cell: 2, value: 4 },
      { t: 6000, cell: 3, value: 6 },
    ];
    const placements = finalPlacements(log, solution);
    expect(placements.map((p) => [p.cell, p.gap])).toEqual([[2, 5000], [3, 1000]]);
  });

  it('finds the placement that followed the longest pause', () => {
    const stuck = longestStuck(finalPlacements(sampleLog(), solution))!;
    expect(stuck.cell).toBe(2);
    expect(stuck.gap).toBe(60_000);
  });

  it('replays the board step by step', () => {
    const log = sampleLog();
    expect(replayCells(givens, log, 0)).toEqual(givens);
    expect(replayCells(givens, log, 1)[log[0].cell]).toBe(log[0].value);
    expect(replayCells(givens, log, log.length)).toEqual(solution);
    expect(replayCells(givens, log, 9999)).toEqual(solution);
  });

  it('names the technique behind each digit and the stuck moment', () => {
    const analysis = analyseSolve(givens, solution, sampleLog());
    expect(analysis.placements.length).toBe(51);
    expect(analysis.stuckTechnique).toMatch(/single|pair|pointing|box|triple|wing|swordfish|advanced/);
    const total = Object.values(analysis.techniques).reduce((a, b) => a + (b ?? 0), 0);
    expect(total).toBe(51);
    expect(analysis.hardest).not.toBeNull();
  });

  it('does not count hint-filled digits as techniques the player used', () => {
    const log = sampleLog().map((e, i) => (i === 0 ? { ...e, hinted: true } : e));
    const analysis = analyseSolve(givens, solution, log);
    expect(Object.values(analysis.techniques).reduce((a, b) => a + (b ?? 0), 0)).toBe(50);
  });

  it('handles an empty log', () => {
    const analysis = analyseSolve(givens, solution, []);
    expect(analysis.placements).toEqual([]);
    expect(analysis.stuck).toBeNull();
    expect(analysis.hardest).toBeNull();
  });
});
