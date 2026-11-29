import { BOX_OF, COL_OF, ROW_OF, UNITS } from '../grid';
import type { HumanState, Placement, Step } from '../state';

function cellsWithDigit(state: HumanState, cells: number[], digit: number): number[] {
  const bit = 1 << digit;
  return cells.filter((c) => state.cells[c] === 0 && state.cand[c] & bit);
}

/** Pointing pair/triple: a digit confined to one row or column inside a box. */
export function findPointingPair(state: HumanState): Step | null {
  for (let b = 0; b < 9; b++) {
    const boxUnit = 18 + b;
    for (let digit = 1; digit <= 9; digit++) {
      const hits = cellsWithDigit(state, UNITS[boxUnit], digit);
      if (hits.length < 2) continue;
      const lines: Array<{ line: number; unit: number }> = [];
      if (hits.every((c) => ROW_OF[c] === ROW_OF[hits[0]])) lines.push({ line: ROW_OF[hits[0]], unit: ROW_OF[hits[0]] });
      if (hits.every((c) => COL_OF[c] === COL_OF[hits[0]])) lines.push({ line: COL_OF[hits[0]], unit: 9 + COL_OF[hits[0]] });
      for (const { unit } of lines) {
        const eliminations: Placement[] = cellsWithDigit(state, UNITS[unit], digit)
          .filter((c) => BOX_OF[c] !== b)
          .map((cell) => ({ cell, digit }));
        if (eliminations.length > 0) {
          return { technique: 'pointing-pair', placements: [], eliminations, cells: hits, digits: [digit], unit };
        }
      }
    }
  }
  return null;
}

/** Box-line reduction: a digit in a row or column confined to one box. */
export function findBoxLineReduction(state: HumanState): Step | null {
  for (let u = 0; u < 18; u++) {
    for (let digit = 1; digit <= 9; digit++) {
      const hits = cellsWithDigit(state, UNITS[u], digit);
      if (hits.length < 2) continue;
      if (!hits.every((c) => BOX_OF[c] === BOX_OF[hits[0]])) continue;
      const box = BOX_OF[hits[0]];
      const eliminations: Placement[] = cellsWithDigit(state, UNITS[18 + box], digit)
        .filter((c) => !hits.includes(c))
        .map((cell) => ({ cell, digit }));
      if (eliminations.length > 0) {
        return { technique: 'box-line-reduction', placements: [], eliminations, cells: hits, digits: [digit], unit: u };
      }
    }
  }
  return null;
}
