import { parseGrid } from '../engine/grid';
import type { Puzzle } from '../engine/types';
import { getJSON, removeItem, setJSON } from './storage';
import { createGameState, type GameState } from './state';

export interface SavedGame {
  v: 1;
  puzzle: Puzzle;
  cells: string;
  notes: number[];
  /** Optional for saves made before eliminations were tracked. */
  eliminated?: number[];
  log?: Array<[number, number, number, number]>;
  mistakes: number;
  hints: number;
  elapsedMs: number;
  started: boolean;
  won: boolean;
}

const PREFIX = 'sh:game:';

export function gameKey(mode: 'practice' | 'daily' | 'custom', difficulty: string, date?: string): string {
  if (mode === 'custom') return `${PREFIX}custom:${date}`;
  return mode === 'daily' ? `${PREFIX}daily:${date}` : `${PREFIX}practice:${difficulty}`;
}

export function saveGame(key: string, state: GameState, elapsedMs: number): void {
  const saved: SavedGame = {
    v: 1,
    puzzle: state.puzzle,
    cells: Array.from(state.cells).join(''),
    notes: Array.from(state.notes),
    eliminated: Array.from(state.eliminated),
    log: state.log.map((e) => [e.t, e.cell, e.value, (e.hinted ? 1 : 0) | (e.wrong ? 2 : 0)]),
    mistakes: state.mistakes,
    hints: state.hints,
    elapsedMs: Math.round(elapsedMs),
    started: state.started,
    won: state.won,
  };
  setJSON(key, saved);
}

export function clearGame(key: string): void {
  removeItem(key);
}

function isPuzzle(value: unknown): value is Puzzle {
  const p = value as Puzzle | null;
  return (
    !!p &&
    typeof p.id === 'string' &&
    /^[0-9]{81}$/.test(p.givens) &&
    /^[1-9]{81}$/.test(p.solution) &&
    typeof p.difficulty === 'string'
  );
}

/** Reads and validates a saved game. Anything malformed is treated as no save. */
export function loadGame(key: string): { state: GameState; elapsedMs: number } | null {
  const saved = getJSON<SavedGame>(key);
  if (!saved || saved.v !== 1 || !isPuzzle(saved.puzzle)) return null;
  if (typeof saved.cells !== 'string' || !/^[0-9]{81}$/.test(saved.cells)) return null;
  if (!Array.isArray(saved.notes) || saved.notes.length !== 81) return null;

  const state = createGameState(saved.puzzle);
  const cells = parseGrid(saved.cells);
  for (let i = 0; i < 81; i++) {
    if (state.givens[i] !== 0 && cells[i] !== state.givens[i]) return null;
  }
  state.cells = cells;
  state.notes = Uint16Array.from(saved.notes.map((n) => (Number.isInteger(n) ? n & 0x3fe : 0)));
  if (Array.isArray(saved.eliminated) && saved.eliminated.length === 81) {
    state.eliminated = Uint16Array.from(saved.eliminated.map((n) => (Number.isInteger(n) ? n & 0x3fe : 0)));
  }
  if (Array.isArray(saved.log)) {
    state.log = saved.log
      .filter((e) => Array.isArray(e) && e.length === 4 && e.every((n) => Number.isFinite(n)))
      .map(([t, cell, value, flags]) => ({ t, cell, value, ...(flags & 1 ? { hinted: true } : {}), ...(flags & 2 ? { wrong: true } : {}) }));
  }
  state.mistakes = Number.isInteger(saved.mistakes) ? saved.mistakes : 0;
  state.hints = Number.isInteger(saved.hints) ? saved.hints : 0;
  state.started = !!saved.started;
  state.won = !!saved.won;
  const elapsedMs = Number.isFinite(saved.elapsedMs) && saved.elapsedMs >= 0 ? saved.elapsedMs : 0;
  return { state, elapsedMs };
}

const DONE_KEY = 'sh:done';
const DONE_LIMIT = 400;

/** Remembers solved practice puzzles so "new puzzle" does not repeat them. */
export function loadDone(): Record<string, string[]> {
  return getJSON<Record<string, string[]>>(DONE_KEY) ?? {};
}

export function markDone(difficulty: string, id: string): void {
  const done = loadDone();
  const list = (done[difficulty] ?? []).filter((x) => x !== id);
  list.push(id);
  done[difficulty] = list.slice(-DONE_LIMIT);
  setJSON(DONE_KEY, done);
}
