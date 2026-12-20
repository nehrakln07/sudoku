/**
 * Scans the built site (dist/) and fails (exit 1) on SEO problems. Runs at the end of `npm run build`
 * and on its own with `npm run check:seo`.
 *
 * What it checks:
 *  - exactly one title, meta description, canonical and h1 per page; none duplicated within a language;
 *    titles and descriptions within each language's length limits
 *  - canonicals are self-referencing, https, trailing-slash, query-free and on the real domain
 *  - hreflang: every live language plus x-default, valid codes, reciprocal, self-referencing,
 *    pointing at indexable pages, absent on noindex pages, never listing a review/draft language
 *  - html lang and dir, language statuses (live / review / draft)
 *  - noindex pages (review languages, /embed, practice, lessons ...) are never in a sitemap, and every
 *    indexable page is
 *  - sitemaps: index, per-language files, real lastmod values that match the page's own date
 *  - internal links: no broken links or fragments, trailing slashes, no orphans, every indexable page
 *    within three clicks of the home page
 *  - heading order (no skipped levels), thin pages, guide-page length, opening definitions
 *  - JSON-LD: parses, has the required fields for its type, matches the visible page (FAQ text, dates,
 *    breadcrumbs, glossary anchors)
 *  - Open Graph and Twitter tags with a share image that exists
 *  - robots.txt names the AI and search crawlers and points at the sitemap index; llms.txt links resolve
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADSENSE_CLIENT, ADSTERRA, SITE_URL as SITE } from '../src/config';
import { BUILT, LIVE, REGISTRY, info } from '../src/i18n/registry';
import { localePath } from '../src/i18n/utils';
import { sitemapName } from '../src/lib/sitemap';
import type { Locale } from '../src/config';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (!existsSync(dist)) throw new Error('dist/ not found: run the build first');

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });

const errors: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const norm = (s: string) => decode(s).replace(/[  \s]+/g, ' ').trim();
const todayUtc = new Date().toISOString().slice(0, 10);
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

if (/\.example(\/|$)/.test(SITE)) err('config', `SITE_URL is still a placeholder (${SITE})`);
if (!SITE.startsWith('https://') || SITE.endsWith('/')) err('config', `SITE_URL must be https and have no trailing slash (${SITE})`);

const prefixes = REGISTRY.filter((l) => l.prefix);
const localeOf = (rel: string) => {
  const first = rel.split('/')[1] ?? '';
  return prefixes.find((l) => l.prefix === first)?.code ?? 'en';
};

interface Page {
  file: string;
  rel: string;
  html: string;
  code: string;
  is404: boolean;
  embed: boolean;
  noindex: boolean;
  title: string;
  description: string;
  canonical: string;
  ids: Set<string>;
  hrefs: string[];
  text: string;
  words: number;
  hreflangs: Array<[string, string]>;
  ld: Array<Record<string, any>>;
  modified?: string;
}

const count = (html: string, re: RegExp) => (html.match(re) || []).length;
// /dragon/ holds standalone static games (public/dragon/), not Sudoku pages, so the page rules do not apply.
const files = walk(dist).filter(
  (f) => (f.endsWith('index.html') || f.endsWith('404.html')) && !relative(dist, f).startsWith('dragon'),
);
const pages = new Map<string, Page>();
const live = LIVE.map((l) => l.code);
const expectedHreflang = [...live, 'x-default'].sort().join(',');

function mainText(html: string): string {
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  return norm(
    main
      .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/g, ' ')
      .replace(/<[^>]*\shidden(?:=""|(?=[\s>]))[^>]*>[\s\S]*?<\/(\w+)>/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
}
const cjk = new Set(['ja', 'ko', 'zh-Hant', 'zh-Hans']);

for (const file of files) {
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const code = localeOf(rel);
  const here = rel === '/404.html' ? '404.html' : rel;
  const is404 = rel === '/404.html';
  const embed = html.includes('<body class="embed"');
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const fail = (m: string) => err(here, m);

  // exactly one of each
  for (const [name, re] of [
    ['title', /<title[\s>]/g],
    ['meta description', /<meta name="description"/g],
    ['canonical', /<link rel="canonical"/g],
    ['h1', /<h1[\s>]/g],
  ] as const) {
    const n = count(html, re);
    if (n !== 1) fail(`has ${n} ${name} elements (expected exactly 1)`);
  }

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const description = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  if (!title.trim()) fail('empty title');
  if (!description.trim()) fail('empty meta description');

  const text = mainText(html);
  const unitCjk = cjk.has(code);
  const words = unitCjk ? text.replace(/\s/g, '').length : (text.match(/\S+/g) || []).length;
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)].map((m) => decode(m[1]));
  const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]] as [string, string]);
  const ld: Array<Record<string, any>> = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      ld.push(JSON.parse(m[1]));
    } catch {
      fail('invalid JSON-LD (does not parse)');
    }
  }
  const modified = html.match(/<time datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
  pages.set(rel, { file, rel, html, code, is404, embed, noindex, title, description, canonical, ids, hrefs, text, words, hreflangs, ld, modified });
}

const indexable = [...pages.values()].filter((p) => !p.noindex && !p.is404 && !p.embed);
const indexableUrls = new Set(indexable.map((p) => SITE + p.rel));
const pageByUrl = (url: string) => pages.get(url.replace(SITE, ''));

// ---------------------------------------------------------------- per-page checks
const seenTitle = new Map<string, string>();
const seenDesc = new Map<string, string>();
const seenCanon = new Map<string, string>();
const bots = ['Googlebot', 'Mediapartners-Google', 'AdsBot-Google', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Bingbot', 'Applebot'];
const builtPages = new Map<string, number>(BUILT.map((l) => [l.code, 0]));

for (const p of pages.values()) {
  const here = p.is404 ? '404.html' : p.rel;
  const fail = (m: string) => err(here, m);
  const locale = info(p.code);
  if (!p.is404) builtPages.set(p.code, (builtPages.get(p.code) ?? 0) + 1);

  // language attributes
  if (!p.is404) {
    if (!p.html.includes(`<html lang="${locale.code}"`)) fail(`html lang should be ${locale.code}`);
    if (!p.html.includes(`dir="${locale.dir}"`)) fail(`html dir should be ${locale.dir}`);
  }

  // canonical
  if (!p.is404 && !p.embed) {
    if (p.canonical !== SITE + p.rel) fail(`canonical ${p.canonical} should be ${SITE + p.rel}`);
    if (seenCanon.has(p.canonical)) fail(`canonical also used by ${seenCanon.get(p.canonical)}`);
    seenCanon.set(p.canonical, p.rel);
  }
  if (p.canonical && (/[?#]/.test(p.canonical) || !p.canonical.startsWith('https://') || !p.canonical.endsWith('/'))) fail(`canonical is not a clean https URL with trailing slash: ${p.canonical}`);

  // titles and descriptions: unique within a language, within length limits
  if (!p.is404 && !p.embed) {
    const tk = `${p.code}|${p.title}`;
    const dk = `${p.code}|${p.description}`;
    if (seenTitle.has(tk)) fail(`duplicate title, also on ${seenTitle.get(tk)}`);
    if (seenDesc.has(dk)) fail(`duplicate description, also on ${seenDesc.get(dk)}`);
    seenTitle.set(tk, p.rel);
    seenDesc.set(dk, p.rel);
    if (!p.noindex || locale.status !== 'live') {
      // review-language pages follow their own (looser) limits; live pages must fit the search snippet
    }
    if (locale.status === 'live') {
      if ([...p.title].length > locale.meta.titleMax) fail(`title is ${[...p.title].length} characters (max ${locale.meta.titleMax}): ${p.title}`);
      if ([...p.description].length > locale.meta.descMax) fail(`description is ${[...p.description].length} characters (max ${locale.meta.descMax})`);
    }
  }

  // language status behaviour
  if (!p.is404 && !p.embed) {
    if (locale.status === 'live' && p.noindex && !p.html.includes('class="faq')) {
      // page-level noindex in a live language is allowed (practice, lessons ...); it must also be absent from sitemaps (checked below)
    }
    if (locale.status === 'review' && !p.noindex) fail('review language page is not noindex');
    if (locale.status !== 'live' && locale.status !== 'review') fail('draft language page was built');
  }
  if (p.embed) {
    if (!p.noindex) fail('embed page is not noindex');
    if (!p.canonical.startsWith(`${SITE}${locale.prefix ? `/${locale.prefix}` : ''}/`) || /\/embed|\/widget/.test(p.canonical)) fail(`embed canonical should point to the daily page, got ${p.canonical}`);
    continue;
  }
  if (p.is404) {
    if (!p.noindex) fail('404 page should be noindex');
    continue;
  }

  // hreflang
  const codes = p.hreflangs.map((h) => h[0]);
  for (const c of codes) if (!/^(x-default|[a-z]{2,3}(-[A-Z][a-z]{3})?(-[A-Z]{2})?)$/.test(c)) fail(`invalid hreflang code "${c}"`);
  if (locale.status === 'live' && p.noindex) {
    if (codes.length > 0) fail('a noindex page should not carry hreflang');
  } else if (p.noindex && codes.length === 0) {
    // a noindex page (for example a lesson in a language still under review) carries no hreflang set
  } else {
    if ([...codes].sort().join(',') !== expectedHreflang) fail(`hreflang set is "${[...codes].sort().join(',')}", expected "${expectedHreflang}"`);
    for (const l of REGISTRY.filter((x) => x.status !== 'live')) if (codes.includes(l.code)) fail(`hreflang lists the ${l.status} language ${l.code}`);
    const self = p.hreflangs.find((h) => h[0] === p.code);
    if (locale.status === 'live' && (!self || self[1] !== p.canonical)) fail('hreflang for its own language must equal the canonical');
    const xd = p.hreflangs.find((h) => h[0] === 'x-default');
    for (const [c, href] of p.hreflangs) {
      const target = pageByUrl(href);
      if (!target) {
        fail(`hreflang ${c} points at a page that does not exist: ${href}`);
        continue;
      }
      if (target.noindex) fail(`hreflang ${c} points at a noindex page: ${href}`);
      if (c !== 'x-default' && locale.status === 'live') {
        const back = target.hreflangs.find((h) => h[0] === p.code);
        if (!back || back[1] !== SITE + p.rel) fail(`hreflang ${c} is not reciprocal (${target.rel} does not point back)`);
      }
    }
    if (xd && pageByUrl(xd[1])?.code !== 'en') fail('x-default should be the English page');
  }

  // language switcher
  const switcher = p.html.match(/<details class="lang">[\s\S]*?<\/details>/)?.[0] ?? '';
  if (!switcher) fail('missing language switcher');
  for (const l of REGISTRY) {
    const shown = switcher.includes(`hreflang="${l.code}"`);
    if (shown !== (l.status !== 'draft')) fail(`switcher ${shown ? 'shows' : 'hides'} ${l.code} (${l.status})`);
  }

  // share tags
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:image:alt', 'twitter:card', 'twitter:image', 'twitter:image:alt']) {
    if (!p.html.includes(`"${tag}"`)) fail(`missing ${tag}`);
  }
  if (!p.html.includes(`property="og:locale" content="${locale.og}"`)) fail(`og:locale should be ${locale.og}`);
  const og = p.html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (og) {
    if (!og.startsWith(SITE + '/')) fail(`og:image is not on the site: ${og}`);
    else if (!existsSync(join(dist, og.slice(SITE.length)))) fail(`og:image file does not exist: ${og}`);
  }
  if (p.html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] !== p.canonical) fail('og:url differs from the canonical');

  // headings: one h1 first, no skipped levels
  const heads = [...p.html.match(/<main[\s\S]*?<\/main>/)![0].matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  let prev = 0;
  for (const h of heads) {
    if (prev && h > prev + 1) {
      fail(`heading level jumps from h${prev} to h${h}`);
      break;
    }
    prev = h;
  }

  // thin and guide pages
  if (!p.noindex && locale.status === 'live') {
    const minThin = cjk.has(p.code) ? 400 : 200;
    // Contact and Disclaimer pages are short by nature; padding them would only add filler.
    const shortByNature = [localePath(locale.code as Locale, '/contact/'), localePath(locale.code as Locale, '/disclaimer/')].includes(p.rel);
    if (p.words < minThin && !shortByNature) fail(`indexable page has only ${p.words} ${cjk.has(p.code) ? 'characters' : 'words'} of text (minimum ${minThin})`);
  }
  const isGuide = /\/(strategy|ストラテジー)\/[a-z0-9-]+\/$/.test(p.rel) && p.rel.split('/').filter(Boolean).length === (locale.prefix ? 3 : 2);
  const definition = p.html.match(/<p class="lead definition">([\s\S]*?)<\/p>/);
  if (definition && locale.status === 'live') {
    const d = norm(definition[1].replace(/<[^>]+>/g, ''));
    const n = cjk.has(p.code) ? d.replace(/\s/g, '').length : d.split(' ').length;
    const [lo, hi] = cjk.has(p.code) ? [42, 200] : [40, 60];
    if (n < lo || n > hi) fail(`opening definition is ${n}, expected ${lo}-${hi}`);
    const firstAfterH1 = p.html.match(/<\/h1>\s*<p class="lead definition"/);
    if (!firstAfterH1) fail('the definition must come directly under the h1');
  }
  void isGuide;

  // JSON-LD content rules
  const types: string[] = [];
  const faqQuestions: Array<{ name: string; answer: string }> = [];
  for (const d of p.ld) {
    const t = d['@type'] as string;
    types.push(t);
    const need = (cond: unknown, msg: string) => {
      if (!cond) fail(`JSON-LD ${t}: ${msg}`);
    };
    const url = (u: unknown, field: string) => need(typeof u === 'string' && u.startsWith(SITE), `${field} must be an absolute URL on ${SITE}`);
    need(d['@context'] === 'https://schema.org', '@context');
    if (t === 'WebSite') {
      need(d.name && d.url, 'name and url');
      url(d.url, 'url');
    } else if (t === 'Organization') {
      need(d.name && d.url && d.logo, 'name, url and logo');
    } else if (t === 'VideoGame') {
      need(d.name && d.url && d.description && d.genre && d.offers, 'name, url, description, genre and offers');
      url(d.url, 'url');
      need(d.url === p.canonical, 'url should equal the canonical');
    } else if (t === 'WebApplication') {
      need(d.name && d.url && d.applicationCategory && d.offers, 'name, url, applicationCategory and offers');
    } else if (t === 'AboutPage') {
      need(d.name && d.url, 'name and url');
    } else if (t === 'Article') {
      need(d.headline && d.author && d.publisher && d.datePublished && d.dateModified && d.mainEntityOfPage, 'headline, author, publisher, datePublished, dateModified, mainEntityOfPage');
      need(isoDate.test(d.datePublished) && isoDate.test(d.dateModified), 'dates must be YYYY-MM-DD');
      need(d.datePublished <= d.dateModified && d.dateModified <= todayUtc, 'dateModified must not be before datePublished or in the future');
      need((d.headline as string).length <= 110, 'headline over 110 characters');
      need(d.url === p.canonical, 'url should equal the canonical');
      if (p.modified) need(d.dateModified === p.modified, `dateModified ${d.dateModified} differs from the visible last-updated date ${p.modified}`);
      else fail('Article without a visible last-updated date');
    } else if (t === 'HowTo') {
      need(d.name && Array.isArray(d.step) && d.step.length >= 2, 'name and at least two steps');
      for (const [i, s] of (d.step ?? []).entries()) {
        need(s.name && s.text, `step ${i + 1} needs name and text`);
        if (s.text && !p.text.includes(norm(s.text))) fail(`JSON-LD HowTo step ${i + 1} is not visible on the page`);
        const frag = String(s.url ?? '').split('#')[1];
        if (frag && !p.ids.has(frag)) fail(`JSON-LD HowTo step ${i + 1} links to #${frag}, which does not exist`);
      }
    } else if (t === 'FAQPage') {
      need(Array.isArray(d.mainEntity) && d.mainEntity.length >= 1, 'mainEntity');
      for (const q of d.mainEntity ?? []) {
        need(q['@type'] === 'Question' && q.name && q.acceptedAnswer?.text, 'every question needs a name and an acceptedAnswer.text');
        faqQuestions.push({ name: q.name, answer: q.acceptedAnswer?.text ?? '' });
      }
    } else if (t === 'BreadcrumbList') {
      const items = d.itemListElement as any[];
      need(Array.isArray(items) && items.length >= 1, 'itemListElement');
      items.forEach((it, i) => {
        need(it.position === i + 1 && it.name && it.item, `item ${i + 1} needs position, name and item`);
        if (it.item && !pageByUrl(it.item)) fail(`JSON-LD BreadcrumbList item does not exist: ${it.item}`);
      });
      need(items.at(-1)?.item === p.canonical, 'last item should be this page');
      const visible = [...(p.html.match(/<nav class="breadcrumb"[\s\S]*?<\/nav>/)?.[0] ?? '').matchAll(/<li>/g)].length;
      if (items.length > 1 && visible !== items.length) fail(`BreadcrumbList has ${items.length} items but ${visible} are visible`);
    } else if (t === 'DefinedTermSet') {
      need(d.name && Array.isArray(d.hasDefinedTerm) && d.hasDefinedTerm.length > 0, 'name and hasDefinedTerm');
      for (const term of d.hasDefinedTerm ?? []) {
        need(term['@type'] === 'DefinedTerm' && term.name && term.description, 'every term needs name and description');
        const frag = String(term.url ?? '').split('#')[1];
        if (!frag || !p.ids.has(frag)) fail(`DefinedTerm "${term.name}" has no matching anchor on the page`);
        if (term.description && !p.text.includes(norm(term.description))) fail(`DefinedTerm "${term.name}" definition is not visible`);
      }
    } else {
      fail(`unexpected JSON-LD type ${t}`);
    }
  }
  // FAQ structured data must match a visible FAQ, and a visible FAQ section should be marked up
  for (const q of faqQuestions) {
    if (!p.text.includes(norm(q.name)) || !p.text.includes(norm(q.answer))) fail(`FAQ "${q.name.slice(0, 50)}" is in JSON-LD but not visible on the page`);
  }
  if (p.html.includes('<section class="faq"') && !types.includes('FAQPage')) fail('visible FAQ without FAQPage JSON-LD');
  if (!p.noindex || locale.status !== 'live') {
    if (!types.includes('BreadcrumbList')) fail('missing BreadcrumbList JSON-LD');
  }
  const isHome = p.rel === '/' || prefixes.some((l) => p.rel === `/${l.prefix}/`);
  if (isHome) for (const need of ['WebSite', 'Organization', 'VideoGame', 'FAQPage']) if (!types.includes(need)) fail(`home page lacks ${need} JSON-LD`);
  if (p.html.includes('class="ad-slot ad-slot--below"') && !types.includes('VideoGame')) fail('game page lacks VideoGame JSON-LD');
  if (p.html.includes('id="step-1"') && !p.noindex && !types.includes('HowTo')) fail('page with numbered steps lacks HowTo JSON-LD');
  if (p.modified && !isoDate.test(p.modified)) fail('last-updated date is not an ISO date');
  if (p.modified && p.modified > todayUtc) fail('last-updated date is in the future');
}

// ---------------------------------------------------------------- guide pages
// Technique guides, found through each language's own slugs, must be long enough to be useful and not padded.
const GUIDE_WORDS: Record<string, [number, number]> = { en: [900, 1500], ja: [1800, 4200], ko: [1800, 4200], 'zh-Hant': [1800, 4200] };
for (const l of LIVE) {
  const prefix = l.prefix ? `/${l.prefix}` : '';
  const { slugs } = (await import(`../src/i18n/${l.prefix || 'en'}/slugs.ts`)) as { slugs: { pages: Record<string, string>; techniques: Record<string, string> } };
  const [lo, hi] = GUIDE_WORDS[l.code] ?? [800, 1500];
  for (const slug of Object.values(slugs.techniques)) {
    const rel = `${prefix}/${slugs.pages.strategy}/${slug}/`;
    const p = pages.get(rel);
    if (!p) {
      err(rel, 'technique guide page missing');
      continue;
    }
    if (p.words < lo || p.words > hi) err(rel, `technique guide has ${p.words} ${cjk.has(l.code) ? 'characters' : 'words'}, expected ${lo}-${hi}`);
  }
}

// ---------------------------------------------------------------- internal links, orphans, depth
const home = (code: string) => (info(code).prefix ? `/${info(code).prefix}/` : '/');
const targetOf = (from: string, href: string): string | null => {
  if (/^(mailto:|tel:|javascript:|data:|#)/.test(href)) return null;
  let u: URL;
  try {
    u = new URL(href, SITE + from);
  } catch {
    return null;
  }
  if (u.origin !== SITE) return null;
  return u.pathname + u.hash;
};
const inbound = new Map<string, number>();
for (const p of pages.values()) {
  const here = p.is404 ? '404.html' : p.rel;
  for (const href of new Set(p.hrefs)) {
    const t = targetOf(p.rel, href);
    if (!t) {
      if (href.startsWith('#') && href.length > 1 && !p.ids.has(href.slice(1))) err(here, `link to #${href.slice(1)} has no matching id`);
      continue;
    }
    const [path, frag] = t.split('#');
    const target = pages.get(path);
    if (!target) {
      // a file in dist (images, json, xml) is fine; a missing page is a broken link
      const asFile = join(dist, path);
      const asDirIndex = join(asFile, 'index.html'); // standalone pages such as /dragon/wave/
      const ok = (existsSync(asFile) && statSync(asFile).isFile()) || (path.endsWith('/') && existsSync(asDirIndex));
      if (!ok) err(here, `broken internal link ${href}`);
      continue;
    }
    if (!path.endsWith('/')) err(here, `internal link without trailing slash: ${href}`);
    if (frag && !target.ids.has(frag)) err(here, `link ${href} points at a missing anchor`);
    if (target.rel !== p.rel) inbound.set(target.rel, (inbound.get(target.rel) ?? 0) + 1);
  }
}
for (const l of LIVE) {
  const start = home(l.code);
  const depth = new Map<string, number>([[start, 0]]);
  const queue = [start];
  while (queue.length) {
    const cur = queue.shift()!;
    const page = pages.get(cur);
    if (!page) continue;
    for (const href of new Set(page.hrefs)) {
      const t = targetOf(cur, href)?.split('#')[0];
      if (t && pages.has(t) && !depth.has(t)) {
        depth.set(t, depth.get(cur)! + 1);
        queue.push(t);
      }
    }
  }
  for (const p of indexable.filter((x) => x.code === l.code)) {
    const d = depth.get(p.rel);
    if (d === undefined) err(p.rel, 'orphan page: not reachable by links from the home page');
    else if (d > 3) err(p.rel, `${d} clicks from the home page (maximum 3)`);
  }
}

// ---------------------------------------------------------------- required internal links
const linksTo = (p: Page | undefined, path: string) => !!p && p.hrefs.some((h) => targetOf(p.rel, h)?.split('#')[0] === path);
const L = (code: string, english: string, slugOf: (c: string, s: string) => string) => slugOf(code, english);
void L;
for (const l of LIVE) {
  const prefix = l.prefix ? `/${l.prefix}` : '';
  const slugs = (await import(`../src/i18n/${l.prefix || 'en'}/slugs.ts`)) as { slugs: { pages: Record<string, string>; techniques: Record<string, string> } };
  const pg = (key: string) => `${prefix}/${slugs.slugs.pages[key]}/`;
  const tech = (parent: string, id: string) => `${prefix}/${slugs.slugs.pages[parent]}/${slugs.slugs.techniques[id]}/`;
  const hubPath = pg('strategy');
  const solverPath = pg('solver');
  for (const key of ['', 'easy', 'medium', 'hard', 'expert', 'daily']) {
    const path = key ? pg(key) : home(l.code);
    const page = pages.get(path);
    if (!linksTo(page, hubPath)) err(path, 'game page does not link to the strategy hub');
    if (!linksTo(page, solverPath)) err(path, 'game page does not link to the solver');
  }
  for (const id of Object.keys(slugs.slugs.techniques)) {
    const page = pages.get(tech('strategy', id));
    const here = tech('strategy', id);
    if (!page) {
      err(here, 'technique page missing');
      continue;
    }
    if (!linksTo(page, tech('practice', id))) err(here, 'does not link to its practice drill');
    if (!linksTo(page, hubPath)) err(here, 'does not link back to the strategy hub');
    const others = Object.keys(slugs.slugs.techniques).filter((o) => o !== id && linksTo(page, tech('strategy', o)));
    if (others.length < 2) err(here, `links to only ${others.length} other technique pages (needs the two most related)`);
  }
}

// ---------------------------------------------------------------- sitemaps
const index = readFileSync(join(dist, 'sitemap-index.xml'), 'utf8');
const listed = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
const wanted = LIVE.map((l) => `${SITE}/sitemap-${sitemapName(l.code)}.xml`).sort();
if (listed.join('\n') !== wanted.join('\n')) err('sitemap-index.xml', `lists ${listed.join(', ')}, expected the live languages: ${wanted.join(', ')}`);
for (const l of REGISTRY.filter((x) => x.status === 'review')) {
  if (existsSync(join(dist, `sitemap-${sitemapName(l.code)}.xml`))) err('sitemaps', `review language ${l.code} has a sitemap`);
}
for (const l of REGISTRY.filter((x) => x.status === 'draft' && x.prefix)) {
  if (existsSync(join(dist, l.prefix))) err('build', `draft language ${l.code} was built (/${l.prefix}/ exists)`);
}
const allSitemapUrls = new Set<string>();
for (const l of LIVE) {
  const name = `sitemap-${sitemapName(l.code)}.xml`;
  const file = join(dist, name);
  if (!existsSync(file)) {
    err(name, 'missing');
    continue;
  }
  const xml = readFileSync(file, 'utf8');
  const entries = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
  const urls: string[] = [];
  for (const entry of entries) {
    const loc = decode(entry.match(/<loc>([^<]+)<\/loc>/)![1]);
    urls.push(loc);
    allSitemapUrls.add(loc);
    const page = pageByUrl(loc);
    if (!page) {
      err(name, `URL is not a built page: ${loc}`);
      continue;
    }
    if (page.noindex) err(name, `lists a noindex page: ${loc}`);
    if (page.canonical !== loc) err(name, `${loc} differs from the page canonical ${page.canonical}`);
    if (page.code !== l.code) err(name, `${loc} is in the wrong language's sitemap`);
    const lastmod = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (!lastmod || !isoDate.test(lastmod)) err(name, `${loc} has no valid lastmod`);
    else {
      if (lastmod > todayUtc) err(name, `${loc} lastmod ${lastmod} is in the future`);
      if (page.modified && page.modified !== lastmod) err(name, `${loc} lastmod ${lastmod} differs from the page's own date ${page.modified}`);
      const article = page.ld.find((d) => d['@type'] === 'Article');
      if (article && article.dateModified !== lastmod) err(name, `${loc} lastmod ${lastmod} differs from dateModified ${article.dateModified}`);
    }
    const set = [...entry.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]).sort().join(',');
    if (set !== expectedHreflang) err(name, `${loc} has the hreflang set "${set}", expected "${expectedHreflang}"`);
  }
  if (new Set(urls).size !== urls.length) err(name, 'lists a URL twice');
  const want = indexable.filter((p) => p.code === l.code).map((p) => SITE + p.rel);
  for (const u of want) if (!urls.includes(u)) err(name, `is missing the indexable page ${u}`);
}
for (const l of REGISTRY.filter((x) => x.status !== 'live' && x.prefix)) {
  for (const u of allSitemapUrls) if (u.startsWith(`${SITE}/${l.prefix}/`)) err('sitemaps', `${l.status} language URL in a sitemap: ${u}`);
}

// ---------------------------------------------------------------- robots.txt, llms.txt, 404
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) err('robots.txt', 'does not reference the sitemap index on the site domain');
for (const bot of bots) if (!new RegExp(`User-agent: ${bot}\\s+Allow: /`).test(robots)) err('robots.txt', `does not explicitly allow ${bot}`);
if (/Disallow:\s*\S/.test(robots)) err('robots.txt', 'contains a Disallow rule');
if (!existsSync(join(dist, '404.html'))) err('build', '404.html is missing');

// ---------------------------------------------------------------- AdSense readiness
// ads.txt matches the publisher ID; the AdSense script is on indexable content pages and nowhere else (never on
// noindex, error, embed or child-directed pages); no empty ad boxes; every indexable page links to the trust pages.
if (ADSENSE_CLIENT) {
  const publisher = ADSENSE_CLIENT.replace(/^ca-/, '');
  const adsTxt = existsSync(join(dist, 'ads.txt')) ? readFileSync(join(dist, 'ads.txt'), 'utf8') : '';
  if (!new RegExp(`^google\\.com,\\s*${publisher},\\s*DIRECT,\\s*f08c47fec0942fa0\\s*$`, 'm').test(adsTxt)) {
    err('ads.txt', `missing, or not matching ${publisher} (expected "google.com, ${publisher}, DIRECT, f08c47fec0942fa0")`);
  }
  const adScript = `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  const kidsPaths = new Set(BUILT.map((l) => localePath(l.code, '/kids/')));
  for (const p of pages.values()) {
    const here = p.is404 ? '404.html' : p.rel;
    const kids = kidsPaths.has(p.rel);
    const wantsAds = !p.noindex && !p.is404 && !p.embed && !kids;
    const hasScript = p.html.includes(adScript);
    if (wantsAds && !hasScript) err(here, 'is missing the AdSense script');
    if (!wantsAds && hasScript) err(here, 'must not load the AdSense script (noindex, error, embed or child-directed page)');
    if (kids && p.html.includes('googletagmanager.com')) err(here, 'child-directed page loads Google Tag Manager');
    if (/class="ad-slot[^"]*"[^>]*>\s*<\/div>/.test(p.html)) err(here, 'has an empty ad slot box');
    if (!p.is404 && !p.embed && !p.noindex) {
      for (const page of ['/about/', '/privacy/', '/terms/', '/disclaimer/', '/contact/']) {
        if (!p.hrefs.includes(localePath(p.code as Locale, page))) err(here, `footer does not link to ${page}`);
      }
    }
  }
}
// ---------------------------------------------------------------- Adsterra
// Same page rules as AdSense: only indexable content pages. Never on noindex, error, embed or child-directed pages.
// The pop-under and social bar scripts never appear on game pages.
{
  const kidsPaths = new Set(BUILT.map((l) => localePath(l.code, '/kids/')));
  const urls = [ADSTERRA.banner.src, ...Object.values(ADSTERRA.banners).map((b) => b.src), ADSTERRA.native.src, ADSTERRA.directLink.href, ADSTERRA.popunder.src, ADSTERRA.socialBar.src];
  const hosts = [...new Set(urls.map((u) => new URL(u).host))];
  for (const p of pages.values()) {
    const here = p.is404 ? '404.html' : p.rel;
    const kids = kidsPaths.has(p.rel);
    const allowed = ADSTERRA.enabled && !p.noindex && !p.is404 && !p.embed && !kids;
    const marked = /<html[^>]*\sdata-adx[\s=>]/.test(p.html);
    const mentionsHost = hosts.some((h) => p.html.includes(h));
    if (!allowed && (marked || mentionsHost)) err(here, 'must not load Adsterra (noindex, error, embed or child-directed page)');
    if (allowed && !mentionsHost) err(here, 'is missing the Adsterra loader');
    if (mentionsHost && !p.html.includes('rel="sponsored nofollow noopener"') && ADSTERRA.directLink.enabled && allowed) err(here, 'Adsterra direct link is missing rel="sponsored nofollow noopener"');
    // Interruptive formats (social bar, pop-under) belong on guide pages only: never on game pages or info pages.
    const isGame = /component-url="[^"]*\/Game\./.test(p.html);
    const isGuide = p.html.includes('adx-slot--native');
    for (const src of [ADSTERRA.popunder.src, ADSTERRA.socialBar.src]) {
      if (p.html.includes(src) && (isGame || !isGuide)) err(here, 'loads an interruptive Adsterra format outside the guide pages');
    }
    if (allowed && (ADSTERRA.socialBar.enabled && isGuide) !== p.html.includes(ADSTERRA.socialBar.src)) {
      err(here, 'social bar is on the wrong pages (expected on guide pages only)');
    }
  }
}
const llms = join(dist, 'llms.txt');
if (!existsSync(llms)) err('llms.txt', 'missing');
else {
  for (const m of readFileSync(llms, 'utf8').matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
    if (!m[1].startsWith(SITE) || !pageByUrl(m[1])) err('llms.txt', `links to a page that does not exist: ${m[1]}`);
  }
}

// ---------------------------------------------------------------- report
if (errors.length) {
  console.error(errors.slice(0, Number(process.env.SEO_MAX ?? 80)).join('\n'));
  if (errors.length > Number(process.env.SEO_MAX ?? 80)) console.error(`... and ${errors.length - Number(process.env.SEO_MAX ?? 80)} more`);
  console.error(`\n${errors.length} SEO problem(s) in ${pages.size} pages.`);
  process.exit(1);
}
console.log(
  `SEO checks passed on ${pages.size} pages (${indexable.length} indexable). ` + BUILT.map((l) => `${l.code}:${l.status}(${builtPages.get(l.code)})`).join(' '),
);
