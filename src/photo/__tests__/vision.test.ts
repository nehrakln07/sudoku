import { describe, expect, it } from 'vitest';
import { glyphVector, homography, matchGlyph, readGrid, toGray, warp, NoGridError, type Glyph, type Gray, type Point } from '../vision';
import { bitmapMask } from './bitmapFont';

const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

function templates(): Glyph[] {
  const out: Glyph[] = [];
  for (let d = 1; d <= 9; d++) {
    for (const scale of [3, 5]) {
      const { mask, w, h } = bitmapMask(d, scale);
      out.push({ digit: d, vec: glyphVector(mask, w, h)! });
    }
  }
  return out;
}

/** A clean 600x600 page with a 9x9 grid and the given digits. */
function drawPage(givens: string, bold = false): Gray {
  const W = 600;
  const data = new Uint8Array(W * W).fill(235);
  const left = 75;
  const top = 75;
  const cell = 50;
  const set = (x: number, y: number, v: number) => {
    if (x >= 0 && y >= 0 && x < W && y < W) data[y * W + x] = v;
  };
  for (let i = 0; i <= 9; i++) {
    const thick = i % 3 === 0 ? 3 : 1;
    for (let t = 0; t < thick; t++) {
      for (let k = 0; k <= 9 * cell; k++) {
        set(left + i * cell + t - 1, top + k, 20);
        set(left + k, top + i * cell + t - 1, 20);
      }
    }
  }
  for (let i = 0; i < 81; i++) {
    const d = Number(givens[i]);
    if (!d) continue;
    const { mask, w, h } = bitmapMask(d, 4, bold);
    const ox = left + (i % 9) * cell + Math.round((cell - w) / 2);
    const oy = top + Math.floor(i / 9) * cell + Math.round((cell - h) / 2);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x]) set(ox + x, oy + y, 25);
  }
  return { w: W, h: W, data };
}

/** Views the page through a made-up camera: rotated, squeezed, and slightly noisy. */
function photo(page: Gray, quad: Point[], noise = 0): Gray {
  const out = warp(page, quad as [Point, Point, Point, Point], 640);
  let seed = 7;
  for (let i = 0; i < out.data.length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = ((seed / 4294967296) - 0.5) * noise;
    out.data[i] = Math.max(0, Math.min(255, out.data[i] + n));
  }
  return out;
}

const accuracy = (cells: { digit: number }[], givens: string) => cells.filter((c, i) => c.digit === Number(givens[i])).length / 81;

describe('geometry', () => {
  it('maps points exactly with a homography', () => {
    const from = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }];
    const to = [{ x: 5, y: 5 }, { x: 25, y: 8 }, { x: 22, y: 30 }, { x: 2, y: 24 }];
    const H = homography(from, to);
    from.forEach((p, i) => {
      const d = H[6] * p.x + H[7] * p.y + 1;
      expect((H[0] * p.x + H[1] * p.y + H[2]) / d).toBeCloseTo(to[i].x, 6);
      expect((H[3] * p.x + H[4] * p.y + H[5]) / d).toBeCloseTo(to[i].y, 6);
    });
  });

  it('shrinks large photos and converts to gray', () => {
    const rgba = new Uint8ClampedArray(2000 * 1000 * 4).fill(200);
    const gray = toGray(rgba, 2000, 1000, 500);
    expect(Math.max(gray.w, gray.h)).toBe(500);
    expect(gray.data[0]).toBe(200);
  });
});

describe('reading a photographed puzzle', () => {
  const t = templates();
  const page = drawPage(GIVENS);

  it('reads a straight-on picture perfectly', () => {
    const straight = photo(page, [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 600, y: 600 }, { x: 0, y: 600 }]);
    const reading = readGrid(straight, t);
    expect(accuracy(reading.cells, GIVENS)).toBe(1);
  });

  it('copes with perspective, rotation and noise', () => {
    // Corners of the camera view, in page coordinates: tilted and trapezoidal.
    const view = photo(page, [{ x: 20, y: 40 }, { x: 560, y: -10 }, { x: 600, y: 590 }, { x: -30, y: 620 }], 40);
    const reading = readGrid(view, t);
    expect(accuracy(reading.cells, GIVENS)).toBeGreaterThanOrEqual(0.96);
  });

  it('tolerates heavier strokes than the templates were made from', () => {
    const bold = drawPage(GIVENS, true);
    const reading = readGrid(photo(bold, [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 600, y: 600 }, { x: 0, y: 600 }], 20), t);
    expect(accuracy(reading.cells, GIVENS)).toBeGreaterThanOrEqual(0.95);
  });

  it('marks cells it is unsure about instead of guessing silently', () => {
    const fuzzy = drawPage(GIVENS);
    // Wipe the lower half of one digit so it becomes ambiguous.
    for (let y = 225; y < 250; y++) for (let x = 75 + 4 * 50; x < 75 + 5 * 50; x++) fuzzy.data[y * 600 + x] = 235;
    const reading = readGrid(photo(fuzzy, [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 600, y: 600 }, { x: 0, y: 600 }]), t);
    const wrongCells = reading.cells.filter((c, i) => c.digit !== Number(GIVENS[i]));
    for (const c of wrongCells) expect(c.needsCheck).toBe(true);
  });

  it('keeps empty cells empty and never reports a digit for blank cells', () => {
    const reading = readGrid(photo(drawPage('0'.repeat(80) + '5'), [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 600, y: 600 }, { x: 0, y: 600 }]), t);
    expect(reading.cells.filter((c) => c.digit !== 0).length).toBe(1);
    expect(reading.cells[80].digit).toBe(5);
  });

  it('reports no grid for a blank page or a tiny drawing', () => {
    const blank: Gray = { w: 400, h: 400, data: new Uint8Array(400 * 400).fill(240) };
    expect(() => readGrid(blank, t)).toThrow(NoGridError);
    const tiny = { w: 400, h: 400, data: new Uint8Array(400 * 400).fill(240) };
    for (let i = 0; i < 40; i++) tiny.data[100 * 400 + 100 + i] = 10;
    expect(() => readGrid(tiny, t)).toThrow(NoGridError);
  });

  it('matches glyphs by shape', () => {
    const { mask, w, h } = bitmapMask(7, 6);
    const match = matchGlyph(glyphVector(mask, w, h)!, t);
    expect(match.digit).toBe(7);
    expect(match.score).toBeGreaterThan(0.9);
  });
});
