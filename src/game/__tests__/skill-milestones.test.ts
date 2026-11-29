import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TECHNIQUE_ORDER } from '../../engine/types';
import { earnedMilestones, markSeen, seenMilestones } from '../milestones';
import { PAR_MS, performance, summariseSkill } from '../skill';
import type { Skills } from '../skills';
import { emptyStats, loadStats, recordWin, type Stats } from '../stats';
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

const withSolves = (level: 'easy' | 'medium' | 'hard' | 'expert', count: number, ms: number, hints = 0, mistakes = 0): Stats => {
  const stats = emptyStats();
  stats.recent[level] = Array.from({ length: count }, () => ({ ms, hints, mistakes }));
  stats.levels[level].wins = count;
  return stats;
};

describe('skill rating', () => {
  it('has nothing to say before the first win', () => {
    expect(summariseSkill(emptyStats())).toMatchObject({ rating: null, suggested: null });
  });

  it('rewards speed and penalises hints and mistakes', () => {
    const fast = performance('medium', { ms: PAR_MS.medium / 2, hints: 0, mistakes: 0 });
    const par = performance('medium', { ms: PAR_MS.medium, hints: 0, mistakes: 0 });
    const helped = performance('medium', { ms: PAR_MS.medium, hints: 3, mistakes: 4 });
    expect(fast).toBeGreaterThan(par);
    expect(par).toBe(1);
    expect(helped).toBeLessThan(par);
    expect(performance('easy', { ms: 1, hints: 99, mistakes: 99 })).toBeGreaterThanOrEqual(0.1);
  });

  it('rates harder levels higher at the same performance', () => {
    const easy = summariseSkill(withSolves('easy', 5, PAR_MS.easy)).rating!;
    const hard = summariseSkill(withSolves('hard', 5, PAR_MS.hard)).rating!;
    expect(hard).toBeGreaterThan(easy);
  });

  it('suggests the next level once the current one is comfortable', () => {
    expect(summariseSkill(withSolves('easy', 2, PAR_MS.easy / 2)).suggested).toBe('easy');
    expect(summariseSkill(withSolves('easy', 3, PAR_MS.easy / 2)).suggested).toBe('medium');
    expect(summariseSkill(withSolves('easy', 5, PAR_MS.easy * 3, 2, 3)).suggested).toBe('easy');
  });

  it('stops at expert and marks small samples as provisional', () => {
    const stats = emptyStats();
    for (const level of ['easy', 'medium', 'hard', 'expert'] as const) stats.recent[level] = Array(3).fill({ ms: 1000, hints: 0, mistakes: 0 });
    const summary = summariseSkill(stats);
    expect(summary.suggested).toBe('expert');
    expect(summary.provisional).toBe(false);
    expect(summariseSkill(withSolves('easy', 1, PAR_MS.easy)).provisional).toBe(true);
  });

  it('is fed by recorded wins and keeps only the latest ten', () => {
    for (let i = 0; i < 13; i++) recordWin('medium', 600_000 + i, { hints: 1, mistakes: 2 });
    const recent = loadStats().recent.medium;
    expect(recent).toHaveLength(10);
    expect(recent.at(-1)).toEqual({ ms: 600_012, hints: 1, mistakes: 2 });
  });

  it('loads older saves that have no recent list', () => {
    localStorage.setItem('sh:stats', JSON.stringify({ v: 1, levels: { easy: { played: 2, wins: 1, bestMs: 1, totalMs: 1 } }, daily: { current: 0, longest: 0, lastWin: null } }));
    expect(loadStats().recent.easy).toEqual([]);
  });
});

describe('milestones', () => {
  const noSkills: Skills = { v: 1, techniques: {} };

  it('earns wins and streak milestones from statistics', () => {
    const stats = emptyStats();
    expect(earnedMilestones(stats, noSkills)).toEqual([]);
    stats.levels.easy.wins = 6;
    stats.levels.hard.wins = 4;
    stats.daily.longest = 7;
    expect(earnedMilestones(stats, noSkills)).toEqual(['first-win', 'wins-10', 'streak-3', 'streak-7']);
  });

  it('earns technique mastery from skills', () => {
    const skills: Skills = { v: 1, techniques: {} };
    for (const id of TECHNIQUE_ORDER.slice(0, 5)) skills.techniques[id] = { lesson: true, solved: 10, clean: 10 };
    expect(earnedMilestones(emptyStats(), skills)).toEqual(['mastered-1', 'mastered-5']);
    for (const id of TECHNIQUE_ORDER) skills.techniques[id] = { lesson: true, solved: 10, clean: 10 };
    expect(earnedMilestones(emptyStats(), skills)).toContain('mastered-all');
  });

  it('remembers which milestones have been seen', () => {
    expect(seenMilestones()).toEqual([]);
    markSeen(['first-win']);
    markSeen(['first-win', 'wins-10']);
    expect(seenMilestones()).toEqual(['first-win', 'wins-10']);
  });
});
