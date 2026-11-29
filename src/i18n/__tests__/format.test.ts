import { describe, expect, it } from 'vitest';
import { definedCategories, format, placeholderNames, pluralCategories } from '../format';
import { formatDate, formatList, formatNumber, formatSpan } from '../intl';

describe('format', () => {
  it('fills simple placeholders and leaves unknown ones', () => {
    expect(format('Hello {name}, {x}', { name: 'Ana' })).toBe('Hello Ana, {x}');
  });

  it('picks English plural forms', () => {
    const t = '{count, plural, one {# day} other {# days}}';
    expect(format(t, { count: 1 })).toBe('1 day');
    expect(format(t, { count: 5 })).toBe('5 days');
    expect(format(t, { count: 0 })).toBe('0 days');
  });

  it('supports exact matches and surrounding text', () => {
    const t = 'You have {n, plural, =0 {nothing} one {one item} other {# items}} left.';
    expect(format(t, { n: 0 })).toBe('You have nothing left.');
    expect(format(t, { n: 1 })).toBe('You have one item left.');
    expect(format(t, { n: 12 })).toBe('You have 12 items left.');
  });

  it('uses each language\'s own plural rules', () => {
    const pl = '{n, plural, one {# dzień} few {# dni} many {# dni} other {# dnia}}';
    expect(format(pl, { n: 1 }, 'pl')).toBe('1 dzień');
    expect(format(pl, { n: 3 }, 'pl')).toBe('3 dni');
    expect(format(pl, { n: 5 }, 'pl')).toBe('5 dni');
    expect(format(pl, { n: 22 }, 'pl')).toBe('22 dni');
    const ru = '{n, plural, one {# день} few {# дня} many {# дней} other {# дня}}';
    expect(format(ru, { n: 21 }, 'ru')).toBe('21 день');
    expect(format(ru, { n: 11 }, 'ru')).toBe('11 дней');
    const ar = '{n, plural, zero {لا} one {واحد} two {اثنان} few {# قليل} many {# كثير} other {#}}';
    expect(format(ar, { n: 2 }, 'ar')).toBe('اثنان');
    expect(format(ar, { n: 7 }, 'ar')).toBe('7 قليل');
  });

  it('handles languages with a single form', () => {
    expect(format('{n, plural, other {#日}}', { n: 3 }, 'ja')).toBe('3日');
  });

  it('formats big numbers with grouping and Western digits', () => {
    expect(format('{n, plural, other {# pts}}', { n: 1234 }, 'en')).toBe('1,234 pts');
    expect(format('{n, plural, other {#}}', { n: 1234 }, 'ar')).toMatch(/^1[,٬.]?234$/);
  });

  it('nests placeholders inside plural branches', () => {
    expect(format('{count, plural, one {{who} has # card} other {{who} have # cards}}', { count: 2, who: 'They' })).toBe('They have 2 cards');
  });

  it('lists placeholder names, including inside plurals', () => {
    expect(placeholderNames('{a} and {count, plural, one {# {thing}} other {# things}}')).toEqual(['a', 'count', 'thing']);
    expect(placeholderNames('plain text')).toEqual([]);
  });

  it('reports which plural categories a template defines and a language needs', () => {
    expect(definedCategories('{n, plural, one {a} few {b} other {c}}')).toEqual([{ name: 'n', categories: ['one', 'few', 'other'] }]);
    expect(pluralCategories('pl')).toEqual(expect.arrayContaining(['one', 'few', 'many']));
    expect(pluralCategories('fr')).not.toContain('many');
    expect(pluralCategories('ja')).toEqual(['other']);
  });
});

describe('Intl helpers', () => {
  it('keeps Western digits in every language', () => {
    expect(formatNumber(2026, 'ar')).toMatch(/^2[,٬.]?026$/);
    expect(formatDate(new Date('2026-03-04T00:00:00Z'), 'ar', { dateStyle: 'long' })).toMatch(/2026/);
    expect(formatDate(new Date('2026-03-04T00:00:00Z'), 'th', { dateStyle: 'long' })).toMatch(/2026|2569/);
  });

  it('formats dates in the right language and zone', () => {
    expect(formatDate(new Date('2026-03-04T23:30:00Z'), 'es', { dateStyle: 'long' })).toBe('4 de marzo de 2026');
    expect(formatDate(new Date('2026-03-04T00:00:00Z'), 'en', { weekday: 'long' })).toBe('Wednesday');
  });

  it('formats durations in the local units', () => {
    expect(formatSpan(12_000, 'en')).toMatch(/12\s?s/);
    expect(formatSpan(102_000, 'en')).toMatch(/1\s?m.*42\s?s/);
    expect(formatSpan(12_000, 'ja')).toContain('12');
    expect(formatSpan(12_000, 'ja')).toMatch(/秒|s/);
    expect(formatSpan(12_000, 'de')).not.toBe(formatSpan(12_000, 'en').replace('12', '13'));
  });

  it('joins lists with each language\'s conjunction', () => {
    expect(formatList(['1', '2'], 'en')).toBe('1 and 2');
    expect(formatList(['1', '2'], 'es')).toBe('1 y 2');
    expect(formatList(['1', '2', '3'], 'en')).toBe('1, 2, and 3');
  });
});
