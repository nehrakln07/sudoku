import { describe, expect, it } from 'vitest';
import { DAILY_SCHEDULE, addDays, dailyChoice, parseUtcDate, utcDateString } from '../daily';
import { CHUNK_SIZE, PUZZLES_PER_DIFFICULTY } from '../types';

describe('daily puzzle selection', () => {
  it('is deterministic for a date', () => {
    expect(dailyChoice('2026-03-14')).toEqual(dailyChoice('2026-03-14'));
  });

  it('stays inside the puzzle set and maps to a chunk', () => {
    for (let i = 0; i < 400; i++) {
      const choice = dailyChoice(addDays('2025-01-01', i));
      expect(choice.index).toBeGreaterThanOrEqual(0);
      expect(choice.index).toBeLessThan(PUZZLES_PER_DIFFICULTY);
      expect(choice.chunk * CHUNK_SIZE + choice.offset).toBe(choice.index);
      expect(choice.id).toBe(`${choice.difficulty}-${String(choice.index).padStart(4, '0')}`);
    }
  });

  it('follows the weekday schedule in UTC', () => {
    // 2026-03-15 is a Sunday.
    expect(dailyChoice('2026-03-15').difficulty).toBe(DAILY_SCHEDULE[0]);
    expect(dailyChoice('2026-03-20').difficulty).toBe(DAILY_SCHEDULE[5]);
  });

  it('never repeats a puzzle within a difficulty over a long run', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1500; i++) seen.add(dailyChoice(addDays('2025-01-01', i)).id);
    expect(seen.size).toBe(1500);
  });

  it('parses and formats UTC dates strictly', () => {
    expect(parseUtcDate('2026-02-30')).toBeNull();
    expect(parseUtcDate('26-1-1')).toBeNull();
    expect(utcDateString(parseUtcDate('2026-12-31')!)).toBe('2026-12-31');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
});
