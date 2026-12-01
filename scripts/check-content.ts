/**
 * Locale checks, run before every build. For every language that has text:
 *  - no missing or extra keys, compared with English (arrays included)
 *  - no untranslated English left in a non-English file
 *  - placeholders match English, and plural blocks cover the language's plural forms
 *  - game pages have the right amount of text for the script (words or characters)
 *  - titles and descriptions have sensible lengths and are unique
 *  - URL slugs are valid, unique and actually localized
 *  - new languages ship a glossary and a review checklist, and use the glossary's game name
 *  - Japanese always says ナンプレ and never 数独
 * Usage: tsx scripts/check-content.ts [locale ...]
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogue, getMessages } from '../src/i18n';
import { definedCategories, format, placeholderNames, pluralCategories } from '../src/i18n/format';
import { BUILT, REGISTRY, info, isBuilt } from '../src/i18n/registry';

type Json = string | Json[] | { [key: string]: Json };
const errors: string[] = [];
const fail = (msg: string): void => {
  errors.push(msg);
};
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'i18n');

/** Languages that existed before the glossary workflow; their slugs match English on purpose. */
const LEGACY = new Set(['en', 'ja', 'de', 'fr']);

const only = process.argv.slice(2);

// A language whose folder exists but is not registered yet (still a draft) is loaded straight from
// disk, so translators can check their work before it is wired into src/i18n/index.ts.
for (const l of REGISTRY) {
  const index = join(root, l.prefix || 'en', 'index.ts');
  if (!catalogue[l.code] && l.prefix && existsSync(index)) {
    try {
      const module = (await import(index)) as Record<string, unknown>;
      const messages = Object.values(module).find((v) => typeof v === 'object' && v !== null && 'ui' in (v as object));
      if (messages) (catalogue as Record<string, unknown>)[l.code] = messages;
    } catch (error) {
      // A folder that is still being written must not stop other languages from being checked.
      if (only.includes(l.code) || only.length === 0) console.warn(`note: ${l.code} could not be loaded yet (${(error as Error).message.split('\n')[0]})`);
    }
  }
}

const locales = REGISTRY.filter((l) => catalogue[l.code] && (only.length === 0 || only.includes(l.code)));

const words = (text: string, unit: 'words' | 'chars') =>
  unit === 'chars' ? text.replace(/\s+/g, '').length : text.trim().split(/\s+/).filter(Boolean).length;

interface Block {
  title: string;
  description: string;
  sections: { heading: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
}
const bodyText = (b: Block) =>
  [...b.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...b.faq.flatMap((f) => [f.question, f.answer])].join(' ');

function leaves(value: Json, path = ''): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
}

/** Compares shapes: every key and array length must line up with English. */
function compareShape(source: Json, target: Json | undefined, path: string, tag: string): void {
  if (target === undefined) return fail(`${tag} ${path}: missing`);
  if (typeof source === 'string') {
    if (typeof target !== 'string') return fail(`${tag} ${path}: should be text`);
    if (target.trim() === '') fail(`${tag} ${path}: is empty`);
    return;
  }
  if (Array.isArray(source)) {
    if (!Array.isArray(target)) return fail(`${tag} ${path}: should be a list`);
    // FAQ lists may be longer or shorter (3+ entries); everything else must match.
    const flexible = /(^|\.)faq$/.test(path);
    if (!flexible && source.length !== target.length) fail(`${tag} ${path}: has ${target.length} items, English has ${source.length}`);
    if (flexible && target.length < 3) fail(`${tag} ${path}: needs at least 3 entries`);
    const n = flexible ? Math.min(source.length, target.length) : Math.min(source.length, target.length);
    for (let i = 0; i < n; i++) compareShape(source[i], target[i], `${path}[${i}]`, tag);
    return;
  }
  if (typeof target !== 'object' || target === null || Array.isArray(target)) return fail(`${tag} ${path}: should be an object`);
  for (const key of Object.keys(source)) compareShape(source[key], (target as Record<string, Json>)[key], path ? `${path}.${key}` : key, tag);
  for (const key of Object.keys(target)) if (!(key in source)) fail(`${tag} ${path ? `${path}.` : ''}${key}: not in English`);
}

