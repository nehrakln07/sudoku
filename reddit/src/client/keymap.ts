import type { Action } from '../../../src/game/state';

export type KeyCommand = Action | { type: 'hint' };

interface KeyLike {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
}

/** Maps a keyboard event to a game command, or null when the key is not ours. */
export function commandForKey(e: KeyLike): KeyCommand | null {
  if (e.altKey) return null;
  const modifier = Boolean(e.ctrlKey || e.metaKey);
  const key = e.key.toLowerCase();
  if (modifier) {
    if (key === 'z') return e.shiftKey ? { type: 'redo' } : { type: 'undo' };
    if (key === 'y') return { type: 'redo' };
    return null;
  }
  if (/^[1-9]$/.test(e.key)) return { type: 'digit', digit: Number(e.key) };
  switch (e.key) {
    case 'ArrowUp':
      return { type: 'move', dr: -1, dc: 0 };
    case 'ArrowDown':
      return { type: 'move', dr: 1, dc: 0 };
    case 'ArrowLeft':
      return { type: 'move', dr: 0, dc: -1 };
    case 'ArrowRight':
      return { type: 'move', dr: 0, dc: 1 };
    case 'Backspace':
    case 'Delete':
    case '0':
      return { type: 'erase' };
  }
  if (key === 'n') return { type: 'toggleNotes' };
  if (key === 'h') return { type: 'hint' };
  return null;
}
