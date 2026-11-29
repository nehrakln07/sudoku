import { describe, expect, it } from 'vitest';
import { countGivens, hasConflicts, parseGrid } from '../grid';
import { generateByRemoval, generatePuzzleOfDifficulty, randomSolution } from '../generator';
import { hardestTechnique, solveHuman } from '../human';
import { ratePuzzle, solvableWithin } from '../rater';
import { createRng } from '../rng';
import { countSolutions, solve } from '../solver';
import { DIFFICULTIES, TECHNIQUE_LEVEL, difficultyRank } from '../types';

describe('rng', () => {
  it('is reproducible for the same seed and differs between seeds', () => {
    const a = createRng('seed');
    const b = createRng('seed');
    const c = createRng('other');
    const seqA = Array.from({ length: 5 }, () => a.next());
    expect(Array.from({ length: 5 }, () => b.next())).toEqual(seqA);
    expect(Array.from({ length: 5 }, () => c.next())).not.toEqual(seqA);
  });

  it('shuffles without losing items', () => {
    const items = createRng(1).shuffle([1, 2, 3, 4, 5, 6]);
    expect([...items].sort()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});

describe('generator', () => {
  it('builds valid, reproducible full grids', () => {
    const grid = randomSolution(createRng(42));
    expect(hasConflicts(grid)).toBe(false);
    expect([...grid].every((d) => d >= 1 && d <= 9)).toBe(true);
    expect(randomSolution(createRng(42))).toEqual(grid);
    expect(randomSolution(createRng(43))).not.toEqual(grid);
  });

  it('produces puzzles whose givens match the solution and have exactly one solution', () => {
    const rng = createRng('validity');
    for (let i = 0; i < 5; i++) {
      const p = generateByRemoval(rng);
      const givens = parseGrid(p.givens);
      const solution = parseGrid(p.solution);
      expect(hasConflicts(solution)).toBe(false);
      for (let c = 0; c < 81; c++) if (givens[c] !== 0) expect(givens[c]).toBe(solution[c]);
      expect(countSolutions(givens, 2)).toBe(1);
      expect(solve(givens)).toEqual(solution);
      expect(p.clues).toBe(countGivens(givens));
    }
  });

  it('is reproducible for the same seed', () => {
    const a = generatePuzzleOfDifficulty(createRng('repeat'), 'easy');
    const b = generatePuzzleOfDifficulty(createRng('repeat'), 'easy');
    expect(a).toEqual(b);
  });

  it('removes cells only while the solution stays unique (minimal puzzles)', () => {
    const p = generateByRemoval(createRng('minimal'));
    const givens = parseGrid(p.givens);
    for (let c = 0; c < 81; c++) {
      if (givens[c] === 0) continue;
      const copy = Uint8Array.from(givens);
      copy[c] = 0;
      expect(countSolutions(copy, 2)).toBeGreaterThan(1);
    }
  });
});

describe('difficulty rating matches the techniques used', () => {
  for (const target of DIFFICULTIES) {
    it(`generated ${target} puzzles are rated ${target} and need that level`, () => {
      const rng = createRng(`rating-${target}`);
      const p = generatePuzzleOfDifficulty(rng, target);
      const grid = parseGrid(p.givens);
      const rating = ratePuzzle(grid);
      expect(rating.difficulty).toBe(target);

      const { solved, steps } = solveHuman(grid);
      const hardest = hardestTechnique(steps);
      // Shipped puzzles never need guessing: the human solver always finishes them.
      expect(solved).toBe(true);
      if (hardest) expect(TECHNIQUE_LEVEL[hardest]).toBe(target);
      expect(p.hardest).toBe(hardest);

      // Nothing at a lower level can finish it, which is what "required" means.
      if (target !== 'easy') {
        const below = DIFFICULTIES[difficultyRank(target) - 1];
        expect(solvableWithin(grid, below)).toBe(false);
      }
      expect(solvableWithin(grid, target)).toBe(true);
    });
  }

  it('rates by technique, not clue count', () => {
    const easy = generatePuzzleOfDifficulty(createRng('clues-easy'), 'easy');
    const expert = generatePuzzleOfDifficulty(createRng('clues-expert'), 'expert');
    // An easy puzzle can have fewer clues than a hard one would, rating ignores that.
    expect(ratePuzzle(parseGrid(easy.givens)).difficulty).toBe('easy');
    expect(ratePuzzle(parseGrid(expert.givens)).difficulty).toBe('expert');
  });
});
