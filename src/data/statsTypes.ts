import type { Step } from '../engine/state';
import type { Difficulty, TechniqueId } from '../engine/types';

export interface LevelCount {
  /** Puzzles at this level whose solution path uses the technique at least once. */
  usedIn: number;
  /** Puzzles at this level where the technique is the hardest one needed. */
  hardestIn: number;
}
export interface WorkedExample {
  puzzleId: string;
  /** 81 digits, 0 = empty, at the moment the step applies. */
  board: string;
  /** Candidate bitmasks (bit d = digit d) for the cells the step talks about. */
  cand: Record<number, number>;
  step: Pick<Step, 'placements' | 'eliminations' | 'cells' | 'digits' | 'unit'>;
}
export interface TechniqueStats {
  generatedFrom: { puzzles: number; perLevel: Record<Difficulty, number> };
  fingerprint: string;
  /** Puzzles the human-style solver finishes with no guessing. */
  solvedByLogic: number;
  /** Digits given at the start, per level. */
  givens: Record<Difficulty, { min: number; max: number }>;
  techniques: Record<TechniqueId, { byLevel: Record<Difficulty, LevelCount>; usedTotal: number }>;
  examples: Record<TechniqueId, WorkedExample>;
}

