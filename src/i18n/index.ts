import type { Locale } from '../config';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ja } from './ja';
import { ko } from './ko';
import { nl } from './nl';
import { pl } from './pl';
import { ptBR } from './pt-br';
import { zhHant } from './zh-hant';
import type { DeepString } from './types';

type EnglishMessages = DeepString<typeof en>;
/**
 * The long-form guides (`guides`) are required for live languages and optional for languages
 * still under review: a language without them keeps the shorter pages it had before.
 */
export type Messages = Omit<EnglishMessages, 'guides'> & { guides?: EnglishMessages['guides'] };
export type Guides = EnglishMessages['guides'];
export type GameLabels = Messages['game'];
export type { DeepString };

/**
 * Every language that has text. A language needs an entry here to be built;
 * its registry status then decides how public it is. Draft languages may be absent.
 */
export const catalogue: Partial<Record<Locale, Messages>> = {
  en,
  ja,
  de,
  fr,
  // Wave 1 (status "review" in the registry until a native speaker has checked each one).
  es,
  'pt-BR': ptBR,
  it,
  nl,
  pl,
  ko,
  'zh-Hant': zhHant,
};

/** Page copy per language. English is the source of truth for the shape. */
export function getMessages(locale: Locale): Messages {
  const messages = catalogue[locale];
  if (!messages) throw new Error(`No messages for locale "${locale}". Add it to src/i18n/index.ts.`);
  return messages;
}

/** The long-form guides for a language, or null when it has none yet (languages under review). */
export function getGuides(locale: Locale): Guides | null {
  return getMessages(locale).guides ?? null;
}
