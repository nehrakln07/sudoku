/**
 * The one list of languages. Everything else (routing, hreflang, sitemaps, the
 * switcher, the banner, fonts, checks) is derived from it.
 *
 * Status controls how a language behaves:
 *   live    built, indexable, in the sitemaps, the switcher and every hreflang set
 *   review  built and reachable by its URL, and listed in the language switcher so
 *           it can be tried, but noindex and left out of the sitemaps and every
 *           hreflang set
 *   draft   not built at all
 * Switching a language to "live" is a one-word change here.
 */
export type Status = 'live' | 'review' | 'draft';
export type Direction = 'ltr' | 'rtl';

/** How a page's body length is measured, so the 200-400 word rule fits each script. */
export interface BodyLength {
  unit: 'words' | 'chars';
  min: number;
  max: number;
}

export interface LocaleInfo {
  /** BCP 47 code, used as the key everywhere (and for hreflang and the html lang attribute). */
  code: string;
  /** The language's name in itself, shown in the switcher. */
  nativeName: string;
  /** URL prefix without slashes. Empty for the root language. */
  prefix: string;
  dir: Direction;
  /** ISO 15924 script code. */
  script: string;
  /** 0 = original languages, then 1, 2, 3. */
  wave: 0 | 1 | 2 | 3;
  status: Status;
  /** Open Graph locale. */
  og: string;
  bodyLength: BodyLength;
  /** Metadata length limits in characters; CJK and Hangul need less. */
  meta: { titleMax: number; descMin: number; descMax: number };
}

const WORDS: BodyLength = { unit: 'words', min: 200, max: 400 };
const LATIN_META = { titleMax: 66, descMin: 70, descMax: 165 };
/** Live Latin-script languages: titles under 60 characters and descriptions under 155, so results are not cut off. */
const LIVE_LATIN_META = { titleMax: 60, descMin: 70, descMax: 155 };
const CJK_META = { titleMax: 42, descMin: 40, descMax: 125 };

const make = (info: Omit<LocaleInfo, 'bodyLength' | 'meta'> & Partial<Pick<LocaleInfo, 'bodyLength' | 'meta'>>): LocaleInfo => ({
  bodyLength: WORDS,
  meta: LATIN_META,
  ...info,
});

