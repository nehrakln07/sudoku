import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeStore } from './fake-store';

// Replace the Devvit runtime with in-memory fakes. Everything else is the real route code.
const runtime = vi.hoisted(() => ({
  context: { userId: 't2_alice' as string | undefined, subredditName: 'sudoku_test' },
  username: 'alice' as string | undefined,
  submitCustomPost: vi.fn(),
  store: undefined as unknown,
}));

vi.mock('@devvit/web/server', () => ({
  context: runtime.context,
  EntrypointHeight: { REGULAR: 1, TALL: 2 },
  reddit: {
    getCurrentUsername: async () => runtime.username,
    submitCustomPost: runtime.submitCustomPost,
  },
  get redis() {
    return runtime.store;
  },
}));

import { dailyChoice, utcDateString } from '../../../src/engine/daily';
import { hasUniqueSolution } from '../../../src/engine/solver';
import { parseGrid } from '../../../src/engine/grid';
import { api } from '../../src/server/routes/api';
import { menu } from '../../src/server/routes/menu';
import { triggers } from '../../src/server/routes/triggers';
import { createPost, POST_TITLE } from '../../src/server/core/post';
import type { CompleteResponse, InitResponse, PuzzleResponse } from '../../src/shared/api';

const post = (path: string, body: unknown) => api.request(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

beforeEach(() => {
  runtime.store = new FakeStore();
  runtime.context.userId = 't2_alice';
  runtime.username = 'alice';
  runtime.submitCustomPost.mockReset().mockResolvedValue({ id: 't3_new' });
  vi.useRealTimers();
});

describe('GET /api/init', () => {
  it('returns the daily summary for a signed-in player', async () => {
    const body = (await (await api.request('/init')).json()) as InitResponse;
    expect(body).toMatchObject({ type: 'init', username: 'alice', loggedIn: true, leaderboard: [] });
    expect(body.daily.date).toBe(utcDateString(new Date()));
    expect(body.daily.difficulty).toBe(dailyChoice(body.daily.date).difficulty);
  });

  it('treats a logged-out visitor as a guest', async () => {
    runtime.context.userId = undefined;
    const body = (await (await api.request('/init')).json()) as InitResponse;
    expect(body).toMatchObject({ username: null, loggedIn: false });
  });
});

describe('GET /api/puzzle', () => {
  it('serves a valid practice puzzle for each difficulty, unranked', async () => {
    for (const mode of ['easy', 'medium', 'hard', 'expert'] as const) {
      const body = (await (await api.request(`/puzzle?mode=${mode}`)).json()) as PuzzleResponse;
      expect(body).toMatchObject({ mode, ranked: false });
      expect(body.puzzle.difficulty).toBe(mode);
      expect(hasUniqueSolution(parseGrid(body.puzzle.givens))).toBe(true);
    }
  });

  it('serves the same daily puzzle to everyone and ranks signed-in players only', async () => {
    const a = (await (await api.request('/puzzle?mode=daily')).json()) as PuzzleResponse;
    runtime.context.userId = undefined;
    const b = (await (await api.request('/puzzle?mode=daily')).json()) as PuzzleResponse;
    expect(a.puzzle.id).toBe(b.puzzle.id);
    expect(a.ranked).toBe(true);
    expect(b.ranked).toBe(false);
  });

  it('rejects an unknown mode', async () => {
    expect((await api.request('/puzzle?mode=nightmare')).status).toBe(400);
    expect((await api.request('/puzzle')).status).toBe(400);
  });
});

describe('POST /api/complete', () => {
  it('ranks a solved daily puzzle only when enough server time has passed', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-02T12:00:00Z'));
    const puzzle = ((await (await api.request('/puzzle?mode=daily')).json()) as PuzzleResponse).puzzle;

    // Instant "solve": rejected as too fast, and nothing is stored.
    const fast = (await (await post('/complete', { mode: 'daily', puzzleId: puzzle.id, grid: puzzle.solution })).json()) as CompleteResponse;
    expect(fast).toMatchObject({ solved: true, ranked: false, reason: 'too-fast' });

    vi.setSystemTime(new Date('2026-12-02T12:30:00Z'));
    const ok = (await (await post('/complete', { mode: 'daily', puzzleId: puzzle.id, grid: puzzle.solution })).json()) as CompleteResponse;
    expect(ok).toMatchObject({ solved: true, ranked: true, ms: 1_800_000, rank: 1 });
    expect(ok.leaderboard?.[0]).toMatchObject({ username: 'alice', ms: 1_800_000 });
  });

  it('does not trust a client-supplied time', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-02T12:00:00Z'));
    const puzzle = ((await (await api.request('/puzzle?mode=daily')).json()) as PuzzleResponse).puzzle;
    vi.setSystemTime(new Date('2026-12-02T12:10:00Z'));
    const res = (await (await post('/complete', { mode: 'daily', puzzleId: puzzle.id, grid: puzzle.solution, ms: 1 })).json()) as CompleteResponse;
    expect(res.ms).toBe(600_000);
  });

  it('acknowledges practice games without storing anything', async () => {
    const res = (await (await post('/complete', { mode: 'easy', puzzleId: 'easy-0000', grid: 'x' })).json()) as CompleteResponse;
    expect(res).toMatchObject({ ranked: false, reason: 'practice' });
    expect((runtime.store as FakeStore).zsets.size).toBe(0);
  });

  it('rejects malformed requests', async () => {
    expect((await post('/complete', { mode: 'daily' })).status).toBe(400);
    expect((await post('/complete', { mode: 'bogus', puzzleId: 'a', grid: 'b' })).status).toBe(400);
    expect((await api.request('/complete', { method: 'POST', body: 'not json' })).status).toBe(400);
  });
});

describe('GET /api/leaderboard', () => {
  it('starts empty', async () => {
    const body = (await (await api.request('/leaderboard')).json()) as { entries: unknown[] };
    expect(body.entries).toEqual([]);
  });
});

describe('post creation', () => {
  it('creates an interactive post that opens on the inline splash entrypoint', async () => {
    await createPost();
    expect(runtime.submitCustomPost).toHaveBeenCalledWith(
      expect.objectContaining({ title: POST_TITLE, entry: 'default', styles: expect.objectContaining({ height: 1 }) }),
    );
  });

  it('menu action creates a post and navigates to it', async () => {
    const res = await menu.request('/post-create', { method: 'POST' });
    expect(await res.json()).toEqual({ navigateTo: 'https://reddit.com/r/sudoku_test/comments/t3_new' });
  });

  it('menu action reports failure with a toast', async () => {
    runtime.submitCustomPost.mockRejectedValue(new Error('boom'));
    const res = await menu.request('/post-create', { method: 'POST' });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ showToast: expect.any(String) });
  });

  it('creates the first post when the app is installed', async () => {
    const res = await triggers.request('/on-app-install', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'AppInstall' }) });
    expect(await res.json()).toMatchObject({ status: 'success' });
    expect(runtime.submitCustomPost).toHaveBeenCalledTimes(1);
  });
});
