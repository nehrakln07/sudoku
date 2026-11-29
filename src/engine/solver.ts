import { ALL_DIGITS_MASK, BOX_OF, COL_OF, POPCOUNT, ROW_OF } from './grid';
import type { Rng } from './rng';

export interface SearchResult {
  /** Number of solutions found, never more than the requested limit. */
  count: number;
  /** The first solution found, or null when there is none. */
  first: Uint8Array | null;
}

/**
 * Backtracking search with bitmask candidates and a "fewest candidates first"
 * cell choice. Stops as soon as `limit` solutions have been found.
 */
export function search(grid: ArrayLike<number>, limit: number, rng?: Rng): SearchResult {
  const cells = new Uint8Array(81);
  const rows = new Uint16Array(9);
  const cols = new Uint16Array(9);
  const boxes = new Uint16Array(9);

  for (let i = 0; i < 81; i++) {
    const d = grid[i];
    if (d === 0) continue;
    const bit = 1 << d;
    if (rows[ROW_OF[i]] & bit || cols[COL_OF[i]] & bit || boxes[BOX_OF[i]] & bit) {
      return { count: 0, first: null };
    }
    rows[ROW_OF[i]] |= bit;
    cols[COL_OF[i]] |= bit;
    boxes[BOX_OF[i]] |= bit;
    cells[i] = d;
  }

  let count = 0;
  let first: Uint8Array | null = null;

  const recurse = (): void => {
    let best = -1;
    let bestMask = 0;
    let bestCount = 10;
    for (let i = 0; i < 81; i++) {
      if (cells[i] !== 0) continue;
      const mask = ALL_DIGITS_MASK & ~(rows[ROW_OF[i]] | cols[COL_OF[i]] | boxes[BOX_OF[i]]);
      const n = POPCOUNT[mask];
      if (n < bestCount) {
        best = i;
        bestMask = mask;
        bestCount = n;
        if (n <= 1) break;
      }
    }
    if (best === -1) {
      count++;
      if (first === null) first = Uint8Array.from(cells);
      return;
    }
    if (bestCount === 0) return;

    const r = ROW_OF[best];
    const c = COL_OF[best];
    const b = BOX_OF[best];
    const digits: number[] = [];
    for (let m = bestMask; m; m &= m - 1) digits.push(31 - Math.clz32(m & -m));
    if (rng) rng.shuffle(digits);

    for (const d of digits) {
      const bit = 1 << d;
      cells[best] = d;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      recurse();
      rows[r] &= ~bit;
      cols[c] &= ~bit;
      boxes[b] &= ~bit;
      cells[best] = 0;
      if (count >= limit) return;
    }
  };

  recurse();
  return { count, first };
}

/** Counts solutions, stopping at `limit` (default 2, enough to prove uniqueness). */
export function countSolutions(grid: ArrayLike<number>, limit = 2): number {
  return search(grid, limit).count;
}

/** Returns one solution or null when the puzzle has none. */
export function solve(grid: ArrayLike<number>): Uint8Array | null {
  return search(grid, 1).first;
}

export function hasUniqueSolution(grid: ArrayLike<number>): boolean {
  return countSolutions(grid, 2) === 1;
}
