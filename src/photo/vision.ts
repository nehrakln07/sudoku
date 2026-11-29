/**
 * Reads a photographed Sudoku grid entirely in the browser: finds the grid,
 * straightens it, and recognises each printed digit by template matching.
 * Pure functions on grayscale arrays, so they can be tested without a canvas.
 */

export interface Gray {
  w: number;
  h: number;
  data: Uint8Array;
}

export interface Point {
  x: number;
  y: number;
}

export interface Glyph {
  digit: number;
  /** 16x16 coverage values, centred and normalised. */
  vec: Float32Array;
}

export interface CellReading {
  /** 0 for an empty cell. */
  digit: number;
  /** 0 to 1. Empty cells report 1 when they are clearly blank. */
  confidence: number;
  needsCheck: boolean;
}

export interface GridReading {
  cells: CellReading[];
  /** The straightened grid, for showing the player what was detected. */
  warped: Gray;
  corners: [Point, Point, Point, Point];
}

export class NoGridError extends Error {
  constructor() {
    super('no grid found');
  }
}

const GLYPH = 16;
const CELL = 36;

/** Converts RGBA pixels to gray, shrinking so the longest side is at most `maxSide`. */
export function toGray(rgba: Uint8ClampedArray | Uint8Array, width: number, height: number, maxSide = 720): Gray {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const data = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.floor(y / scale);
    const y1 = Math.max(y0 + 1, Math.min(height, Math.floor((y + 1) / scale)));
    for (let x = 0; x < w; x++) {
      const x0 = Math.floor(x / scale);
      const x1 = Math.max(x0 + 1, Math.min(width, Math.floor((x + 1) / scale)));
      let sum = 0;
      let n = 0;
      for (let yy = y0; yy < y1; yy++) {
        for (let xx = x0; xx < x1; xx++) {
          const i = (yy * width + xx) * 4;
          sum += 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2];
          n++;
        }
      }
      data[y * w + x] = Math.round(sum / n);
    }
  }
  return { w, h, data };
}

/** Light box blur, so sensor noise does not turn into speckles. */
export function blur(gray: Gray, radius = 1): Gray {
  const { w, h, data } = gray;
  const out = new Uint8Array(data.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0;
      let n = 0;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < w && yy < h) {
            sum += data[yy * w + xx];
            n++;
          }
        }
      }
      out[y * w + x] = sum / n;
    }
  }
  return { w, h, data: out };
}

/** Adaptive threshold: a pixel is ink when it is clearly darker than its neighbourhood. */
export function binarize(input: Gray, radius: number, offset = 12): Uint8Array {
  const gray = blur(input, 1);
  const { w, h, data } = gray;
  const stride = w + 1;
  const integral = new Float64Array(stride * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) {
      row += data[y * w + x];
      integral[(y + 1) * stride + x + 1] = integral[y * stride + x + 1] + row;
    }
  }
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h, y + radius + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w, x + radius + 1);
      const sum = integral[y1 * stride + x1] - integral[y0 * stride + x1] - integral[y1 * stride + x0] + integral[y0 * stride + x0];
      const mean = sum / ((x1 - x0) * (y1 - y0));
      out[y * w + x] = data[y * w + x] < mean - offset ? 1 : 0;
    }
  }
  return out;
}

function dilate(bin: Uint8Array, w: number, h: number): Uint8Array {
  const out = new Uint8Array(bin.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!bin[y * w + x]) continue;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < w && yy < h) out[yy * w + xx] = 1;
        }
      }
    }
  }
  return out;
}

export interface Component {
  count: number;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  /** Pixel indexes, only filled when requested. */
  pixels: number[];
  tl: Point;
  tr: Point;
  br: Point;
  bl: Point;
}

