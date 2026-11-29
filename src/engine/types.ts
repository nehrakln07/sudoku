export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

/** Puzzles stored per difficulty and how many go into one downloadable chunk. */
export const PUZZLES_PER_DIFFICULTY = 2000;
export const CHUNK_SIZE = 100;
export const CHUNK_COUNT = PUZZLES_PER_DIFFICULTY / CHUNK_SIZE;

export interface Puzzle {
  id: string;
  /** 81 characters, `0` marks an empty cell. */
  givens: string;
  /** 81 characters, the unique solution. */
  solution: string;
  difficulty: Difficulty;
  /** Hardest technique the puzzle requires. Absent on imported puzzles that are not rated. */
  hardest?: TechniqueId | null;
}

export type TechniqueId =
  | 'naked-single'
  | 'hidden-single'
  | 'naked-pair'
  | 'pointing-pair'
  | 'box-line-reduction'
  | 'hidden-pair'
  | 'naked-triple'
  | 'x-wing'
  | 'xy-wing'
  | 'swordfish';

/** Techniques in the order the human-style solver tries them (simplest first). */
export const TECHNIQUE_ORDER: readonly TechniqueId[] = [
  'naked-single',
  'hidden-single',
  'naked-pair',
  'pointing-pair',
  'box-line-reduction',
  'hidden-pair',
  'naked-triple',
  'x-wing',
  'xy-wing',
  'swordfish',
];

export const TECHNIQUE_LEVEL: Record<TechniqueId, Difficulty> = {
  'naked-single': 'easy',
  'hidden-single': 'easy',
  'naked-pair': 'medium',
  'pointing-pair': 'medium',
  'box-line-reduction': 'medium',
  'hidden-pair': 'hard',
  'naked-triple': 'hard',
  'x-wing': 'hard',
  'xy-wing': 'expert',
  swordfish: 'expert',
};

export function difficultyRank(d: Difficulty): number {
  return DIFFICULTIES.indexOf(d);
}

export function puzzleId(difficulty: Difficulty, index: number): string {
  return `${difficulty}-${String(index).padStart(4, '0')}`;
}
