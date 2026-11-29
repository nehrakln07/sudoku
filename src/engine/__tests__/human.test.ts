import { describe, expect, it } from 'vitest';
import { parseGrid } from '../grid';
import { solveHuman, findNextStep } from '../human';
import { ratePuzzle } from '../rater';
import { applyStep, stateFromCandidates } from '../state';
import { findXWing, findSwordfish } from '../techniques/fish';
import { findBoxLineReduction, findPointingPair } from '../techniques/intersections';
import { findHiddenSingle, findNakedSingle } from '../techniques/singles';
import { findHiddenPair, findNakedPair, findNakedTriple } from '../techniques/subsets';
import { findXYWing } from '../techniques/xywing';

const EASY =
  '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

const elim = (step: { eliminations: { cell: number; digit: number }[] } | null) =>
  step ? step.eliminations.map((e) => `${e.cell}:${e.digit}`).sort() : null;

describe('single techniques', () => {
  it('finds a naked single', () => {
    const state = stateFromCandidates({ 4: [7] });
    const step = findNakedSingle(state)!;
    expect(step.placements).toEqual([{ cell: 4, digit: 7 }]);
  });

  it('finds a hidden single', () => {
    // Digit 5 can only go in cell 3 of row 0.
    const overrides: Record<number, number[]> = {};
    for (let c = 0; c < 9; c++) overrides[c] = c === 3 ? [1, 5] : [1, 2, 3, 4];
    const step = findHiddenSingle(stateFromCandidates(overrides))!;
    expect(step.placements).toEqual([{ cell: 3, digit: 5 }]);
    expect(step.technique).toBe('hidden-single');
  });
});

describe('subset techniques', () => {
  it('naked pair removes the pair digits from the rest of the unit', () => {
    const state = stateFromCandidates({ 0: [1, 2], 1: [1, 2], 2: [1, 2, 3] });
    const step = findNakedPair(state)!;
    expect(step.cells.sort()).toEqual([0, 1]);
    expect(elim(step)).toContain('2:1');
    expect(elim(step)).toContain('2:2');
  });

  it('naked triple removes the triple digits from the rest of the unit', () => {
    const state = stateFromCandidates({
      0: [1, 2],
      1: [2, 3],
      2: [1, 3],
    });
    const step = findNakedTriple(state)!;
    expect(step.cells.sort()).toEqual([0, 1, 2]);
    expect(step.digits).toEqual([1, 2, 3]);
    expect(elim(step)).toContain('3:1');
  });

  it('hidden pair strips other candidates from the two cells', () => {
    // In row 0, digits 8 and 9 only fit in cells 0 and 1.
    const overrides: Record<number, number[]> = { 0: [1, 2, 8, 9], 1: [1, 3, 8, 9] };
    for (let c = 2; c < 9; c++) overrides[c] = [1, 2, 3, 4, 5, 6, 7];
    const step = findHiddenPair(stateFromCandidates(overrides))!;
    expect(step.digits).toEqual([8, 9]);
    expect(elim(step)).toEqual(['0:1', '0:2', '1:1', '1:3']);
  });
});

describe('intersection techniques', () => {
  it('pointing pair clears the digit from the rest of the row', () => {
    // In box 0, digit 4 is only possible in cells 0 and 1 (row 0).
    const overrides: Record<number, number[]> = {};
    for (const c of [2, 9, 10, 11, 18, 19, 20]) overrides[c] = [1, 2, 3, 5, 6, 7, 8, 9];
    const step = findPointingPair(stateFromCandidates(overrides))!;
    expect(step.technique).toBe('pointing-pair');
    expect(step.digits).toEqual([4]);
    // Row 0 outside box 0 loses the 4.
    expect(step.eliminations.every((e) => e.cell >= 3 && e.cell <= 8 && e.digit === 4)).toBe(true);
  });

  it('box-line reduction clears the digit from the rest of the box', () => {
    // In row 0, digit 7 only fits in cells 0-1 (box 0).
    const overrides: Record<number, number[]> = {};
    for (let c = 2; c < 9; c++) overrides[c] = [1, 2, 3, 5, 6, 7, 8, 9];
    const step = findBoxLineReduction(stateFromCandidates(overrides))!;
    expect(step.digits).toEqual([4]);
    expect(step.eliminations.every((e) => e.digit === 4 && e.cell >= 9)).toBe(true);
    expect(step.eliminations.length).toBeGreaterThan(0);
  });
});

