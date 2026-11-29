import { DIFFICULTIES, type Difficulty } from '../engine/types';
import type { Solve, Stats } from './stats';

/** A comfortable solving time per level, in milliseconds. */
export const PAR_MS: Record<Difficulty, number> = {
  easy: 6 * 60_000,
  medium: 12 * 60_000,
  hard: 25 * 60_000,
  expert: 45 * 60_000,
};

const BASE: Record<Difficulty, number> = { easy: 800, medium: 1200, hard: 1600, expert: 2000 };

/** Wins needed on a level before it counts toward the suggestion. */
export const WINS_TO_JUDGE = 3;
/** Average performance at or above this means the level is comfortable. */
export const COMFORTABLE = 1;

/** 1.0 = par time with no help. Faster is higher, hints and mistakes cost points. */
export function performance(level: Difficulty, solve: Solve): number {
  const speed = Math.min(2, Math.max(0.4, PAR_MS[level] / Math.max(1000, solve.ms)));
  return Math.max(0.1, speed - 0.15 * solve.hints - 0.05 * Math.min(solve.mistakes, 6));
}

function average(level: Difficulty, solves: Solve[]): number {
  return solves.reduce((sum, s) => sum + performance(level, s), 0) / solves.length;
}

export interface SkillSummary {
  /** Null until the first win. */
  rating: number | null;
  /** The level to try next, null until the first win. */
  suggested: Difficulty | null;
  /** True once there are enough solves for the number to settle. */
  provisional: boolean;
  /** Levels the player handles comfortably. */
  comfortable: Difficulty[];
}

/**
 * Local skill rating from recent solve times, hints and mistakes. Every level
 * contributes base + 500 * (performance - 1), weighted by how many recent solves it has.
 */
export function summariseSkill(stats: Stats): SkillSummary {
  let weighted = 0;
  let weight = 0;
  let total = 0;
  const comfortable: Difficulty[] = [];
  let suggested: Difficulty | null = null;

  for (const level of DIFFICULTIES) {
    const solves = stats.recent[level];
    if (solves.length === 0) continue;
    total += solves.length;
    const avg = average(level, solves);
    weighted += (BASE[level] + 500 * (avg - 1)) * solves.length;
    weight += solves.length;
    if (solves.length >= WINS_TO_JUDGE && avg >= COMFORTABLE) comfortable.push(level);
  }
  if (total === 0) return { rating: null, suggested: null, provisional: true, comfortable };

  // Suggest the first level that is not yet comfortable, so there is always a next step.
  for (const level of DIFFICULTIES) {
    if (!comfortable.includes(level)) {
      suggested = level;
      break;
    }
  }
  return {
    rating: Math.round(weighted / weight),
    suggested: suggested ?? 'expert',
    provisional: total < 5,
    comfortable,
  };
}
