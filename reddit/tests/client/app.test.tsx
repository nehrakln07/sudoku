// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { App, type Platform } from '../../src/client/App';
import type { CompleteResponse, InitResponse, PlayMode, PuzzleResponse } from '../../src/shared/api';
import { enter, puzzleResponse, solveByTapping } from './helpers';

const init = (overrides: Partial<InitResponse> = {}): InitResponse => ({
  type: 'init',
  username: 'alice',
  loggedIn: true,
  daily: { date: '2026-12-02', difficulty: 'medium', completed: null },
  leaderboard: [{ rank: 1, username: 'zed', ms: 61_000 }],
  ...overrides,
});

interface Routes {
  init?: () => Response | Promise<Response>;
  puzzle?: (mode: PlayMode) => Response | Promise<Response>;
  complete?: (body: unknown) => Response | Promise<Response>;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function mockApi(routes: Routes) {
  const calls: string[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string, options?: RequestInit) => {
      calls.push(input.split('?')[0]!);
      if (input === '/api/init') return (routes.init ?? (() => json(init())))();
      if (input.startsWith('/api/puzzle')) {
        const mode = new URL(input, 'http://x').searchParams.get('mode') as PlayMode;
        return (routes.puzzle ?? ((m) => json(puzzleResponse(m, false, 'easy'))))(mode);
      }
      if (input === '/api/complete') return (routes.complete ?? (() => json({ type: 'complete', solved: true, ranked: false, reason: 'practice' })))(JSON.parse(String(options?.body)));
      throw new Error(`unexpected ${input}`);
    }),
  );
  return calls;
}

const platform = (): Platform => ({ openSite: vi.fn(), login: vi.fn() });

beforeEach(() => vi.unstubAllGlobals());
afterEach(cleanup);

describe('App: loading and errors', () => {
  it('shows a loading state, then the menu', async () => {
    mockApi({});
    render(<App platform={platform()} />);
    expect(screen.getByRole('status').textContent).toContain('Loading');
    expect(await screen.findByText('Daily puzzle')).toBeTruthy();
    expect(screen.getByText('u/zed')).toBeTruthy();
  });

  it('shows an error with retry when the game cannot load, and recovers', async () => {
    let fail = true;
    mockApi({ init: () => (fail ? json({ status: 'error', message: 'Could not load the game.' }, 500) : json(init())) });
    render(<App platform={platform()} />);
    expect((await screen.findByRole('alert')).textContent).toBe('Could not load the game.');
    fail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Daily puzzle')).toBeTruthy();
  });

  it('shows a friendly error when the network is down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    render(<App platform={platform()} />);
    expect((await screen.findByRole('alert')).textContent).toContain('Could not reach Reddit');
  });

  it('keeps the menu reachable when a puzzle fails to load', async () => {
    let fail = true;
    mockApi({ puzzle: (mode) => (fail ? json({ status: 'error', message: 'Could not load a puzzle.' }, 500) : json(puzzleResponse(mode))) });
    render(<App platform={platform()} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Easy' }));
    expect((await screen.findByRole('alert')).textContent).toBe('Could not load a puzzle.');
    fail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('grid')).toBeTruthy();
  });
});

describe('App: practice game', () => {
  it('plays from the menu to the completion screen without ranking', async () => {
    const calls = mockApi({});
    const { container } = render(<App platform={platform()} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Easy' }));
    await screen.findByRole('grid');
    solveByTapping(container as HTMLElement, puzzleResponse('easy').puzzle);
    expect(await screen.findByRole('heading', { name: labelsWinTitle() })).toBeTruthy();
    expect(screen.getByText('Easy')).toBeTruthy();
    expect(calls).not.toContain('/api/complete');
  });

  it('restarts the same puzzle with a clean board and returns to the menu', async () => {
    mockApi({});
    const { container } = render(<App platform={platform()} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Easy' }));
    await screen.findByRole('grid');
    const puzzle = puzzleResponse('easy').puzzle;
    const filled = () => (container as HTMLElement).querySelectorAll('.cell__value').length;
    const start = filled();
    const empties = puzzle.givens.split('').flatMap((c, i) => (c === '0' ? [i] : [])).slice(0, 3);
    for (const cell of empties) enter(container as HTMLElement, cell, Number(puzzle.solution[cell]));
    expect(filled()).toBe(start + 3);
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }));
    await waitFor(() => expect(filled()).toBe(start));
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(await screen.findByText('Daily puzzle')).toBeTruthy();
  });

  it('opens the full website from the menu', async () => {
    mockApi({});
    const p = platform();
    render(<App platform={p} />);
    fireEvent.click(await screen.findByRole('button', { name: /sudokutoki\.com/ }));
    expect(p.openSite).toHaveBeenCalledWith('https://www.sudokutoki.com/?utm_source=reddit&utm_medium=devvit&utm_campaign=reddit_app');
  });
});

describe('App: daily challenge', () => {
  const dailyResponse = (ranked: boolean): PuzzleResponse => puzzleResponse('daily', ranked, 'medium', 3);

  async function playDaily(complete: (body: unknown) => Response, loggedIn = true) {
    const bodies: unknown[] = [];
    mockApi({
      init: () => json(init(loggedIn ? {} : { username: null, loggedIn: false })),
      puzzle: () => json(dailyResponse(loggedIn)),
      complete: (body) => {
        bodies.push(body);
        return complete(body);
      },
    });
    const p = platform();
    const { container } = render(<App platform={p} />);
    fireEvent.click(await screen.findByRole('button', { name: /Play today/ }));
    await screen.findByRole('grid');
    solveByTapping(container as HTMLElement, dailyResponse(true).puzzle);
    return { bodies, p };
  }

  it('submits the solved grid and shows the server rank and time', async () => {
    const result: CompleteResponse = { type: 'complete', solved: true, ranked: true, ms: 123_000, rank: 2, leaderboard: [{ rank: 1, username: 'zed', ms: 61_000 }, { rank: 2, username: 'alice', ms: 123_000 }] };
    const { bodies } = await playDaily(() => json(result));
    expect(await screen.findByText('Rank #2 today.')).toBeTruthy();
    expect(screen.getAllByText('2:03')).toHaveLength(2); // the result and the leaderboard row
    expect(bodies).toEqual([{ mode: 'daily', puzzleId: dailyResponse(true).puzzle.id, grid: dailyResponse(true).puzzle.solution }]);
  });

  it('explains when a result was not ranked', async () => {
    await playDaily(() => json({ type: 'complete', solved: true, ranked: false, reason: 'too-fast' }));
    expect(await screen.findByText(/too fast to be verified/)).toBeTruthy();
  });

  it('offers login after a logged-out solve', async () => {
    const { p } = await playDaily(() => json({ type: 'complete', solved: true, ranked: false, reason: 'logged-out' }), false);
    fireEvent.click(await screen.findByRole('button', { name: 'Log in' }));
    expect(p.login).toHaveBeenCalled();
  });

  it('still celebrates the solve when saving fails', async () => {
    await playDaily(() => json({ status: 'error', message: 'nope' }, 500));
    expect(await screen.findByText(/could not be saved/)).toBeTruthy();
    expect(screen.getByRole('heading', { name: labelsWinTitle() })).toBeTruthy();
  });

  it('shows an existing result on the menu', async () => {
    mockApi({ init: () => json(init({ daily: { date: '2026-12-02', difficulty: 'medium', completed: { ms: 150_000, rank: 4 } } })) });
    render(<App platform={platform()} />);
    expect(await screen.findByText('2:30')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Play again (unranked)' })).toBeTruthy();
  });
});

function labelsWinTitle(): string {
  return 'Solved!';
}
