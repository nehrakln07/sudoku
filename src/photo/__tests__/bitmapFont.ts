/** A tiny 5x7 digit font used only to draw synthetic test photos. */
const ROWS: Record<number, string[]> = {
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['..##.', '.#...', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
};

export function bitmapMask(digit: number, scale: number, bold = false): { mask: Uint8Array; w: number; h: number } {
  const w = 5 * scale;
  const h = 7 * scale;
  const mask = new Uint8Array(w * h);
  ROWS[digit].forEach((line, y) => {
    [...line].forEach((ch, x) => {
      if (ch !== '#') return;
      for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) mask[(y * scale + dy) * w + x * scale + dx] = 1;
    });
  });
  if (bold) {
    const out = Uint8Array.from(mask);
    for (let y = 0; y < h; y++) for (let x = 0; x < w - 1; x++) if (mask[y * w + x]) out[y * w + x + 1] = 1;
    return { mask: out, w, h };
  }
  return { mask, w, h };
}
