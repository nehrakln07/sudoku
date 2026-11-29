import { SITE_NAME, SITE_URL, type Locale } from '../config';
import { info } from '../i18n/registry';
import { absoluteUrl } from '../i18n/utils';

export function websiteLd(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: absoluteUrl(locale, '/'),
    description,
    inLanguage: info(locale).code,
  };
}

export function videoGameLd(locale: Locale, path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name,
    description,
    url: absoluteUrl(locale, path),
    image: `${SITE_URL}/og.png`,
    genre: 'Puzzle',
    gamePlatform: 'Web browser',
    applicationCategory: 'Game',
    playMode: 'SinglePlayer',
    inLanguage: info(locale).code,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  };
}

export function faqLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function howToLd(
  locale: Locale,
  path: string,
  name: string,
  description: string,
  steps: Array<{ name: string; text: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    inLanguage: info(locale).code,
    url: absoluteUrl(locale, path),
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${absoluteUrl(locale, path)}#step-${i + 1}`,
    })),
  };
}
