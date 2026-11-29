/**
 * Stress-tests layouts at 360px against a running preview (default http://localhost:4321).
 * For each language it loads every kind of page and looks for horizontal overflow, also with
 * text made 40% longer, with longer compound words, in right-to-left mode and with unbroken
 * Thai-style text.
 *
 *   npm run build && npx astro preview &
 *   npx tsx scripts/check-layout.ts [locale ...]
 */
import { chromium } from 'playwright-core';
import { BUILT } from '../src/i18n/registry';
import { localePath } from '../src/i18n/utils';
import { routeEntries } from '../src/routes';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const wanted = process.argv.slice(2);
const locales = BUILT.filter((l) => wanted.length === 0 || wanted.includes(l.code));

// One page of each kind is enough: they share layout code.
const KINDS = ['Home', 'Level', 'Daily', 'DailyArchive', 'HowToPlay', 'StrategyIndex', 'Technique', 'LearnIndex', 'Lesson', 'Practice', 'Solver', 'PrintableIndex', 'PrintPack', 'Play', 'Kids', 'Widget', 'About', 'Privacy'];
const entries = routeEntries();
const sample = KINDS.map((view) => entries.find((e) => e.view === view)!).filter(Boolean);

type Mode = 'plain' | 'long' | 'compound' | 'rtl' | 'unbroken';
const MODES: Mode[] = ['plain', 'long', 'compound', 'rtl', 'unbroken'];

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1 });
let problems = 0;
let checked = 0;

for (const locale of locales) {
  for (const entry of sample) {
    const url = BASE + localePath(locale.code, entry.path);
    for (const mode of MODES) {
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate((mode) => {
        const SKIP = 'script, style, .board, .pad, .dgm, .kids__board, .kids__pad, .tool-board, .timer, input, textarea, select, svg';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        while (walker.nextNode()) nodes.push(walker.currentNode as Text);
        for (const node of nodes) {
          const parent = node.parentElement;
          if (!parent || parent.closest(SKIP) || !node.data.trim()) continue;
          if (mode === 'long') node.data = `${node.data} ${node.data.slice(0, Math.ceil(node.data.length * 0.4))}`;
          if (mode === 'compound' || mode === 'rtl')
            node.data = node.data.replace(/\p{L}{4,}/gu, (w) => w + w.slice(0, Math.ceil(w.length * 0.4)));
          if (mode === 'unbroken') node.data = node.data.replace(/\s+/g, '');
        }
        if (mode === 'rtl') {
          document.documentElement.dir = 'rtl';
          document.documentElement.lang = 'ar';
        }
        if (mode === 'unbroken') document.documentElement.lang = 'th';
        const width = document.documentElement.clientWidth;
        const out: string[] = [];
        if (document.documentElement.scrollWidth > width + 1) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`);
        for (const el of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
          if (el.closest('.table-wrap, .skip-link, .visually-hidden, .lang ul, dialog:not([open]), details:not([open]) > :not(summary), [hidden]')) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > width + 1.5 || r.left < -1.5) {
            out.push(`<${el.tagName.toLowerCase()} class="${(el.className?.toString() ?? '').slice(0, 30)}"> ${Math.round(r.left)}..${Math.round(r.right)}`);
            if (out.length >= 3) break;
          }
        }
        return out;
      }, mode);
      checked++;
      if (overflow.length) {
        problems++;
        console.log(`✗ [${locale.code}] ${mode.padEnd(8)} ${localePath(locale.code, entry.path)}  ${overflow.join(' | ')}`);
      }
      await page.close();
    }
  }
}
await browser.close();
console.log(problems ? `\n${problems} of ${checked} page checks overflow at 360px.` : `No horizontal overflow in ${checked} page checks at 360px (${locales.map((l) => l.code).join(', ')}).`);
process.exit(problems ? 1 : 0);
