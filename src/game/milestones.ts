import { TECHNIQUE_ORDER } from '../engine/types';
import type { Skills } from './skills';
import { statusOf } from './skills';
import { getJSON, setJSON } from './storage';
import type { Stats } from './stats';
import { DIFFICULTIES } from '../engine/types';

export type MilestoneId =
  | 'first-win'
  | 'wins-10'
  | 'wins-50'
  | 'wins-100'
  | 'streak-3'
  | 'streak-7'
  | 'streak-30'
  | 'streak-100'
  | 'mastered-1'
  | 'mastered-5'
  | 'mastered-all';

export const MILESTONE_ORDER: MilestoneId[] = [
  'first-win',
  'wins-10',
  'wins-50',
  'wins-100',
  'streak-3',
  'streak-7',
  'streak-30',
  'streak-100',
  'mastered-1',
  'mastered-5',
  'mastered-all',
];

export function earnedMilestones(stats: Stats, skills: Skills): MilestoneId[] {
  const wins = DIFFICULTIES.reduce((n, d) => n + stats.levels[d].wins, 0);
  const longest = stats.daily.longest;
  const mastered = TECHNIQUE_ORDER.filter((id) => statusOf(skills.techniques[id]) === 'mastered').length;
  const checks: Record<MilestoneId, boolean> = {
    'first-win': wins >= 1,
    'wins-10': wins >= 10,
    'wins-50': wins >= 50,
    'wins-100': wins >= 100,
    'streak-3': longest >= 3,
    'streak-7': longest >= 7,
    'streak-30': longest >= 30,
    'streak-100': longest >= 100,
    'mastered-1': mastered >= 1,
    'mastered-5': mastered >= 5,
    'mastered-all': mastered >= TECHNIQUE_ORDER.length,
  };
  return MILESTONE_ORDER.filter((id) => checks[id]);
}

interface Record_ {
  v: 1;
  /** Milestones the player has already looked at. */
  seen: MilestoneId[];
}

const KEY = 'sh:milestones';

export function seenMilestones(): MilestoneId[] {
  const saved = getJSON<Record_>(KEY);
  return saved && saved.v === 1 && Array.isArray(saved.seen) ? saved.seen.filter((id) => MILESTONE_ORDER.includes(id)) : [];
}

/** Marks milestones as seen. Called when the statistics panel is opened, never during play. */
export function markSeen(ids: MilestoneId[]): void {
  setJSON(KEY, { v: 1, seen: [...new Set([...seenMilestones(), ...ids])] } satisfies Record_);
}