describe('fish and wing techniques', () => {
  it('finds an X-wing and removes the digit from the covering columns', () => {
    // Digit 6 appears only in columns 1 and 5 for rows 0 and 4.
    const overrides: Record<number, number[]> = {};
    const strip = (cell: number) => (overrides[cell] = [1, 2, 3, 4, 5, 7, 8, 9]);
    for (const row of [0, 4]) for (let c = 0; c < 9; c++) if (c !== 1 && c !== 5) strip(row * 9 + c);
    const step = findXWing(stateFromCandidates(overrides))!;
    expect(step.technique).toBe('x-wing');
    expect(step.digits).toEqual([6]);
    expect(step.cells.sort((a, b) => a - b)).toEqual([1, 5, 37, 41]);
    expect(step.eliminations.every((e) => e.digit === 6 && [1, 5].includes(e.cell % 9))).toBe(true);
    expect(step.eliminations.some((e) => e.cell === 10)).toBe(true);
  });

  it('finds a swordfish', () => {
    // Digit 2 sits in columns {0,3,6} only for rows 1, 4 and 7, using 2-3 spots per row.
    const overrides: Record<number, number[]> = {};
    const allow: Record<number, number[]> = { 1: [0, 3], 4: [3, 6], 7: [0, 6] };
    for (const row of [1, 4, 7]) {
      for (let c = 0; c < 9; c++) if (!allow[row].includes(c)) overrides[row * 9 + c] = [1, 3, 4];
    }
    const step = findSwordfish(stateFromCandidates(overrides))!;
    expect(step.technique).toBe('swordfish');
    expect(step.digits).toEqual([2]);
    expect(step.eliminations.every((e) => e.digit === 2 && [0, 3, 6].includes(e.cell % 9))).toBe(true);
  });

  it('finds an XY-wing', () => {
    // Pivot r0c0 {1,2}; pincers r0c4 {1,3} (row) and r4c0 {2,3} (column); r4c4 sees both -> remove 3.
    const overrides: Record<number, number[]> = {};
    for (let i = 0; i < 81; i++) overrides[i] = [4, 5, 6, 7, 8, 9];
    overrides[0] = [1, 2];
    overrides[4] = [1, 3];
    overrides[36] = [2, 3];
    overrides[40] = [3, 4, 5];
    const step = findXYWing(stateFromCandidates(overrides))!;
    expect(step.technique).toBe('xy-wing');
    expect(step.cells.sort((a, b) => a - b)).toEqual([0, 4, 36]);
    expect(elim(step)).toEqual(['40:3']);
  });
});

describe('human solver and rater', () => {
  it('solves the classic puzzle with singles only and rates it easy', () => {
    const result = solveHuman(parseGrid(EASY), 'easy');
    expect(result.solved).toBe(true);
    const rating = ratePuzzle(parseGrid(EASY));
    expect(rating.difficulty).toBe('easy');
    expect(['naked-single', 'hidden-single']).toContain(rating.hardest);
  });

  it('applies the simplest technique first', () => {
    const state = stateFromCandidates({ 4: [7], 0: [1, 2], 1: [1, 2], 2: [1, 2, 3] });
    expect(findNextStep(state)!.technique).toBe('naked-single');
  });

  it('applyStep removes candidates and places digits consistently', () => {
    const state = stateFromCandidates({ 0: [1, 2], 1: [1, 2], 2: [1, 2, 3] });
    applyStep(state, findNakedPair(state)!);
    expect(state.cand[2]).toBe(1 << 3);
  });

  it('rates the hard benchmark puzzle as at least hard', () => {
    const hard =
      '800000000003600000070090200050007000000045700000100030001000068008500010090000400';
    const rating = ratePuzzle(parseGrid(hard));
    expect(['hard', 'expert']).toContain(rating.difficulty);
  });
});
