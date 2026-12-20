import { countEmptyCells } from './grid';
import type { CompleteResponse, DailyInfo, LeaderboardEntry, UnrankedReason } from '../../shared/api';
import { dailyChoice } from '../../../../src/engine/daily';
import { parseGrid } from '../../../../src/engine/grid';
import { dailyPuzzle, isDailyPuzzleId } from './library';

/** The few Redis commands this module needs. `@devvit/web/server`'s `redis` satisfies it. */
export interface KeyValueStore {
  get(key: string): Promise<string | undefined>;
  set(key: string, value: string, options?: { nx?: boolean; expiration?: Date }): Promise<string>;
  zAdd(key: string, ...members: { member: string; score: number }[]): Promise<number>;
  zRank(key: string, member: string): Promise<number | undefined>;
  zScore(key: string, member: string): Promise<number | undefined>;
  zRange(
    key: string,
    start: number | string,
    stop: number | string,
    options?: { reverse?: boolean; by: 'score' | 'lex' | 'rank' },
  ): Promise<{ member: string; score: number }[]>;
}

export interface Player {
  /** Undefined when logged out. */
  userId: string | undefined;
  username: string | undefined;
}

/** A human cannot enter digits faster than this, so quicker "solves" are rejected. */
export const MIN_MS_PER_EMPTY_CELL = 400;
const TTL_MS = 3 * 86_400_000;
export const LEADERBOARD_SIZE = 10;

const startKey = (date: string, userId: string) => `daily:${date}:start:${userId}`;
const boardKey = (date: string) => `daily:${date}:board`;

function expiry(now: number): Date {
  return new Date(now + TTL_MS);
}

export async function topEntries(store: KeyValueStore, date: string, count = LEADERBOARD_SIZE): Promise<LeaderboardEntry[]> {
  const rows = await store.zRange(boardKey(date), 0, count - 1, { by: 'rank' });
  return rows.map((row, i) => ({ rank: i + 1, username: row.member, ms: row.score }));
}

/** Today's daily summary for a player. */
export async function dailyInfo(store: KeyValueStore, date: string, player: Player): Promise<DailyInfo> {
  const { difficulty } = dailyChoice(date);
  let completed: DailyInfo['completed'] = null;
  if (player.username) {
    const [ms, rank] = await Promise.all([store.zScore(boardKey(date), player.username), store.zRank(boardKey(date), player.username)]);
    if (ms !== undefined && rank !== undefined) completed = { ms, rank: rank + 1 };
  }
  return { date, difficulty, completed };
}

/**
 * Records when a signed-in player first opened today's puzzle. The first call wins (`nx`), so
 * reloading the post cannot reset the clock. Returns whether the attempt can still be ranked.
 */
export async function startDaily(store: KeyValueStore, date: string, player: Player, now: number): Promise<boolean> {
  if (!player.userId || !player.username) return false;
  const info = await dailyInfo(store, date, player);
  if (info.completed) return false;
  await store.set(startKey(date, player.userId), String(now), { nx: true, expiration: expiry(now) });
  return true;
}

/**
 * Validates a finished daily puzzle and ranks it.
 *
 * The client's own clock is never used. The time is `now - start`, where `start` was written by
 * the server when the player first asked for the puzzle, and the grid must equal the stored solution.
 */
export async function completeDaily(
  store: KeyValueStore,
  date: string,
  player: Player,
  input: { puzzleId: string; grid: string },
  now: number,
): Promise<CompleteResponse> {
  const unranked = (solved: boolean, reason: UnrankedReason): CompleteResponse => ({ type: 'complete', solved, ranked: false, reason });

  if (!isDailyPuzzleId(date, input.puzzleId)) return unranked(false, 'wrong-grid');
  const { puzzle } = dailyPuzzle(date);
  if (!/^[1-9]{81}$/.test(input.grid) || input.grid !== puzzle.solution) return unranked(false, 'wrong-grid');
  if (!player.userId || !player.username) return unranked(true, 'logged-out');

  const info = await dailyInfo(store, date, player);
  if (info.completed) {
    return { type: 'complete', solved: true, ranked: false, reason: 'already-completed', ms: info.completed.ms, rank: info.completed.rank };
  }

  const started = await store.get(startKey(date, player.userId));
  const startedAt = started === undefined ? NaN : Number(started);
  if (!Number.isFinite(startedAt) || startedAt > now) return unranked(true, 'not-started');

  const ms = now - startedAt;
  const minMs = countEmptyCells(parseGrid(puzzle.givens)) * MIN_MS_PER_EMPTY_CELL;
  if (ms < minMs) return unranked(true, 'too-fast');

  // The `completed` check above already guards repeat submissions (one entry per username).
  await store.zAdd(boardKey(date), { member: player.username, score: ms });
  const rank = await store.zRank(boardKey(date), player.username);
  return {
    type: 'complete',
    solved: true,
    ranked: true,
    ms,
    ...(rank !== undefined ? { rank: rank + 1 } : {}),
    leaderboard: await topEntries(store, date),
  };
}
