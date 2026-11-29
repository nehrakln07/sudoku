import type { Rng } from './rng';

/** Small boards for the kids' mode. 4x4 has 2x2 boxes, 6x6 has boxes two rows tall and three wide. */
export interface SmallSpec {
  size: 4 | 6;
  boxRows: number;
  boxCols: number;
}

export const SMALL_SPECS: Record<4 | 6, SmallSpec> = {
  4: { size: 4, boxRows: 2, boxCols: 2 },
  6: { size: 6, boxRows: 2, boxCols: 3 },
};

export interface SmallPuzzle {
  /** size*size characters, 0 = empty. */
  givens: string;
  solution: string;
}

const peerCache = new Map<number, number[][]>();

export function smallPeers(spec: SmallSpec): number[][] {
  const cached = peerCache.get(spec.size);
  if (cached) return cached;
  const n = spec.size;
  const peers: number[][] = [];
  for (let a = 0; a < n * n; a++) {
    const list: number[] = [];
    const ra = Math.floor(a / n);
    const ca = a % n;
    for (let b = 0; b < n * n; b++) {
      if (a === b) continue;
      const rb = Math.floor(b / n);
      const cb = b % n;
      const sameBox = Math.floor(ra / spec.boxRows) === Math.floor(rb / spec.boxRows) && Math.floor(ca / spec.boxCols) === Math.floor(cb / spec.boxCols);
      if (ra === rb || ca === cb || sameBox) list.push(b);
    }
    peers.push(list);
  }
  peerCache.set(spec.size, peers);
  return peers;
}

/** Which kind of rule a digit breaks in a cell, if any. Used for friendly feedback. */
export function conflictKind(spec: SmallSpec, grid: ArrayLike<number>, cell: number, digit: number): 'row' | 'col' | 'box' | null {
  const n = spec.size;
  const row = Math.floor(cell / n);
  const col = cell % n;
  for (const p of smallPeers(spec)[cell]) {
    if (grid[p] !== digit) continue;
    if (Math.floor(p / n) === row) return 'row';
    if (p % n === col) return 'col';
    return 'box';
  }
  return null;
}

export function candidates(spec: SmallSpec, grid: ArrayLike<number>, cell: number): number[] {
  const used = new Set<number>();
  for (const p of smallPeers(spec)[cell]) if (grid[p]) used.add(grid[p]);
  const out: number[] = [];
  for (let d = 1; d <= spec.size; d++) if (!used.has(d)) out.push(d);
  return out;
}

function search(spec: SmallSpec, grid: number[], limit: number, rng?: Rng): { count: number; first: number[] | null } {
  let count = 0;
  let first: number[] | null = null;
  const recurse = () => {
    let best = -1;
    let options: number[] = [];
    for (let i = 0; i < grid.length; i++) {
      if (grid[i]) continue;
      const c = candidates(spec, grid, i);
      if (best === -1 || c.length < options.length) {
        best = i;
        options = c;
        if (c.length <= 1) break;
      }
    }
    if (best === -1) {
      count++;
      first ??= [...grid];
      return;
    }
    if (rng) rng.shuffle(options);
    for (const d of options) {
      grid[best] = d;
      recurse();
      grid[best] = 0;
      if (count >= limit) return;
    }
  };
  recurse();
  return { count, first };
}

export function countSmall(spec: SmallSpec, grid: ArrayLike<number>, limit = 2): number {
  return search(spec, Array.from(grid), limit).count;
}

export function solveSmall(spec: SmallSpec, grid: ArrayLike<number>): number[] | null {
  return search(spec, Array.from(grid), 1).first;
}

/** True when naked and hidden singles alone finish the puzzle, so a child never has to guess. */
export function solvableBySingles(spec: SmallSpec, grid: ArrayLike<number>): boolean {
  const n = spec.size;
  const cells = Array.from(grid);
  const units: number[][] = [];
  for (let r = 0; r < n; r++) units.push(Array.from({ length: n }, (_, c) => r * n + c));
  for (let c = 0; c < n; c++) units.push(Array.from({ length: n }, (_, r) => r * n + c));
  for (let br = 0; br < n; br += spec.boxRows) {
    for (let bc = 0; bc < n; bc += spec.boxCols) {
      const unit: number[] = [];
      for (let r = 0; r < spec.boxRows; r++) for (let c = 0; c < spec.boxCols; c++) unit.push((br + r) * n + bc + c);
      units.push(unit);
    }
  }
  for (let guard = 0; guard < n * n * 2; guard++) {
    let progress = false;
    for (let i = 0; i < cells.length && !progress; i++) {
      if (cells[i]) continue;
      const c = candidates(spec, cells, i);
      if (c.length === 1) {
        cells[i] = c[0];
        progress = true;
      }
    }
    for (const unit of units) {
      if (progress) break;
      for (let d = 1; d <= n && !progress; d++) {
        if (unit.some((i) => cells[i] === d)) continue;
        const spots = unit.filter((i) => !cells[i] && candidates(spec, cells, i).includes(d));
        if (spots.length === 1) {
          cells[spots[0]] = d;
          progress = true;
        }
      }
    }
    if (cells.every(Boolean)) return true;
    if (!progress) return false;
  }
  return cells.every(Boolean);
}

/** A kids' puzzle: unique, solvable by singles, with a friendly number of clues. */
export function generateSmall(spec: SmallSpec, rng: Rng, minClues: number): SmallPuzzle {
  for (let attempt = 0; attempt < 200; attempt++) {
    const full = search(spec, new Array(spec.size * spec.size).fill(0), 1, rng).first!;
    const grid = [...full];
    let clues = grid.length;
    for (const cell of rng.shuffle(Array.from({ length: grid.length }, (_, i) => i))) {
      if (clues <= minClues) break;
      const keep = grid[cell];
      grid[cell] = 0;
      if (countSmall(spec, grid, 2) === 1 && solvableBySingles(spec, grid)) clues--;
      else grid[cell] = keep;
    }
    if (clues <= minClues + 2) return { givens: grid.join(''), solution: full.join('') };
  }
  throw new Error('Could not generate a kids puzzle');
}
