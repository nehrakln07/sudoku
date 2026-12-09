/**
 * Browser smoke test of the BUILT webviews (dist/client) in real Chrome, with a mock /api.
 * It cannot prove how Reddit itself renders the post (only a playtest can), but it does prove that
 * the bundles load, the board fits narrow phones, and a full game can be played by tapping.
 *
 *   npm run build && npm run check:browser
 *
 * Uses playwright-core from the website's node_modules (run `npm install` in the repo root once)
 * and Chrome (set CHROME_PATH if it is not in the default macOS location).
 */
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const require = createRequire(resolve(root, '../package.json'));
const { chromium } = require('playwright-core');
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = process.env.SCREENSHOT_DIR ?? '/tmp/sudoku-reddit-shots';
mkdirSync(OUT, { recursive: true });

const puzzles = (level) => JSON.parse(readFileSync(resolve(root, `../public/puzzles/${level}/00.json`), 'utf8'));
const daily = puzzles('medium')[3];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.map': 'application/json' };

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const json = (body, status = 200) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (url.pathname === '/api/init') {
    return json({ type: 'init', username: 'tester', loggedIn: true, daily: { date: '2026-12-02', difficulty: 'medium', completed: null }, leaderboard: [{ rank: 1, username: 'zed', ms: 61000 }] });
  }
  if (url.pathname === '/api/puzzle') {
    const mode = url.searchParams.get('mode');
    return json({ type: 'puzzle', mode, ranked: mode === 'daily', puzzle: mode === 'daily' ? daily : puzzles(mode)[0] });
  }
  if (url.pathname === '/api/complete') {
    return json({ type: 'complete', solved: true, ranked: true, ms: 98000, rank: 2, leaderboard: [] });
  }
  const file = join(root, 'dist/client', url.pathname);
  if (!existsSync(file) || url.pathname === '/') {
    res.writeHead(404);
    return res.end();
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, ok));
const base = `http://localhost:${server.address().port}`;

let failures = 0;
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`);
  if (!ok) failures++;
};

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

async function playThrough(label, viewport, level, expectText) {
  const context = await browser.newContext({ viewport, hasTouch: viewport.width < 600, isMobile: viewport.width < 600 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text()));
  await page.goto(`${base}/game.html`);
  await page.getByText(level === 'daily' ? 'Play today’s puzzle' : level).first().click();
  await page.waitForSelector('[role=grid]');

  const fit = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    board: document.querySelector('.board').getBoundingClientRect().width,
    padKey: document.querySelector('.pad__key').getBoundingClientRect().height,
    padKeyW: document.querySelector('.pad__key').getBoundingClientRect().width,
    tool: document.querySelector('.tool').getBoundingClientRect().height,
  }));
  check(fit.overflowX <= 0, `${label}: no horizontal overflow (${fit.overflowX}px)`);
  check(fit.board >= Math.min(viewport.width - 24, 300), `${label}: board fills the width (${Math.round(fit.board)}px of ${viewport.width}px)`);
  check(fit.padKey >= 44 && fit.padKeyW >= 28 && fit.tool >= 44, `${label}: touch targets (pad ${Math.round(fit.padKeyW)}x${Math.round(fit.padKey)}, tool h ${Math.round(fit.tool)})`);
  await page.screenshot({ path: join(OUT, `${label}-board.png`) });

  const puzzle = level === 'daily' ? daily : puzzles(level)[0];
  const tap = (selector, n) => page.locator(selector).nth(n).click();
  for (let i = 0; i < 81; i++) {
    if (puzzle.givens[i] !== '0') continue;
    await tap('[data-cell]', i);
    await tap('.pad__key', Number(puzzle.solution[i]) - 1);
  }
  await page.waitForSelector('main.win');
  const text = await page.locator('main.win').innerText();
  check(expectText.every((t) => text.includes(t)), `${label}: completion screen shows ${expectText.join(' / ')}`);
  await page.screenshot({ path: join(OUT, `${label}-win.png`) });
  check(errors.length === 0, `${label}: no console errors${errors.length ? ` (${errors[0]})` : ''}`);
  await context.close();
}

await playThrough('mobile-practice', { width: 360, height: 740 }, 'Easy', ['Solved!', 'Easy', 'Mistakes']);
await playThrough('narrow-320', { width: 320, height: 640 }, 'Easy', ['Solved!']);
await playThrough('desktop-practice', { width: 1280, height: 800 }, 'Hard', ['Solved!', 'Hard']);
await playThrough('mobile-daily', { width: 360, height: 740 }, 'daily', ['Rank #2 today.', '1:38']);

// Inline splash: must fit its 320px-tall post without scrolling.
for (const [w, h] of [[288, 320], [360, 320], [880, 320]]) {
  const context = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${base}/splash.html`);
  await page.waitForSelector('.splash__play');
  await page.waitForTimeout(300);
  const size = await page.evaluate(() => ({ dy: document.documentElement.scrollHeight - innerHeight, dx: document.documentElement.scrollWidth - innerWidth }));
  check(size.dy <= 0 && size.dx <= 0, `splash ${w}x${h}: no scrolling (dy ${size.dy}, dx ${size.dx})`);
  await page.screenshot({ path: join(OUT, `splash-${w}.png`) });
  check(errors.length === 0, `splash ${w}x${h}: no page errors${errors.length ? ` (${errors[0]})` : ''}`);
  await context.close();
}

await browser.close();
server.close();
console.log(failures === 0 ? `\nAll browser checks passed. Screenshots: ${OUT}` : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
