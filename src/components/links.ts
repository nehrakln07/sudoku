import type { Locale } from '../config';
import { DIFFICULTIES, TECHNIQUE_ORDER, type Difficulty, type TechniqueId } from '../engine/types';
import type { SiteLinks } from '../game/links';
import { localePath } from '../i18n/utils';

const per = <K extends string>(keys: readonly K[], make: (key: K) => string) =>
  Object.fromEntries(keys.map((k) => [k, make(k)])) as Record<K, string>;

export function siteLinks(locale: Locale): SiteLinks {
  return {
    strategy: localePath(locale, '/strategy/'),
    learn: localePath(locale, '/learn/'),
    practice: localePath(locale, '/practice/'),
    strategyTech: per<TechniqueId>(TECHNIQUE_ORDER, (id) => localePath(locale, `/strategy/${id}/`)),
    learnTech: per<TechniqueId>(TECHNIQUE_ORDER, (id) => localePath(locale, `/learn/${id}/`)),
    practiceTech: per<TechniqueId>(TECHNIQUE_ORDER, (id) => localePath(locale, `/practice/${id}/`)),
    levels: per<Difficulty>(DIFFICULTIES, (d) => localePath(locale, `/${d}/`)),
  };
}
