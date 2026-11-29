/** Build-time access to the generated puzzle files (never bundled into the browser). */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chunkFileName, dailyChoice, utcDateString, type DailyChoice } from '../engine/daily';
import { CHUNK_SIZE, type Difficulty, type Puzzle } from '../engine/types';

const cache = new Map<string, Puzzle[]>();

function readChunk(difficulty: Difficulty, chunk: number): Puzzle[] {
  const file = join(process.cwd(), 'public', 'puzzles', difficulty, chunkFileName(chunk));
  let list = cache.get(file);
  if (!list) {
    list = JSON.parse(readFileSync(file, 'utf8')) as Puzzle[];
    cache.set(file, list);
  }
  return list;
}

export function readPuzzle(difficulty: Difficulty, index: number): Puzzle {
  const puzzle = readChunk(difficulty, Math.floor(index / CHUNK_SIZE))[index % CHUNK_SIZE];
  if (!puzzle) throw new Error(`Missing puzzle ${difficulty} #${index}`);
  return puzzle;
}

export function readDailyPuzzle(date: string): { choice: DailyChoice; puzzle: Puzzle } {
  const choice = dailyChoice(date);
  return { choice, puzzle: readPuzzle(choice.difficulty, choice.index) };
}

/** UTC date of the build, used for "today" and the archive window. */
export function buildDate(): string {
  return utcDateString(new Date());
}

export function countClues(puzzle: Puzzle): number {
  return puzzle.givens.replace(/0/g, '').length;
}
