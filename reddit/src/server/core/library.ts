/// <reference types="vite/client" />
import { dailyChoice } from '../../../../src/engine/daily';
import { DIFFICULTIES, PUZZLES_PER_DIFFICULTY, type Difficulty, type Puzzle } from '../../../../src/engine/types';

/**
 * The pre-generated puzzle library shared with the website (public/puzzles/<level>/NN.json).
 * It is bundled into the server, so nothing is generated at request time and no network is needed.
 */
const files = import.meta.glob<Puzzle[]>('../../../../public/puzzles/*/*.json', { eager: true, import: 'default' });

const pools = new Map<Difficulty, Puzzle[]>();

for (const level of DIFFICULTIES) {
  const entries = Object.entries(files)
    .filter(([path]) => path.includes(`/puzzles/${level}/`))
    .sort(([a], [b]) => a.localeCompare(b));
  pools.set(
    level,
    entries.flatMap(([, puzzles]) => puzzles),
  );
}

export function poolSize(level: Difficulty): number {
  return pools.get(level)?.length ?? 0;
}

export function puzzleAt(level: Difficulty, index: number): Puzzle {
  const pool = pools.get(level);
  const puzzle = pool?.[index];
  if (!puzzle) throw new Error(`No ${level} puzzle at index ${index}`);
  return puzzle;
}

/** A random practice puzzle. `random` is injectable for tests. */
export function randomPuzzle(level: Difficulty, random: () => number = Math.random): Puzzle {
  const size = poolSize(level) || PUZZLES_PER_DIFFICULTY;
  return puzzleAt(level, Math.floor(random() * size));
}

/** The same puzzle for every player on a given UTC date. */
export function dailyPuzzle(date: string): { puzzle: Puzzle; difficulty: Difficulty } {
  const choice = dailyChoice(date);
  return { puzzle: puzzleAt(choice.difficulty, choice.index), difficulty: choice.difficulty };
}

/** True when `id` is the daily puzzle of `date`. */
export function isDailyPuzzleId(date: string, id: string): boolean {
  return dailyChoice(date).id === id;
}
