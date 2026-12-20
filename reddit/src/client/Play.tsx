import { useCallback, useEffect, useReducer, useRef, useState } from 'preact/hooks';
import { Board } from '../../../src/game/Board';
import { NumberPad } from '../../../src/game/NumberPad';
import { BulbIcon, EraseIcon, PencilIcon, RedoIcon, UndoIcon } from '../../../src/game/Icons';
import { createGameState, digitCounts, reducer } from '../../../src/game/state';
import { teachingHint } from '../../../src/engine/teach';
import type { PuzzleResponse } from '../shared/api';
import { elapsedMs, newClock, startClock, stopClock, type Clock } from './clock';
import { commandForKey } from './keymap';
import { labels } from './labels';
import { Timer } from './Timer';

export interface WinInfo {
  /** Time on this device's clock. Ranked results use the server's own measurement instead. */
  ms: number;
  mistakes: number;
  hints: number;
  /** The 81 cell values as a digit string. */
  grid: string;
}

interface Props {
  response: PuzzleResponse;
  onWin: (info: WinInfo) => void;
  onRestart: () => void;
  onExit: () => void;
  /** Injectable clock source for tests. */
  now?: () => number;
}

export function Play({ response, onWin, onRestart, onExit, now = Date.now }: Props) {
  const { puzzle, mode, ranked } = response;
  const isDaily = mode === 'daily';
  const [state, dispatch] = useReducer(reducer, puzzle, createGameState);
  const clock = useRef<Clock>(startClock(newClock(), now()));
  const [running, setRunning] = useState(true);
  const [message, setMessage] = useState('');
  const reported = useRef(false);

  const read = useCallback(() => elapsedMs(clock.current, now()), [now]);
  const act = useCallback((action: Parameters<typeof dispatch>[0]) => dispatch(action), []);

  // Stop the clock while the webview is hidden so practice times are fair.
  useEffect(() => {
    const onVisibility = () => {
      if (state.won) return;
      clock.current = document.visibilityState === 'visible' ? startClock(clock.current, now()) : stopClock(clock.current, now());
      setRunning(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [state.won, now]);

  const hint = useCallback(() => {
    if (state.won) return;
    const found = teachingHint(state.cells, state.solution, state.eliminated);
    if (!found) {
      setMessage(labels.hintNone);
      return;
    }
    const t = read();
    dispatch({ type: 'hintShow', hint: found });
    dispatch({ type: 'hintApply', t });
    setMessage('');
  }, [state.cells, state.solution, state.eliminated, state.won, read]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const command = commandForKey(e);
      if (!command) return;
      e.preventDefault();
      if (state.won) return;
      if (command.type === 'hint') {
        if (!isDaily) hint();
      } else if (command.type === 'digit' || command.type === 'erase' || command.type === 'undo' || command.type === 'redo') {
        act({ ...command, t: read() });
      } else {
        act(command);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [state.won, isDaily, hint, act, read]);

  useEffect(() => {
    if (!state.won || reported.current) return;
    reported.current = true;
    clock.current = stopClock(clock.current, now());
    setRunning(false);
    onWin({ ms: elapsedMs(clock.current, now()), mistakes: state.mistakes, hints: state.hints, grid: Array.from(state.cells).join('') });
  }, [state.won, state.cells, state.mistakes, state.hints, onWin, now]);

  const counts = digitCounts(state.cells);
  const tools = isDaily ? 4 : 5;

  return (
    <div class="game">
      <div class="game__bar">
        <div class="game__meta">
          <span class="badge">{labels.difficulties[puzzle.difficulty]}</span>
          {isDaily && <span class="game__caption">{ranked ? 'Daily · ranked' : 'Daily · unranked'}</span>}
        </div>
        <div class="game__clock">
          <span class="game__mistakes">
            {labels.mistakes}: <strong>{state.mistakes}</strong>
          </span>
          <Timer read={read} running={running && !state.won} label={labels.timer} />
        </div>
      </div>

      <Board
        state={state}
        labels={labels}
        showMistakes
        paused={false}
        onSelect={(cell) => act({ type: 'select', cell })}
        onResume={() => undefined}
      />

      <p class="game__status" role="status" aria-live="polite">
        {message || (isDaily && ranked ? 'Your time is measured by Reddit from when you opened this puzzle.' : '')}
      </p>

      <div class="game__side">
        <div class="controls" style={{ gridTemplateColumns: `repeat(${tools}, 1fr)` }}>
          <button type="button" class="tool" onClick={() => act({ type: 'undo', t: read() })} disabled={state.won || state.past.length === 0}>
            <UndoIcon />
            <span>{labels.undo}</span>
          </button>
          <button type="button" class="tool" onClick={() => act({ type: 'redo', t: read() })} disabled={state.won || state.future.length === 0}>
            <RedoIcon />
            <span>{labels.redo}</span>
          </button>
          <button type="button" class="tool" onClick={() => act({ type: 'erase', t: read() })} disabled={state.won}>
            <EraseIcon />
            <span>{labels.erase}</span>
          </button>
          <button
            type="button"
            class={`tool${state.notesMode ? ' tool--on' : ''}`}
            aria-pressed={state.notesMode}
            onClick={() => act({ type: 'toggleNotes' })}
            disabled={state.won}
          >
            <PencilIcon />
            <span>{labels.notes}</span>
          </button>
          {!isDaily && (
            <button type="button" class="tool" onClick={hint} disabled={state.won}>
              <BulbIcon />
              <span>{labels.hint}</span>
            </button>
          )}
        </div>

        <NumberPad
          counts={counts}
          labels={labels}
          notesMode={state.notesMode}
          disabled={state.won}
          onDigit={(digit) => act({ type: 'digit', digit, t: read() })}
        />
      </div>

      <div class="game__options">
        <button type="button" class="btn" onClick={onRestart}>
          Restart
        </button>
        <button type="button" class="btn btn--quiet" onClick={onExit}>
          Menu
        </button>
      </div>
    </div>
  );
}
