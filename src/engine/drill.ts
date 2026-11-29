import { UNITS } from './grid';
import { parseGrid } from './grid';
import { FINDERS, findNextStep } from './human';
import type { Rng } from './rng';
import { applyStep, createState, isComplete, isContradiction, type HumanState, type Placement, type Step } from './state';
import { hintFromStep, type TeachingHint } from './teach';
import { TECHNIQUE_ORDER, type Puzzle, type TechniqueId } from './types';

/**
 * A mid-solve position where one technique is the next required step.
 * Compact on purpose: these are shipped as JSON, 60 per technique.
 */
export interface Drill {
  /** Board, 81 digits, 0 = empty. */
  b: string;
  /** Candidates already ruled out by earlier steps, as cell * 10 + digit. */
  e: number[];
  /** Solution, 81 digits. */
  s: string;
}

const key = (cell: number, digit: number) => cell * 10 + digit;
const isSingle = (t: TechniqueId) => t === 'naked-single' || t === 'hidden-single';

function snapshot(state: HumanState): Drill & { cells: Uint8Array } {
  const basic = createState(state.cells);
  const e: number[] = [];
  for (let i = 0; i < 81; i++) {
    if (state.cells[i] !== 0) continue;
    for (let d = 1; d <= 9; d++) if (basic.cand[i] & (1 << d) && !(state.cand[i] & (1 << d))) e.push(key(i, d));
  }
  return { b: Array.from(state.cells).join(''), e, s: '', cells: state.cells };
}

/** Every position in one puzzle's solve where `technique` was the simplest step available. */
function occurrences(puzzle: Puzzle, technique: TechniqueId): Drill[] {
  const state = createState(parseGrid(puzzle.givens));
  const found: Drill[] = [];
  for (let guard = 0; guard < 700 && !isComplete(state) && !isContradiction(state); guard++) {
    const step = findNextStep(state);
    if (!step) break;
    if (step.technique === technique) {
      const { b, e } = snapshot(state);
      found.push({ b, e, s: puzzle.solution });
    }
    applyStep(state, step);
  }
  return found;
}

/**
 * Picks up to `count` distinct drill positions for a technique from a puzzle
 * library. One random occurrence per puzzle first, then more if needed.
 */
export function extractDrills(puzzles: Puzzle[], technique: TechniqueId, count: number, rng: Rng): Drill[] {
  const order = rng.shuffle(puzzles.map((_, i) => i));
  const seen = new Set<string>();
  const out: Drill[] = [];
  const pools: Drill[][] = [];
  for (const idx of order) {
    const p = puzzles[idx];
    if (p.hardest && TECHNIQUE_ORDER.indexOf(p.hardest) < TECHNIQUE_ORDER.indexOf(technique)) continue;
    const list = occurrences(p, technique);
    if (list.length === 0) continue;
    const pick = list.splice(rng.int(list.length), 1)[0];
    const id = pick.b + pick.e.join(',');
    if (!seen.has(id)) {
      seen.add(id);
      out.push(pick);
    }
    if (list.length > 0) pools.push(rng.shuffle(list));
    if (out.length >= count) return out;
  }
  for (const list of pools) {
    for (const extra of list.slice(0, 2)) {
      const id = extra.b + extra.e.join(',');
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(extra);
      if (out.length >= count) return out;
    }
  }
  return out;
}

export interface PreparedDrill {
  technique: TechniqueId;
  cells: Uint8Array;
  /** Candidates for every cell. */
  cand: Uint16Array;
  solution: Uint8Array;
  step: Step;
  hint: TeachingHint;
  /** Singles: every cell/digit that is a valid answer for this technique. */
  singles: Map<number, number> | null;
  /** Eliminations: every candidate this technique can remove, as cell * 10 + digit. */
  eliminations: Set<number> | null;
  /** Eliminations of the intended step, all of which must be removed to finish. */
  required: Placement[];
}

function allSingles(state: HumanState, technique: TechniqueId): Map<number, number> {
  const found = new Map<number, number>();
  if (technique === 'naked-single') {
    for (let i = 0; i < 81; i++) {
      if (state.cells[i] !== 0) continue;
      const mask = state.cand[i];
      if (mask !== 0 && (mask & (mask - 1)) === 0) found.set(i, 31 - Math.clz32(mask));
    }
    return found;
  }
  for (const unit of UNITS) {
    for (let d = 1; d <= 9; d++) {
      const spots = unit.filter((c) => state.cells[c] === 0 && state.cand[c] & (1 << d));
      if (spots.length === 1) found.set(spots[0], d);
    }
  }
  return found;
}

/** Rebuilds the state from a stored drill and works out what counts as a correct answer. */
export function prepareDrill(drill: Drill, technique: TechniqueId): PreparedDrill | null {
  const state = createState(parseGrid(drill.b));
  for (const code of drill.e) {
    const cell = Math.floor(code / 10);
    state.cand[cell] &= ~(1 << (code % 10));
  }
  const step = FINDERS[technique](state);
  if (!step) return null;
  const hint = hintFromStep(step, state);

  let singles: Map<number, number> | null = null;
  let eliminations: Set<number> | null = null;
  if (isSingle(technique)) {
    singles = allSingles(state, technique);
  } else {
    // Later steps of the same technique that do not depend on other techniques are fine too.
    eliminations = new Set<number>();
    const clone: HumanState = { cells: Uint8Array.from(state.cells), cand: Uint16Array.from(state.cand) };
    let next: Step | null = step;
    for (let i = 0; i < 12 && next; i++) {
      for (const e of next.eliminations) eliminations.add(key(e.cell, e.digit));
      applyStep(clone, next);
      next = FINDERS[technique](clone);
    }
  }
  return {
    technique,
    cells: state.cells,
    cand: state.cand,
    solution: parseGrid(drill.s),
    step,
    hint,
    singles,
    eliminations,
    required: step.eliminations,
  };
}

export const drillKey = key;
