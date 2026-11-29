import { BOX_OF, COL_OF, PEERS, ROW_OF, parseGrid } from '../engine/grid';
import type { Puzzle } from '../engine/types';
import { candidateMasks, type TeachingHint } from '../engine/teach';

export interface Snapshot {
  cells: Uint8Array;
  notes: Uint16Array;
  eliminated: Uint16Array;
}

/** One change to a cell's value, kept for the solve review. */
export interface LogEntry {
  /** Milliseconds on the clock when it happened. */
  t: number;
  cell: number;
  /** New value, 0 when the cell was cleared. */
  value: number;
  /** True when the value came from applying a hint. */
  hinted?: boolean;
  /** True when the digit was wrong. */
  wrong?: boolean;
}

export interface HintView {
  hint: TeachingHint;
  stage: 1 | 2 | 3;
}

export interface GameState {
  puzzle: Puzzle;
  givens: Uint8Array;
  solution: Uint8Array;
  cells: Uint8Array;
  /** Pencil marks: bit d set means digit d is noted. */
  notes: Uint16Array;
  /** Candidates the player (or a hint) has ruled out. Used by auto-notes and hints. */
  eliminated: Uint16Array;
  /** Notes are derived from the board and `eliminated` instead of typed by hand. */
  autoNotes: boolean;
  selected: number;
  notesMode: boolean;
  /** Focus mode: digit keys pick a digit to inspect instead of entering it. */
  focusMode: boolean;
  focusDigit: number;
  mistakes: number;
  hints: number;
  past: Snapshot[];
  future: Snapshot[];
  won: boolean;
  /** True once the player has made a move (used to count games played once). */
  started: boolean;
  hint: HintView | null;
  log: LogEntry[];
}

export type Action =
  | { type: 'select'; cell: number }
  | { type: 'move'; dr: number; dc: number }
  | { type: 'digit'; digit: number; t?: number }
  | { type: 'erase'; t?: number }
  | { type: 'toggleNotes' }
  | { type: 'toggleFocus' }
  | { type: 'setAutoNotes'; on: boolean }
  | { type: 'undo'; t?: number }
  | { type: 'redo'; t?: number }
  | { type: 'hintShow'; hint: TeachingHint }
  | { type: 'hintMore' }
  | { type: 'hintClose' }
  | { type: 'hintApply'; t?: number }
  | { type: 'load'; state: GameState };

const HISTORY_LIMIT = 400;
const LOG_LIMIT = 3000;

export function createGameState(puzzle: Puzzle): GameState {
  const givens = parseGrid(puzzle.givens);
  return {
    puzzle,
    givens,
    solution: parseGrid(puzzle.solution),
    cells: Uint8Array.from(givens),
    notes: new Uint16Array(81),
    eliminated: new Uint16Array(81),
    autoNotes: false,
    selected: -1,
    notesMode: false,
    focusMode: false,
    focusDigit: 0,
    mistakes: 0,
    hints: 0,
    past: [],
    future: [],
    won: false,
    started: false,
    hint: null,
    log: [],
  };
}

function snapshot(state: GameState): Snapshot {
  return {
    cells: Uint8Array.from(state.cells),
    notes: Uint16Array.from(state.notes),
    eliminated: Uint16Array.from(state.eliminated),
  };
}

function pushHistory(state: GameState): Snapshot[] {
  const past = [...state.past, snapshot(state)];
  return past.length > HISTORY_LIMIT ? past.slice(past.length - HISTORY_LIMIT) : past;
}

function isSolved(cells: Uint8Array, solution: Uint8Array): boolean {
  for (let i = 0; i < 81; i++) if (cells[i] !== solution[i]) return false;
  return true;
}

function clearPeerNotes(notes: Uint16Array, cell: number, digit: number): void {
  const mask = ~(1 << digit);
  for (const p of PEERS[cell]) notes[p] &= mask;
}

/** Auto-notes: every empty cell shows what the board allows minus the player's eliminations. */
export function deriveNotes(cells: Uint8Array, eliminated: Uint16Array): Uint16Array {
  return candidateMasks(cells, eliminated);
}

function withDerivedNotes(state: GameState): GameState {
  return state.autoNotes ? { ...state, notes: deriveNotes(state.cells, state.eliminated) } : state;
}

/** Diffs two states' cells into move-log entries. */
function logChanges(before: GameState, after: GameState, t: number | undefined, hinted: boolean): GameState {
  if (t === undefined || before.cells === after.cells) return after;
  const entries: LogEntry[] = [];
  for (let i = 0; i < 81; i++) {
    if (before.cells[i] === after.cells[i]) continue;
    const value = after.cells[i];
    const entry: LogEntry = { t: Math.round(t), cell: i, value };
    if (hinted) entry.hinted = true;
    if (value !== 0 && value !== after.solution[i]) entry.wrong = true;
    entries.push(entry);
  }
  if (entries.length === 0) return after;
  const log = [...after.log, ...entries];
  return { ...after, log: log.length > LOG_LIMIT ? log.slice(log.length - LOG_LIMIT) : log };
}

