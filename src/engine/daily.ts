import { CHUNK_SIZE, PUZZLES_PER_DIFFICULTY, puzzleId, type Difficulty } from './types';

/** Difficulty by UTC weekday, Sunday first. */
export const DAILY_SCHEDULE: readonly Difficulty[] = [
  'medium', // Sunday
  'easy', // Monday
  'easy', // Tuesday
  'medium', // Wednesday
  'medium', // Thursday
  'hard', // Friday
  'expert', // Saturday
];

const DAY_MS = 86_400_000;
/** Prime, coprime with 2000, so consecutive days never repeat inside one pool for years. */
const STRIDE = 7919;

export function utcDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function parseUtcDate(text: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const date = new Date(`${text}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || utcDateString(date) !== text ? null : date;
}

export function dayNumber(date: Date): number {
  return Math.floor(date.getTime() / DAY_MS);
}

export function addDays(text: string, days: number): string {
  const date = parseUtcDate(text);
  if (!date) throw new Error(`Invalid date ${text}`);
  return utcDateString(new Date(date.getTime() + days * DAY_MS));
}

export interface DailyChoice {
  date: string;
  difficulty: Difficulty;
  /** Index inside the difficulty's 2,000 puzzles. */
  index: number;
  id: string;
  /** Chunk file number and position inside it. */
  chunk: number;
  offset: number;
}

/** Deterministic daily puzzle for a UTC date, identical for every player. */
export function dailyChoice(dateText: string): DailyChoice {
  const date = parseUtcDate(dateText);
  if (!date) throw new Error(`Invalid date ${dateText}`);
  const difficulty = DAILY_SCHEDULE[date.getUTCDay()];
  const index = (dayNumber(date) * STRIDE) % PUZZLES_PER_DIFFICULTY;
  return {
    date: dateText,
    difficulty,
    index,
    id: puzzleId(difficulty, index),
    chunk: Math.floor(index / CHUNK_SIZE),
    offset: index % CHUNK_SIZE,
  };
}

export function chunkFileName(chunk: number): string {
  return `${String(chunk).padStart(2, '0')}.json`;
}

/** Position inside any difficulty's 2,000 puzzles for a date. The widget uses it with a chosen difficulty. */
export function dailyIndexFor(dateText: string): { chunk: number; offset: number; index: number } {
  const date = parseUtcDate(dateText);
  if (!date) throw new Error(`Invalid date ${dateText}`);
  const index = (dayNumber(date) * STRIDE) % PUZZLES_PER_DIFFICULTY;
  return { index, chunk: Math.floor(index / CHUNK_SIZE), offset: index % CHUNK_SIZE };
}
