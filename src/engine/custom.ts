import { formatGrid, hasConflicts } from './grid';
import { ratePuzzle } from './rater';
import { countSolutions, solve } from './solver';
import { hashString } from './rng';
import type { Puzzle } from './types';

export type CustomResult =
  | { status: 'ok'; puzzle: Puzzle; solvedByLogic: boolean }
  | { status: 'format' | 'conflict' | 'none' | 'multiple' };

/** Pulls 81 cells out of pasted text. Accepts 1-9, and 0 or . for blanks; whitespace is ignored. */
export function normalizeGivens(text: string): string | null {
  const clean = text.replace(/\s+/g, '').replace(/[._\-*]/g, '0');
  return /^[0-9]{81}$/.test(clean) ? clean : null;
}

/**
 * Validates an imported puzzle (exactly one solution), rates it by the
 * techniques it needs, and returns it ready to play.
 */
export function analyseCustom(text: string): CustomResult {
  const givens = normalizeGivens(text);
  if (!givens) return { status: 'format' };
  const grid = Uint8Array.from(givens, (ch) => Number(ch));
  if (hasConflicts(grid)) return { status: 'conflict' };
  const count = countSolutions(grid, 2);
  if (count === 0) return { status: 'none' };
  if (count > 1) return { status: 'multiple' };
  const solution = solve(grid)!;
  const rating = ratePuzzle(grid);
  return {
    status: 'ok',
    solvedByLogic: rating.solvedByLogic,
    puzzle: {
      id: `custom-${hashString(givens).toString(36)}`,
      givens,
      solution: formatGrid(solution),
      difficulty: rating.difficulty,
      hardest: rating.hardest,
    },
  };
}
