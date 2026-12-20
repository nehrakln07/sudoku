/**
 * Browser check of the Adsterra placements against a running preview (default http://localhost:4321). Real Chrome,
 * with the ad hosts stubbed, so it checks our wiring and layout, not the ad network itself.
 *
 *   npm run build && npx astro preview &
 *   node scripts/check-ads.mjs
 *
 * Checks: which slots are visible on desktop and phone, that banners load one after another, that the social bar
 * appears on guide pages only, that info, kids and 404 pages stay ad-free, and that European visitors load nothing
 * without consent (and do load with TCF consent).
 */
import { chromium } from 'playwright-core';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const NATIVE_ID = 'container-441877878d0a7c49e1e591aa2943a5a7';

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
let fails = 0;
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`);
  if (!ok) fails++;
};

async function open(path, { width, height, timezone, tcf }) {
  const context = await browser.newContext({ viewport: { width, height }, timezoneId: timezone });
  const requested = [];
  await context.route(/bauval\.org|abscloud\.org|araplhn\.org/, (route) => {
    const url = route.request().url();
    requested.push(url);
    const body = url.includes('/22/')
      ? `document.currentScript.parentElement.insertAdjacentHTML('beforeend','<div class="fake-banner" style="width:100%;height:50px;background:#888"></div>')`
      : url.includes('/21/')
        ? `document.getElementById('${NATIVE_ID}').innerHTML='<div class="fake-native" style="height:260px;background:#777"></div>'`
        : '';
    route.fulfill({ status: 200, contentType: 'text/javascript', body });
  });
  if (tcf) {
    await context.addInitScript(() => {
      window.__tcfapi = (command, version, callback) => {
        if (command === 'addEventListener') callback({ eventStatus: 'useractioncomplete', gdprApplies: true, purpose: { consents: { 1: true, 2: true } } }, true);
      };
    });
  }
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  return { page, context, requested };
}

const visibleSlots = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.adx-slot')]
      .filter((e) => e.offsetParent !== null && !e.hidden)
      .map((e) => e.className.replace('adx-slot adx-slot--', '')),
  );
const overflowX = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const socialBar = (requested) => requested.some((u) => u.includes('/14/'));
const popunder = (requested) => requested.some((u) => u.includes('/1/'));
const bannerRequests = (requested) => requested.filter((u) => u.includes('/22/')).length;

const DESKTOP = { width: 1280, height: 900, timezone: 'Asia/Kolkata' };
const PHONE = { width: 360, height: 740, timezone: 'America/New_York' };

for (const [label, viewport, expected] of [
  ['desktop', DESKTOP, ['banner-end', 'banner-leader', 'banner-mid', 'banner-side', 'banner-tall']],
  ['phone', PHONE, ['banner-below', 'banner-end', 'banner-mid', 'banner-strip']],
]) {
  const { page, context, requested } = await open('/', viewport);
  const slots = (await visibleSlots(page)).sort();
  check(JSON.stringify(slots) === JSON.stringify(expected), `game page, ${label}: visible slots are ${expected.join(' + ')} (got ${slots.join(', ')})`);
  check((await page.locator('.fake-banner').count()) === expected.length && bannerRequests(requested) === expected.length, `game page, ${label}: ${expected.length} banners loaded`);
  check(!socialBar(requested) && !popunder(requested), `game page, ${label}: no social bar, no pop-under`);
  check((await overflowX(page)) <= 0, `game page, ${label}: no horizontal overflow`);
  if (label === 'phone') {
    const gap = await page.evaluate(() => document.querySelector('.adx-slot--banner-below').getBoundingClientRect().top - document.querySelector('.pad').getBoundingClientRect().bottom);
    check(gap >= 200, `game page, phone: ads are well clear of the number pad (${Math.round(gap)}px)`);
  }
  await context.close();
}

const guideExpected = {
  desktop: ['banner-end', 'banner-leader', 'banner-mid', 'banner-tall', 'native'],
  phone: ['banner-end', 'banner-mid', 'banner-strip', 'native'],
};
for (const [label, viewport] of [['desktop', { ...DESKTOP, timezone: 'Asia/Tokyo' }], ['phone', { ...PHONE, timezone: 'Asia/Kolkata' }]]) {
  const { page, context, requested } = await open('/how-to-play/', viewport);
  const slots = (await visibleSlots(page)).sort();
  check(JSON.stringify(slots) === JSON.stringify(guideExpected[label]), `guide page, ${label}: all guide slots (got ${slots.join(', ')})`);
  check((await page.locator('.fake-native').count()) === 1 && (await page.locator('.fake-banner').count()) === guideExpected[label].length - 1, `guide page, ${label}: both filled`);
  check(socialBar(requested), `guide page, ${label}: social bar loaded`);
  check(!popunder(requested), `guide page, ${label}: pop-under not loaded`);
  check((await overflowX(page)) <= 0, `guide page, ${label}: no horizontal overflow`);
  await context.close();
}

for (const path of ['/privacy/', '/about/', '/contact/', '/terms/', '/kids/', '/404.html']) {
  const { context, requested } = await open(path, DESKTOP);
  check(requested.length === 0, `${path}: ad-free (${requested.length} ad requests)`);
  await context.close();
}

{
  const { page, context, requested } = await open('/how-to-play/', { ...DESKTOP, timezone: 'Europe/Berlin' });
  check(requested.length === 0 && (await visibleSlots(page)).length === 0, 'Europe without consent: nothing loads and no empty boxes');
  await context.close();
}
{
  const { context, requested } = await open('/how-to-play/', { ...DESKTOP, timezone: 'Europe/Paris', tcf: true });
  check(bannerRequests(requested) === 4 && socialBar(requested), 'Europe with TCF consent: ads load');
  await context.close();
}
{
  const { page, context } = await open('/', DESKTOP);
  const link = await page.evaluate(() => {
    const a = document.querySelector('.adx-sponsored a');
    return { text: a.textContent, rel: a.rel, target: a.target };
  });
  check(link.text === 'Sponsored link' && link.rel.includes('sponsored') && link.rel.includes('noopener') && link.target === '_blank', 'footer direct link is labelled and safe');
  await context.close();
}

await browser.close();
console.log(fails ? `\n${fails} check(s) failed.` : '\nAll ad placement checks passed.');
process.exit(fails ? 1 : 0);
