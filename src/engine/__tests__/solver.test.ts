import { describe, expect, it } from 'vitest';
import { formatGrid, hasConflicts, parseGrid } from '../grid';
import { countSolutions, hasUniqueSolution, solve } from '../solver';

const EASY =
  '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const EASY_SOLUTION =
  '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
// A famously hard puzzle with a single solution.
const HARD =
  '800000000003600000070090200050007000000045700000100030001000068008500010090000400';
const HARD_SOLUTION =
  '812753649943682175675491283154237896369845721287169534521974368438526917796318452';

describe('solver', () => {
  it('solves a classic puzzle to the known solution', () => {
    const solved = solve(parseGrid(EASY));
    expect(solved && formatGrid(solved)).toBe(EASY_SOLUTION);
  });

  it('solves a hard puzzle to the known solution', () => {
    const solved = solve(parseGrid(HARD));
    expect(solved && formatGrid(solved)).toBe(HARD_SOLUTION);
  });

  it('never returns a grid with conflicts', () => {
    const solved = solve(parseGrid(HARD))!;
    expect(hasConflicts(solved)).toBe(false);
    expect([...solved].every((d) => d >= 1 && d <= 9)).toBe(true);
  });

  it('counts exactly one solution for proper puzzles', () => {
    expect(countSolutions(parseGrid(EASY))).toBe(1);
    expect(hasUniqueSolution(parseGrid(HARD))).toBe(true);
  });

  it('stops counting at the limit when there are many solutions', () => {
    const empty = new Uint8Array(81);
    expect(countSolutions(empty, 2)).toBe(2);
    expect(countSolutions(empty, 5)).toBe(5);
  });

  it('detects puzzles with more than one solution', () => {
    // Removing two digits that can swap yields two solutions.
    const grid = parseGrid(EASY_SOLUTION);
    const swap = [0, 1, 9, 10].filter((i) => i >= 0);
    // 5,3 / 6,7 in the top-left box swap only when other constraints allow it;
    // clearing a large area guarantees ambiguity.
    for (let i = 0; i < 40; i++) grid[i] = 0;
    expect(swap.length).toBe(4);
    expect(countSolutions(grid, 2)).toBe(2);
  });

  it('reports zero solutions for conflicting givens', () => {
    const grid = parseGrid(EASY);
    grid[1] = 5; // duplicates the 5 at index 0
    expect(countSolutions(grid)).toBe(0);
    expect(solve(grid)).toBeNull();
  });

  it('reports zero solutions for a dead-end puzzle without direct conflicts', () => {
    // Row 0 holds 1-8 and the last cell of row 0 is blocked by a 9 in its column.
    const grid = new Uint8Array(81);
    for (let i = 0; i < 8; i++) grid[i] = i + 1;
    grid[17] = 9;
    expect(countSolutions(grid)).toBe(0);
  });
});
