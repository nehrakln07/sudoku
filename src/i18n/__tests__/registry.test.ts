import { describe, expect, it } from 'vitest';
import { preferredLocale, runBanner } from '../banner';
import { BUILT, LIVE, REGISTRY, info, isBuilt, isLive } from '../registry';
import { alternates, localePath } from '../utils';
import { routeEntries } from '../../routes';
import { catalogue } from '..';

describe('locale registry', () => {
  it('lists all 28 languages with unique codes and prefixes', () => {
    expect(REGISTRY).toHaveLength(28);
    expect(new Set(REGISTRY.map((l) => l.code)).size).toBe(28);
    expect(new Set(REGISTRY.map((l) => l.prefix)).size).toBe(28);
    expect(REGISTRY.filter((l) => l.wave === 1).map((l) => l.code)).toEqual(['es', 'pt-BR', 'it', 'nl', 'pl', 'ko', 'zh-Hant']);
    expect(REGISTRY.filter((l) => l.wave === 2).map((l) => l.code)).toEqual(['sv', 'da', 'nb', 'fi', 'cs', 'hu', 'ro', 'el', 'tr']);
    expect(REGISTRY.filter((l) => l.wave === 3).map((l) => l.code)).toEqual(['ru', 'uk', 'zh-Hans', 'id', 'vi', 'th', 'ar', 'he']);
  });

  it('uses lowercase code prefixes, English at the root, and rtl only for Arabic and Hebrew', () => {
    for (const l of REGISTRY) expect(l.prefix).toBe(l.code === 'en' ? '' : l.code.toLowerCase());
    expect(REGISTRY.filter((l) => l.dir === 'rtl').map((l) => l.code)).toEqual(['ar', 'he']);
    expect(info('pt-BR').prefix).toBe('pt-br');
    expect(info('zh-Hant').script).toBe('Hant');
  });

  it('builds live and review languages and skips drafts', () => {
    expect(isBuilt('en')).toBe(true);
    expect(isLive('en')).toBe(true);
    for (const l of REGISTRY) {
      expect(isBuilt(l.code)).toBe(l.status !== 'draft');
      expect(isLive(l.code)).toBe(l.status === 'live');
    }
    expect(BUILT.length).toBeGreaterThanOrEqual(LIVE.length);
    expect(REGISTRY.filter((l) => l.status === 'live').map((l) => l.code)).toEqual(['en', 'ja', 'de', 'fr', 'es', 'pt-BR', 'it', 'nl', 'pl', 'ko', 'zh-Hant']);
  });

  it('has messages for every built language', () => {
    for (const l of BUILT) expect(catalogue[l.code], l.code).toBeDefined();
  });
});

describe('localized addresses', () => {
  it('gives every built language a distinct, valid URL for every page', () => {
    const entries = routeEntries();
    for (const l of BUILT) {
      const urls = entries.map((e) => localePath(l.code, e.path));
      expect(new Set(urls).size, `${l.code} has colliding URLs`).toBe(entries.length);
      for (const url of urls) {
        expect(url).toMatch(/^\/[a-z0-9\-/]*$/);
        expect(url.endsWith('/')).toBe(true);
        if (l.prefix) expect(url.startsWith(`/${l.prefix}/`)).toBe(true);
      }
    }
  });

  it('keeps English at the root and others under their prefix', () => {
    expect(localePath('en', '/')).toBe('/');
    expect(localePath('en', '/easy/')).toBe('/easy/');
    expect(localePath('de', '/')).toBe('/de/');
    expect(localePath('ja', '/strategy/x-wing/')).toBe('/ja/strategy/x-wing/');
  });

  it('leaves dates and unknown segments alone', () => {
    expect(localePath('de', '/daily/2026-03-04/')).toBe('/de/daily/2026-03-04/');
  });

  it('lists only live languages plus x-default in hreflang sets', () => {
    const set = alternates('/hard/');
    expect(set.map((a) => a.hreflang)).toEqual([...LIVE.map((l) => l.code), 'x-default']);
    expect(set.at(-1)!.href).toMatch(/\/hard\/$/);
    expect(set.every((a) => a.href.startsWith('https://'))).toBe(true);
  });
});

describe('language banner', () => {
  const live = ['en', 'ja', 'de', 'fr', 'es', 'pt-BR', 'zh-Hant', 'zh-Hans', 'nb'];
  it('matches browser languages to locale codes', () => {
    expect(preferredLocale(['es-MX'], live)).toBe('es');
    expect(preferredLocale(['pt-PT'], live)).toBe('pt-BR');
    expect(preferredLocale(['zh-TW'], live)).toBe('zh-Hant');
    expect(preferredLocale(['zh-HK'], live)).toBe('zh-Hant');
    expect(preferredLocale(['zh-CN'], live)).toBe('zh-Hans');
    expect(preferredLocale(['zh'], live)).toBe('zh-Hans');
    expect(preferredLocale(['no'], live)).toBe('nb');
    expect(preferredLocale(['nn-NO'], live)).toBe('nb');
    expect(preferredLocale(['de-AT', 'en'], live)).toBe('de');
  });

  it('returns nothing when no language is on offer, and skips Chinese variants that are not live', () => {
    expect(preferredLocale(['sv'], live)).toBeNull();
    expect(preferredLocale([], live)).toBeNull();
    expect(preferredLocale(['zh-TW'], ['en', 'zh-Hans'])).toBeNull();
    expect(preferredLocale(['fi', 'fr'], live)).toBe('fr');
  });

  it('is plain, self-contained JavaScript that can be inlined', () => {
    const source = `(${runBanner.toString()})`;
    expect(() => new Function(`return ${source}`)()).not.toThrow();
    expect(source).not.toMatch(/\bimport\b|\bpreferredLocale\b/);
    expect(`(${preferredLocale.toString()})`).not.toMatch(/\bimport\b/);
  });
});
