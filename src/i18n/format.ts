/**
 * Message formatting.
 *
 *   {name}                                   plain placeholder
 *   {count, plural, one {# day} other {# days}}   plural by the language's own rules
 *
 * Plural categories (zero, one, two, few, many, other) come from Intl.PluralRules,
 * so languages with several forms (Polish, Russian, Arabic ...) write all they need.
 * "=0 {none}" exact matches work too. Inside a branch, # is the number itself.
 */
type Vars = Record<string, string | number>;

interface Parsed {
  start: number;
  end: number;
  name: string;
  branches: Record<string, string>;
}

/** Finds the matching closing brace for the opening brace at `open`. */
function closing(text: string, open: number): number {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return i;
  }
  return -1;
}

function parsePlural(text: string, open: number): Parsed | null {
  const end = closing(text, open);
  if (end < 0) return null;
  const head = /^\{\s*(\w+)\s*,\s*plural\s*,/.exec(text.slice(open, end + 1));
  if (!head) return null;
  const branches: Record<string, string> = {};
  let i = open + head[0].length;
  while (i < end) {
    const key = /^\s*(=\d+|\w+)\s*\{/.exec(text.slice(i, end));
    if (!key) break;
    const braceAt = i + key[0].length - 1;
    const close = closing(text, braceAt);
    if (close < 0 || close > end) break;
    branches[key[1]] = text.slice(braceAt + 1, close);
    i = close + 1;
  }
  return { start: open, end, name: head[1], branches };
}

function pluralNumber(n: number, locale: string): string {
  try {
    return new Intl.NumberFormat(`${locale}-u-nu-latn`).format(n);
  } catch {
    return String(n);
  }
}

function resolvePlural(p: Parsed, vars: Vars, locale: string): string {
  const raw = vars[p.name];
  const n = Number(raw);
  let branch: string | undefined = p.branches[`=${n}`];
  if (branch === undefined) {
    let category = 'other';
    try {
      category = new Intl.PluralRules(locale).select(n);
    } catch {
      category = n === 1 ? 'one' : 'other';
    }
    branch = p.branches[category] ?? p.branches.other ?? '';
  }
  return branch.replace(/#/g, pluralNumber(n, locale));
}

/** Replaces placeholders and plural blocks in a message template. */
export function format(template: string, vars: Vars, locale = 'en'): string {
  let out = '';
  let i = 0;
  while (i < template.length) {
    const open = template.indexOf('{', i);
    if (open < 0) {
      out += template.slice(i);
      break;
    }
    out += template.slice(i, open);
    const plural = parsePlural(template, open);
    if (plural) {
      out += format(resolvePlural(plural, vars, locale), vars, locale);
      i = plural.end + 1;
      continue;
    }
    const simple = /^\{(\w+)\}/.exec(template.slice(open));
    if (simple) {
      out += simple[1] in vars ? String(vars[simple[1]]) : simple[0];
      i = open + simple[0].length;
      continue;
    }
    out += '{';
    i = open + 1;
  }
  return out;
}

/** Names of the variables a template uses, including those inside plural blocks. */
export function placeholderNames(template: string): string[] {
  const names = new Set<string>();
  for (const m of template.matchAll(/\{\s*(\w+)\s*[},]/g)) names.add(m[1]);
  return [...names].sort();
}

/**
 * The plural categories a language really uses for whole numbers up to a thousand
 * (French "many" only appears for millions, so it is not required there).
 */
export function pluralCategories(locale: string): string[] {
  const rules = new Intl.PluralRules(locale);
  const used = new Set<string>();
  for (let n = 0; n <= 1000; n++) used.add(rules.select(n));
  return [...used];
}

/** Plural categories that a template's plural blocks define. */
export function definedCategories(template: string): Array<{ name: string; categories: string[] }> {
  const found: Array<{ name: string; categories: string[] }> = [];
  for (let i = template.indexOf('{'); i >= 0; i = template.indexOf('{', i + 1)) {
    const p = parsePlural(template, i);
    if (p) found.push({ name: p.name, categories: Object.keys(p.branches).filter((k) => !k.startsWith('=')) });
  }
  return found;
}
