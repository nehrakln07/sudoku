/** A pausable stopwatch with an injected `now`, so it is deterministic in tests. */
export interface Clock {
  /** Milliseconds banked before the current run. */
  banked: number;
  /** When the current run started, or null while stopped. */
  since: number | null;
}

export const newClock = (): Clock => ({ banked: 0, since: null });

export function startClock(clock: Clock, now: number): Clock {
  return clock.since === null ? { banked: clock.banked, since: now } : clock;
}

export function stopClock(clock: Clock, now: number): Clock {
  return clock.since === null ? clock : { banked: clock.banked + Math.max(0, now - clock.since), since: null };
}

export function elapsedMs(clock: Clock, now: number): number {
  return clock.banked + (clock.since === null ? 0 : Math.max(0, now - clock.since));
}
