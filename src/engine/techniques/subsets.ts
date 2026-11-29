import { UNITS } from '../grid';
import { candidateDigits, popcount, type HumanState, type Placement, type Step } from '../state';
import type { TechniqueId } from '../types';

function combinations<T>(items: T[], size: number, visit: (combo: T[]) => boolean): boolean {
  const combo: T[] = [];
  const walk = (start: number): boolean => {
    if (combo.length === size) return visit(combo);
    for (let i = start; i < items.length; i++) {
      combo.push(items[i]);
      if (walk(i + 1)) return true;
      combo.pop();
    }
    return false;
  };
  return walk(0);
}

/** Naked subset of the given size: n cells in a unit holding only n digits between them. */
function findNakedSubset(state: HumanState, size: 2 | 3, technique: TechniqueId): Step | null {
  for (let u = 0; u < UNITS.length; u++) {
    const unit = UNITS[u];
    const pool = unit.filter((c) => {
      if (state.cells[c] !== 0) return false;
      const n = popcount(state.cand[c]);
      return n >= 2 && n <= size;
    });
    if (pool.length < size) continue;
    const found: { step: Step | null } = { step: null };
    combinations(pool, size, (combo) => {
      let union = 0;
      for (const c of combo) union |= state.cand[c];
      if (popcount(union) !== size) return false;
      const eliminations: Placement[] = [];
      for (const c of unit) {
        if (combo.includes(c) || state.cells[c] !== 0) continue;
        const hit = state.cand[c] & union;
        if (hit) for (const digit of candidateDigits(hit)) eliminations.push({ cell: c, digit });
      }
      if (eliminations.length === 0) return false;
      found.step = {
        technique,
        placements: [],
        eliminations,
        cells: [...combo],
        digits: candidateDigits(union),
        unit: u,
      };
      return true;
    });
    if (found.step) return found.step;
  }
  return null;
}

export const findNakedPair = (state: HumanState): Step | null => findNakedSubset(state, 2, 'naked-pair');
export const findNakedTriple = (state: HumanState): Step | null => findNakedSubset(state, 3, 'naked-triple');

/** Hidden pair: two digits that fit in only the same two cells of a unit. */
export function findHiddenPair(state: HumanState): Step | null {
  for (let u = 0; u < UNITS.length; u++) {
    const unit = UNITS[u];
    const positions: number[] = new Array(10).fill(0);
    for (let d = 1; d <= 9; d++) {
      let mask = 0;
      unit.forEach((cell, idx) => {
        if (state.cells[cell] === 0 && state.cand[cell] & (1 << d)) mask |= 1 << idx;
      });
      positions[d] = mask;
    }
    for (let a = 1; a <= 8; a++) {
      if (popcount(positions[a]) !== 2) continue;
      for (let b = a + 1; b <= 9; b++) {
        if (positions[b] !== positions[a]) continue;
        const pairCells = unit.filter((_, idx) => positions[a] & (1 << idx));
        const keep = (1 << a) | (1 << b);
        const eliminations: Placement[] = [];
        for (const c of pairCells) {
          const extra = state.cand[c] & ~keep;
          if (extra) for (const digit of candidateDigits(extra)) eliminations.push({ cell: c, digit });
        }
        if (eliminations.length > 0) {
          return {
            technique: 'hidden-pair',
            placements: [],
            eliminations,
            cells: pairCells,
            digits: [a, b],
            unit: u,
          };
        }
      }
    }
  }
  return null;
}
