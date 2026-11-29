import { addDays } from '../engine/daily';
import { DIFFICULTIES, type Difficulty } from '../engine/types';
import { getJSON, setJSON } from './storage';

export interface LevelStats {
  played: number;
  wins: number;
  /** Best time in ms, null before the first win. */
  bestMs: number | null;
  totalMs: number;
}

export interface DailyStreak {
  current: number;
  longest: number;
  /** UTC date (YYYY-MM-DD) of the last daily win that counted toward the streak. */
  lastWin: string | null;
}

/** One finished game, kept for the skill rating. */
export interface Solve {
  ms: number;
  hints: number;
  mistakes: number;
}

export interface Stats {
  v: 1;
  levels: Record<Difficulty, LevelStats>;
  daily: DailyStreak;
  /** The last few solves per level (newest last). Older saves do not have it. */
  recent: Record<Difficulty, Solve[]>;
}

export const RECENT_LIMIT = 10;

const KEY = 'sh:stats';

export function emptyStats(): Stats {
  const levels = {} as Record<Difficulty, LevelStats>;
  for (const d of DIFFICULTIES) levels[d] = { played: 0, wins: 0, bestMs: null, totalMs: 0 };
  const recent = {} as Record<Difficulty, Solve[]>;
  for (const d of DIFFICULTIES) recent[d] = [];
  return { v: 1, levels, daily: { current: 0, longest: 0, lastWin: null }, recent };
}

export function loadStats(): Stats {
  const saved = getJSON<Partial<Stats>>(KEY);
  const base = emptyStats();
  if (!saved || saved.v !== 1) return base;
  for (const d of DIFFICULTIES) {
    const level = saved.levels?.[d];
    if (level) base.levels[d] = { ...base.levels[d], ...level };
  }
  if (saved.daily) base.daily = { ...base.daily, ...saved.daily };
  for (const d of DIFFICULTIES) {
    const list = saved.recent?.[d];
    if (Array.isArray(list)) base.recent[d] = list.filter((x) => x && Number.isFinite(x.ms)).slice(-RECENT_LIMIT);
  }
  return base;
}

function save(stats: Stats): Stats {
  setJSON(KEY, stats);
  return stats;
}

/** Counts a started game (called once, on the first move). */
export function recordStart(difficulty: Difficulty): Stats {
  const stats = loadStats();
  stats.levels[difficulty].played++;
  return save(stats);
}

export interface WinOutcome {
  stats: Stats;
  newBest: boolean;
  streak: number;
}

/**
 * Records a win. `dailyDate` is set for daily puzzles; only a win on the
 * current UTC day extends the streak.
 */
export function recordWin(
  difficulty: Difficulty,
  elapsedMs: number,
  options: { dailyDate?: string; today?: string; hints?: number; mistakes?: number } = {},
): WinOutcome {
  const stats = loadStats();
  const level = stats.levels[difficulty];
  level.wins++;
  level.totalMs += elapsedMs;
  const newBest = level.bestMs === null || elapsedMs < level.bestMs;
  if (newBest) level.bestMs = elapsedMs;

  stats.recent[difficulty] = [...stats.recent[difficulty], { ms: elapsedMs, hints: options.hints ?? 0, mistakes: options.mistakes ?? 0 }].slice(-RECENT_LIMIT);

  const { dailyDate, today } = options;
  if (dailyDate && today && dailyDate === today) {
    const daily = stats.daily;
    if (daily.lastWin !== dailyDate) {
      daily.current = daily.lastWin === addDays(dailyDate, -1) ? daily.current + 1 : 1;
      daily.longest = Math.max(daily.longest, daily.current);
      daily.lastWin = dailyDate;
    }
  }
  save(stats);
  return { stats, newBest, streak: currentStreak(stats, today ?? dailyDate ?? '') };
}

/** Current streak as it should be shown today: a missed day resets it to zero. */
export function currentStreak(stats: Stats, today: string): number {
  const { lastWin, current } = stats.daily;
  if (!lastWin || !today) return lastWin ? current : 0;
  return lastWin === today || lastWin === addDays(today, -1) ? current : 0;
}

export function averageMs(level: LevelStats): number | null {
  return level.wins > 0 ? Math.round(level.totalMs / level.wins) : null;
}

export function formatTime(ms: number): string {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
