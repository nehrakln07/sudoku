import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { SITE_URL } from './src/config';
import { BUILT, DEFAULT_LOCALE } from './src/i18n/registry';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Small stylesheets are inlined so the first paint needs no extra request.
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    // Built languages only; each keeps its own URL prefix.
    locales: BUILT.map((l) => (l.prefix ? { path: l.prefix, codes: [l.code] } : l.code)),
    routing: { prefixDefaultLocale: false },
  },
  integrations: [preact()],
});
