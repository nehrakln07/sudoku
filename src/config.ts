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

/**
 * Adsterra ad formats. Placed only on indexable, non-child-directed pages (the same pages that may show AdSense),
 * loaded after the page has finished loading, and never for visitors in the EEA, UK or Switzerland unless the
 * browser reports consent through the TCF API (see src/lib/adsterra.ts).
 *
 * Set `enabled` to false to build the site without any Adsterra code. The keys below are the public embed keys
 * from the Adsterra dashboard.
 */
export const ADSTERRA = {
  enabled: true,
  /**
   * 300x250 iframe banner. Game pages: desktop sidebar (or after the text on tablets and phones) plus one at the end of
   * the page. Guide pages: one at the end. The banner script reads a single global, so banners load one after another.
   */
  banner: { enabled: true, key: '4f3c6c89f727d628e834b5d570e1bce7', src: 'https://bauval.org/22/4f3c6c89f727d628e834b5d570e1bce7', width: 300, height: 250 },
  /**
   * Other iframe banner sizes, each with its own key from the Adsterra dashboard. They load through the same queue as
   * the 300x250 banner. leader (728x90): wide screens. strip (320x50): phones. tall (160x600): the desktop sidebar.
   */
  banners: {
    leader: { enabled: true, key: 'f368a567fd3703e8edc3bb44630f40a0', src: 'https://bauval.org/22/f368a567fd3703e8edc3bb44630f40a0', width: 728, height: 90 },
    strip: { enabled: true, key: 'f08d38e77d6ab8e50c7921baf046365b', src: 'https://bauval.org/22/f08d38e77d6ab8e50c7921baf046365b', width: 320, height: 50 },
    tall: { enabled: true, key: 'b39b36c5967c68bd466731d535446b78', src: 'https://bauval.org/22/b39b36c5967c68bd466731d535446b78', width: 160, height: 600 },
  },
  /** Native banner: after the text of guide pages. The script fills the container with id `container-<key>`. */
  native: { enabled: true, key: '441877878d0a7c49e1e591aa2943a5a7', src: 'https://bauval.org/21/441877878d0a7c49e1e591aa2943a5a7' },
  /** Direct link, shown as a clearly labelled "Sponsored link" in the footer. It opens in a new tab only when clicked. */
  directLink: { enabled: true, href: 'https://araplhn.org/4/812a995b937054f21b851b4897bc6d61' },
  /**
   * Interruptive formats. They load only on guide pages (never on game pages, where the social bar would float over
   * the number pad and a pop-under would open on the first tap of a cell), and only where Adsterra is allowed at all.
   * The pop-under is OFF: it opens a new tab on the first click and is the format most likely to put an AdSense review
   * at risk. The social bar is ON; set it to false to remove it.
   */
  popunder: { enabled: false, src: 'https://abscloud.org/1/b0e7325e3ce40a1168b06ea5b55325a8' },
  socialBar: { enabled: true, src: 'https://bauval.org/14/6ddd34e73ac79e46f36bcf1ac68b1e69' },
} as const;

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
