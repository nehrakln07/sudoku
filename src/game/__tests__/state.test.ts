import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../../engine/types';
import { PEERS, parseGrid } from '../../engine/grid';
import { teachingHint } from '../../engine/teach';
import { createGameState, reducer, digitCounts, type GameState } from '../state';

const puzzle: Puzzle = {
  id: 'easy-0000',
  givens: '530070000600195000098000060800060003400803001700020006060000280000419005000080079',
  solution: '534678912672195348198342567859761423426853791713924856961537284287419635345286179',
  difficulty: 'easy',
};

const run = (state: GameState, ...actions: Parameters<typeof reducer>[1][]) =>
  actions.reduce(reducer, state);

describe('game reducer', () => {
  it('places a digit, clears notes in the cell and removes it from peer notes', () => {
    let s = createGameState(puzzle);
    // Note 4 in cell 3 (same row as cell 2) and in cell 2 itself, then place 4 in cell 2.
    s = run(s, { type: 'toggleNotes' }, { type: 'select', cell: 3 }, { type: 'digit', digit: 4 });
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 4 }, { type: 'toggleNotes' });
    expect(s.notes[3] & (1 << 4)).toBeTruthy();
    expect(s.notes[2] & (1 << 4)).toBeTruthy();
    s = run(s, { type: 'digit', digit: 4 });
    expect(s.cells[2]).toBe(4);
    expect(s.notes[2]).toBe(0);
    expect(s.notes[3] & (1 << 4)).toBe(0);
  });

  it('never changes given cells', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 0 }, { type: 'digit', digit: 9 }, { type: 'erase' });
    expect(s.cells[0]).toBe(5);
    expect(s.past).toHaveLength(0);
  });

  it('counts mistakes only for wrong digits and keeps the count through undo', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 9 });
    expect(s.mistakes).toBe(1);
    s = run(s, { type: 'undo' });
    expect(s.cells[2]).toBe(0);
    expect(s.mistakes).toBe(1);
    s = run(s, { type: 'digit', digit: 4 });
    expect(s.mistakes).toBe(1);
  });

  it('supports notes, erase, undo and redo', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'toggleNotes' }, { type: 'digit', digit: 1 }, { type: 'digit', digit: 4 });
    expect(s.notes[2]).toBe((1 << 1) | (1 << 4));
    s = run(s, { type: 'digit', digit: 1 });
    expect(s.notes[2]).toBe(1 << 4);
    s = run(s, { type: 'erase' });
    expect(s.notes[2]).toBe(0);
    s = run(s, { type: 'undo' });
    expect(s.notes[2]).toBe(1 << 4);
    s = run(s, { type: 'redo' });
    expect(s.notes[2]).toBe(0);
  });

  it('clears the redo stack after a new move', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 4 }, { type: 'undo' });
    expect(s.future).toHaveLength(1);
    s = run(s, { type: 'digit', digit: 4 });
    expect(s.future).toHaveLength(0);
  });

  it('moves the selection with the arrow keys and stays on the board', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 0 }, { type: 'move', dr: -1, dc: -1 });
    expect(s.selected).toBe(0);
    s = run(s, { type: 'move', dr: 1, dc: 2 });
    expect(s.selected).toBe(11);
  });

  it('detects a win when the last cell is filled correctly', () => {
    let s = createGameState(puzzle);
    for (let i = 0; i < 81; i++) {
      if (s.givens[i] === 0) s = run(s, { type: 'select', cell: i }, { type: 'digit', digit: s.solution[i] });
    }
    expect(s.won).toBe(true);
    expect(s.mistakes).toBe(0);
    // Once won, edits are ignored.
    expect(run(s, { type: 'erase' })).toBe(s);
  });

  it('walks a hint through three stages and applies the answer', () => {
    const solution = parseGrid(puzzle.solution);
    let s = createGameState(puzzle);
    const hint = teachingHint(s.cells, solution)!;
    s = run(s, { type: 'hintShow', hint });
    expect(s.hint?.stage).toBe(1);
    expect(s.hints).toBe(1);
    s = run(s, { type: 'hintMore' });
    s = run(s, { type: 'hintMore' });
    s = run(s, { type: 'hintMore' });
    expect(s.hint?.stage).toBe(3);
    s = run(s, { type: 'hintApply', t: 1000 });
    expect(s.hint).toBeNull();
    expect(s.cells[hint.placement!.cell]).toBe(hint.placement!.digit);
    expect(s.hints).toBe(1);
    expect(s.log.at(-1)).toMatchObject({ t: 1000, cell: hint.placement!.cell, hinted: true });
  });

  it('applying an elimination hint records it and turns auto-notes on', () => {
    let s = createGameState(puzzle);
    const hint = {
      kind: 'step',
      technique: 'naked-pair',
      cell: 2,
      region: { kind: 'row', indices: [0] },
      facts: {
        technique: 'naked-pair', region: { kind: 'row', indices: [0] }, placement: null, cells: [3, 4], digits: [1, 2],
        eliminations: [{ cell: 2, digit: 1 }], unit: null, line: null, box: null, fish: null, xy: null,
      },
      placement: null,
      cand: {},
      cells: [2, 3, 4],
    } as unknown as NonNullable<ReturnType<typeof teachingHint>>;
    s = run(s, { type: 'hintShow', hint }, { type: 'hintApply' });
    expect(s.autoNotes).toBe(true);
    expect(s.eliminated[2] & (1 << 1)).toBeTruthy();
    expect(s.notes[2] & (1 << 1)).toBe(0);
  });

  it('a mistake hint erases the wrong digit', () => {
    const solution = parseGrid(puzzle.solution);
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 9 });
    const hint = teachingHint(s.cells, solution)!;
    expect(hint.kind).toBe('mistake');
    s = run(s, { type: 'hintShow', hint }, { type: 'hintApply' });
    expect(s.cells[2]).toBe(0);
  });

  it('auto-notes fill every candidate and keep them current', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'setAutoNotes', on: true });
    expect(s.notes[2] & (1 << 4)).toBeTruthy();
    expect(s.notes[0]).toBe(0);
    const peer = PEERS[2].find((p) => s.notes[p] & (1 << 4))!;
    expect(peer).toBeDefined();
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 4 });
    // 4 is gone from the peers of cell 2, and the cell itself shows no notes.
    expect(s.notes[peer] & (1 << 4)).toBe(0);
    expect(s.notes[2]).toBe(0);
    // Erasing brings the candidate back.
    s = run(s, { type: 'erase' });
    expect(s.notes[peer] & (1 << 4)).toBeTruthy();
  });

  it('removing a note in auto mode records an elimination that survives later moves', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'setAutoNotes', on: true }, { type: 'select', cell: 2 }, { type: 'toggleNotes' }, { type: 'digit', digit: 1 });
    expect(s.notes[2] & (1 << 1)).toBe(0);
    s = run(s, { type: 'toggleNotes' }, { type: 'select', cell: 3 }, { type: 'digit', digit: 6 });
    expect(s.notes[2] & (1 << 1)).toBe(0);
    s = run(s, { type: 'undo' }, { type: 'undo' });
    expect(s.notes[2] & (1 << 1)).toBeTruthy();
  });

  it('focus mode picks a digit to inspect instead of entering it', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'toggleFocus' }, { type: 'digit', digit: 4 });
    expect(s.cells[2]).toBe(0);
    expect(s.focusDigit).toBe(4);
    s = run(s, { type: 'digit', digit: 4 });
    expect(s.focusDigit).toBe(0);
    s = run(s, { type: 'select', cell: 0 });
    expect(s.focusDigit).toBe(5);
    s = run(s, { type: 'toggleFocus' });
    expect(s.focusMode).toBe(false);
  });

  it('records a move log with time, wrongness and undo', () => {
    let s = createGameState(puzzle);
    s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: 9, t: 500 }, { type: 'undo', t: 800 }, { type: 'digit', digit: 4, t: 1200 });
    expect(s.log).toEqual([
      { t: 500, cell: 2, value: 9, wrong: true },
      { t: 800, cell: 2, value: 0 },
      { t: 1200, cell: 2, value: 4 },
    ]);
  });

  it('never ends the game, however many mistakes are made', () => {
    let s = createGameState(puzzle);
    for (let i = 0; i < 60; i++) s = run(s, { type: 'select', cell: 2 }, { type: 'digit', digit: i % 2 === 0 ? 9 : 8 });
    expect(s.mistakes).toBe(60);
    expect(s.won).toBe(false);
    s = run(s, { type: 'digit', digit: 4 });
    expect(s.cells[2]).toBe(4);
    expect('lost' in s || 'gameOver' in s).toBe(false);
  });

  it('counts digits for the number pad', () => {
    const counts = digitCounts(createGameState(puzzle).cells);
    expect(counts[5]).toBe(3);
    expect(counts.slice(1).reduce((a, b) => a + b, 0)).toBe(30);
  });
});
