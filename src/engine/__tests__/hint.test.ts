import { describe, expect, it } from 'vitest';
import { parseGrid } from '../grid';
import { findHint } from '../hint';

const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';

describe('findHint', () => {
  it('returns a correct digit and a technique for a fresh puzzle', () => {
    const solution = parseGrid(SOLUTION);
    const hint = findHint(parseGrid(GIVENS), solution)!;
    expect(hint.digit).toBe(solution[hint.cell]);
    expect(parseGrid(GIVENS)[hint.cell]).toBe(0);
    expect(['naked-single', 'hidden-single']).toContain(hint.technique);
    expect(hint.cells).toContain(hint.cell);
  });

  it('ignores wrong entries instead of trusting them', () => {
    const solution = parseGrid(SOLUTION);
    const cells = parseGrid(GIVENS);
    cells[2] = 9; // wrong: solution is 4
    const hint = findHint(cells, solution)!;
    expect(hint.digit).toBe(solution[hint.cell]);
  });

  it('returns null when the board is complete', () => {
    expect(findHint(parseGrid(SOLUTION), parseGrid(SOLUTION))).toBeNull();
  });

  it('falls back to advanced logic with a still-correct digit when singles run out', () => {
    const solution = parseGrid(SOLUTION);
    const hint = findHint(new Uint8Array(81), solution)!;
    expect(hint.digit).toBe(solution[hint.cell]);
    expect(hint.technique).toBe('advanced');
  });
});
