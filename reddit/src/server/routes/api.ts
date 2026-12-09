import { Hono } from 'hono';
import { context, reddit, redis } from '@devvit/web/server';
import { utcDateString } from '../../../../src/engine/daily';
import { DIFFICULTIES, type Difficulty } from '../../../../src/engine/types';
import type {
  CompleteRequest,
  CompleteResponse,
  ErrorResponse,
  InitResponse,
  LeaderboardResponse,
  PlayMode,
  PuzzleResponse,
} from '../../shared/api';
import { completeDaily, dailyInfo, startDaily, topEntries, type Player } from '../core/leaderboard';
import { dailyPuzzle, randomPuzzle } from '../core/library';

export const api = new Hono();

const today = () => utcDateString(new Date());

async function currentPlayer(): Promise<Player> {
  const userId = context.userId;
  if (!userId) return { userId: undefined, username: undefined };
  const username = await reddit.getCurrentUsername();
  return { userId, username };
}

function isPlayMode(value: string | undefined): value is PlayMode {
  return value === 'daily' || DIFFICULTIES.includes(value as Difficulty);
}

function fail(message: string) {
  return { status: 'error', message } satisfies ErrorResponse;
}

api.get('/init', async (c) => {
  try {
    const date = today();
    const player = await currentPlayer();
    const [daily, leaderboard] = await Promise.all([dailyInfo(redis, date, player), topEntries(redis, date)]);
    return c.json<InitResponse>({
      type: 'init',
      username: player.username ?? null,
      loggedIn: Boolean(player.userId),
      daily,
      leaderboard,
    });
  } catch (error) {
    console.error('init failed', error);
    return c.json(fail('Could not load the game.'), 500);
  }
});

api.get('/puzzle', async (c) => {
  const mode = c.req.query('mode');
  if (!isPlayMode(mode)) return c.json(fail('Unknown mode.'), 400);
  try {
    if (mode === 'daily') {
      const date = today();
      const { puzzle } = dailyPuzzle(date);
      const ranked = await startDaily(redis, date, await currentPlayer(), Date.now());
      return c.json<PuzzleResponse>({ type: 'puzzle', mode, ranked, puzzle, date });
    }
    return c.json<PuzzleResponse>({ type: 'puzzle', mode, ranked: false, puzzle: randomPuzzle(mode) });
  } catch (error) {
    console.error('puzzle failed', error);
    return c.json(fail('Could not load a puzzle.'), 500);
  }
});

api.post('/complete', async (c) => {
  let body: Partial<CompleteRequest>;
  try {
    body = await c.req.json<Partial<CompleteRequest>>();
  } catch {
    return c.json(fail('Invalid request.'), 400);
  }
  if (!isPlayMode(body.mode) || typeof body.puzzleId !== 'string' || typeof body.grid !== 'string') {
    return c.json(fail('Invalid request.'), 400);
  }
  if (body.mode !== 'daily') {
    // Practice games are unranked, so there is nothing to validate or store.
    return c.json<CompleteResponse>({ type: 'complete', solved: true, ranked: false, reason: 'practice' });
  }
  try {
    const result = await completeDaily(redis, today(), await currentPlayer(), { puzzleId: body.puzzleId, grid: body.grid }, Date.now());
    return c.json<CompleteResponse>(result);
  } catch (error) {
    console.error('complete failed', error);
    return c.json(fail('Could not save your result.'), 500);
  }
});

api.get('/leaderboard', async (c) => {
  try {
    const date = today();
    return c.json<LeaderboardResponse>({ type: 'leaderboard', date, entries: await topEntries(redis, date) });
  } catch (error) {
    console.error('leaderboard failed', error);
    return c.json(fail('Could not load the leaderboard.'), 500);
  }
});
