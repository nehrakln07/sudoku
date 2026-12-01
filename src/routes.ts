/**
 * Every page of the site, in English path form. The route file turns each into
 * one URL per built language (see localePath), and the sitemaps use the same list.
 */
import { ARCHIVE_DAYS } from './config';
import { addDays } from './engine/daily';
import { DIFFICULTIES, TECHNIQUE_ORDER } from './engine/types';
import { buildDate } from './lib/puzzles-build';

export type ViewKey =
  | 'Home' | 'Level' | 'Daily' | 'DailyArchive' | 'HowToPlay' | 'StrategyIndex' | 'Technique' | 'Solver'
  | 'PrintableIndex' | 'PrintPack' | 'About' | 'Privacy' | 'Terms' | 'Disclaimer' | 'Contact' | 'Glossary' | 'Levels' | 'LearnIndex' | 'Lesson' | 'PracticeIndex'
  | 'Practice' | 'Play' | 'Kids' | 'Widget' | 'Embed';

export interface RouteEntry {
  view: ViewKey;
  /** English path, with trailing slash. */
  path: string;
  props?: Record<string, unknown>;
  /** Pages for iframes and similar: built, but never listed in sitemaps. */
  unlisted?: boolean;
  /** Built and linked, but asks search engines not to index it (thin or duplicate-intent pages). Also unlisted. */
  noindex?: boolean;
  /** Only built for languages that have the long-form guides (live languages). */
  needsGuides?: boolean;
}

export function routeEntries(): RouteEntry[] {
  const today = buildDate();
  const entries: RouteEntry[] = [
    { view: 'Home', path: '/' },
    ...DIFFICULTIES.map((level): RouteEntry => ({ view: 'Level', path: `/${level}/`, props: { level } })),
    { view: 'Daily', path: '/daily/' },
    ...Array.from({ length: ARCHIVE_DAYS }, (_, i): RouteEntry => {
      const date = addDays(today, -(i + 1));
      return { view: 'DailyArchive', path: `/daily/${date}/`, props: { date, today } };
    }),
    { view: 'HowToPlay', path: '/how-to-play/' },
    { view: 'StrategyIndex', path: '/strategy/' },
    ...TECHNIQUE_ORDER.map((id): RouteEntry => ({ view: 'Technique', path: `/strategy/${id}/`, props: { id } })),
    { view: 'Solver', path: '/solver/' },
    { view: 'PrintableIndex', path: '/printable/' },
    ...DIFFICULTIES.map((difficulty): RouteEntry => ({ view: 'PrintPack', path: `/printable/${difficulty}/`, props: { difficulty } })),
    { view: 'Glossary', path: '/glossary/', needsGuides: true },
    { view: 'Levels', path: '/difficulty-levels/', needsGuides: true },
    { view: 'About', path: '/about/' },
    { view: 'Privacy', path: '/privacy/' },
    { view: 'Terms', path: '/terms/' },
    { view: 'Disclaimer', path: '/disclaimer/' },
    { view: 'Contact', path: '/contact/' },
    { view: 'LearnIndex', path: '/learn/' },
    ...TECHNIQUE_ORDER.map((id): RouteEntry => ({ view: 'Lesson', path: `/learn/${id}/`, props: { id }, noindex: true, unlisted: true })),
    { view: 'PracticeIndex', path: '/practice/', noindex: true, unlisted: true },
    ...TECHNIQUE_ORDER.map((id): RouteEntry => ({ view: 'Practice', path: `/practice/${id}/`, props: { id }, noindex: true, unlisted: true })),
    { view: 'Play', path: '/play/', noindex: true, unlisted: true },
    { view: 'Kids', path: '/kids/' },
    { view: 'Widget', path: '/widget/', noindex: true, unlisted: true },
    { view: 'Embed', path: '/embed/', unlisted: true },
  ];
  return entries;
}

/** True when a route is built for a language. Guide-only pages need the language's long-form guides. */
export function builtFor(entry: RouteEntry, hasGuides: boolean): boolean {
  return !entry.needsGuides || hasGuides;
}

/** True for pages only built for languages that have the long-form guides. */
export const needsGuidesPath = (path: string): boolean => routeEntries().some((e) => e.path === path && e.needsGuides);
