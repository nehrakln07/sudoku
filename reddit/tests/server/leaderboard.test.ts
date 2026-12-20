import { beforeEach, describe, expect, it } from 'vitest';
import { parseGrid } from '../../../src/engine/grid';
import { completeDaily, dailyInfo, MIN_MS_PER_EMPTY_CELL, startDaily, topEntries, type Player } from '../../src/server/core/leaderboard';
import { countEmptyCells } from '../../src/server/core/grid';
import { dailyPuzzle } from '../../src/server/core/library';
import { FakeStore } from './fake-store';

const DATE = '2026-12-02';
const { puzzle } = dailyPuzzle(DATE);
const minMs = countEmptyCells(parseGrid(puzzle.givens)) * MIN_MS_PER_EMPTY_CELL;
const T0 = Date.UTC(2026, 11, 2, 12, 0, 0);

const alice: Player = { userId: 't2_alice', username: 'alice' };
const bob: Player = { userId: 't2_bob', username: 'bob' };
const guest: Player = { userId: undefined, username: undefined };
const solved = { puzzleId: puzzle.id, grid: puzzle.solution };

let store: FakeStore;
beforeEach(() => {
  store = new FakeStore();
});

describe('startDaily', () => {
  it('only ranks signed-in players', async () => {
    expect(await startDaily(store, DATE, guest, T0)).toBe(false);
    expect(await startDaily(store, DATE, alice, T0)).toBe(true);
  });

  it('keeps the first start time when the post is reloaded', async () => {
    await startDaily(store, DATE, alice, T0);
    await startDaily(store, DATE, alice, T0 + 60_000);
    const result = await completeDaily(store, DATE, alice, solved, T0 + minMs + 5_000);
    expect(result.ms).toBe(minMs + 5_000);
  });

  it('is not rankable again once the player has a time', async () => {
    await startDaily(store, DATE, alice, T0);
    await completeDaily(store, DATE, alice, solved, T0 + minMs + 1_000);
    expect(await startDaily(store, DATE, alice, T0 + 10 * minMs)).toBe(false);
  });
});

describe('completeDaily', () => {
  it('ranks a valid solve using the server clock', async () => {
    await startDaily(store, DATE, alice, T0);
    const result = await completeDaily(store, DATE, alice, solved, T0 + minMs + 10_000);
    expect(result).toMatchObject({ solved: true, ranked: true, ms: minMs + 10_000, rank: 1 });
    expect(result.leaderboard).toEqual([{ rank: 1, username: 'alice', ms: minMs + 10_000 }]);
  });

  it('orders players fastest first', async () => {
    await startDaily(store, DATE, alice, T0);
    await startDaily(store, DATE, bob, T0);
    await completeDaily(store, DATE, alice, solved, T0 + minMs + 30_000);
    const bobResult = await completeDaily(store, DATE, bob, solved, T0 + minMs + 5_000);
    expect(bobResult.rank).toBe(1);
    expect((await topEntries(store, DATE)).map((e) => e.username)).toEqual(['bob', 'alice']);
  });

  it('rejects a grid that is not the solution', async () => {
    await startDaily(store, DATE, alice, T0);
    const wrong = puzzle.solution.slice(0, 80) + (puzzle.solution.endsWith('1') ? '2' : '1');
    const result = await completeDaily(store, DATE, alice, { puzzleId: puzzle.id, grid: wrong }, T0 + minMs + 1_000);
    expect(result).toMatchObject({ solved: false, ranked: false, reason: 'wrong-grid' });
    expect(await topEntries(store, DATE)).toEqual([]);
  });

  it('rejects malformed grids and puzzles that are not today’s', async () => {
    await startDaily(store, DATE, alice, T0);
    expect((await completeDaily(store, DATE, alice, { puzzleId: puzzle.id, grid: puzzle.givens }, T0 + minMs)).reason).toBe('wrong-grid');
    expect((await completeDaily(store, DATE, alice, { puzzleId: puzzle.id, grid: 'x' }, T0 + minMs)).reason).toBe('wrong-grid');
    expect((await completeDaily(store, DATE, alice, { puzzleId: 'easy-0000-nope', grid: puzzle.solution }, T0 + minMs)).reason).toBe('wrong-grid');
  });

  it('rejects implausibly fast times', async () => {
    await startDaily(store, DATE, alice, T0);
    const result = await completeDaily(store, DATE, alice, solved, T0 + minMs - 1);
    expect(result).toMatchObject({ solved: true, ranked: false, reason: 'too-fast' });
    expect(await topEntries(store, DATE)).toEqual([]);
  });

  it('refuses to rank without a recorded start', async () => {
    const result = await completeDaily(store, DATE, alice, solved, T0 + 10 * minMs);
    expect(result).toMatchObject({ solved: true, ranked: false, reason: 'not-started' });
  });

  it('does not rank logged-out players but confirms the solve', async () => {
    const result = await completeDaily(store, DATE, guest, solved, T0 + 10 * minMs);
    expect(result).toMatchObject({ solved: true, ranked: false, reason: 'logged-out' });
  });

  it('keeps the first result when the same player submits twice', async () => {
    await startDaily(store, DATE, alice, T0);
    const first = await completeDaily(store, DATE, alice, solved, T0 + minMs + 1_000);
    const second = await completeDaily(store, DATE, alice, solved, T0 + minMs + 90_000);
    expect(second).toMatchObject({ ranked: false, reason: 'already-completed', ms: first.ms, rank: 1 });
    expect(await topEntries(store, DATE)).toHaveLength(1);
  });

  it('keeps a separate board per day', async () => {
    await startDaily(store, DATE, alice, T0);
    await completeDaily(store, DATE, alice, solved, T0 + minMs + 1_000);
    expect(await topEntries(store, '2026-12-03')).toEqual([]);
  });
});

describe('dailyInfo', () => {
  it('reports the schedule difficulty and the player’s result', async () => {
    expect((await dailyInfo(store, DATE, alice)).completed).toBeNull();
    await startDaily(store, DATE, alice, T0);
    await completeDaily(store, DATE, alice, solved, T0 + minMs + 2_000);
    const info = await dailyInfo(store, DATE, alice);
    expect(info.difficulty).toBe(dailyPuzzle(DATE).difficulty);
    expect(info.completed).toEqual({ ms: minMs + 2_000, rank: 1 });
    expect((await dailyInfo(store, DATE, guest)).completed).toBeNull();
  });
});
