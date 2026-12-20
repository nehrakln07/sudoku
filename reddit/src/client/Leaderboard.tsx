import type { LeaderboardEntry } from '../shared/api';
import { formatTime } from './format';

interface Props {
  entries: LeaderboardEntry[];
  /** Highlights the signed-in player's row. */
  me?: string | null;
  title?: string;
}

export function Leaderboard({ entries, me, title = "Today's fastest solvers" }: Props) {
  return (
    <section class="board-list" aria-label={title}>
      <h3>{title}</h3>
      {entries.length === 0 ? (
        <p class="muted">No finishers yet. Be the first!</p>
      ) : (
        <ol>
          {entries.map((entry) => (
            <li key={entry.rank} class={entry.username === me ? 'is-me' : undefined}>
              <span class="board-list__rank">{entry.rank}</span>
              <span class="board-list__name">u/{entry.username}</span>
              <span class="board-list__time">{formatTime(entry.ms)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
