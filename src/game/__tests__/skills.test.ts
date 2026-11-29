import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TECHNIQUE_ORDER } from '../../engine/types';
import { knownTechniques, loadSkills, nextToLearn, recordDrill, recordLessonDone, statusOf } from '../skills';
import { resetStorageForTests } from '../storage';

beforeEach(() => {
  const map = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  resetStorageForTests();
});

describe('technique skills', () => {
  it('starts empty and suggests the first lesson', () => {
    const skills = loadSkills();
    expect(knownTechniques(skills)).toEqual([]);
    expect(nextToLearn(skills)).toBe(TECHNIQUE_ORDER[0]);
  });

  it('completing a lesson makes the technique known and moves on to the next', () => {
    recordLessonDone('naked-single');
    const skills = loadSkills();
    expect(statusOf(skills.techniques['naked-single'])).toBe('known');
    expect(nextToLearn(skills)).toBe('hidden-single');
  });

  it('counts clean drills separately and reaches mastery at ten', () => {
    for (let i = 0; i < 12; i++) recordDrill('x-wing', i % 6 !== 0);
    const record = loadSkills().techniques['x-wing']!;
    expect(record.solved).toBe(12);
    expect(record.clean).toBe(10);
    expect(statusOf(record)).toBe('mastered');
  });

  it('drills alone can make a technique known, and a first mistake marks it as learning', () => {
    recordDrill('naked-pair', false);
    expect(statusOf(loadSkills().techniques['naked-pair'])).toBe('learning');
    for (let i = 0; i < 3; i++) recordDrill('naked-pair', true);
    expect(statusOf(loadSkills().techniques['naked-pair'])).toBe('known');
  });

  it('survives corrupted storage', () => {
    localStorage.setItem('sh:skills', '{"v":2}');
    expect(loadSkills().techniques).toEqual({});
  });

  it('reports no next technique when everything is known', () => {
    for (const id of TECHNIQUE_ORDER) recordLessonDone(id);
    expect(nextToLearn(loadSkills())).toBeNull();
  });
});
