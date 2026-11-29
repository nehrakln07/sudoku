import { glyphVector, binarize, type Glyph } from './vision';

const FONTS = [
  'Arial',
  'Helvetica',
  'Verdana',
  'Tahoma',
  'Trebuchet MS',
  'Georgia',
  'Times New Roman',
  'Courier New',
  'system-ui',
  'sans-serif',
  'serif',
  'monospace',
];

/**
 * Draws the digits 1-9 in many typefaces with the browser's own canvas, so the
 * recogniser works with whatever fonts printed puzzles tend to use. Nothing is
 * downloaded: only fonts already on the device are rendered.
 */
export function buildTemplates(): Glyph[] {
  const size = 72;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  const glyphs: Glyph[] = [];
  for (const font of FONTS) {
    for (const weight of ['400', '700']) {
      for (let digit = 1; digit <= 9; digit++) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#000';
        ctx.font = `${weight} 52px ${font.includes(' ') ? `"${font}"` : font}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(digit), size / 2, size / 2 + 3);
        const rgba = ctx.getImageData(0, 0, size, size).data;
        const gray = new Uint8Array(size * size);
        for (let i = 0; i < gray.length; i++) gray[i] = rgba[i * 4];
        const mask = binarize({ w: size, h: size, data: gray }, 30, 30);
        const vec = glyphVector(mask, size, size);
        if (vec) glyphs.push({ digit, vec });
      }
    }
  }
  return glyphs;
}
