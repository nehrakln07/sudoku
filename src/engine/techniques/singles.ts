import { UNITS } from '../grid';
import { candidateDigits, popcount, type HumanState, type Step } from '../state';

export function findNakedSingle(state: HumanState): Step | null {
  for (let cell = 0; cell < 81; cell++) {
    if (state.cells[cell] === 0 && popcount(state.cand[cell]) === 1) {
      const digit = candidateDigits(state.cand[cell])[0];
      return {
        technique: 'naked-single',
        placements: [{ cell, digit }],
        eliminations: [],
        cells: [cell],
        digits: [digit],
      };
    }
  }
  return null;
}

export function findHiddenSingle(state: HumanState): Step | null {
  for (let u = 0; u < UNITS.length; u++) {
    const unit = UNITS[u];
    for (let digit = 1; digit <= 9; digit++) {
      const bit = 1 << digit;
      let found = -1;
      let n = 0;
      for (const cell of unit) {
        if (state.cells[cell] === 0 && state.cand[cell] & bit) {
          found = cell;
          n++;
          if (n > 1) break;
        }
      }
      if (n === 1) {
        return {
          technique: 'hidden-single',
          placements: [{ cell: found, digit }],
          eliminations: [],
          cells: [found],
          digits: [digit],
          unit: u,
        };
      }
    }
  }
  return null;
}