const ENGLISH_WORDS = /\b(the|and|your|with|you|are|this|that|for|from|can|will|has|have|into|each|every)\b/gi;
// Strings that legitimately match English in every language.
const SAME_OK = /^(Sudoku Toki|XY-wing|X-wing|X-Wing|XY-Wing|Swordfish|\{[a-z]+\}|[^\p{L}]*)$/u;

const en = getMessages('en');
const enLeaves = new Map(leaves(en as unknown as Json));

// ---- every built language must have messages ----
for (const l of BUILT) if (!catalogue[l.code]) fail(`[${l.code}] is ${l.status} in the registry but has no messages (add them to src/i18n/index.ts)`);
for (const l of REGISTRY) if (l.status === 'draft' && catalogue[l.code]) console.warn(`note: ${l.code} has messages but is a draft, so it is not built`);

for (const locale of locales) {
  const code = locale.code;
  const tag = `[${code}]`;
  const m = getMessages(code);

  // The long-form guides are required for live languages and optional while a language is under review.
  const enShape = { ...en } as Record<string, unknown>;
  if (!m.guides) {
    if (locale.status === 'live') fail(`${tag} is live but has no long-form guides (guides.ts)`);
    delete enShape.guides;
  }
  compareShape(enShape as unknown as Json, m as unknown as Json, '', tag);

  const archiveVars = {
    date: 'x', weekday: 'x', difficulty: m.game.difficulties.medium, clues: 24, days: 90,
    technique: m.pages.archive.levelTechniques.medium, tip: m.pages.archive.levelTips.medium,
  };
  const blocks: Record<string, Block> = {
    home: m.pages.home,
    easy: m.pages.levels.easy,
    medium: m.pages.levels.medium,
    hard: m.pages.levels.hard,
    expert: m.pages.levels.expert,
    daily: m.pages.daily,
    archive: {
      title: format(m.pages.archive.title, archiveVars),
      description: format(m.pages.archive.description, archiveVars),
      sections: m.pages.archive.sections.map((s) => ({
        heading: format(s.heading, archiveVars),
        paragraphs: s.paragraphs.map((p) => format(p, archiveVars)),
      })),
      faq: m.pages.archive.faq.map((f) => ({ question: format(f.question, archiveVars), answer: format(f.answer, archiveVars) })),
    },
  };

  const { unit, min, max } = locale.bodyLength;
  for (const [name, block] of Object.entries(blocks)) {
    const n = words(bodyText(block), unit);
    if (n < min || n > max) fail(`${tag} ${name}: body is ${n} ${unit}, expected ${min}-${max}`);
    if (block.faq.length < 3) fail(`${tag} ${name}: needs at least 3 FAQ entries`);
  }

  // ---- long-form guides: definitions have a fixed length so they work as stand-alone answers ----
  if (m.guides) {
    const g = m.guides;
    const defLimits = unit === 'words' ? { min: 40, max: 60 } : { min: Math.round(min / 12), max: Math.round(max / 5) };
    const definitions: Array<[string, string]> = [
      ['hub', g.hub.definition],
      ['rules', g.rules.definition],
      ['solver', g.solver.definition],
      ['glossary', g.glossary.definition],
      ['levels', g.levels.definition],
      ...Object.entries(g.technique).map(([k, t]) => [`technique:${k}`, t.definition] as [string, string]),
    ];
    for (const [name, text] of definitions) {
      const n = words(text, unit);
      if (n < defLimits.min || n > defLimits.max) fail(`${tag} guides ${name}: definition is ${n} ${unit}, expected ${defLimits.min}-${defLimits.max}`);
    }
    const termIds = g.glossary.terms.map((t) => t.id);
    if (new Set(termIds).size !== termIds.length) fail(`${tag} guides glossary has duplicate term ids`);
    for (const [k, t] of Object.entries(g.technique)) {
      if (t.faq.length < 3) fail(`${tag} guides technique:${k} needs at least 3 FAQ entries`);
    }
  }

  // ---- titles and descriptions ----
  const { titleMax, descMin, descMax } = locale.meta;
  const metas: Array<[string, string, string]> = [
    ...Object.entries(blocks).map(([k, b]) => [k, b.title, b.description] as [string, string, string]),
    ['howTo', m.howTo.title, m.howTo.description],
    ['solver', m.pages.solver.title, m.pages.solver.description],
    ['printable', m.pages.printable.title, m.pages.printable.description],
    ['about', m.pages.about.title, m.pages.about.description],
    ['privacy', m.pages.privacy.title, m.pages.privacy.description],
    ['terms', m.legal.terms.title, m.legal.terms.description],
    ['disclaimer', m.legal.disclaimer.title, m.legal.disclaimer.description],
    ['contact', m.legal.contact.title, m.legal.contact.description],
    ['strategyIndex', m.pages.strategyIndex.title, m.pages.strategyIndex.description],
    ['notFound', m.pages.notFound.title, m.pages.notFound.description],
    ...Object.entries(m.techniques).map(([k, t]) => [`technique:${k}`, t.title, t.description] as [string, string, string]),
    ['learn', m.features.learn.index.title, m.features.learn.index.description],
    ['practiceIndex', m.features.learn.practice.index.title, m.features.learn.practice.index.description],
    ['play', m.features.play.title, m.features.play.description],
    ['widget', m.features.widget.title, m.features.widget.description],
    ['kids', m.features.kids.title, m.features.kids.description],
    ...Object.entries(m.techniques).flatMap(([k, t]) => {
      const vars = { n: 10, total: 10, technique: t.name, summary: '' };
      return [
        [`lesson:${k}`, format(m.features.learn.lesson.title, vars), format(m.features.learn.lesson.description, { ...vars, summary: t.summary })],
        [`practice:${k}`, format(m.features.learn.practice.title, vars), format(m.features.learn.practice.description, { ...vars, summary: t.summary })],
      ] as Array<[string, string, string]>;
    }),
    ...(m.guides
      ? ([
          ['guide:hub', m.guides.hub.title, m.guides.hub.description],
          ['guide:rules', m.guides.rules.title, m.guides.rules.description],
          ['guide:solver', m.guides.solver.title, m.guides.solver.description],
          ['guide:glossary', m.guides.glossary.title, m.guides.glossary.description],
          ['guide:levels', m.guides.levels.title, m.guides.levels.description],
          ...Object.entries(m.guides.technique).map(([k, t]) => [`guide:technique:${k}`, t.title, t.description]),
        ] as Array<[string, string, string]>)
      : []),
    ...(['easy', 'medium', 'hard', 'expert'] as const).map((d) => {
      const vars = { difficulty: m.game.difficulties[d], count: 12 };
      return [`pack:${d}`, format(m.features.printPack.title, vars), format(m.features.printPack.description, vars)] as [string, string, string];
    }),
  ];
  const seenTitles = new Set<string>();
  const seenDescriptions = new Set<string>();
  for (const [name, title, description] of metas) {
    if (title.length > titleMax) fail(`${tag} ${name}: title is ${title.length} chars (max ${titleMax})`);
    if (description.length > descMax || (description.length < descMin && name !== 'notFound')) fail(`${tag} ${name}: description is ${description.length} chars (${descMin}-${descMax})`);
    if (seenTitles.has(title) && name !== 'archive') fail(`${tag} ${name}: duplicate title "${title}"`);
    if (seenDescriptions.has(description) && name !== 'archive' && name !== 'notFound') fail(`${tag} ${name}: duplicate description`);
    seenTitles.add(title);
    seenDescriptions.add(description);
  }

  // ---- slugs ----
  const slugs = m.slugs as { pages: Record<string, string>; techniques: Record<string, string> };
  const valid = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  for (const [group, table, enTable] of [
    ['pages', slugs.pages, en.slugs.pages],
    ['techniques', slugs.techniques, en.slugs.techniques],
  ] as const) {
    const seen = new Map<string, string>();
    let same = 0;
    for (const [key, slug] of Object.entries(table)) {
      if (!valid.test(slug)) fail(`${tag} slugs.${group}.${key}: "${slug}" must be lowercase letters, digits and hyphens`);
      if (seen.has(slug)) fail(`${tag} slugs.${group}: "${slug}" used for both ${seen.get(slug)} and ${key}`);
      seen.set(slug, key);
      if (slug === (enTable as Record<string, string>)[key]) same++;
    }
    if (!LEGACY.has(code)) {
      const limit = group === 'pages' ? 5 : 3;
      if (same > limit) fail(`${tag} slugs.${group}: ${same} slugs are still the English ones (max ${limit}); localize them`);
    }
  }

  // ---- placeholders, plurals, untranslated English ----
  if (code !== 'en') {
    const required = pluralCategories(code);
    let identical = 0;
    for (const [path, text] of leaves(m as unknown as Json)) {
      const source = enLeaves.get(path);
      if (source === undefined) continue;
      if (placeholderNames(text).join(',') !== placeholderNames(source).join(',')) {
        fail(`${tag} ${path}: placeholders ${JSON.stringify(placeholderNames(text))} differ from English ${JSON.stringify(placeholderNames(source))}`);
      }
      for (const block of definedCategories(text)) {
        const missing = required.filter((c) => c !== 'other' && !block.categories.includes(c));
        if (!block.categories.includes('other') || missing.length > 0) {
          fail(`${tag} ${path}: plural block for "${block.name}" needs ${['other', ...required.filter((c) => c !== 'other')].join(', ')} but has ${block.categories.join(', ')}`);
        }
      }
      // Slugs, and the glossary's anchor ids and page links, are language-neutral and must match English.
      if (path.startsWith('slugs.') || /\.(id|link)$/.test(path)) continue;
      const noLetters = !/\p{L}/u.test(source.replace(/\{[^}]*\}/g, ''));
      if (text === source && source.length > 3 && !SAME_OK.test(source) && !noLetters) {
        identical++;
        if (source.length > 28) fail(`${tag} ${path}: identical to English ("${source.slice(0, 50)}")`);
      }
      const hits = text.match(ENGLISH_WORDS);
      if (hits && hits.length >= 3 && !path.startsWith('slugs.')) fail(`${tag} ${path}: looks like English ("${text.slice(0, 60)}")`);
    }
    if (identical > 12) fail(`${tag} ${identical} strings are identical to English; the language looks untranslated`);
  }

  // ---- game name rules ----
  if (code === 'ja') {
    if (JSON.stringify(m).includes('数独')) fail(`${tag} contains 数独; the game must always be called ナンプレ`);
    if (!m.pages.home.title.includes('ナンプレ')) fail(`${tag} home title must say ナンプレ`);
    if (!m.pages.home.sections.some((s) => s.paragraphs.join('').includes('ナンプレ'))) fail(`${tag} home copy never says ナンプレ`);
  }

  // ---- glossary and review checklist for new languages ----
  if (!LEGACY.has(code)) {
    const dir = join(root, info(code).prefix);
    for (const file of ['GLOSSARY.md', 'REVIEW.md']) {
      const path = join(dir, file);
      if (!existsSync(path) || readFileSync(path, 'utf8').trim().length < 200) fail(`${tag} ${file} is missing or too short`);
    }
    const glossary = existsSync(join(dir, 'GLOSSARY.md')) ? readFileSync(join(dir, 'GLOSSARY.md'), 'utf8') : '';
    const name = /^\s*(?:[-*]\s*)?\**Game name\**\s*:\s*\**\s*(.+?)\s*\**\s*$/im.exec(glossary)?.[1]?.replace(/[*`]/g, '').split(/[\/,(]/)[0].trim();
    if (!name) fail(`${tag} GLOSSARY.md needs a line "Game name: <what players search for>"`);
    else {
      const home = `${m.pages.home.title} ${m.pages.home.h1} ${m.pages.home.lead} ${m.pages.home.description}`.toLowerCase();
      if (!home.includes(name.toLowerCase())) fail(`${tag} the home page never uses the glossary's game name "${name}"`);
    }
  }
}

// Every pair of built languages must produce distinct URLs for every page.
if (only.length === 0) {
  const seen = new Map<string, string>();
  for (const l of BUILT) {
    if (!catalogue[l.code]) continue;
    const prefixes = new Set<string>();
    prefixes.add(l.prefix);
    if (seen.has(l.prefix) && l.prefix) fail(`prefix "${l.prefix}" is used by ${seen.get(l.prefix)} and ${l.code}`);
    seen.set(l.prefix, l.code);
  }
  for (const l of BUILT) if (!isBuilt(l.code)) fail(`${l.code} registry inconsistency`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} locale problem(s).`);
  process.exit(1);
}
console.log(`Locale checks passed for ${locales.map((l) => l.code).join(', ')}.`);
