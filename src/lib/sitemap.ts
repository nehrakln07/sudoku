import { SITE_URL } from '../config';
import { LIVE, info } from '../i18n/registry';
import { absoluteUrl } from '../i18n/utils';
import { getGuides } from '../i18n';
import { builtFor, routeEntries } from '../routes';
import { modifiedFor } from './modified';

/** File name part for a language's sitemap: its prefix, or "en" for the root language. */
export const sitemapName = (code: string) => info(code).prefix || 'en';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function sitemapIndex(): string {
  const items = LIVE.map((l) => `  <sitemap><loc>${SITE_URL}/sitemap-${sitemapName(l.code)}.xml</loc></sitemap>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

/** One language's URLs, each with alternates for every live language and x-default. */
export function sitemapFor(code: string): string {
  const hasGuides = getGuides(code) !== null;
  const urls = routeEntries()
    .filter((e) => !e.unlisted && builtFor(e, hasGuides))
    .map((e) => {
      const alternates = [
        ...LIVE.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${escape(absoluteUrl(l.code, e.path))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(absoluteUrl('en', e.path))}"/>`,
      ].join('\n');
      return `  <url>\n    <loc>${escape(absoluteUrl(code, e.path))}</loc>\n    <lastmod>${modifiedFor(code, e.view)}</lastmod>\n${alternates}\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}
