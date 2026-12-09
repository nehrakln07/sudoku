import './styles.css';
import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { requestExpandedMode } from '@devvit/web/client';
import { DIFFICULTIES } from '../../../src/engine/types';
import { getInit } from './api';
import { labels } from './labels';
import type { DailyInfo } from '../shared/api';

/** A decorative 3x3 box for the splash. */
const PREVIEW_DIGITS = ['5', '3', '', '', '7', '', '6', '', ''];

/**
 * The inline post preview. It must not scroll, so it is a compact launch screen:
 * what the game is, today's daily puzzle, and one clear button that opens the expanded game.
 */
function Splash() {
  const [daily, setDaily] = useState<DailyInfo | null>(null);

  useEffect(() => {
    // Purely decorative. If it fails the splash still works.
    getInit()
      .then((init) => setDaily(init.daily))
      .catch(() => undefined);
  }, []);

  return (
    <main class="splash">
      <div class="splash__grid" aria-hidden="true">
        {PREVIEW_DIGITS.map((digit, i) => (
          <i key={i}>{digit}</i>
        ))}
      </div>
      <h1>Sudoku Toki</h1>
      <p>
        Free Sudoku in four levels ({DIFFICULTIES.map((d) => labels.difficulties[d]).join(', ')}) plus a daily puzzle.
      </p>
      {daily && (
        <p class="badge" aria-label="Today's puzzle">
          Today: {labels.difficulties[daily.difficulty]}
        </p>
      )}
      <button type="button" class="btn btn--primary splash__play" onClick={(e) => requestExpandedMode(e, 'game')}>
        Play Sudoku
      </button>
    </main>
  );
}

render(<Splash />, document.getElementById('root')!);
