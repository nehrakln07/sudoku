import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createGameState } from '../state';
import { gameKey, loadGame, saveGame, clearGame, markDone, loadDone } from '../persist';
import { averageMs, currentStreak, formatTime, loadStats, recordStart, recordWin } from '../stats';
import { getItem, isStorageBlocked, resetStorageForTests, setItem } from '../storage';

function fakeStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (k: string) => map.get(k) ?? null,
    key: (i: number) => [...map.keys()][i] ?? null,
    removeItem: (k: string) => void map.delete(k),
    setItem: (k: string, v: string) => void map.set(k, v),
  };
}

describe('storage wrapper', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    resetStorageForTests();
  });

  it('works with a normal localStorage', () => {
    vi.stubGlobal('localStorage', fakeStorage());
    setItem('a', '1');
    expect(getItem('a')).toBe('1');
    expect(isStorageBlocked()).toBe(false);
  });

  it('keeps working in memory when every storage call throws', () => {
    const boom = () => {
      throw new Error('SecurityError');
    };
    vi.stubGlobal('localStorage', { getItem: boom, setItem: boom, removeItem: boom });
    expect(() => setItem('a', '1')).not.toThrow();
    expect(getItem('a')).toBe('1');
    expect(isStorageBlocked()).toBe(true);
  });

  it('keeps working when touching localStorage itself throws', () => {
    vi.stubGlobal('localStorage', undefined);
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('blocked');
      },
    });
    expect(() => setItem('x', 'y')).not.toThrow();
    expect(getItem('x')).toBe('y');
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });
});

describe('statistics', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', fakeStorage());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    resetStorageForTests();
  });

  it('tracks played, wins, best and average per difficulty', () => {
    recordStart('hard');
    recordStart('hard');
    const first = recordWin('hard', 300_000);
    expect(first.newBest).toBe(true);
    const second = recordWin('hard', 500_000);
    expect(second.newBest).toBe(false);
    const level = loadStats().levels.hard;
    expect(level).toMatchObject({ played: 2, wins: 2, bestMs: 300_000 });
    expect(averageMs(level)).toBe(400_000);
    expect(loadStats().levels.easy.played).toBe(0);
  });

  it('builds and resets the daily streak', () => {
    const win = (date: string) => recordWin('medium', 1000, { dailyDate: date, today: date });
    expect(win('2026-03-01').streak).toBe(1);
    expect(win('2026-03-02').streak).toBe(2);
    expect(win('2026-03-02').streak).toBe(2); // same day twice does nothing
    expect(win('2026-03-04').streak).toBe(1); // a day was skipped
    const stats = loadStats();
    expect(stats.daily.longest).toBe(2);
    expect(currentStreak(stats, '2026-03-05')).toBe(1);
    expect(currentStreak(stats, '2026-03-06')).toBe(0);
  });

  it('does not extend the streak for archive puzzles', () => {
    recordWin('easy', 1000, { dailyDate: '2026-02-01', today: '2026-03-01' });
    expect(loadStats().daily.current).toBe(0);
  });

  it('formats times', () => {
    expect(formatTime(5_000)).toBe('00:05');
    expect(formatTime(65_000)).toBe('01:05');
    expect(formatTime(3_725_000)).toBe('1:02:05');
  });

  it('survives corrupted saved data', () => {
    setItem('sh:stats', '{not json');
    expect(loadStats().levels.easy.played).toBe(0);
    setItem('sh:stats', JSON.stringify({ v: 1, levels: { easy: { played: 3 } } }));
    expect(loadStats().levels.easy).toMatchObject({ played: 3, wins: 0, bestMs: null });
  });
});

describe('game persistence', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', fakeStorage());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    resetStorageForTests();
  });

  const puzzle = {
    id: 'easy-0000',
    givens: '530070000600195000098000060800060003400803001700020006060000280000419005000080079',
    solution: '534678912672195348198342567859761423426853791713924856961537284287419635345286179',
    difficulty: 'easy' as const,
  };

  it('round-trips a game with notes, mistakes and elapsed time', () => {
    const state = createGameState(puzzle);
    state.cells[2] = 4;
    state.notes[3] = 0b1010;
    state.mistakes = 2;
    state.started = true;
    const key = gameKey('practice', 'easy');
    saveGame(key, state, 61_234);
    const loaded = loadGame(key)!;
    expect(loaded.elapsedMs).toBe(61_234);
    expect(loaded.state.cells[2]).toBe(4);
    expect(loaded.state.notes[3]).toBe(0b1010);
    expect(loaded.state.mistakes).toBe(2);
    expect(loaded.state.puzzle.id).toBe('easy-0000');
    clearGame(key);
    expect(loadGame(key)).toBeNull();
  });

  it('rejects saves that tamper with the givens or are malformed', () => {
    const key = gameKey('daily', 'medium', '2026-03-01');
    setItem(key, '{"v":1}');
    expect(loadGame(key)).toBeNull();
    const state = createGameState(puzzle);
    saveGame(key, state, 0);
    const saved = JSON.parse(getItem(key)!);
    saved.cells = '9' + saved.cells.slice(1);
    setItem(key, JSON.stringify(saved));
    expect(loadGame(key)).toBeNull();
  });

  it('remembers solved puzzle ids per difficulty', () => {
    markDone('easy', 'easy-0001');
    markDone('easy', 'easy-0002');
    markDone('easy', 'easy-0001');
    expect(loadDone().easy).toEqual(['easy-0002', 'easy-0001']);
  });
});