export const REGISTRY: readonly LocaleInfo[] = [
  make({ code: 'en', nativeName: 'English', prefix: '', dir: 'ltr', script: 'Latn', wave: 0, status: 'live', og: 'en_US', meta: LIVE_LATIN_META }),
  make({
    code: 'ja', nativeName: '日本語', prefix: 'ja', dir: 'ltr', script: 'Jpan', wave: 0, status: 'live', og: 'ja_JP',
    bodyLength: { unit: 'chars', min: 500, max: 1000 }, meta: CJK_META,
  }),
  make({ code: 'de', nativeName: 'Deutsch', prefix: 'de', dir: 'ltr', script: 'Latn', wave: 0, status: 'live', og: 'de_DE', meta: LIVE_LATIN_META }),
  make({ code: 'fr', nativeName: 'Français', prefix: 'fr', dir: 'ltr', script: 'Latn', wave: 0, status: 'live', og: 'fr_FR', meta: LIVE_LATIN_META }),

  // Wave 1
  make({ code: 'es', nativeName: 'Español', prefix: 'es', dir: 'ltr', script: 'Latn', wave: 1, status: 'live', og: 'es_ES', meta: LIVE_LATIN_META }),
  make({ code: 'pt-BR', nativeName: 'Português (Brasil)', prefix: 'pt-br', dir: 'ltr', script: 'Latn', wave: 1, status: 'live', og: 'pt_BR', meta: LIVE_LATIN_META }),
  make({ code: 'it', nativeName: 'Italiano', prefix: 'it', dir: 'ltr', script: 'Latn', wave: 1, status: 'live', og: 'it_IT', meta: LIVE_LATIN_META }),
  make({ code: 'nl', nativeName: 'Nederlands', prefix: 'nl', dir: 'ltr', script: 'Latn', wave: 1, status: 'live', og: 'nl_NL', meta: LIVE_LATIN_META }),
  make({ code: 'pl', nativeName: 'Polski', prefix: 'pl', dir: 'ltr', script: 'Latn', wave: 1, status: 'live', og: 'pl_PL', meta: LIVE_LATIN_META }),
  make({
    code: 'ko', nativeName: '한국어', prefix: 'ko', dir: 'ltr', script: 'Kore', wave: 1, status: 'live', og: 'ko_KR',
    bodyLength: { unit: 'chars', min: 420, max: 900 }, meta: CJK_META,
  }),
  make({
    code: 'zh-Hant', nativeName: '繁體中文', prefix: 'zh-hant', dir: 'ltr', script: 'Hant', wave: 1, status: 'live', og: 'zh_TW',
    bodyLength: { unit: 'chars', min: 320, max: 800 }, meta: CJK_META,
  }),

  // Wave 2
  make({ code: 'sv', nativeName: 'Svenska', prefix: 'sv', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'sv_SE' }),
  make({ code: 'da', nativeName: 'Dansk', prefix: 'da', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'da_DK' }),
  make({ code: 'nb', nativeName: 'Norsk bokmål', prefix: 'nb', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'nb_NO' }),
  make({ code: 'fi', nativeName: 'Suomi', prefix: 'fi', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'fi_FI' }),
  make({ code: 'cs', nativeName: 'Čeština', prefix: 'cs', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'cs_CZ' }),
  make({ code: 'hu', nativeName: 'Magyar', prefix: 'hu', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'hu_HU' }),
  make({ code: 'ro', nativeName: 'Română', prefix: 'ro', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'ro_RO' }),
  make({ code: 'el', nativeName: 'Ελληνικά', prefix: 'el', dir: 'ltr', script: 'Grek', wave: 2, status: 'draft', og: 'el_GR' }),
  make({ code: 'tr', nativeName: 'Türkçe', prefix: 'tr', dir: 'ltr', script: 'Latn', wave: 2, status: 'draft', og: 'tr_TR' }),

  // Wave 3
  make({ code: 'ru', nativeName: 'Русский', prefix: 'ru', dir: 'ltr', script: 'Cyrl', wave: 3, status: 'draft', og: 'ru_RU' }),
  make({ code: 'uk', nativeName: 'Українська', prefix: 'uk', dir: 'ltr', script: 'Cyrl', wave: 3, status: 'draft', og: 'uk_UA' }),
  make({
    code: 'zh-Hans', nativeName: '简体中文', prefix: 'zh-hans', dir: 'ltr', script: 'Hans', wave: 3, status: 'draft', og: 'zh_CN',
    bodyLength: { unit: 'chars', min: 320, max: 800 }, meta: CJK_META,
  }),
  make({ code: 'id', nativeName: 'Bahasa Indonesia', prefix: 'id', dir: 'ltr', script: 'Latn', wave: 3, status: 'draft', og: 'id_ID' }),
  make({ code: 'vi', nativeName: 'Tiếng Việt', prefix: 'vi', dir: 'ltr', script: 'Latn', wave: 3, status: 'draft', og: 'vi_VN' }),
  make({
    code: 'th', nativeName: 'ไทย', prefix: 'th', dir: 'ltr', script: 'Thai', wave: 3, status: 'draft', og: 'th_TH',
    bodyLength: { unit: 'chars', min: 900, max: 1900 },
  }),
  make({ code: 'ar', nativeName: 'العربية', prefix: 'ar', dir: 'rtl', script: 'Arab', wave: 3, status: 'draft', og: 'ar_AR' }),
  make({ code: 'he', nativeName: 'עברית', prefix: 'he', dir: 'rtl', script: 'Hebr', wave: 3, status: 'draft', og: 'he_IL' }),
];

export type Locale = string;

export const DEFAULT_LOCALE = 'en';

export const info = (code: string): LocaleInfo => {
  const found = REGISTRY.find((l) => l.code === code);
  if (!found) throw new Error(`Unknown locale "${code}"`);
  return found;
};

/** Built at all: live and review (draft languages are not built). */
export const BUILT = REGISTRY.filter((l) => l.status !== 'draft');
/** Public: indexable, in sitemaps, the switcher and hreflang. */
export const LIVE = REGISTRY.filter((l) => l.status === 'live');

export const isBuilt = (code: string) => BUILT.some((l) => l.code === code);
export const isLive = (code: string) => LIVE.some((l) => l.code === code);

export function localeFromPrefix(prefix: string | undefined): LocaleInfo {
  return BUILT.find((l) => l.prefix === (prefix ?? '')) ?? info(DEFAULT_LOCALE);
}

