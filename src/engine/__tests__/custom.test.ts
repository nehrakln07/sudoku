import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildShareUrl, decodePuzzle, encodePuzzle, parseShareHash } from '../../lib/puzzleCode';
import { analyseCustom, normalizeGivens } from '../custom';
import type { Puzzle } from '../types';

const GIVENS = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const SOLUTION = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';

describe('importing a puzzle', () => {
  it('accepts a valid puzzle, solves and rates it', () => {
    const result = analyseCustom(GIVENS);
    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.puzzle.solution).toBe(SOLUTION);
      expect(result.puzzle.difficulty).toBe('easy');
      expect(result.solvedByLogic).toBe(true);
      expect(result.puzzle.id).toMatch(/^custom-/);
    }
  });

  it('tolerates dots, spaces and line breaks', () => {
    const pretty = GIVENS.replace(/0/g, '.').replace(/(.{9})/g, '$1\n');
    expect(normalizeGivens(pretty)).toBe(GIVENS);
    expect(analyseCustom(pretty).status).toBe('ok');
  });

  it('rejects the wrong length or characters', () => {
    expect(analyseCustom('123').status).toBe('format');
    expect(analyseCustom(GIVENS.slice(0, 80) + 'x').status).toBe('format');
  });

  it('rejects conflicts, unsolvable and multi-solution puzzles', () => {
    expect(analyseCustom('55' + GIVENS.slice(2)).status).toBe('conflict');
    const dead = '12345678' + '0'.repeat(9) + '0'.repeat(8) + '9' + '0'.repeat(55);
    expect(analyseCustom(dead.slice(0, 81)).status).toBe('none');
    expect(analyseCustom('0'.repeat(81)).status).toBe('multiple');
    expect(analyseCustom(GIVENS.slice(0, 5) + '0'.repeat(76)).status).toBe('multiple');
  });

  it('rates a library puzzle the same as its stored tag and flags puzzles beyond the techniques', () => {
    const expert = (JSON.parse(readFileSync('public/puzzles/expert/00.json', 'utf8')) as Puzzle[])[0];
    const result = analyseCustom(expert.givens);
    expect(result.status === 'ok' && result.puzzle.difficulty).toBe('expert');
    expect(result.status === 'ok' && result.puzzle.hardest).toBe(expert.hardest);
  });
});

describe('puzzle codes', () => {
  it('round-trips any puzzle, including ones starting with zeros', () => {
    for (const givens of [GIVENS, '0'.repeat(80) + '1', '000' + GIVENS.slice(3)]) {
      const code = encodePuzzle(givens);
      expect(code.length).toBeLessThanOrEqual(56);
      expect(decodePuzzle(code)).toBe(givens);
    }
  });

  it('rejects garbage and wrong-length codes', () => {
    expect(decodePuzzle('')).toBeNull();
    expect(decodePuzzle('zzzz')).toBeNull();
    expect(decodePuzzle('!'.repeat(50))).toBeNull();
    expect(decodePuzzle(encodePuzzle(GIVENS).slice(1))).toBeNull();
  });

  it('builds and parses share and challenge links', () => {
    const url = buildShareUrl('https://x.test/play/', GIVENS);
    expect(url.startsWith('https://x.test/play/#p=')).toBe(true);
    expect(parseShareHash(new URL(url).hash)).toEqual({ givens: GIVENS, challengeMs: null });
    const challenge = buildShareUrl('https://x.test/play/', GIVENS, 123456.7);
    expect(parseShareHash(new URL(challenge).hash)).toEqual({ givens: GIVENS, challengeMs: 123457 });
    expect(parseShareHash('#p=nope')).toBeNull();
    expect(parseShareHash('')).toBeNull();
  });

  it('ignores absurd challenge times', () => {
    const code = encodePuzzle(GIVENS);
    expect(parseShareHash(`#p=${code}&t=-5`)?.challengeMs).toBeNull();
    expect(parseShareHash(`#p=${code}&t=99999999999`)?.challengeMs).toBeNull();
  });
});
