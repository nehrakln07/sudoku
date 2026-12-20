// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { Play, type WinInfo } from '../../src/client/Play';
import { cellEl, enter, firstEmpty, firstGiven, padKey, puzzleResponse, solveByTapping, wrongDigit } from './helpers';

afterEach(cleanup);

const noop = () => undefined;

function setup(response = puzzleResponse('easy'), handlers: Partial<{ onWin: (w: WinInfo) => void; onRestart: () => void; onExit: () => void; now: () => number }> = {}) {
  const view = render(<Play response={response} onWin={handlers.onWin ?? noop} onRestart={handlers.onRestart ?? noop} onExit={handlers.onExit ?? noop} {...(handlers.now ? { now: handlers.now } : {})} />);
  return { ...view, root: view.container as HTMLElement, puzzle: response.puzzle };
}

describe('Play: board and selection', () => {
  it('renders a 9x9 board with the given digits marked', () => {
    const { root, puzzle } = setup();
    expect(root.querySelectorAll('[data-cell]')).toHaveLength(81);
    const givens = puzzle.givens.split('').filter((c) => c !== '0').length;
    expect(root.querySelectorAll('.cell--given')).toHaveLength(givens);
  });

  it('highlights the selected cell, its peers and matching digits', () => {
    const { root, puzzle } = setup();
    const given = firstGiven(puzzle);
    fireEvent.click(cellEl(root, given));
    expect(cellEl(root, given).classList.contains('cell--selected')).toBe(true);
    expect(root.querySelectorAll('.cell--peer').length).toBeGreaterThanOrEqual(20);
    expect(root.querySelectorAll('.cell--same').length).toBeGreaterThan(0);
  });

  it('moves the selection with the arrow keys', () => {
    const { root } = setup();
    fireEvent.click(cellEl(root, 0));
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    expect(cellEl(root, 10).classList.contains('cell--selected')).toBe(true);
  });
});

describe('Play: entering digits', () => {
  it('never changes a given cell', () => {
    const { root, puzzle } = setup();
    const given = firstGiven(puzzle);
    const before = cellEl(root, given).textContent;
    enter(root, given, wrongDigit(puzzle, given));
    fireEvent.keyDown(document, { key: 'Backspace' });
    expect(cellEl(root, given).textContent).toBe(before);
    expect(root.querySelector('.game__mistakes strong')?.textContent).toBe('0');
  });

  it('accepts a correct digit without counting a mistake', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    enter(root, cell, Number(puzzle.solution[cell]));
    expect(cellEl(root, cell).textContent).toBe(puzzle.solution[cell]);
    expect(cellEl(root, cell).classList.contains('cell--wrong')).toBe(false);
    expect(root.querySelector('.game__mistakes strong')?.textContent).toBe('0');
  });

  it('flags a wrong digit and counts the mistake', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    enter(root, cell, wrongDigit(puzzle, cell));
    expect(cellEl(root, cell).classList.contains('cell--wrong')).toBe(true);
    expect(root.querySelector('.game__mistakes strong')?.textContent).toBe('1');
  });

  it('erases an entered digit', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    enter(root, cell, Number(puzzle.solution[cell]));
    fireEvent.click(screen.getByRole('button', { name: 'Erase' }));
    expect(cellEl(root, cell).textContent).toBe('');
  });

  it('supports keyboard entry', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    fireEvent.click(cellEl(root, cell));
    fireEvent.keyDown(document, { key: puzzle.solution[cell]! });
    expect(cellEl(root, cell).textContent).toBe(puzzle.solution[cell]);
  });

  it('undoes and redoes', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    enter(root, cell, Number(puzzle.solution[cell]));
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(cellEl(root, cell).textContent).toBe('');
    fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
    expect(cellEl(root, cell).textContent).toBe(puzzle.solution[cell]);
  });
});

describe('Play: notes', () => {
  it('writes pencil marks instead of a value when notes mode is on', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    fireEvent.click(screen.getByRole('button', { name: 'Notes' }));
    enter(root, cell, 3);
    fireEvent.click(padKey(root, 5));
    expect(cellEl(root, cell).querySelector('.cell__value')).toBeNull();
    expect(cellEl(root, cell).querySelector('.notes')?.textContent).toContain('3');
    expect(cellEl(root, cell).querySelector('.notes')?.textContent).toContain('5');
    expect(root.querySelector('.game__mistakes strong')?.textContent).toBe('0');
  });

  it('toggles a note off when tapped twice', () => {
    const { root, puzzle } = setup();
    const cell = firstEmpty(puzzle);
    fireEvent.click(screen.getByRole('button', { name: 'Notes' }));
    enter(root, cell, 4);
    fireEvent.click(padKey(root, 4));
    expect(cellEl(root, cell).querySelector('.notes')).toBeNull();
  });
});

describe('Play: completion and timer', () => {
  it('reports a win once with the solved grid and elapsed time', () => {
    let t = 1_000_000;
    const onWin = vi.fn();
    const { root, puzzle } = setup(puzzleResponse('easy'), { onWin, now: () => t });
    t += 95_000;
    solveByTapping(root, puzzle);
    expect(onWin).toHaveBeenCalledTimes(1);
    const info = onWin.mock.calls[0]![0];
    expect(info.grid).toBe(puzzle.solution);
    expect(info.ms).toBe(95_000);
    expect(info.mistakes).toBe(0);
  });

  it('does not report a win while the grid is wrong or incomplete', () => {
    const onWin = vi.fn();
    const { root, puzzle } = setup(puzzleResponse('easy'), { onWin });
    const cell = firstEmpty(puzzle);
    enter(root, cell, wrongDigit(puzzle, cell));
    expect(onWin).not.toHaveBeenCalled();
  });

  it('stops accepting input after the puzzle is solved', () => {
    const { root, puzzle } = setup();
    solveByTapping(root, puzzle);
    expect(padKey(root, 1).hasAttribute('disabled')).toBe(true);
    expect(screen.getByRole('button', { name: 'Erase' }).hasAttribute('disabled')).toBe(true);
  });

  it('pauses the clock while the webview is hidden', () => {
    let t = 0;
    const onWin = vi.fn();
    const { root, puzzle } = setup(puzzleResponse('easy'), { onWin, now: () => t });
    t = 10_000;
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    fireEvent(document, new Event('visibilitychange'));
    t = 500_000;
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
    fireEvent(document, new Event('visibilitychange'));
    t = 505_000;
    solveByTapping(root, puzzle);
    expect(onWin.mock.calls[0]![0].ms).toBe(15_000);
  });
});

describe('Play: modes and controls', () => {
  it('offers hints in practice and counts them', () => {
    const onWin = vi.fn();
    const { root, puzzle } = setup(puzzleResponse('easy'), { onWin });
    fireEvent.click(screen.getByRole('button', { name: 'Hint' }));
    solveByTapping(root, puzzle);
    expect(onWin.mock.calls[0]![0].hints).toBe(1);
  });

  it('has no hints in the daily challenge', () => {
    setup(puzzleResponse('daily', true));
    expect(screen.queryByRole('button', { name: 'Hint' })).toBeNull();
    fireEvent.keyDown(document, { key: 'h' });
    expect(screen.getByText('Daily · ranked')).toBeTruthy();
  });

  it('calls restart and exit', () => {
    const onRestart = vi.fn();
    const onExit = vi.fn();
    setup(puzzleResponse('easy'), { onRestart, onExit });
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }));
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(onRestart).toHaveBeenCalledTimes(1);
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});
