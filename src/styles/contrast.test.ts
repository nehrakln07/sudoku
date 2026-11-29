import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

const [baseCss, overrideCss = ''] = css.split(':root[data-colorblind]');
const tokens: Record<string, { light: string; dark: string }> = {};
for (const m of baseCss.matchAll(/--([\w-]+):\s*light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)/gi)) {
  tokens[m[1]] = { light: m[2], dark: m[3] };
}
for (const m of baseCss.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)) {
  tokens[m[1]] ??= { light: m[2], dark: m[2] };
}

const colorBlind: Record<string, { light: string; dark: string }> = { ...tokens };
for (const m of overrideCss.matchAll(/--([\w-]+):\s*light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)/gi)) {
  colorBlind[m[1]] = { light: m[2], dark: m[3] };
}

function luminance(hex: string): number {
  const channel = (i: number) => {
    const v = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(1) + 0.0722 * channel(2);
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum ratio]: 4.5 for text, 3 for UI boundaries and focus rings.
const PAIRS: Array<[string, string, number]> = [
  ['text', 'bg', 4.5],
  ['text', 'surface', 4.5],
  ['text', 'surface-2', 4.5],
  ['muted', 'bg', 4.5],
  ['muted', 'surface', 4.5],
  ['muted', 'surface-2', 4.5],
  ['link', 'bg', 4.5],
  ['link', 'surface', 4.5],
  ['link', 'surface-2', 4.5],
  ['btn-text', 'btn-bg', 4.5],
  ['btn-quiet-text', 'bg', 4.5],
  ['btn-quiet-text', 'surface', 4.5],
  ['digit-given', 'board-bg', 4.5],
  ['digit-given', 'cell-peer', 4.5],
  ['digit-given', 'cell-same', 4.5],
  ['digit-given', 'cell-selected', 4.5],
  ['digit-given', 'hint-bg', 4.5],
  ['digit-given', 'hint-target-bg', 4.5],
  ['digit-entry', 'board-bg', 4.5],
  ['digit-entry', 'cell-peer', 4.5],
  ['digit-entry', 'cell-same', 4.5],
  ['digit-entry', 'cell-selected', 4.5],
  ['digit-entry', 'hint-bg', 4.5],
  ['digit-entry', 'hint-target-bg', 4.5],
  ['note', 'board-bg', 4.5],
  ['note', 'cell-peer', 4.5],
  ['note', 'cell-same', 4.5],
  ['note', 'cell-selected', 4.5],
  ['text', 'cell-selected', 4.5],
  ['wrong-text', 'wrong-bg', 4.5],
  ['text', 'hint-bg', 4.5],
  ['text', 'hint-target-bg', 4.5],
  ['text', 'wrong-bg', 4.5],
  ['focus', 'bg', 3],
  ['focus', 'surface', 3],
  ['border', 'surface', 3],
  ['border', 'bg', 3],
  ['line-thick', 'board-bg', 3],
  ...[1, 2, 3, 4, 5, 6].map((k) => ['text', `kid-${k}`, 4.5] as [string, string, number]),
];

for (const [name, set] of [['default palette', tokens], ['colour-blind palette', colorBlind]] as const) {
  describe(`WCAG AA contrast of design tokens (${name})`, () => {
    for (const theme of ['light', 'dark'] as const) {
      for (const [fg, bg, min] of PAIRS) {
        it(`${theme}: ${fg} on ${bg} >= ${min}`, () => {
          expect(set[fg], `missing token ${fg}`).toBeDefined();
          expect(set[bg], `missing token ${bg}`).toBeDefined();
          expect(ratio(set[fg][theme], set[bg][theme])).toBeGreaterThanOrEqual(min);
        });
      }
    }
  });
}
