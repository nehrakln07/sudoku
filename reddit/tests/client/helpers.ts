import { fireEvent } from '@testing-library/preact';
import type { Difficulty, Puzzle } from '../../../src/engine/types';
import type { PuzzleResponse } from '../../src/shared/api';
import { puzzleAt } from '../../src/server/core/library';

export function puzzleResponse(mode: PuzzleResponse['mode'] = 'easy', ranked = false, level: Difficulty = 'easy', index = 0): PuzzleResponse {
  const puzzle = puzzleAt(level, index);
  return { type: 'puzzle', mode, ranked, puzzle, ...(mode === 'daily' ? { date: '2026-12-02' } : {}) };
}

export const cellEl = (root: HTMLElement, i: number) => root.querySelector<HTMLElement>(`[data-cell="${i}"]`)!;
export const padKey = (root: HTMLElement, digit: number) => root.querySelectorAll<HTMLElement>('.pad__key')[digit - 1]!;

export function enter(root: HTMLElement, cell: number, digit: number) {
  fireEvent.click(cellEl(root, cell));
  fireEvent.click(padKey(root, digit));
}

/** Fills every empty cell with the correct digit by tapping, like a player on a phone. */
export function solveByTapping(root: HTMLElement, puzzle: Puzzle) {
  for (let i = 0; i < 81; i++) {
    if (puzzle.givens[i] === '0') enter(root, i, Number(puzzle.solution[i]));
  }
}

export function firstEmpty(puzzle: Puzzle): number {
  return puzzle.givens.split('').findIndex((c) => c === '0');
}

export function firstGiven(puzzle: Puzzle): number {
  return puzzle.givens.split('').findIndex((c) => c !== '0');
}

export function wrongDigit(puzzle: Puzzle, cell: number): number {
  return Number(puzzle.solution[cell]) === 9 ? 1 : Number(puzzle.solution[cell]) + 1;
}
