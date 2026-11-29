import { popcount, type HumanState, type Placement, type Step } from '../state';
import type { TechniqueId } from '../types';

/**
 * Fish pattern (X-wing = 2, swordfish = 3). For one digit, `size` base lines
 * hold the digit only inside the same `size` cover lines, so the digit can be
 * removed from the rest of those cover lines.
 */
function findFish(state: HumanState, size: 2 | 3, technique: TechniqueId): Step | null {
  for (let digit = 1; digit <= 9; digit++) {
    const bit = 1 << digit;
    for (const byRows of [true, false]) {
      // positions[line] = bitmask of cover indexes where the digit is a candidate
      const positions: number[] = [];
      const eligible: number[] = [];
      for (let line = 0; line < 9; line++) {
        let mask = 0;
        for (let k = 0; k < 9; k++) {
          const cell = byRows ? line * 9 + k : k * 9 + line;
          if (state.cells[cell] === 0 && state.cand[cell] & bit) mask |= 1 << k;
        }
        positions.push(mask);
        const n = popcount(mask);
        if (n >= 2 && n <= size) eligible.push(line);
      }
      if (eligible.length < size) continue;

      const pick = (start: number, chosen: number[]): Step | null => {
        if (chosen.length === size) {
          let union = 0;
          for (const l of chosen) union |= positions[l];
          if (popcount(union) !== size) return null;
          const eliminations: Placement[] = [];
          for (let k = 0; k < 9; k++) {
            if (!(union & (1 << k))) continue;
            for (let line = 0; line < 9; line++) {
              if (chosen.includes(line)) continue;
              const cell = byRows ? line * 9 + k : k * 9 + line;
              if (state.cells[cell] === 0 && state.cand[cell] & bit) eliminations.push({ cell, digit });
            }
          }
          if (eliminations.length === 0) return null;
          const cells: number[] = [];
          for (const l of chosen) {
            for (let k = 0; k < 9; k++) {
              if (positions[l] & (1 << k)) cells.push(byRows ? l * 9 + k : k * 9 + l);
            }
          }
          return { technique, placements: [], eliminations, cells, digits: [digit] };
        }
        for (let i = start; i < eligible.length; i++) {
          const found = pick(i + 1, [...chosen, eligible[i]]);
          if (found) return found;
        }
        return null;
      };

      const step = pick(0, []);
      if (step) return step;
    }
  }
  return null;
}

export const findXWing = (state: HumanState): Step | null => findFish(state, 2, 'x-wing');
export const findSwordfish = (state: HumanState): Step | null => findFish(state, 3, 'swordfish');
