import { DEFAULT_LOCALE, SITE_URL, type Locale } from '../config';
import { getMessages } from './index';
import { LIVE, info } from './registry';

const TECHNIQUE_PARENTS = new Set(['strategy', 'learn', 'practice']);

/**
 * The address of a page in a language. `path` is always the English path
 * ("/strategy/x-wing/"); each segment is swapped for the language's own slug
 * (from its slugs file) and the language prefix is added. English has no prefix.
 */
export function localePath(locale: Locale, path: string): string {
  const prefix = info(locale).prefix;
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0) {
    const slugs = getMessages(locale).slugs as { pages: Record<string, string>; techniques: Record<string, string> };
    const [first, second, ...rest] = segments;
    segments.length = 0;
    segments.push(slugs.pages[first] ?? first);
    if (second !== undefined) {
      if (TECHNIQUE_PARENTS.has(first) && second in slugs.techniques) segments.push(slugs.techniques[second]);
      else if (first === 'printable' && second in slugs.pages) segments.push(slugs.pages[second]);
      else segments.push(second);
    }
    segments.push(...rest);
  }
  const parts = [prefix, ...segments].filter(Boolean);
  return parts.length === 0 ? '/' : `/${parts.join('/')}/`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

export interface Alternate {
  hreflang: string;
  href: string;
  locale: Locale | null;
}

/** hreflang alternates for one page: every live language, plus x-default pointing at English. */
export function alternates(path: string): Alternate[] {
  const list: Alternate[] = LIVE.map((l) => ({ hreflang: l.code, href: absoluteUrl(l.code, path), locale: l.code }));
  list.push({ hreflang: 'x-default', href: absoluteUrl(DEFAULT_LOCALE, path), locale: null });
  return list;
}
