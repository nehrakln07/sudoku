import type { CompleteResponse, PuzzleResponse } from '../shared/api';
import type { WinInfo } from './Play';
import { formatTime } from './format';
import { labels } from './labels';
import { Leaderboard } from './Leaderboard';

export type Saved = { state: 'saving' } | { state: 'done'; result: CompleteResponse | null } | { state: 'failed' };

interface Props {
  response: PuzzleResponse;
  win: WinInfo;
  saved: Saved;
  username: string | null;
  onAgain: () => void;
  onLogin: () => void;
  onOpenSite: () => void;
}

const REASONS: Record<string, string> = {
  'logged-out': 'Log in to put your time on the leaderboard.',
  'already-completed': 'You already have a time on today’s leaderboard.',
  'not-started': 'This attempt could not be timed, so it was not ranked.',
  'too-fast': 'That time was too fast to be verified, so it was not ranked.',
  'wrong-grid': 'The result could not be verified.',
};

export function WinScreen({ response, win, saved, username, onAgain, onLogin, onOpenSite }: Props) {
  const isDaily = response.mode === 'daily';
  const result = saved.state === 'done' ? saved.result : null;
  const ranked = result?.ranked === true;
  // A ranked result shows the server's time, the one that counts. Everything else shows this device's time.
  const ms = ranked && result?.ms !== undefined ? result.ms : win.ms;

  return (
    <main class="win" aria-labelledby="win-title">
      <h1 id="win-title">{labels.win.title}</h1>
      <dl class="dialog__stats">
        <div>
          <dt>{labels.win.time}</dt>
          <dd>{formatTime(ms)}</dd>
        </div>
        <div>
          <dt>Difficulty</dt>
          <dd>{labels.difficulties[response.puzzle.difficulty]}</dd>
        </div>
        <div>
          <dt>{labels.win.mistakes}</dt>
          <dd>{win.mistakes}</dd>
        </div>
      </dl>
      {win.hints > 0 && <p class="muted">Hints used: {win.hints}</p>}

      {isDaily && (
        <div role="status" aria-live="polite">
          {saved.state === 'saving' && <p class="muted">Saving your time…</p>}
          {saved.state === 'failed' && <p>Your puzzle is solved, but the result could not be saved.</p>}
          {ranked && result?.rank !== undefined && (
            <p>
              <strong>Rank #{result.rank} today.</strong>
            </p>
          )}
          {result && !ranked && result.reason && REASONS[result.reason] && <p class="muted">{REASONS[result.reason]}</p>}
        </div>
      )}

      {ranked && result?.leaderboard && <Leaderboard entries={result.leaderboard} me={username} />}

      <div class="dialog__actions win__actions">
        <button type="button" class="btn btn--primary" onClick={onAgain}>
          Play another
        </button>
        {isDaily && result?.reason === 'logged-out' && (
          <button type="button" class="btn" onClick={onLogin}>
            Log in
          </button>
        )}
        <button type="button" class="btn" onClick={onOpenSite}>
          Full game on sudokutoki.com
        </button>
      </div>
    </main>
  );
}
