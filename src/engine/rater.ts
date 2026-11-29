import { hardestTechnique, solveHuman } from './human';
import { TECHNIQUE_LEVEL, difficultyRank, type Difficulty, type TechniqueId } from './types';

export interface Rating {
  difficulty: Difficulty;
  /** Hardest technique that was needed, null for a grid with nothing to solve. */
  hardest: TechniqueId | null;
  /** False when the human-style solver got stuck (rated expert). */
  solvedByLogic: boolean;
  /** How many times each technique was applied. */
  counts: Partial<Record<TechniqueId, number>>;
}

/**
 * Rates a puzzle by the hardest technique the human-style solver needs, not by
 * the number of clues. Puzzles the solver cannot finish are expert.
 */
export function ratePuzzle(grid: ArrayLike<number>): Rating {
  const { solved, steps } = solveHuman(grid);
  const counts: Partial<Record<TechniqueId, number>> = {};
  for (const s of steps) counts[s.technique] = (counts[s.technique] ?? 0) + 1;
  const hardest = hardestTechnique(steps);
  const difficulty: Difficulty = !solved ? 'expert' : hardest ? TECHNIQUE_LEVEL[hardest] : 'easy';
  return { difficulty, hardest, solvedByLogic: solved, counts };
}

/** True when techniques up to `level` are enough to finish the puzzle. */
export function solvableWithin(grid: ArrayLike<number>, level: Difficulty): boolean {
  return solveHuman(grid, level).solved;
}

export function isAtMost(rating: Rating, level: Difficulty): boolean {
  return difficultyRank(rating.difficulty) <= difficultyRank(level);
}
