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
  | 'PrintableIndex' | 'PrintPack' | 'About' | 'Privacy' | 'LearnIndex' | 'Lesson' | 'PracticeIndex'
  | 'Practice' | 'Play' | 'Kids' | 'Widget' | 'Embed';

export interface RouteEntry {
  view: ViewKey;
  /** English path, with trailing slash. */
  path: string;
  props?: Record<string, unknown>;
  /** Pages for iframes and similar: built, but never listed in sitemaps. */
  unlisted?: boolean;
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
    { view: 'About', path: '/about/' },
    { view: 'Privacy', path: '/privacy/' },
    { view: 'LearnIndex', path: '/learn/' },
    ...TECHNIQUE_ORDER.map((id): RouteEntry => ({ view: 'Lesson', path: `/learn/${id}/`, props: { id } })),
    { view: 'PracticeIndex', path: '/practice/' },
    ...TECHNIQUE_ORDER.map((id): RouteEntry => ({ view: 'Practice', path: `/practice/${id}/`, props: { id } })),
    { view: 'Play', path: '/play/' },
    { view: 'Kids', path: '/kids/' },
    { view: 'Widget', path: '/widget/' },
    { view: 'Embed', path: '/embed/', unlisted: true },
  ];
  return entries;
}
