import type { KeyValueStore } from '../../src/server/core/leaderboard';

/** A tiny in-memory stand-in for Devvit Redis (strings and sorted sets). */
export class FakeStore implements KeyValueStore {
  strings = new Map<string, string>();
  zsets = new Map<string, Map<string, number>>();

  async get(key: string) {
    return this.strings.get(key);
  }

  async set(key: string, value: string, options?: { nx?: boolean }) {
    if (options?.nx && this.strings.has(key)) return '';
    this.strings.set(key, value);
    return 'OK';
  }

  async zAdd(key: string, ...members: { member: string; score: number }[]) {
    const set = this.zsets.get(key) ?? new Map<string, number>();
    this.zsets.set(key, set);
    for (const m of members) set.set(m.member, m.score);
    return members.length;
  }

  private sorted(key: string) {
    return [...(this.zsets.get(key) ?? new Map<string, number>()).entries()]
      .map(([member, score]) => ({ member, score }))
      .sort((a, b) => a.score - b.score || a.member.localeCompare(b.member));
  }

  async zRank(key: string, member: string) {
    const index = this.sorted(key).findIndex((row) => row.member === member);
    return index < 0 ? undefined : index;
  }

  async zScore(key: string, member: string) {
    return this.zsets.get(key)?.get(member);
  }

  async zRange(key: string, start: number | string, stop: number | string) {
    return this.sorted(key).slice(Number(start), Number(stop) + 1);
  }
}
