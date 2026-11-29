import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_URL } from '../config';
import { TECHNIQUE_ORDER } from '../engine/types';
import { getGuides, getMessages } from '../i18n';
import { LIVE } from '../i18n/registry';
import { absoluteUrl } from '../i18n/utils';

/** A plain list of the main sections for AI tools. Generated from the same data as the pages. */
export const GET: APIRoute = () => {
  const m = getMessages('en');
  const g = getGuides('en')!;
  const link = (path: string, title: string, note: string) => `- [${title}](${absoluteUrl('en', path)}): ${note}`;
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${m.pages.home.description}`,
    '',
    '## Play',
    link('/', m.pages.home.h1, 'Play Sudoku online'),
    ...(['easy', 'medium', 'hard', 'expert'] as const).map((d) => link(`/${d}/`, m.pages.levels[d].h1, m.pages.levels[d].lead)),
    link('/daily/', m.pages.daily.h1, m.pages.daily.lead),
    link('/kids/', m.features.kids.h1, m.features.kids.lead),
    '',
    '## Learn',
    link('/how-to-play/', g.rules.h1, g.rules.description),
    link('/strategy/', g.hub.h1, g.hub.description),
    ...TECHNIQUE_ORDER.map((id) => link(`/strategy/${id}/`, g.technique[id].h1, m.techniques[id].summary)),
    link('/glossary/', g.glossary.h1, g.glossary.description),
    link('/difficulty-levels/', g.levels.h1, g.levels.description),
    '',
    '## Tools',
    link('/solver/', g.solver.h1, g.solver.description),
    link('/printable/', m.pages.printable.h1, m.pages.printable.lead),
    '',
    '## About',
    link('/about/', m.pages.about.h1, m.pages.about.description),
    '',
    `Also available in: ${LIVE.filter((l) => l.code !== 'en').map((l) => `${l.nativeName} (${SITE_URL}${l.prefix ? `/${l.prefix}/` : '/'})`).join(', ')}.`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
