/**
 * Site-wide settings. The domain is set here and nowhere else: change SITE_URL
 * before launch and every canonical URL, hreflang link, sitemap entry and
 * social tag follows. Languages live in src/i18n/registry.ts.
 */
import { BUILT, DEFAULT_LOCALE, LIVE, info, type Locale } from './i18n/registry';

export const SITE_NAME = 'Sudoku Toki';
export const SITE_URL = 'https://sudokutoki.com';
/** Google Tag Manager container. Set to '' to build the site without any analytics. */
export const GTM_ID = 'GTM-T7S3B39K';
/** Where readers can reach whoever runs the site (shown on the About page and in structured data). */
export const CONTACT_URL = 'https://github.com/nehrakln07/sudoku/issues';

export { DEFAULT_LOCALE };
export type { Locale };

/** Every locale that is built (live and review). */
export const LOCALES: readonly Locale[] = BUILT.map((l) => l.code);
/** Locales that are public. */
export const LIVE_LOCALES: readonly Locale[] = LIVE.map((l) => l.code);

export const LOCALE_NAMES = (code: Locale) => info(code).nativeName;
/** BCP 47 tag for the html lang attribute and hreflang. */
export const LOCALE_TAGS = (code: Locale) => info(code).code;
export const OG_LOCALES = (code: Locale) => info(code).og;

/** How many past days get a static archive page. */
export const ARCHIVE_DAYS = 90;