/** Connected components (4-neighbour). Calls `visit` for each one. */
export function components(bin: Uint8Array, w: number, h: number, collect: boolean, visit: (c: Component) => void): void {
  const seen = new Uint8Array(bin.length);
  const stack: number[] = [];
  for (let start = 0; start < bin.length; start++) {
    if (!bin[start] || seen[start]) continue;
    const c: Component = {
      count: 0,
      minX: w,
      minY: h,
      maxX: 0,
      maxY: 0,
      pixels: [],
      tl: { x: 0, y: 0 },
      tr: { x: 0, y: 0 },
      br: { x: 0, y: 0 },
      bl: { x: 0, y: 0 },
    };
    let minSum = Infinity;
    let maxSum = -Infinity;
    let minDiff = Infinity;
    let maxDiff = -Infinity;
    stack.push(start);
    seen[start] = 1;
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % w;
      const y = (i - x) / w;
      c.count++;
      if (collect) c.pixels.push(i);
      if (x < c.minX) c.minX = x;
      if (x > c.maxX) c.maxX = x;
      if (y < c.minY) c.minY = y;
      if (y > c.maxY) c.maxY = y;
      const s = x + y;
      const d = x - y;
      if (s < minSum) { minSum = s; c.tl = { x, y }; }
      if (s > maxSum) { maxSum = s; c.br = { x, y }; }
      if (d > maxDiff) { maxDiff = d; c.tr = { x, y }; }
      if (d < minDiff) { minDiff = d; c.bl = { x, y }; }
      if (x > 0 && bin[i - 1] && !seen[i - 1]) { seen[i - 1] = 1; stack.push(i - 1); }
      if (x < w - 1 && bin[i + 1] && !seen[i + 1]) { seen[i + 1] = 1; stack.push(i + 1); }
      if (y > 0 && bin[i - w] && !seen[i - w]) { seen[i - w] = 1; stack.push(i - w); }
      if (y < h - 1 && bin[i + w] && !seen[i + w]) { seen[i + w] = 1; stack.push(i + w); }
    }
    visit(c);
  }
}

/** The four corners of the biggest connected network of dark lines: the grid. */
export function findGrid(gray: Gray): [Point, Point, Point, Point] {
  const radius = Math.max(8, Math.round(Math.min(gray.w, gray.h) / 24));
  const bin = dilate(binarize(gray, radius, 14), gray.w, gray.h);
  let best: Component | null = null;
  components(bin, gray.w, gray.h, false, (c) => {
    if (!best || c.count > best.count) best = c;
  });
  const grid = best as Component | null;
  if (!grid) throw new NoGridError();
  const width = grid.maxX - grid.minX;
  const height = grid.maxY - grid.minY;
  const small = Math.min(gray.w, gray.h);
  const aspect = width / Math.max(1, height);
  if (width < small * 0.25 || height < small * 0.25 || aspect < 0.55 || aspect > 1.8) throw new NoGridError();
  return [grid.tl, grid.tr, grid.br, grid.bl];
}

/** Solves for the 3x3 projective transform mapping `from[i]` to `to[i]` (four points each). */
export function homography(from: Point[], to: Point[]): number[] {
  const a: number[][] = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = from[i];
    const { x: u, y: v } = to[i];
    a.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    a.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  for (let col = 0; col < 8; col++) {
    let pivot = col;
    for (let r = col + 1; r < 8; r++) if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
    [a[col], a[pivot]] = [a[pivot], a[col]];
    const p = a[col][col];
    if (Math.abs(p) < 1e-12) throw new NoGridError();
    for (let c = col; c < 9; c++) a[col][c] /= p;
    for (let r = 0; r < 8; r++) {
      if (r === col) continue;
      const f = a[r][col];
      for (let c = col; c < 9; c++) a[r][c] -= f * a[col][c];
    }
  }
  return [...a.map((row) => row[8]), 1];
}

/** Resamples the area inside `corners` (TL, TR, BR, BL) into a square image. */
export function warp(gray: Gray, corners: [Point, Point, Point, Point], size: number): Gray {
  const square: Point[] = [
    { x: 0, y: 0 },
    { x: size, y: 0 },
    { x: size, y: size },
    { x: 0, y: size },
  ];
  // Map the square back onto the photo so every output pixel knows where to look.
  const H = homography(square, corners);
  const out = new Uint8Array(size * size);
  for (let v = 0; v < size; v++) {
    for (let u = 0; u < size; u++) {
      const d = H[6] * u + H[7] * v + 1;
      const x = (H[0] * u + H[1] * v + H[2]) / d;
      const y = (H[3] * u + H[4] * v + H[5]) / d;
      const x0 = Math.floor(x);
      const y0 = Math.floor(y);
      if (x0 < 0 || y0 < 0 || x0 >= gray.w - 1 || y0 >= gray.h - 1) {
        out[v * size + u] = 255;
        continue;
      }
      const fx = x - x0;
      const fy = y - y0;
      const i = y0 * gray.w + x0;
      out[v * size + u] =
        gray.data[i] * (1 - fx) * (1 - fy) +
        gray.data[i + 1] * fx * (1 - fy) +
        gray.data[i + gray.w] * (1 - fx) * fy +
        gray.data[i + gray.w + 1] * fx * fy;
    }
  }
  return { w: size, h: size, data: out };
}

