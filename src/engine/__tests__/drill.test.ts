import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { drillKey, extractDrills, prepareDrill, type Drill } from '../drill';
import { createRng } from '../rng';
import { TECHNIQUE_ORDER, type Puzzle } from '../types';

const library = JSON.parse(readFileSync('public/puzzles/expert/00.json', 'utf8')) as Puzzle[];

describe('drill extraction', () => {
  it('finds positions where the technique is the next step, reproducibly', () => {
    const a = extractDrills(library, 'naked-pair', 5, createRng('t'));
    const b = extractDrills(library, 'naked-pair', 5, createRng('t'));
    expect(a).toEqual(b);
    expect(a.length).toBe(5);
    for (const d of a) {
      const prepared = prepareDrill(d, 'naked-pair')!;
      expect(prepared.step.technique).toBe('naked-pair');
      expect(prepared.step.eliminations.length).toBeGreaterThan(0);
    }
  });

  it('never returns duplicate positions', () => {
    const drills = extractDrills(library, 'hidden-single', 30, createRng('dups'));
    expect(new Set(drills.map((d) => d.b + d.e.join(','))).size).toBe(drills.length);
  });

  it('skips puzzles that cannot contain the technique', () => {
    const easy = JSON.parse(readFileSync('public/puzzles/easy/00.json', 'utf8')) as Puzzle[];
    expect(extractDrills(easy, 'x-wing', 5, createRng('none'))).toEqual([]);
  });
});

describe('prepared drills', () => {
  it('singles drills accept exactly the cells that are singles, with the right digits', () => {
    const [drill] = extractDrills(library, 'naked-single', 1, createRng('s'));
    const p = prepareDrill(drill, 'naked-single')!;
    expect(p.singles!.size).toBeGreaterThan(0);
    for (const [cell, digit] of p.singles!) {
      expect(p.solution[cell]).toBe(digit);
      expect(p.cells[cell]).toBe(0);
    }
  });

  it('elimination drills list the step eliminations as acceptable, never a true digit', () => {
    for (const technique of TECHNIQUE_ORDER.filter((t) => t !== 'naked-single' && t !== 'hidden-single')) {
      const file = JSON.parse(readFileSync(`public/drills/${technique}.json`, 'utf8')) as Drill[];
      const p = prepareDrill(file[0], technique)!;
      for (const e of p.required) {
        expect(p.eliminations!.has(drillKey(e.cell, e.digit))).toBe(true);
        expect(p.solution[e.cell]).not.toBe(e.digit);
      }
    }
  });

  it('earlier eliminations are applied when a position is rebuilt', () => {
    const file = JSON.parse(readFileSync('public/drills/hidden-pair.json', 'utf8')) as Drill[];
    const withElims = file.find((d) => d.e.length > 0)!;
    const p = prepareDrill(withElims, 'hidden-pair')!;
    const code = withElims.e[0];
    expect(p.cand[Math.floor(code / 10)] & (1 << (code % 10))).toBe(0);
  });
});
