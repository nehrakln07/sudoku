/**
 * Scans the built site (dist/) and verifies SEO and language behaviour:
 * titles, descriptions, canonicals, hreflang, JSON-LD, sitemaps, and that each
 * language status (live / review / draft) does what it promises.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILT, LIVE, REGISTRY, info } from '../src/i18n/registry';
import { sitemapName } from '../src/lib/sitemap';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (!existsSync(dist)) throw new Error('dist/ not found: run the build first');

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });

const errors: string[] = [];
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const SITE = (readFileSync(join(dist, 'robots.txt'), 'utf8').match(/Sitemap: (https?:\/\/[^/\s]+)/) || [])[1];
const prefixes = REGISTRY.filter((l) => l.prefix);

const localeOf = (rel: string) => {
  const first = rel.split('/')[1] ?? '';
  return prefixes.find((l) => l.prefix === first)?.code ?? 'en';
};

const pages = walk(dist).filter((f) => f.endsWith('index.html') || f.endsWith('404.html'));
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
const liveCodes = LIVE.map((l) => l.code).sort();
const expectedHreflang = [...liveCodes, 'x-default'].sort().join(',');
const builtPages = new Map<string, number>(BUILT.map((l) => [l.code, 0]));

for (const file of pages) {
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const fail = (m: string) => errors.push(`${rel}: ${m}`);
  const is404 = rel === '/404.html';
  const code = localeOf(rel);
  const locale = info(code);
  const embedPage = html.includes('<body class="embed"');
  if (!is404) builtPages.set(code, (builtPages.get(code) ?? 0) + 1);

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`has ${h1s} h1 elements`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) fail('missing title');
  if (!desc) fail('missing meta description');
  if (!is404) {
    const tk = `${code}|${title}`;
    const dk = `${code}|${desc}`;
    if (titles.has(tk)) fail(`duplicate title also on ${titles.get(tk)}`);
    if (descriptions.has(dk)) fail(`duplicate description also on ${descriptions.get(dk)}`);
    titles.set(tk, rel);
    descriptions.set(dk, rel);
  }

  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!canonical) fail('missing canonical');
  else if (!is404 && !embedPage && SITE && canonical !== SITE + rel) fail(`canonical ${canonical} does not match ${SITE + rel}`);

  if (!html.includes(`<html lang="${locale.code}"`) && !is404) fail(`html lang should be ${locale.code}`);
  if (!html.includes(`dir="${locale.dir}"`) && !is404) fail(`html dir should be ${locale.dir}`);

  // Language status behaviour.
  const noindex = html.includes('<meta name="robots" content="noindex"');
  if (!is404 && !embedPage) {
    if (locale.status === 'live' && noindex) fail('live language page is noindex');
    if (locale.status === 'review' && !noindex) fail('review language page is not noindex');
  }
  if (embedPage) {
    if (!noindex) fail('embed page is not noindex');
    // Its canonical is the daily page of the same language.
    if (!canonical || !canonical.startsWith(`${SITE}${locale.prefix ? `/${locale.prefix}` : ''}/`) || /\/embed|\/widget/.test(canonical)) {
      fail(`embed canonical should point to the daily page, got ${canonical}`);
    }
    continue;
  }

  const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]).sort().join(',');
  if (hreflangs !== expectedHreflang) fail(`hreflang set is "${hreflangs}", expected "${expectedHreflang}"`);
  for (const l of REGISTRY.filter((x) => x.status !== 'live')) {
    if (new RegExp(`<link rel="alternate" hreflang="${l.code}"`).test(html)) fail(`hreflang lists the ${l.status} language ${l.code}`);
  }
  // The language switcher lists every built language (live and review), never a draft.
  const switcher = html.match(/<details class="lang">[\s\S]*?<\/details>/)?.[0] ?? '';
  if (!switcher) fail('missing language switcher');
  if (/class="lang__/.test(switcher)) fail('switcher still has group headings');
  for (const l of REGISTRY) {
    const shown = switcher.includes(`hreflang="${l.code}"`);
    if (shown !== (l.status !== 'draft')) fail(`switcher ${shown ? 'shows' : 'hides'} ${l.code} (${l.status})`);
  }

  if (!is404) {
    for (const tagName of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'twitter:card', 'twitter:image']) {
      if (!html.includes(`"${tagName}"`)) fail(`missing ${tagName}`);
    }
    if (!html.includes(`property="og:locale" content="${locale.og}"`)) fail(`og:locale should be ${locale.og}`);
  }
  if (!html.includes('id="theme-toggle"')) fail('missing theme toggle');
  if (!html.includes('class="lang-banner"') && !html.includes('lang-banner')) fail('missing language banner script');

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail('invalid JSON-LD');
    }
  }
  const types = [...html.matchAll(/"@type":"(WebSite|VideoGame|HowTo|FAQPage)"/g)].map((m) => m[1]);
  const isHome = rel === '/' || prefixes.some((l) => rel === `/${l.prefix}/`);
  if (isHome && !types.includes('WebSite')) fail('home page lacks WebSite JSON-LD');
  if (html.includes('<section class="faq"') && !types.includes('FAQPage')) fail('FAQ section without FAQPage JSON-LD');
  if (html.includes('class="ad-slot ad-slot--below"') && !types.includes('VideoGame')) fail('game page lacks VideoGame JSON-LD');
  // The rules page and every lesson number their steps, so they must carry HowTo data.
  if (html.includes('id="step-1"') && !types.includes('HowTo')) fail('page with numbered steps lacks HowTo JSON-LD');
}

// ---- draft languages must not be built at all ----
for (const l of REGISTRY.filter((x) => x.status === 'draft' && x.prefix)) {
  if (existsSync(join(dist, l.prefix))) errors.push(`draft language ${l.code} was built (/${l.prefix}/ exists)`);
  if (existsSync(join(dist, `sitemap-${l.prefix}.xml`))) errors.push(`draft language ${l.code} has a sitemap`);
}

// ---- sitemaps ----
const index = readFileSync(join(dist, 'sitemap-index.xml'), 'utf8');
const listed = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
const wanted = LIVE.map((l) => `${SITE}/sitemap-${sitemapName(l.code)}.xml`).sort();
if (listed.join('\n') !== wanted.join('\n')) errors.push(`sitemap index lists ${listed.length} files, expected the ${wanted.length} live languages`);
const builtSet = new Set(pages.map((f) => `${SITE}/${relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/')}`.replace(/(?<!:)\/\//g, '/')));
for (const l of REGISTRY.filter((x) => x.status === 'review')) {
  if (existsSync(join(dist, `sitemap-${sitemapName(l.code)}.xml`))) errors.push(`review language ${l.code} has a sitemap`);
}
const allSitemapUrls = new Set<string>();
for (const l of LIVE) {
  const file = join(dist, `sitemap-${sitemapName(l.code)}.xml`);
  if (!existsSync(file)) {
    errors.push(`missing sitemap for ${l.code}`);
    continue;
  }
  const xml = readFileSync(file, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  urls.forEach((u) => allSitemapUrls.add(u));
  // Pages built for the language, minus its unlisted embed page (the 404 is not counted per language).
  const own = (builtPages.get(l.code) ?? 0) - 1;
  if (urls.length !== own) errors.push(`sitemap-${sitemapName(l.code)}.xml lists ${urls.length} URLs for ${own} pages`);
  for (const u of urls) {
    if (!builtSet.has(u)) errors.push(`sitemap URL is not a built page: ${u}`);
    if (u.includes('embed')) errors.push(`sitemap lists an embed page: ${u}`);
    const prefix = l.prefix ? `${SITE}/${l.prefix}/` : null;
    if (prefix ? !u.startsWith(prefix) : prefixes.some((p) => u.startsWith(`${SITE}/${p.prefix}/`))) errors.push(`${u} is in the wrong language's sitemap`);
  }
  const sets = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => [...m[0].matchAll(/hreflang="([^"]+)"/g)].map((x) => x[1]).sort().join(','));
  if (sets.some((s) => s !== expectedHreflang)) errors.push(`sitemap-${sitemapName(l.code)}.xml has entries with the wrong hreflang set`);
}
for (const l of REGISTRY.filter((x) => x.status !== 'live' && x.prefix)) {
  for (const u of allSitemapUrls) if (u.startsWith(`${SITE}/${l.prefix}/`)) errors.push(`${l.status} language URL in a sitemap: ${u}`);
}

if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'));
  console.error(`\n${errors.length} SEO problem(s) in ${pages.length} pages.`);
  process.exit(1);
}
console.log(
  `SEO and language checks passed on ${pages.length} pages. ` +
    BUILT.map((l) => `${l.code}:${l.status}(${builtPages.get(l.code)})`).join(' '),
);
