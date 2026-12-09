import { describe, expect, it } from 'vitest';
import { dailyChoice, addDays } from '../../../src/engine/daily';
import { hasConflicts, parseGrid } from '../../../src/engine/grid';
import { hasUniqueSolution, solve } from '../../../src/engine/solver';
import { DIFFICULTIES, PUZZLES_PER_DIFFICULTY } from '../../../src/engine/types';
import { dailyPuzzle, isDailyPuzzleId, poolSize, puzzleAt, randomPuzzle } from '../../src/server/core/library';

describe('puzzle library bundled into the server', () => {
  it.each(DIFFICULTIES)('has the full %s pool', (level) => {
    expect(poolSize(level)).toBe(PUZZLES_PER_DIFFICULTY);
  });

  it.each(DIFFICULTIES)('serves valid, uniquely solvable %s puzzles whose solution matches', (level) => {
    for (const index of [0, 1, 499, 999, 1500, PUZZLES_PER_DIFFICULTY - 1]) {
      const puzzle = puzzleAt(level, index);
      expect(puzzle.difficulty).toBe(level);
      const givens = parseGrid(puzzle.givens);
      const solution = parseGrid(puzzle.solution);
      expect(hasConflicts(givens)).toBe(false);
      expect(hasUniqueSolution(givens)).toBe(true);
      expect(Array.from(solve(givens) ?? [])).toEqual(Array.from(solution));
      // Every given must agree with the solution.
      for (let i = 0; i < 81; i++) if (givens[i] !== 0) expect(givens[i]).toBe(solution[i]);
    }
  });

  it('rejects an index that does not exist', () => {
    expect(() => puzzleAt('easy', PUZZLES_PER_DIFFICULTY)).toThrow();
  });

  it('picks random practice puzzles from the requested level', () => {
    expect(randomPuzzle('hard', () => 0).id).toBe('hard-0000');
    expect(randomPuzzle('expert', () => 0.9999).difficulty).toBe('expert');
  });
});

describe('daily puzzle', () => {
  it('is deterministic for a date and matches the website schedule', () => {
    const a = dailyPuzzle('2026-12-02');
    const b = dailyPuzzle('2026-12-02');
    expect(a.puzzle.id).toBe(b.puzzle.id);
    expect(a.puzzle.id).toBe(dailyChoice('2026-12-02').id);
    expect(a.difficulty).toBe(dailyChoice('2026-12-02').difficulty);
  });

  it('changes day to day and always yields a valid puzzle', () => {
    const ids = new Set<string>();
    let date = '2026-12-01';
    for (let day = 0; day < 14; day++) {
      const { puzzle } = dailyPuzzle(date);
      ids.add(puzzle.id);
      expect(hasUniqueSolution(parseGrid(puzzle.givens))).toBe(true);
      date = addDays(date, 1);
    }
    expect(ids.size).toBe(14);
  });

  it('recognises only the real daily id', () => {
    const { puzzle } = dailyPuzzle('2026-12-02');
    expect(isDailyPuzzleId('2026-12-02', puzzle.id)).toBe(true);
    expect(isDailyPuzzleId('2026-12-02', 'easy-0000' === puzzle.id ? 'easy-0001' : 'easy-0000')).toBe(false);
  });
});
