/** Number of cells still empty (0) in a parsed grid. */
export function countEmptyCells(grid: ArrayLike<number>): number {
  let empty = 0;
  for (let i = 0; i < 81; i++) if (grid[i] === 0) empty++;
  return empty;
}
