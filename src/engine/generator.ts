import { countGivens, formatGrid } from './grid';
import { ratePuzzle, solvableWithin } from './rater';
import type { Rng } from './rng';
import { countSolutions, search } from './solver';
import type { Difficulty, TechniqueId } from './types';

/** A complete valid grid built by randomised backtracking. */
export function randomSolution(rng: Rng): Uint8Array {
  const result = search(new Uint8Array(81), 1, rng).first;
  if (!result) throw new Error('Failed to build a full grid');
  return result;
}

export interface GeneratedPuzzle {
  givens: string;
  solution: string;
  /** Difficulty as rated from the techniques the puzzle needs. */
  difficulty: Difficulty;
  /** Hardest technique the puzzle needs. */
  hardest: TechniqueId | null;
  /** True when the human-style solver finishes the puzzle without any guessing. */
  solvedByLogic: boolean;
  clues: number;
}

export interface RemovalOptions {
  /** Stop removing once this many clues are left. */
  minClues?: number;
  /** Only keep removals that leave the puzzle solvable with techniques up to this level. */
  maxLevel?: Difficulty;
}

/**
 * Builds a full grid, then removes cells one at a time in random order. A
 * removal is kept only if the solution stays unique (and, when `maxLevel` is
 * set, the puzzle stays solvable with techniques up to that level).
 */
export function generateByRemoval(rng: Rng, options: RemovalOptions = {}): GeneratedPuzzle {
  const solution = randomSolution(rng);
  const grid = Uint8Array.from(solution);
  const order = rng.shuffle(Array.from({ length: 81 }, (_, i) => i));
  const floor = options.minClues ?? 0;
  let clues = 81;

  for (const cell of order) {
    if (clues <= floor) break;
    const digit = grid[cell];
    grid[cell] = 0;
    const unique = countSolutions(grid, 2) === 1;
    if (unique && (!options.maxLevel || solvableWithin(grid, options.maxLevel))) {
      clues--;
    } else {
      grid[cell] = digit;
    }
  }

  const rating = ratePuzzle(grid);
  return {
    givens: formatGrid(grid),
    solution: formatGrid(solution),
    difficulty: rating.difficulty,
    hardest: rating.hardest,
    solvedByLogic: rating.solvedByLogic,
    clues: countGivens(grid),
  };
}

/**
 * Easy puzzles keep 34-40 clues and stay solvable with singles, so they feel
 * friendly. Every other difficulty comes from fully reduced puzzles, which are
 * rated by the techniques they require and kept only if the rating matches and
 * the puzzle can be finished by logic alone (no guessing).
 */
export function generatePuzzle(rng: Rng, target: Difficulty): GeneratedPuzzle | null {
  const puzzle =
    target === 'easy'
      ? generateByRemoval(rng, { minClues: 34 + rng.int(7), maxLevel: 'easy' })
      : generateByRemoval(rng);
  // Every shipped puzzle must be solvable by logic alone, so expert puzzles that
  // would need trial and error are rejected.
  return puzzle.difficulty === target && puzzle.solvedByLogic ? puzzle : null;
}

/** Keeps generating until a puzzle of the target difficulty comes out. */
export function generatePuzzleOfDifficulty(rng: Rng, target: Difficulty, maxAttempts = 5000): GeneratedPuzzle {
  for (let i = 0; i < maxAttempts; i++) {
    const puzzle = generatePuzzle(rng, target);
    if (puzzle) return puzzle;
  }
  throw new Error(`Could not generate a ${target} puzzle in ${maxAttempts} attempts`);
}
