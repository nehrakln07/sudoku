import { BOX_OF, COL_OF, ROW_OF, parseGrid } from '../engine/grid';
import type { TechniqueId } from '../engine/types';

/**
 * Illustration data, independent of language. Cells are indexed row * 9 + column.
 *   v: digit shown   n: candidates shown   s: candidates crossed out
 *   t: tone — a = pattern cell, b = helper/given, x = affected cell, t = target
 */
export interface DiagramCell {
  v?: number;
  n?: number[];
  s?: number[];
  t?: 'a' | 'b' | 'x' | 't';
}
export type Diagram = Record<number, DiagramCell>;

const at = (r: number, c: number) => r * 9 + c;

function build(spec: Array<[number, number, DiagramCell]>): Diagram {
  const out: Diagram = {};
  for (const [r, c, cell] of spec) out[at(r, c)] = cell;
  return out;
}

const given = (v: number): DiagramCell => ({ v, t: 'b' });

export const TECHNIQUE_DIAGRAMS: Record<TechniqueId, Diagram> = {
  'naked-single': build([
    [4, 0, given(1)],
    [4, 1, given(2)],
    [4, 7, given(8)],
    [0, 4, given(3)],
    [7, 4, given(4)],
    [3, 3, given(5)],
    [3, 5, given(9)],
    [5, 5, given(6)],
    [4, 4, { n: [7], t: 't' }],
  ]),
  'hidden-single': build([
    [0, 5, given(5)],
    [1, 7, given(5)],
    [6, 0, given(5)],
    [7, 1, given(5)],
    [0, 0, { t: 'x' }],
    [0, 1, { t: 'x' }],
    [0, 2, { t: 'x' }],
    [1, 0, { t: 'x' }],
    [1, 1, { t: 'x' }],
    [1, 2, { t: 'x' }],
    [2, 0, { t: 'x' }],
    [2, 1, { t: 'x' }],
    [2, 2, { n: [5], t: 't' }],
  ]),
  'naked-pair': build([
    [0, 0, { v: 1 }],
    [0, 1, { v: 4 }],
    [0, 2, { n: [2, 7], t: 'a' }],
    [0, 3, { v: 9 }],
    [0, 4, { n: [2, 7], t: 'a' }],
    [0, 5, { v: 3 }],
    [0, 6, { v: 8 }],
    [0, 7, { n: [2, 5, 7], s: [2, 7], t: 'x' }],
    [0, 8, { v: 6 }],
  ]),
  'pointing-pair': build([
    [0, 0, { v: 3 }],
    [0, 1, { n: [5, 6, 9], t: 'a' }],
    [0, 2, { n: [5, 6, 9], t: 'a' }],
    [1, 0, { v: 2 }],
    [1, 1, { v: 8 }],
    [1, 2, { n: [5, 9] }],
    [2, 0, { v: 1 }],
    [2, 1, { v: 7 }],
    [2, 2, { v: 4 }],
    [1, 5, given(6)],
    [0, 4, { n: [2, 6], s: [6], t: 'x' }],
    [0, 7, { n: [5, 6], s: [6], t: 'x' }],
  ]),
  'box-line-reduction': build([
    [0, 0, { n: [4, 9], t: 'a' }],
    [0, 1, { n: [4, 6], t: 'a' }],
    [0, 2, { v: 7 }],
    [0, 3, { v: 1 }],
    [0, 4, { v: 2 }],
    [0, 5, { v: 3 }],
    [0, 6, { v: 5 }],
    [0, 7, { v: 8 }],
    [0, 8, { n: [6, 9] }],
    [5, 8, given(4)],
    [1, 0, { n: [4, 6], s: [4], t: 'x' }],
    [2, 1, { n: [4, 9], s: [4], t: 'x' }],
  ]),
  'hidden-pair': build([
    [0, 0, { v: 2 }],
    [0, 1, { n: [1, 3, 5, 8], s: [1, 5], t: 'a' }],
    [0, 2, { v: 4 }],
    [0, 3, { n: [3, 8, 9], s: [9], t: 'a' }],
    [0, 4, { v: 6 }],
    [0, 5, { n: [1, 5] }],
    [0, 6, { n: [1, 9] }],
    [0, 7, { v: 7 }],
    [0, 8, { n: [5, 9] }],
  ]),
  'naked-triple': build([
    [0, 0, { n: [1, 5], t: 'a' }],
    [0, 1, { v: 3 }],
    [0, 2, { n: [5, 9], t: 'a' }],
    [0, 3, { v: 4 }],
    [0, 4, { n: [1, 9], t: 'a' }],
    [0, 5, { v: 6 }],
    [0, 6, { n: [1, 5, 7], s: [1, 5], t: 'x' }],
    [0, 7, { n: [2, 9], s: [9], t: 'x' }],
    [0, 8, { v: 8 }],
  ]),
  'x-wing': build([
    [1, 2, { n: [6], t: 'a' }],
    [1, 7, { n: [6], t: 'a' }],
    [6, 2, { n: [6], t: 'a' }],
    [6, 7, { n: [6], t: 'a' }],
    [3, 2, { n: [6, 8], s: [6], t: 'x' }],
    [4, 7, { n: [6, 9], s: [6], t: 'x' }],
    [8, 7, { n: [1, 6], s: [6], t: 'x' }],
  ]),
  'xy-wing': build([
    [0, 0, { n: [1, 2], t: 'a' }],
    [0, 4, { n: [1, 3], t: 'a' }],
    [3, 0, { n: [2, 3], t: 'a' }],
    [3, 4, { n: [3, 7], s: [3], t: 'x' }],
  ]),
  swordfish: build([
    [1, 1, { n: [4], t: 'a' }],
    [1, 4, { n: [4], t: 'a' }],
    [4, 4, { n: [4], t: 'a' }],
    [4, 7, { n: [4], t: 'a' }],
    [7, 1, { n: [4], t: 'a' }],
    [7, 7, { n: [4], t: 'a' }],
    [2, 1, { n: [4, 8], s: [4], t: 'x' }],
    [5, 4, { n: [4, 9], s: [4], t: 'x' }],
    [8, 7, { n: [4, 5], s: [4], t: 'x' }],
  ]),
};

/** The classic example puzzle used on the how-to-play page. */
export const CLASSIC_GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

function classic(extra: Diagram = {}): Diagram {
  const grid = parseGrid(CLASSIC_GIVENS);
  const out: Diagram = {};
  for (let i = 0; i < 81; i++) if (grid[i]) out[i] = { v: grid[i] };
  for (const [key, cell] of Object.entries(extra)) out[Number(key)] = { ...out[Number(key)], ...cell };
  return out;
}

function unitTone(match: (cell: number) => boolean, tone: 'a' | 'b' = 'a'): Diagram {
  const tones: Diagram = {};
  for (let i = 0; i < 81; i++) if (match(i)) tones[i] = { t: tone };
  return tones;
}

export const HOWTO_DIAGRAMS = {
  row: classic(unitTone((i) => ROW_OF[i] === 0)),
  column: classic(unitTone((i) => COL_OF[i] === 0)),
  box: classic(unitTone((i) => BOX_OF[i] === 0)),
  firstMove: classic({
    ...unitTone((i) => i !== at(4, 4) && (ROW_OF[i] === 4 || COL_OF[i] === 4 || BOX_OF[i] === 4), 'b'),
    [at(4, 4)]: { n: [5], t: 't' },
  }),
} satisfies Record<string, Diagram>;