function step(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'load':
      return action.state;

    case 'select': {
      const cell = action.cell;
      if (state.focusMode && cell >= 0 && state.cells[cell] !== 0) return { ...state, selected: cell, focusDigit: state.cells[cell] };
      return { ...state, selected: cell };
    }

    case 'move': {
      const from = state.selected < 0 ? 40 : state.selected;
      const row = Math.min(8, Math.max(0, ROW_OF[from] + action.dr));
      const col = Math.min(8, Math.max(0, COL_OF[from] + action.dc));
      return { ...state, selected: state.selected < 0 ? 40 : row * 9 + col };
    }

    case 'toggleNotes':
      return { ...state, notesMode: !state.notesMode };

    case 'toggleFocus':
      return { ...state, focusMode: !state.focusMode, focusDigit: state.focusMode ? 0 : state.focusDigit };

    case 'setAutoNotes': {
      if (state.autoNotes === action.on) return state;
      const next = { ...state, autoNotes: action.on };
      return action.on ? { ...next, notes: deriveNotes(state.cells, state.eliminated) } : next;
    }

    case 'hintMore':
      return state.hint && state.hint.stage < 3 ? { ...state, hint: { ...state.hint, stage: (state.hint.stage + 1) as 2 | 3 } } : state;

    case 'hintClose':
      return state.hint ? { ...state, hint: null } : state;

    case 'hintShow':
      return { ...state, hint: { hint: action.hint, stage: 1 }, hints: state.hints + 1, started: true, selected: action.hint.cell };

    case 'digit': {
      const { digit } = action;
      if (state.focusMode) return { ...state, focusDigit: state.focusDigit === digit ? 0 : digit };
      const cell = state.selected;
      if (cell < 0 || state.givens[cell] !== 0) return state;

      if (state.notesMode) {
        if (state.cells[cell] !== 0) return state;
        const notes = Uint16Array.from(state.notes);
        if (state.autoNotes) {
          // In auto mode a note is a candidate: removing one records an elimination.
          const eliminated = Uint16Array.from(state.eliminated);
          eliminated[cell] ^= 1 << digit;
          return withDerivedNotes({ ...state, eliminated, notes, past: pushHistory(state), future: [], started: true, hint: null });
        }
        notes[cell] ^= 1 << digit;
        return { ...state, notes, past: pushHistory(state), future: [], started: true, hint: null };
      }

      if (state.cells[cell] === digit) return state;
      const cells = Uint8Array.from(state.cells);
      const notes = Uint16Array.from(state.notes);
      cells[cell] = digit;
      notes[cell] = 0;
      clearPeerNotes(notes, cell, digit);
      const wrong = digit !== state.solution[cell];
      return withDerivedNotes({
        ...state,
        cells,
        notes,
        mistakes: state.mistakes + (wrong ? 1 : 0),
        past: pushHistory(state),
        future: [],
        started: true,
        won: isSolved(cells, state.solution),
        hint: null,
      });
    }

    case 'erase': {
      const cell = state.selected;
      if (cell < 0 || state.givens[cell] !== 0) return state;
      if (state.cells[cell] === 0 && state.notes[cell] === 0) return state;
      const cells = Uint8Array.from(state.cells);
      const notes = Uint16Array.from(state.notes);
      cells[cell] = 0;
      notes[cell] = 0;
      return withDerivedNotes({ ...state, cells, notes, past: pushHistory(state), future: [], hint: null });
    }

    case 'undo': {
      const previous = state.past[state.past.length - 1];
      if (!previous) return state;
      return {
        ...state,
        cells: previous.cells,
        notes: previous.notes,
        eliminated: previous.eliminated,
        past: state.past.slice(0, -1),
        future: [...state.future, snapshot(state)],
        hint: null,
      };
    }

    case 'redo': {
      const next = state.future[state.future.length - 1];
      if (!next) return state;
      return {
        ...state,
        cells: next.cells,
        notes: next.notes,
        eliminated: next.eliminated,
        past: [...state.past, snapshot(state)],
        future: state.future.slice(0, -1),
        won: isSolved(next.cells, state.solution),
        hint: null,
      };
    }

    case 'hintApply': {
      const view = state.hint;
      if (!view) return state;
      const { hint } = view;
      const base = { ...state, hint: null, past: pushHistory(state), future: [], started: true };

      if (hint.kind === 'mistake') {
        const cells = Uint8Array.from(state.cells);
        const notes = Uint16Array.from(state.notes);
        cells[hint.cell] = 0;
        notes[hint.cell] = 0;
        return withDerivedNotes({ ...base, cells, notes, selected: hint.cell });
      }

      if (hint.placement && hint.placement.digit !== 0) {
        const { cell, digit } = hint.placement;
        if (state.givens[cell] !== 0) return { ...state, hint: null };
        const cells = Uint8Array.from(state.cells);
        const notes = Uint16Array.from(state.notes);
        cells[cell] = digit;
        notes[cell] = 0;
        clearPeerNotes(notes, cell, digit);
        return withDerivedNotes({ ...base, cells, notes, selected: cell, won: isSolved(cells, state.solution) });
      }

      // Elimination step: record the eliminations and show candidates.
      const eliminated = Uint16Array.from(state.eliminated);
      for (const e of hint.facts?.eliminations ?? []) eliminated[e.cell] |= 1 << e.digit;
      return { ...base, eliminated, autoNotes: true, notes: deriveNotes(state.cells, eliminated) };
    }
  }
}

export function reducer(state: GameState, action: Action): GameState {
  if (action.type === 'load') return action.state;
  if (state.won && action.type !== 'select' && action.type !== 'move' && action.type !== 'toggleFocus' && action.type !== 'digit') return state;
  if (state.won && action.type === 'digit' && !state.focusMode) return state;
  const next = step(state, action);
  const t = 't' in action ? action.t : undefined;
  return logChanges(state, next, t, action.type === 'hintApply');
}

export function digitCounts(cells: Uint8Array): number[] {
  const counts = new Array<number>(10).fill(0);
  for (let i = 0; i < 81; i++) counts[cells[i]]++;
  return counts;
}

export function sameBox(a: number, b: number): boolean {
  return BOX_OF[a] === BOX_OF[b];
}
