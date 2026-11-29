/**
 * Compact puzzle codes for shareable links. A puzzle is 81 decimal digits, so
 * it fits in about 53 base-36 characters. Links keep the code in the URL
 * fragment, which browsers never send to a server.
 */
import { normalizeGivens } from '../engine/custom';

export function encodePuzzle(givens: string): string {
  return BigInt(`1${givens}`).toString(36);
}

export function decodePuzzle(code: string): string | null {
  if (!/^[0-9a-z]{40,60}$/i.test(code)) return null;
  let value = 0n;
  for (const ch of code.toLowerCase()) value = value * 36n + BigInt(parseInt(ch, 36));
  const digits = value.toString(10);
  if (digits.length !== 82 || digits[0] !== '1') return null;
  return normalizeGivens(digits.slice(1));
}

export interface SharedPuzzle {
  givens: string;
  /** A friend's solving time in milliseconds, when the link is a challenge. */
  challengeMs: number | null;
}

/** Reads `#p=<code>&t=<ms>` from a URL fragment. */
export function parseShareHash(hash: string): SharedPuzzle | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const code = params.get('p');
  if (!code) return null;
  const givens = decodePuzzle(code);
  if (!givens) return null;
  const t = Number(params.get('t'));
  return { givens, challengeMs: Number.isFinite(t) && t > 0 && t < 1000 * 60 * 60 * 24 ? Math.round(t) : null };
}

export function buildShareUrl(playUrl: string, givens: string, challengeMs?: number): string {
  const base = `${playUrl}#p=${encodePuzzle(givens)}`;
  return challengeMs ? `${base}&t=${Math.round(challengeMs)}` : base;
}