/**
 * Turns a binary shape into a comparable 16x16 vector: the bounding box is fitted
 * (keeping its aspect ratio) into the centre of the square, then the vector is
 * mean-centred and scaled to unit length.
 */
export function glyphVector(mask: Uint8Array, w: number, h: number): Float32Array | null {
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < 0) return null;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const box = GLYPH - 2;
  const scale = box / Math.max(bw, bh);
  const tw = Math.max(1, Math.round(bw * scale));
  const th = Math.max(1, Math.round(bh * scale));
  const ox = Math.floor((GLYPH - tw) / 2);
  const oy = Math.floor((GLYPH - th) / 2);
  const vec = new Float32Array(GLYPH * GLYPH);
  for (let ty = 0; ty < th; ty++) {
    const sy0 = minY + (ty / th) * bh;
    const sy1 = minY + ((ty + 1) / th) * bh;
    for (let tx = 0; tx < tw; tx++) {
      const sx0 = minX + (tx / tw) * bw;
      const sx1 = minX + ((tx + 1) / tw) * bw;
      let sum = 0;
      let n = 0;
      for (let y = Math.floor(sy0); y < Math.max(Math.floor(sy0) + 1, Math.ceil(sy1)); y++) {
        for (let x = Math.floor(sx0); x < Math.max(Math.floor(sx0) + 1, Math.ceil(sx1)); x++) {
          if (x < w && y < h) sum += mask[y * w + x];
          n++;
        }
      }
      vec[(oy + ty) * GLYPH + ox + tx] = sum / n;
    }
  }
  let mean = 0;
  for (const v of vec) mean += v;
  mean /= vec.length;
  let norm = 0;
  for (let i = 0; i < vec.length; i++) {
    vec[i] -= mean;
    norm += vec[i] * vec[i];
  }
  norm = Math.sqrt(norm) || 1;
  for (let i = 0; i < vec.length; i++) vec[i] /= norm;
  return vec;
}

export interface Match {
  digit: number;
  score: number;
  /** Best score among the other digits. */
  runnerUp: number;
}

export function matchGlyph(vec: Float32Array, templates: Glyph[]): Match {
  const best = new Array<number>(10).fill(-1);
  for (const t of templates) {
    let dot = 0;
    for (let i = 0; i < vec.length; i++) dot += vec[i] * t.vec[i];
    if (dot > best[t.digit]) best[t.digit] = dot;
  }
  let digit = 1;
  for (let d = 2; d <= 9; d++) if (best[d] > best[digit]) digit = d;
  let runnerUp = -1;
  for (let d = 1; d <= 9; d++) if (d !== digit && best[d] > runnerUp) runnerUp = best[d];
  return { digit, score: best[digit], runnerUp };
}

const CONFIDENT_SCORE = 0.8;
const CONFIDENT_MARGIN = 0.06;

/** Reads one cell of the straightened, thresholded grid. */
export function readCell(bin: Uint8Array, size: number, row: number, col: number, templates: Glyph[]): CellReading {
  const margin = Math.round(CELL * 0.14);
  const inner = CELL - 2 * margin;
  const mask = new Uint8Array(inner * inner);
  for (let y = 0; y < inner; y++) {
    for (let x = 0; x < inner; x++) mask[y * inner + x] = bin[(row * CELL + margin + y) * size + col * CELL + margin + x];
  }
  let best: Component | null = null;
  components(mask, inner, inner, true, (c) => {
    if (!best || c.count > best.count) best = c;
  });
  const digit = best as Component | null;
  const tall = digit ? digit.maxY - digit.minY + 1 : 0;
  if (!digit || digit.count < inner * inner * 0.035 || tall < inner * 0.3) return { digit: 0, confidence: 1, needsCheck: false };

  const shape = new Uint8Array(inner * inner);
  for (const i of digit.pixels) shape[i] = 1;
  const vec = glyphVector(shape, inner, inner);
  if (!vec) return { digit: 0, confidence: 1, needsCheck: false };
  const match = matchGlyph(vec, templates);
  const needsCheck = match.score < CONFIDENT_SCORE || match.score - match.runnerUp < CONFIDENT_MARGIN;
  return { digit: match.digit, confidence: Math.max(0, Math.min(1, match.score)), needsCheck };
}

/** The whole pipeline: grayscale in, 81 readings out. */
export function readGrid(gray: Gray, templates: Glyph[]): GridReading {
  const corners = findGrid(gray);
  const size = CELL * 9;
  const warped = warp(gray, corners, size);
  const bin = binarize(warped, CELL, 12);
  const cells: CellReading[] = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) cells.push(readCell(bin, size, r, c, templates));
  return { cells, warped, corners };
}
