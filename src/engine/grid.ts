/** Grid helpers. A grid is a Uint8Array(81) with digits 1-9 and 0 for empty. */

export const ROW_OF = new Uint8Array(81);
export const COL_OF = new Uint8Array(81);
export const BOX_OF = new Uint8Array(81);

for (let i = 0; i < 81; i++) {
  ROW_OF[i] = Math.floor(i / 9);
  COL_OF[i] = i % 9;
  BOX_OF[i] = Math.floor(ROW_OF[i] / 3) * 3 + Math.floor(COL_OF[i] / 3);
}

/** 27 units: indexes 0-8 rows, 9-17 columns, 18-26 boxes. */
export const UNITS: number[][] = [];
for (let r = 0; r < 9; r++) UNITS.push(Array.from({ length: 9 }, (_, c) => r * 9 + c));
for (let c = 0; c < 9; c++) UNITS.push(Array.from({ length: 9 }, (_, r) => r * 9 + c));
for (let b = 0; b < 9; b++) {
  const br = Math.floor(b / 3) * 3;
  const bc = (b % 3) * 3;
  const cells: number[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push((br + r) * 9 + bc + c);
  UNITS.push(cells);
}

export const ROW_UNIT = (cell: number): number => ROW_OF[cell];
export const COL_UNIT = (cell: number): number => 9 + COL_OF[cell];
export const BOX_UNIT = (cell: number): number => 18 + BOX_OF[cell];

const SEES_TABLE = new Uint8Array(81 * 81);
export const PEERS: number[][] = [];
for (let a = 0; a < 81; a++) {
  const list: number[] = [];
  for (let b = 0; b < 81; b++) {
    if (a !== b && (ROW_OF[a] === ROW_OF[b] || COL_OF[a] === COL_OF[b] || BOX_OF[a] === BOX_OF[b])) {
      list.push(b);
      SEES_TABLE[a * 81 + b] = 1;
    }
  }
  PEERS.push(list);
}

/** True when two different cells share a row, column or box. */
export function sees(a: number, b: number): boolean {
  return SEES_TABLE[a * 81 + b] === 1;
}

export const POPCOUNT = new Uint8Array(1024);
for (let i = 1; i < 1024; i++) POPCOUNT[i] = POPCOUNT[i >> 1] + (i & 1);

export const ALL_DIGITS_MASK = 0x3fe; // bits 1..9

export function parseGrid(text: string): Uint8Array {
  if (text.length !== 81) throw new Error(`Grid must have 81 characters, got ${text.length}`);
  const grid = new Uint8Array(81);
  for (let i = 0; i < 81; i++) {
    const ch = text[i];
    if (ch >= '1' && ch <= '9') grid[i] = ch.charCodeAt(0) - 48;
    else if (ch === '0' || ch === '.') grid[i] = 0;
    else throw new Error(`Invalid character "${ch}" at position ${i}`);
  }
  return grid;
}

export function formatGrid(grid: ArrayLike<number>): string {
  let out = '';
  for (let i = 0; i < 81; i++) out += String(grid[i]);
  return out;
}

/** True when two equal digits share a row, column or box. */
export function hasConflicts(grid: ArrayLike<number>): boolean {
  for (const unit of UNITS) {
    let seen = 0;
    for (const cell of unit) {
      const d = grid[cell];
      if (d === 0) continue;
      const bit = 1 << d;
      if (seen & bit) return true;
      seen |= bit;
    }
  }
  return false;
}

export function countGivens(grid: ArrayLike<number>): number {
  let n = 0;
  for (let i = 0; i < 81; i++) if (grid[i] !== 0) n++;
  return n;
}
