import { stepFacts, regionCells, type Region, type StepFacts } from './explain';
import { findNextStep } from './human';
import { BOX_OF, POPCOUNT } from './grid';
import { applyStep, createState, type HumanState, type Placement, type Step } from './state';
import type { TechniqueId } from './types';

export type HintKind = 'step' | 'mistake' | 'advanced';

/** A hint with three levels of detail. The UI reveals them one at a time. */
export interface TeachingHint {
  kind: HintKind;
  technique: TechniqueId | 'advanced' | null;
  /** The cell the hint is mainly about. */
  cell: number;
  /** Where to look (stage 1). */
  region: Region;
  /** The deduction itself (stage 3). Null for mistakes and advanced hints. */
  facts: StepFacts | null;
  /** Fill that applying the hint performs. Null for elimination-only steps. */
  placement: Placement | null;
  /** Candidate masks of the cells the hint talks about. */
  cand: Record<number, number>;
  /** Everything stage 3 should colour. */
  cells: number[];
}

/**
 * Candidates as the player can know them: what the board allows, minus the
 * eliminations the player has already made (never the true digit).
 */
export function buildState(
  cells: ArrayLike<number>,
  solution: ArrayLike<number>,
  eliminated?: ArrayLike<number>,
): HumanState {
  const base = new Uint8Array(81);
  for (let i = 0; i < 81; i++) base[i] = cells[i] === solution[i] ? cells[i] : 0;
  const state = createState(base);
  if (eliminated) {
    for (let i = 0; i < 81; i++) {
      if (state.cells[i] !== 0) continue;
      const removable = eliminated[i] & ~(1 << solution[i]);
      state.cand[i] &= ~removable;
    }
  }
  return state;
}

/** Wraps a solver step as a teaching hint (used by hints and by the technique trainer). */
export function hintFromStep(step: Step, state: HumanState): TeachingHint {
  const facts = stepFacts(step);
  const involved = new Set<number>([...step.cells, ...step.eliminations.map((e) => e.cell)]);
  if (facts.placement) involved.add(facts.placement.cell);
  const cand: Record<number, number> = {};
  for (const c of involved) cand[c] = state.cand[c];
  const first = facts.placement?.cell ?? step.eliminations[0]?.cell ?? step.cells[0];
  return {
    kind: 'step',
    technique: step.technique,
    cell: first,
    region: facts.region,
    facts,
    placement: facts.placement,
    cand,
    cells: [...involved],
  };
}

/**
 * The next logical step for the board as it stands: a mistake to fix first,
 * otherwise the simplest technique that makes progress.
 */
export function teachingHint(
  cells: ArrayLike<number>,
  solution: ArrayLike<number>,
  eliminated?: ArrayLike<number>,
): TeachingHint | null {
  for (let i = 0; i < 81; i++) {
    if (cells[i] !== 0 && cells[i] !== solution[i]) {
      return {
        kind: 'mistake',
        technique: null,
        cell: i,
        region: { kind: 'box', indices: [BOX_OF[i]] },
        facts: null,
        placement: { cell: i, digit: 0 },
        cand: {},
        cells: [i],
      };
    }
  }
  if (cells.length === 81 && Array.from(cells).every((d, i) => d === solution[i])) return null;

  const state = buildState(cells, solution, eliminated);
  const step = findNextStep(state);
  if (step) {
    const hint = hintFromStep(step, state);
    // Guard: a sound state never contradicts the solution.
    if (!hint.placement || solution[hint.placement.cell] === hint.placement.digit) return hint;
  }

  let best = -1;
  let bestCount = 10;
  for (let i = 0; i < 81; i++) {
    if (state.cells[i] !== 0) continue;
    const n = POPCOUNT[state.cand[i]] || 9;
    if (n < bestCount) {
      best = i;
      bestCount = n;
    }
  }
  return {
    kind: 'advanced',
    technique: 'advanced',
    cell: best,
    region: { kind: 'box', indices: [BOX_OF[best]] },
    facts: null,
    placement: { cell: best, digit: solution[best] },
    cand: { [best]: state.cand[best] },
    cells: [best],
  };
}

/** Basic candidates of every empty cell, minus eliminations (for auto-notes and drills). */
export function candidateMasks(cells: ArrayLike<number>, eliminated?: ArrayLike<number>): Uint16Array {
  const state = createState(cells);
  if (eliminated) for (let i = 0; i < 81; i++) if (state.cells[i] === 0) state.cand[i] &= ~eliminated[i];
  return state.cand;
}

/**
 * Which technique would have found the digit for `cell`? Runs the human solver
 * from the given position (wrong entries ignored) until that cell is placed.
 * Returns null when the cell is already filled correctly or the solver stalls.
 */
export function techniqueForCell(
  cells: ArrayLike<number>,
  solution: ArrayLike<number>,
  cell: number,
): TechniqueId | 'advanced' | null {
  const base = new Uint8Array(81);
  for (let i = 0; i < 81; i++) base[i] = cells[i] === solution[i] ? cells[i] : 0;
  if (base[cell] !== 0) return null;
  const state = createState(base);
  const eliminationSteps: Step[] = [];
  for (let guard = 0; guard < 600; guard++) {
    const step = findNextStep(state);
    if (!step) return 'advanced';
    const placed = step.placements.find((p) => p.cell === cell);
    if (placed) {
      const cause = [...eliminationSteps]
        .reverse()
        .find((s) => s.eliminations.some((e) => e.cell === cell || (e.digit === placed.digit && step.unit !== undefined)));
      return (cause ?? step).technique;
    }
    applyStep(state, step);
    if (step.eliminations.length > 0) eliminationSteps.push(step);
  }
  return 'advanced';
}

export { regionCells };
