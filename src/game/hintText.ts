import { COL_OF, ROW_OF } from '../engine/grid';
import { regionFromUnit, type Region, type StepFacts } from '../engine/explain';
import type { Placement } from '../engine/state';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import { formatList } from '../i18n/intl';

type HintLabels = Messages['features']['hint'];
type ExplainLabels = Messages['features']['explain'];

export function listFormat(lang: string, items: Array<string | number>): string {
  return formatList(items, lang);
}

export function cellName(labels: HintLabels, cell: number): string {
  return format(labels.cellShort, { row: ROW_OF[cell] + 1, col: COL_OF[cell] + 1 });
}

export function cellList(labels: HintLabels, lang: string, cells: number[]): string {
  return listFormat(lang, [...new Set(cells)].sort((a, b) => a - b).map((c) => cellName(labels, c)));
}

/** "box 4", "rows 2 and 7", ... */
export function regionText(labels: HintLabels, lang: string, region: Region): string {
  const n = region.indices.map((i) => i + 1);
  const single = n.length === 1;
  const key = region.kind === 'row' ? (single ? 'row' : 'rows') : region.kind === 'col' ? (single ? 'col' : 'cols') : single ? 'box' : 'boxes';
  return format(labels.region[key], single ? { n: n[0] } : { list: listFormat(lang, n) });
}

function eliminationCells(labels: HintLabels, lang: string, eliminations: Placement[]): string {
  return cellList(labels, lang, eliminations.map((e) => e.cell));
}

/** The plain-language "why" shown at hint stage 3. */
export function explainFacts(facts: StepFacts, hint: HintLabels, explain: ExplainLabels, lang: string): string {
  const template = explain[facts.technique];
  const digits = listFormat(lang, [...facts.digits].sort((a, b) => a - b));
  const params: Record<string, string | number> = {
    digit: facts.digits[0],
    digits,
    cell: cellName(hint, facts.placement?.cell ?? facts.cells[0]),
    cells: cellList(hint, lang, facts.cells),
    elims: eliminationCells(hint, lang, facts.eliminations),
    unit: facts.unit ? regionText(hint, lang, facts.unit) : '',
    line: facts.line ? regionText(hint, lang, facts.line) : '',
    box: facts.box !== null ? regionText(hint, lang, { kind: 'box', indices: [facts.box] }) : '',
    base: facts.fish ? regionText(hint, lang, facts.fish.base) : '',
    cover: facts.fish ? regionText(hint, lang, facts.fish.cover) : '',
  };
  if (facts.xy) {
    Object.assign(params, {
      pivot: cellName(hint, facts.xy.pivot),
      pincer1: cellName(hint, facts.xy.pincers[0]),
      pincer2: cellName(hint, facts.xy.pincers[1]),
      x: facts.xy.x,
      y: facts.xy.y,
      z: facts.xy.z,
      digit: facts.xy.z,
    });
  }
  return format(template, params);
}

export { regionFromUnit };
