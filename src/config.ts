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
/** Where readers can reach whoever runs the site (shown on the Contact page and in structured data). */
export const CONTACT_EMAIL = 'theforkline@gmail.com';
/** Public issue tracker, offered as a second way to get in touch. */
export const CONTACT_URL = 'https://github.com/nehrakln07/sudoku/issues';

/**
 * Google AdSense publisher ID. It must match public/ads.txt (checked at build time).
 * Set to '' to build the site without the AdSense script.
 */
export const ADSENSE_CLIENT = 'ca-pub-7538706815083041';
/**
 * Ad unit IDs: below = under the game board, sidebar = desktop column beside the game, inline = after the text of guide pages (the data-ad-slot number from AdSense > Ads > By ad unit). A unit with an empty ID renders
 * nothing, so no blank boxes are shown before the units exist. After approval, paste the IDs here.
 */
export const ADSENSE_SLOTS: Record<'below' | 'sidebar' | 'inline', string> = { below: '', sidebar: '', inline: '' };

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
