import { CONTACT_EMAIL, CONTACT_URL, SITE_NAME, SITE_URL, type Locale } from '../config';
import { info } from '../i18n/registry';
import { absoluteUrl } from '../i18n/utils';

export function websiteLd(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absoluteUrl(locale, '/'),
    description,
    inLanguage: info(locale).code,
    publisher: { '@id': `${SITE_URL}/#organization` },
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

// ---- Structured data added for the SEO work ----------------------------------------------

import type { Crumb } from './breadcrumbs';

const ORG_ID = `${SITE_URL}/#organization`;

/** The publisher, repeated by reference everywhere it is needed. */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-512.png`, width: 512, height: 512 },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: CONTACT_EMAIL, url: CONTACT_URL },
  };
}

export const publisherRef = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME };

export function breadcrumbLd(crumbs: Crumb[], href: (path: string) => string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: href(c.path) })),
  };
}

export function articleLd(opts: {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  published: string;
  modified: string;
}) {
  const url = absoluteUrl(opts.locale, opts.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: `${SITE_URL}/og.png`,
    inLanguage: info(opts.locale).code,
    author: publisherRef,
    publisher: publisherRef,
    datePublished: opts.published,
    dateModified: opts.modified,
  };
}

export function webApplicationLd(locale: Locale, path: string, name: string, description: string, modified: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: absoluteUrl(locale, path),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (web browser)',
    inLanguage: info(locale).code,
    browserRequirements: 'Requires JavaScript',
    dateModified: modified,
    publisher: publisherRef,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

export function aboutPageLd(locale: Locale, path: string, name: string, description: string, modified: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name,
    description,
    url: absoluteUrl(locale, path),
    inLanguage: info(locale).code,
    dateModified: modified,
    about: { '@id': ORG_ID },
  };
}

export function definedTermSetLd(
  locale: Locale,
  path: string,
  name: string,
  terms: Array<{ id: string; term: string; definition: string }>,
  modified: string,
) {
  const url = absoluteUrl(locale, path);
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${url}#set`,
    name,
    url,
    inLanguage: info(locale).code,
    dateModified: modified,
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${url}#${t.id}`,
      name: t.term,
      description: t.definition,
      url: `${url}#${t.id}`,
      inDefinedTermSet: `${url}#set`,
    })),
  };
}
