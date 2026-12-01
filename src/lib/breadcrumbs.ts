import type { Locale } from '../config';
import { TECHNIQUE_ORDER, type TechniqueId } from '../engine/types';
import { parseUtcDate } from '../engine/daily';
import { getMessages } from '../i18n';
import { formatDate } from '../i18n/intl';

export interface Crumb {
  name: string;
  /** English path with trailing slash; localize with localePath. */
  path: string;
}

const isTechnique = (s: string | undefined): s is TechniqueId => TECHNIQUE_ORDER.includes(s as TechniqueId);

/** The trail from the home page to a page, in the page's language. Empty for pages that have none (404, embed). */
export function breadcrumbsFor(locale: Locale, path: string): Crumb[] {
  const m = getMessages(locale);
  const g = m.guides;
  const home: Crumb = { name: m.ui.breadcrumbs.home, path: '/' };
  const segs = path.split('/').filter(Boolean);
  if (segs.length === 0) return [home];
  const [first, second] = segs;

  const level = (id: string) => (m.game.difficulties as Record<string, string>)[id];
  const top: Record<string, string | undefined> = {
    easy: m.ui.nav.easy,
    medium: m.ui.nav.medium,
    hard: m.ui.nav.hard,
    expert: m.ui.nav.expert,
    daily: m.ui.nav.daily,
    'how-to-play': m.ui.nav.howToPlay,
    strategy: m.ui.nav.strategy,
    solver: m.ui.nav.solver,
    printable: m.ui.nav.printable,
    about: m.ui.footer.about,
    privacy: m.ui.footer.privacy,
    terms: m.ui.footer.terms,
    disclaimer: m.ui.footer.disclaimer,
    contact: m.ui.footer.contact,
    learn: m.features.nav.learn,
    practice: m.features.nav.practice,
    play: m.features.nav.play,
    kids: m.features.nav.kids,
    widget: m.features.nav.widget,
    glossary: g?.labels.nav.glossary,
    'difficulty-levels': g?.labels.nav.levels,
  };
  const name = top[first];
  if (!name) return [];
  const trail: Crumb[] = [home, { name, path: `/${first}/` }];
  if (second) {
    let child: string | undefined;
    if ((first === 'strategy' || first === 'learn' || first === 'practice') && isTechnique(second)) child = m.techniques[second].name;
    else if (first === 'printable') child = level(second);
    else if (first === 'daily') {
      const date = parseUtcDate(second);
      if (date) child = formatDate(date, locale, { dateStyle: 'long' });
    }
    if (child) trail.push({ name: child, path });
  }
  return trail;
}
