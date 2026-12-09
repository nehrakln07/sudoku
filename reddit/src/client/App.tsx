import { useCallback, useEffect, useState } from 'preact/hooks';
import type { InitResponse, PlayMode, PuzzleResponse } from '../shared/api';
import { ApiError, getInit, getPuzzle, postComplete } from './api';
import { siteLink } from './format';
import { Menu } from './Menu';
import { Play, type WinInfo } from './Play';
import { WinScreen, type Saved } from './WinScreen';

/** Reddit-specific side effects, injected so the App can be tested without the Devvit client. */
export interface Platform {
  openSite: (url: string) => void;
  login: () => void;
}

type Phase =
  | { kind: 'loading'; label: string }
  | { kind: 'error'; message: string; retry: () => void }
  | { kind: 'menu' }
  | { kind: 'play'; response: PuzzleResponse; round: number }
  | { kind: 'win'; response: PuzzleResponse; win: WinInfo; saved: Saved };

export function App({ platform }: { platform: Platform }) {
  const [init, setInit] = useState<InitResponse | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: 'loading', label: 'Loading…' });

  const loadMenu = useCallback(async () => {
    setPhase({ kind: 'loading', label: 'Loading…' });
    try {
      setInit(await getInit());
      setPhase({ kind: 'menu' });
    } catch (error) {
      setPhase({ kind: 'error', message: messageOf(error), retry: () => void loadMenu() });
    }
  }, []);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const start = useCallback(async (mode: PlayMode) => {
    setPhase({ kind: 'loading', label: 'Preparing your puzzle…' });
    try {
      const response = await getPuzzle(mode);
      setPhase({ kind: 'play', response, round: 0 });
    } catch (error) {
      setPhase({ kind: 'error', message: messageOf(error), retry: () => void start(mode) });
    }
  }, []);

  const finish = useCallback(
    async (response: PuzzleResponse, win: WinInfo) => {
      if (response.mode !== 'daily') {
        setPhase({ kind: 'win', response, win, saved: { state: 'done', result: null } });
        return;
      }
      setPhase({ kind: 'win', response, win, saved: { state: 'saving' } });
      try {
        const result = await postComplete({ mode: response.mode, puzzleId: response.puzzle.id, grid: win.grid });
        setPhase({ kind: 'win', response, win, saved: { state: 'done', result } });
      } catch {
        setPhase({ kind: 'win', response, win, saved: { state: 'failed' } });
      }
    },
    [],
  );

  switch (phase.kind) {
    case 'loading':
      return (
        <main class="center" aria-busy="true">
          <p role="status">{phase.label}</p>
        </main>
      );
    case 'error':
      return (
        <main class="center">
          <p role="alert">{phase.message}</p>
          <div class="dialog__actions">
            <button type="button" class="btn btn--primary" onClick={phase.retry}>
              Try again
            </button>
            {init && (
              <button type="button" class="btn" onClick={() => setPhase({ kind: 'menu' })}>
                Back to menu
              </button>
            )}
          </div>
        </main>
      );
    case 'menu':
      return init ? (
        <Menu init={init} onStart={(mode) => void start(mode)} onLogin={platform.login} onOpenSite={() => platform.openSite(siteLink())} />
      ) : null;
    case 'play': {
      const { response, round } = phase;
      return (
        <Play
          key={`${response.puzzle.id}-${round}`}
          response={response}
          onWin={(win) => void finish(response, win)}
          onRestart={() => setPhase({ kind: 'play', response, round: round + 1 })}
          onExit={() => void loadMenu()}
        />
      );
    }
    case 'win':
      return (
        <WinScreen
          response={phase.response}
          win={phase.win}
          saved={phase.saved}
          username={init?.username ?? null}
          onAgain={() => void loadMenu()}
          onLogin={platform.login}
          onOpenSite={() => platform.openSite(siteLink())}
        />
      );
  }
}

function messageOf(error: unknown): string {
  return error instanceof ApiError ? error.message : 'Something went wrong. Please try again.';
}
