import { describe, expect, it } from 'vitest';
import { elapsedMs, newClock, startClock, stopClock } from '../../src/client/clock';
import { formatTime, siteLink } from '../../src/client/format';
import { commandForKey } from '../../src/client/keymap';

describe('clock', () => {
  it('starts at zero and does not run until started', () => {
    expect(elapsedMs(newClock(), 5_000)).toBe(0);
  });

  it('measures a run, pauses, and resumes without losing time', () => {
    let clock = startClock(newClock(), 1_000);
    expect(elapsedMs(clock, 3_500)).toBe(2_500);
    clock = stopClock(clock, 4_000);
    expect(elapsedMs(clock, 99_000)).toBe(3_000);
    clock = startClock(clock, 10_000);
    expect(elapsedMs(clock, 11_000)).toBe(4_000);
  });

  it('ignores a second start or stop and never goes negative', () => {
    const running = startClock(newClock(), 1_000);
    expect(startClock(running, 2_000)).toBe(running);
    expect(stopClock(newClock(), 2_000)).toEqual(newClock());
    expect(elapsedMs(running, 500)).toBe(0);
  });
});

describe('formatTime', () => {
  it.each([
    [0, '0:00'],
    [83_000, '1:23'],
    [59_999, '0:59'],
    [3_725_000, '1:02:05'],
    [-5, '0:00'],
  ])('%i ms -> %s', (ms, text) => {
    expect(formatTime(ms)).toBe(text);
  });
});

describe('commandForKey', () => {
  it('maps digits, erase, arrows and notes', () => {
    expect(commandForKey({ key: '7' })).toEqual({ type: 'digit', digit: 7 });
    expect(commandForKey({ key: 'Backspace' })).toEqual({ type: 'erase' });
    expect(commandForKey({ key: '0' })).toEqual({ type: 'erase' });
    expect(commandForKey({ key: 'ArrowLeft' })).toEqual({ type: 'move', dr: 0, dc: -1 });
    expect(commandForKey({ key: 'N' })).toEqual({ type: 'toggleNotes' });
    expect(commandForKey({ key: 'h' })).toEqual({ type: 'hint' });
  });

  it('maps undo and redo with ctrl or cmd', () => {
    expect(commandForKey({ key: 'z', ctrlKey: true })).toEqual({ type: 'undo' });
    expect(commandForKey({ key: 'z', metaKey: true, shiftKey: true })).toEqual({ type: 'redo' });
    expect(commandForKey({ key: 'y', ctrlKey: true })).toEqual({ type: 'redo' });
  });

  it('leaves other keys and browser shortcuts alone', () => {
    expect(commandForKey({ key: 'Tab' })).toBeNull();
    expect(commandForKey({ key: 'r', ctrlKey: true })).toBeNull();
    expect(commandForKey({ key: '1', altKey: true })).toBeNull();
    expect(commandForKey({ key: 'c', ctrlKey: true })).toBeNull();
  });
});

describe('siteLink', () => {
  it('points at the main site and tags the visit as Reddit traffic', () => {
    const url = new URL(siteLink());
    expect(url.origin + url.pathname).toBe('https://www.sudokutoki.com/');
    expect(Object.fromEntries(url.searchParams)).toEqual({ utm_source: 'reddit', utm_medium: 'devvit', utm_campaign: 'reddit_app' });
  });

  it('accepts a campaign name', () => {
    expect(new URL(siteLink('win_screen')).searchParams.get('utm_campaign')).toBe('win_screen');
  });
});
