import { describe, expect, it } from 'vitest';
import { parseGrid } from '../../engine/grid';
import { TECHNIQUE_ORDER } from '../../engine/types';
import { FINDERS } from '../../engine/human';
import { stepFacts } from '../../engine/explain';
import { stateFromCandidates } from '../../engine/state';
import { en } from '../../i18n/en';
import { cellList, explainFacts, regionText } from '../hintText';
import { teachingHint } from '../../engine/teach';

const labels = en.features.hint;

describe('hint text', () => {
  it('names regions, singular and plural', () => {
    expect(regionText(labels, 'en', { kind: 'box', indices: [3] })).toBe('box 4');
    expect(regionText(labels, 'en', { kind: 'row', indices: [1, 6] })).toBe('rows 2 and 7');
    expect(regionText(labels, 'en', { kind: 'col', indices: [0, 4, 8] })).toBe('columns 1, 5, and 9');
  });

  it('lists cells as row and column, sorted and de-duplicated', () => {
    expect(cellList(labels, 'en', [40, 0, 40])).toBe('r1c1 and r5c5');
  });

  it('fills every placeholder for each technique with no braces left over', () => {
    const fixtures: Record<string, Record<number, number[]>> = {
      'naked-single': { 4: [7] },
      'naked-pair': { 0: [1, 2], 1: [1, 2], 2: [1, 2, 3] },
      'naked-triple': { 0: [1, 2], 1: [2, 3], 2: [1, 3] },
    };
    for (const [id, overrides] of Object.entries(fixtures)) {
      const step = FINDERS[id as (typeof TECHNIQUE_ORDER)[number]](stateFromCandidates(overrides))!;
      const text = explainFacts(stepFacts(step), labels, en.features.explain, 'en');
      expect(text, id).not.toMatch(/[{}]/);
    }
  });

  it('explains the live hint on a real puzzle', () => {
    const solution = parseGrid('534678912672195348198342567859761423426853791713924856961537284287419635345286179');
    const hint = teachingHint(parseGrid('530070000600195000098000060800060003400803001700020006060000280000419005000080079'), solution)!;
    const text = explainFacts(hint.facts!, labels, en.features.explain, 'en');
    expect(text).not.toMatch(/[{}]/);
    expect(text.length).toBeGreaterThan(30);
  });
});
