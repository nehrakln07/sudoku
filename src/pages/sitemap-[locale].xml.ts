import type { APIRoute } from 'astro';
import { LIVE } from '../i18n/registry';
import { sitemapFor, sitemapName } from '../lib/sitemap';

// One sitemap per live language. Languages under review have none.
export function getStaticPaths() {
  return LIVE.map((l) => ({ params: { locale: sitemapName(l.code) }, props: { code: l.code } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(sitemapFor(props.code as string), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
