import { DIFFICULTIES } from '../../../src/engine/types';
import type { InitResponse, PlayMode } from '../shared/api';
import { formatTime } from './format';
import { labels } from './labels';
import { Leaderboard } from './Leaderboard';

interface Props {
  init: InitResponse;
  onStart: (mode: PlayMode) => void;
  onLogin: () => void;
  onOpenSite: () => void;
}

export function Menu({ init, onStart, onLogin, onOpenSite }: Props) {
  const { daily } = init;
  return (
    <main class="menu">
      <h1 class="menu__title">Sudoku Toki</h1>
      <p class="muted">{init.username ? `Welcome, u/${init.username}.` : 'Free Sudoku, right here in Reddit.'}</p>

      <section class="panel" aria-labelledby="daily-title">
        <h2 id="daily-title">Daily puzzle</h2>
        <p>
          <span class="badge">{labels.difficulties[daily.difficulty]}</span> <span class="muted">{daily.date} · same puzzle for everyone</span>
        </p>
        {daily.completed ? (
          <p>
            You solved it in <strong>{formatTime(daily.completed.ms)}</strong> (rank #{daily.completed.rank}).
          </p>
        ) : null}
        <button type="button" class="btn btn--primary" onClick={() => onStart('daily')}>
          {daily.completed ? 'Play again (unranked)' : 'Play today’s puzzle'}
        </button>
        {!init.loggedIn && (
          <p class="muted">
            <button type="button" class="btn btn--quiet" onClick={onLogin}>
              Log in
            </button>{' '}
            to save your time on the leaderboard.
          </p>
        )}
      </section>

      <section class="panel" aria-labelledby="practice-title">
        <h2 id="practice-title">Practice</h2>
        <div class="levels">
          {DIFFICULTIES.map((level) => (
            <button key={level} type="button" class="btn" onClick={() => onStart(level)}>
              {labels.difficulties[level]}
            </button>
          ))}
        </div>
      </section>

      <Leaderboard entries={init.leaderboard} me={init.username} />

      <p class="menu__footer">
        <button type="button" class="btn btn--quiet" onClick={onOpenSite}>
          Play the full game on sudokutoki.com
        </button>
      </p>
    </main>
  );
}
