import type { Difficulty, Puzzle } from '../../../src/engine/types';

/** What the player picked in the menu. */
export type PlayMode = Difficulty | 'daily';

export interface LeaderboardEntry {
  rank: number;
  username: string;
  /** Server-measured solve time. */
  ms: number;
}

export interface DailyInfo {
  /** UTC date, YYYY-MM-DD. The daily puzzle changes at 00:00 UTC. */
  date: string;
  difficulty: Difficulty;
  /** Set when the signed-in player already finished today's puzzle. */
  completed: { ms: number; rank: number } | null;
}

export interface InitResponse {
  type: 'init';
  username: string | null;
  loggedIn: boolean;
  daily: DailyInfo;
  leaderboard: LeaderboardEntry[];
}

export interface PuzzleResponse {
  type: 'puzzle';
  mode: PlayMode;
  /** Only the signed-in player's first daily attempt can be ranked. */
  ranked: boolean;
  puzzle: Puzzle;
  /** Present for the daily puzzle. */
  date?: string;
}

export interface CompleteRequest {
  mode: PlayMode;
  puzzleId: string;
  /** The 81 cell values as a digit string. */
  grid: string;
}

export interface CompleteResponse {
  type: 'complete';
  /** The submitted grid is the puzzle's solution. */
  solved: boolean;
  /** The result was written to the leaderboard. */
  ranked: boolean;
  /** Server-measured time, only for ranked results. */
  ms?: number;
  rank?: number;
  /** Why the result was not ranked. */
  reason?: UnrankedReason;
  leaderboard?: LeaderboardEntry[];
}

export type UnrankedReason = 'practice' | 'logged-out' | 'already-completed' | 'not-started' | 'too-fast' | 'wrong-grid';

export interface LeaderboardResponse {
  type: 'leaderboard';
  date: string;
  entries: LeaderboardEntry[];
}

export interface ErrorResponse {
  status: 'error';
  message: string;
}
