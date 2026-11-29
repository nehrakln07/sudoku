import { findBoxLineReduction, findPointingPair } from './techniques/intersections';
import { findSwordfish, findXWing } from './techniques/fish';
import { findHiddenSingle, findNakedSingle } from './techniques/singles';
import { findHiddenPair, findNakedPair, findNakedTriple } from './techniques/subsets';
import { findXYWing } from './techniques/xywing';
import {
  applyStep,
  createState,
  isComplete,
  isContradiction,
  type HumanState,
  type Step,
} from './state';
import { TECHNIQUE_LEVEL, TECHNIQUE_ORDER, difficultyRank, type Difficulty, type TechniqueId } from './types';

export type Finder = (state: HumanState) => Step | null;

export const FINDERS: Record<TechniqueId, Finder> = {
  'naked-single': findNakedSingle,
  'hidden-single': findHiddenSingle,
  'naked-pair': findNakedPair,
  'pointing-pair': findPointingPair,
  'box-line-reduction': findBoxLineReduction,
  'hidden-pair': findHiddenPair,
  'naked-triple': findNakedTriple,
  'x-wing': findXWing,
  'xy-wing': findXYWing,
  swordfish: findSwordfish,
};

/** Finds the simplest available step, optionally restricted to techniques up to a level. */
export function findNextStep(state: HumanState, maxLevel?: Difficulty): Step | null {
  for (const id of TECHNIQUE_ORDER) {
    if (maxLevel && difficultyRank(TECHNIQUE_LEVEL[id]) > difficultyRank(maxLevel)) continue;
    const step = FINDERS[id](state);
    if (step) return step;
  }
  return null;
}

export interface HumanSolveResult {
  solved: boolean;
  steps: Step[];
  state: HumanState;
}

/**
 * Solves like a person would: always applies the simplest technique that makes
 * progress. Stops when nothing applies (within `maxLevel` if given).
 */
export function solveHuman(grid: ArrayLike<number>, maxLevel?: Difficulty): HumanSolveResult {
  const state = createState(grid);
  const steps: Step[] = [];
  while (!isComplete(state) && !isContradiction(state)) {
    const step = findNextStep(state, maxLevel);
    if (!step) break;
    applyStep(state, step);
    steps.push(step);
  }
  return { solved: isComplete(state) && !isContradiction(state), steps, state };
}

export function hardestTechnique(steps: Step[]): TechniqueId | null {
  let best: TechniqueId | null = null;
  let bestIdx = -1;
  for (const s of steps) {
    const idx = TECHNIQUE_ORDER.indexOf(s.technique);
    if (idx > bestIdx) {
      bestIdx = idx;
      best = s.technique;
    }
  }
  return best;
}
