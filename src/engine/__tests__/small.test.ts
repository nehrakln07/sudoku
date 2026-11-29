import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createRng } from '../rng';
import { SMALL_SPECS, candidates, conflictKind, countSmall, generateSmall, smallPeers, solvableBySingles, solveSmall } from '../small';

describe('small boards', () => {
  it('builds the right peer groups', () => {
    expect(smallPeers(SMALL_SPECS[4])[0].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 8, 12]);
    // 6x6: 5 in the row, 5 in the column, and 2 more in the 2x3 box.
    expect(smallPeers(SMALL_SPECS[6])[0]).toHaveLength(12);
  });

  it('solves and counts solutions', () => {
    const spec = SMALL_SPECS[4];
    expect(countSmall(spec, new Array(16).fill(0), 2)).toBe(2);
    const grid = [1, 2, 3, 4, 3, 4, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0];
    const solved = solveSmall(spec, grid)!;
    expect(solved.slice(0, 8)).toEqual([1, 2, 3, 4, 3, 4, 1, 2]);
    expect(countSmall(spec, [1, 1, 0, 0, ...new Array(12).fill(0)], 2)).toBe(0);
  });

  it('explains which rule a digit breaks', () => {
    const spec = SMALL_SPECS[4];
    const grid = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    expect(conflictKind(spec, grid, 3, 1)).toBe('row');
    expect(conflictKind(spec, grid, 12, 1)).toBe('col');
    expect(conflictKind(spec, grid, 5, 1)).toBe('box');
    expect(conflictKind(spec, grid, 5, 2)).toBeNull();
    expect(candidates(spec, grid, 1)).toEqual([2, 3, 4]);
  });

  for (const size of [4, 6] as const) {
    it(`generates unique, singles-solvable ${size}x${size} puzzles reproducibly`, () => {
      const spec = SMALL_SPECS[size];
      const a = generateSmall(spec, createRng('t'), size === 4 ? 7 : 15);
      expect(generateSmall(spec, createRng('t'), size === 4 ? 7 : 15)).toEqual(a);
      const givens = Array.from(a.givens, Number);
      expect(countSmall(spec, givens, 2)).toBe(1);
      expect(solvableBySingles(spec, givens)).toBe(true);
      expect(solveSmall(spec, givens)!.join('')).toBe(a.solution);
    });

    it(`ships ${size}x${size} puzzles that are all valid`, () => {
      const spec = SMALL_SPECS[size];
      const list = JSON.parse(readFileSync(`public/kids/${size}x${size}.json`, 'utf8')) as Array<{ g: string; s: string }>;
      expect(list.length).toBeGreaterThanOrEqual(100);
      for (const { g, s } of list) {
        const givens = Array.from(g, Number);
        expect(countSmall(spec, givens, 2)).toBe(1);
        expect(solvableBySingles(spec, givens)).toBe(true);
        expect(solveSmall(spec, givens)!.join('')).toBe(s);
      }
    });
  }
});
