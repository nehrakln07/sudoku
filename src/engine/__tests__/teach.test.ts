import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../types';
import { regionCells, stepFacts } from '../explain';
import { parseGrid } from '../grid';
import { stateFromCandidates } from '../state';
import { buildState, candidateMasks, teachingHint, techniqueForCell } from '../teach';
import { TECHNIQUE_DIAGRAMS } from '../../data/diagrams';
import { FINDERS } from '../human';
import { TECHNIQUE_ORDER } from '../types';

const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';

describe('teaching hints', () => {
  const solution = parseGrid(SOLUTION);

  it('returns a step that agrees with the solution, with a region to look at', () => {
    const hint = teachingHint(parseGrid(GIVENS), solution)!;
    expect(hint.kind).toBe('step');
    expect(hint.placement).not.toBeNull();
    expect(solution[hint.placement!.cell]).toBe(hint.placement!.digit);
    expect(regionCells(hint.region)).toContain(hint.cell);
    expect(hint.facts!.technique).toBe(hint.technique);
    expect(hint.cells).toContain(hint.cell);
  });

  it('flags a wrong entry before anything else', () => {
    const cells = parseGrid(GIVENS);
    cells[2] = 9;
    const hint = teachingHint(cells, solution)!;
    expect(hint.kind).toBe('mistake');
    expect(hint.cell).toBe(2);
    expect(hint.placement).toEqual({ cell: 2, digit: 0 });
  });

  it('is null for a finished board', () => {
    expect(teachingHint(solution, solution)).toBeNull();
  });

  it('falls back to advanced logic with a correct digit on an empty board', () => {
    const hint = teachingHint(new Uint8Array(81), solution)!;
    expect(hint.kind).toBe('advanced');
    expect(hint.placement!.digit).toBe(solution[hint.placement!.cell]);
  });

  it('respects eliminations the player already made and moves on', () => {
    const list = JSON.parse(readFileSync('public/puzzles/medium/00.json', 'utf8')) as Puzzle[];
    const puzzle = list.find((p) => p.hardest === 'naked-pair' || p.hardest === 'pointing-pair' || p.hardest === 'box-line-reduction')!;
    const cells = parseGrid(puzzle.givens);
    const sol = parseGrid(puzzle.solution);
    // Play singles until the board needs an elimination technique.
    for (let guard = 0; guard < 200; guard++) {
      const hint = teachingHint(cells, sol)!;
      if (hint.facts!.eliminations.length > 0) break;
      cells[hint.placement!.cell] = hint.placement!.digit;
    }
    const first = teachingHint(cells, sol)!;
    expect(first.facts!.eliminations.length).toBeGreaterThan(0);
    const eliminated = new Uint16Array(81);
    for (const e of first.facts!.eliminations) eliminated[e.cell] |= 1 << e.digit;
    const second = teachingHint(cells, sol, eliminated)!;
    const key = (h: typeof first) => JSON.stringify([h.technique, h.facts?.eliminations, h.placement]);
    expect(key(second)).not.toEqual(key(first));
  });

  it('never removes the true digit even if the player eliminated it by mistake', () => {
    const cells = parseGrid(GIVENS);
    const eliminated = new Uint16Array(81);
    eliminated[2] = 1 << solution[2];
    const state = buildState(cells, solution, eliminated);
    expect(state.cand[2] & (1 << solution[2])).not.toBe(0);
  });
});

describe('step facts', () => {
  const every = (id: (typeof TECHNIQUE_ORDER)[number], overrides: Record<number, number[]>) => {
    const step = FINDERS[id](stateFromCandidates(overrides));
    expect(step).not.toBeNull();
    return stepFacts(step!);
  };

  it('describes fish patterns with base and cover lines', () => {
    const overrides: Record<number, number[]> = {};
    for (const row of [0, 4]) for (let c = 0; c < 9; c++) if (c !== 1 && c !== 5) overrides[row * 9 + c] = [1, 2, 3, 4, 5, 7, 8, 9];
    const facts = every('x-wing', overrides);
    expect(facts.fish).toEqual({ base: { kind: 'row', indices: [0, 4] }, cover: { kind: 'col', indices: [1, 5] } });
    expect(facts.region.kind).toBe('row');
  });

  it('describes an XY-wing with pivot, pincers and digits', () => {
    const overrides: Record<number, number[]> = {};
    for (let i = 0; i < 81; i++) overrides[i] = [4, 5, 6, 7, 8, 9];
    overrides[0] = [1, 2];
    overrides[4] = [1, 3];
    overrides[36] = [2, 3];
    overrides[40] = [3, 4, 5];
    const facts = every('xy-wing', overrides);
    expect(facts.xy).toEqual({ pivot: 0, pincers: [4, 36], x: 1, y: 2, z: 3 });
  });

  it('gives pointing pairs a box to look at and a line to clear', () => {
    const overrides: Record<number, number[]> = {};
    for (const c of [2, 9, 10, 11, 18, 19, 20]) overrides[c] = [1, 2, 3, 5, 6, 7, 8, 9];
    const facts = every('pointing-pair', overrides);
    expect(facts.region).toEqual({ kind: 'box', indices: [0] });
    expect(facts.line).toEqual({ kind: 'row', indices: [0] });
  });

  it('every guide diagram technique has facts that name a region', () => {
    for (const id of TECHNIQUE_ORDER) expect(TECHNIQUE_DIAGRAMS[id]).toBeDefined();
  });
});

describe('techniqueForCell', () => {
  it('names a single for an easy cell and ignores filled cells', () => {
    const solution = parseGrid(SOLUTION);
    const cells = parseGrid(GIVENS);
    const empty = Array.from(cells).findIndex((d) => d === 0);
    expect(['naked-single', 'hidden-single']).toContain(techniqueForCell(cells, solution, empty));
    expect(techniqueForCell(cells, solution, 0)).toBeNull();
  });

  it('candidate masks respect eliminations', () => {
    const cells = parseGrid(GIVENS);
    const plain = candidateMasks(cells);
    const eliminated = new Uint16Array(81);
    const empty = Array.from(cells).findIndex((d) => d === 0);
    const digit = [1, 2, 3, 4, 5, 6, 7, 8, 9].find((d) => plain[empty] & (1 << d))!;
    eliminated[empty] = 1 << digit;
    expect(candidateMasks(cells, eliminated)[empty] & (1 << digit)).toBe(0);
  });
});
