import { BOX_OF, COL_OF, ROW_OF, UNITS } from './grid';
import type { Placement, Step } from './state';
import type { TechniqueId } from './types';

export type RegionKind = 'row' | 'col' | 'box';

/** One or more rows, columns or boxes (0-based indexes). */
export interface Region {
  kind: RegionKind;
  indices: number[];
}

/** Language-neutral description of a deduction; the UI turns it into sentences. */
export interface StepFacts {
  technique: TechniqueId;
  /** Where to look first (hint stage 1). */
  region: Region;
  placement: Placement | null;
  /** Cells forming the pattern. */
  cells: number[];
  digits: number[];
  eliminations: Placement[];
  /** The unit the pattern lives in (singles in a unit, pairs, triples). */
  unit: Region | null;
  /** Pointing pair / box-line: the row or column involved. */
  line: Region | null;
  box: number | null;
  /** Fish patterns: the lines holding the digit and the lines it covers. */
  fish: { base: Region; cover: Region } | null;
  xy: { pivot: number; pincers: [number, number]; x: number; y: number; z: number } | null;
}

export function regionFromUnit(unit: number): Region {
  if (unit < 9) return { kind: 'row', indices: [unit] };
  if (unit < 18) return { kind: 'col', indices: [unit - 9] };
  return { kind: 'box', indices: [unit - 18] };
}

export function regionCells(region: Region): number[] {
  const offset = region.kind === 'row' ? 0 : region.kind === 'col' ? 9 : 18;
  return [...new Set(region.indices.flatMap((i) => UNITS[offset + i]))];
}

const boxRegion = (cell: number): Region => ({ kind: 'box', indices: [BOX_OF[cell]] });

export function stepFacts(step: Step): StepFacts {
  const facts: StepFacts = {
    technique: step.technique,
    region: boxRegion(step.cells[0]),
    placement: step.placements[0] ?? null,
    cells: step.cells,
    digits: step.digits,
    eliminations: step.eliminations,
    unit: step.unit !== undefined ? regionFromUnit(step.unit) : null,
    line: null,
    box: null,
    fish: null,
    xy: null,
  };

  switch (step.technique) {
    case 'naked-single':
      break;
    case 'hidden-single':
    case 'naked-pair':
    case 'naked-triple':
    case 'hidden-pair':
      if (facts.unit) facts.region = facts.unit;
      break;
    case 'pointing-pair':
      facts.box = BOX_OF[step.cells[0]];
      facts.line = facts.unit;
      facts.unit = null;
      facts.region = { kind: 'box', indices: [facts.box] };
      break;
    case 'box-line-reduction':
      facts.box = BOX_OF[step.cells[0]];
      facts.line = facts.unit;
      facts.unit = null;
      if (facts.line) facts.region = facts.line;
      break;
    case 'x-wing':
    case 'swordfish': {
      const rows = [...new Set(step.cells.map((c) => ROW_OF[c]))].sort((a, b) => a - b);
      const cols = [...new Set(step.cells.map((c) => COL_OF[c]))].sort((a, b) => a - b);
      const first = step.eliminations[0];
      // Eliminations live in the cover lines. If they sit in the pattern's columns, columns cover.
      const coverIsCols = first ? cols.includes(COL_OF[first.cell]) && !rows.includes(ROW_OF[first.cell]) : true;
      facts.fish = coverIsCols
        ? { base: { kind: 'row', indices: rows }, cover: { kind: 'col', indices: cols } }
        : { base: { kind: 'col', indices: cols }, cover: { kind: 'row', indices: rows } };
      facts.region = facts.fish.base;
      break;
    }
    case 'xy-wing': {
      const [pivot, first, second] = step.cells;
      const [x, y, z] = step.digits;
      facts.xy = { pivot, pincers: [first, second], x, y, z };
      facts.region = boxRegion(pivot);
      break;
    }
  }
  return facts;
}
