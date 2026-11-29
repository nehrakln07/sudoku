import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { verifyDrills, verifyLibrary } from '../../lib/verify-puzzles';

describe('shipped puzzle library', () => {
  it('can be solved by technique alone, with no guessing, and tags match', () => {
    const report = verifyLibrary(join(process.cwd(), 'public'));
    expect(report.problems.slice(0, 5)).toEqual([]);
    expect(report.checked).toBe(8000);
  });

  it('ships technique drills that reproduce a real step of their technique', () => {
    const report = verifyDrills(join(process.cwd(), 'public'));
    expect(report.problems.slice(0, 5)).toEqual([]);
    expect(report.checked).toBeGreaterThanOrEqual(600);
  });
});
