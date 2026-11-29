/** Locale-aware numbers, dates, lists and durations, all through the built-in Intl APIs. */

/** The locale tag with Western digits forced, so every language shows 0-9 like the board does. */
export const western = (locale: string) => `${locale}-u-nu-latn`;

export function formatNumber(n: number, locale: string): string {
  return new Intl.NumberFormat(western(locale)).format(n);
}

export function formatDate(date: Date, locale: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(western(locale), { timeZone: 'UTC', ...options }).format(date);
}

export function formatList(items: Array<string | number>, locale: string): string {
  try {
    return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(items.map(String));
  } catch {
    return items.join(', ');
  }
}

/**
 * A spoken-style duration such as "12s", "1 min 42 s" or "1分42秒", in the
 * language's own units. Uses Intl.DurationFormat where the browser has it and
 * composes narrow unit formats otherwise.
 */
export function formatSpan(ms: number, locale: string): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  const DurationFormat = (Intl as unknown as { DurationFormat?: new (l: string, o: object) => { format(d: object): string } }).DurationFormat;
  if (DurationFormat) {
    try {
      return new DurationFormat(western(locale), { style: 'narrow' }).format(minutes > 0 ? { minutes, seconds } : { seconds });
    } catch {
      /* fall through to the composed form */
    }
  }
  const unit = (value: number, name: 'minute' | 'second') =>
    new Intl.NumberFormat(western(locale), { style: 'unit', unit: name, unitDisplay: 'narrow' }).format(value);
  return minutes > 0 ? `${unit(minutes, 'minute')} ${unit(seconds, 'second')}` : unit(seconds, 'second');
}
