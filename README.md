# Sudoku Toki

A fast, static, eleven-language Sudoku site (English, Japanese, German, French, Spanish, Brazilian Portuguese, Italian, Dutch, Polish, Korean, Traditional Chinese). There is no backend: everything is static files plus client-side code.

- **Astro** (static output, TypeScript strict) with **Preact** for the single interactive game island
- Plain CSS with custom properties, light/dark themes, system font stack
- **Vitest** for unit tests
- Deployed to **Vercel** (static output; headers live in [vercel.json](vercel.json))
- Installable PWA that plays offline with the puzzles it has already downloaded
- Positioning: the Sudoku site that makes you better, never makes you guess and never interrupts you

## Local setup

Requires Node 24.18 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm test           # unit tests (engine, game state, storage, contrast)
npm run check      # astro check, TypeScript strict
npm run build      # static site in dist/, then writes dist/sw.js
npm run preview    # serve dist/ locally
```

Other checks that run against the content and the build output:

```sh
npm run check:content   # locale checks (also run before every build)
npm run check:seo       # SEO checks on the built site (also the last step of npm run build)
npm run stats           # recount which puzzles need which technique (also part of npm run puzzles)
npm run verify:puzzles  # the no-guessing guarantee (also runs automatically before every build)
node scripts/bundle-size.mjs   # gzipped first-load JavaScript per page, fails above 60 KB
```

## SEO, AI answers and structured data

`npm run build` ends with `scripts/check-seo.ts`, which **fails the build** on: a missing, duplicate or over-long title, description or canonical; a page without exactly one h1; broken internal links or anchors; orphan pages or pages more than three clicks from the home page; invalid or non-reciprocal hreflang; invalid JSON-LD or JSON-LD that does not match the visible page (FAQ text, dates, breadcrumbs, glossary anchors); a sitemap that lists a noindex page, misses an indexable page or has a wrong `lastmod`; skipped heading levels; thin pages; technique guides outside 900-1,500 words; a missing explicit allow for the AI crawlers in `robots.txt`.

- **Long-form guides.** Each live language has `guides.ts` and `guides-techniques.ts` (strategy hub, ten technique guides, rules, solver, glossary, difficulty explainer, About additions). A language still under `review` may omit `guides`: it then keeps the shorter pages it had and the glossary and difficulty pages are not built for it.
- **Real numbers only.** `scripts/technique-stats.ts` counts, from the shipped puzzles, how many puzzles at each level use each technique and picks one real position per technique for the worked example. The output (`src/data/technique-stats.json`) is committed; `prebuild` fails if it is out of date with the puzzles or the solver. The words around the numbers live in `guides.ts` as `{placeholders}`; never write a count by hand.
- **Dates.** "Last updated" and `dateModified` come from git history (`src/lib/modified.ts`): the newest commit among the files a page is made from. Use a full git clone in CI; a shallow clone can only report one date.
- **Structured data** (`src/lib/jsonld.ts`): WebSite and Organization on the home page, VideoGame on game pages, Article on strategy pages, HowTo on technique and rules pages, FAQPage only where the FAQ is visible, DefinedTerm on the glossary, BreadcrumbList on every page.
- **Index control.** Practice, lesson, play and widget pages are `noindex` and stay out of the sitemaps (thin or duplicate intent): the strategy page is the single indexable page for each technique.
- **Crawlers.** `robots.txt` names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Bingbot and Applebot, and `/llms.txt` is generated as a plain list of the main sections.
- **Share images.** One per kind of page (`public/og*.png`, drawn by `npm run assets`), with no sentences so they work in every language.

## Setting your domain

The domain lives in one place: `SITE_URL` in [src/config.ts](src/config.ts) (currently `https://sudokutoki.com`); `CONTACT_URL` there is the public contact link shown on the About page. Canonical URLs, hreflang links, Open Graph tags, JSON-LD, the sitemap and `robots.txt` are all derived from it. The site name (`SITE_NAME`) is in the same file. Change both before launch and rebuild.

## How the puzzles work

Everything lives in [src/engine](src/engine) and has no UI dependencies.

- `solver.ts`: bitmask backtracking solver. `countSolutions(grid, 2)` stops at two solutions, which is how uniqueness is proven.
- `generator.ts`: builds a full grid from a seeded RNG, then removes cells one at a time and keeps a removal only if the solution stays unique.
- `human.ts` + `techniques/`: a human-style solver that always applies the simplest technique that makes progress.
- `rater.ts`: rates a puzzle by the hardest technique it needs, not by the clue count.

| Level  | Techniques required |
| ------ | ------------------- |
| Easy   | naked singles, hidden singles |
| Medium | naked pairs, pointing pairs, box-line reduction |
| Hard   | hidden pairs, naked triples, X-wing |
| Expert | XY-wing, swordfish, or anything the solver cannot finish with these techniques |

Easy puzzles are generated with 34–40 clues and only singles. Medium, hard and expert puzzles are fully reduced (no clue can be removed) and kept only when the rating matches the target.

Puzzles are never generated in the browser. 2,000 puzzles per level are pre-generated into `public/puzzles/<level>/NN.json`, 20 chunks of 100, each puzzle `{ id, givens, solution, difficulty }`. The page embeds one puzzle in its HTML, so the board shows immediately, and "New puzzle" downloads one small chunk.

### Regenerating puzzles

```sh
npm run puzzles           # regenerate puzzles, then drills and kids' puzzles (about a minute on 8 cores)
npm run puzzles:validate  # only re-check the puzzle files on disk
npm run drills            # re-extract the technique drill positions from the existing puzzles
npm run kids              # regenerate the 4x4 and 6x6 kids' puzzles
```

Generation is deterministic: work is split into 16 fixed shards per level, each with its own seed, so the output is identical on any machine regardless of core count. Validation re-proves every puzzle has exactly one solution, that the stored solution is correct, and that the rating matches the level. To get a different library, change the seed prefix in [scripts/generate-worker.ts](scripts/generate-worker.ts). Commit the regenerated JSON: builds never regenerate puzzles.

### Daily puzzle

`dailyChoice(date)` in [src/engine/daily.ts](src/engine/daily.ts) picks a level from the UTC weekday (Mon/Tue easy, Wed/Thu/Sun medium, Fri hard, Sat expert) and a puzzle index from the UTC day number, so every player gets the same puzzle and archive pages never change. `/daily/` is built with the build day's puzzle and the browser swaps in the right one if the visitor's UTC date differs. The archive covers the 90 days before the build date.

Because "today" and the archive window are fixed at build time, **rebuild once a day**. In Vercel, create a Deploy Hook (Project Settings → Git → Deploy Hooks) and call it from any scheduler at 00:05 UTC, for example a scheduled GitHub Actions workflow:

```yaml
on:
  schedule: [{ cron: '5 0 * * *' }]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: curl -X POST "$DEPLOY_HOOK_URL"
        env: { DEPLOY_HOOK_URL: '${{ secrets.CF_DEPLOY_HOOK }}' }
```

## Features

### The "no guessing" guarantee

Every shipped puzzle is finished by the human-style solver using only the ten named techniques, so none needs trial and error. Because those techniques are sound, reaching a full grid also proves the solution is unique. Expert puzzles that the solver could not finish are rejected at generation time.

`npm run verify:puzzles` re-checks all 8,000 puzzles (about a second), that each puzzle's stored `hardest` technique tag is right, and that every drill position reproduces a real step. It runs as `prebuild`, so **the build fails if any puzzle would need guessing**. The same checks run in `npm test` (`src/engine/__tests__/puzzle-data.test.ts`). Game pages state the guarantee, and a collapsed "Techniques this puzzle needs" list reveals the techniques only when the player opens it.

### Teaching hints

The hint button opens a three-stage hint built on the human-style solver (`src/engine/teach.ts`, `explain.ts`):

1. A nudge naming the region to look at ("Look at box 4"), with that region shaded.
2. The technique name and a one-sentence explanation, linking to its strategy guide.
3. The exact cells and candidates, colour-coded (pattern / remove / answer), a plain-language explanation of why the deduction holds, and "Apply it for me".

Stage 1 links to the strategy index rather than to the specific guide, so it does not give the technique away. Hints are computed from the board plus the eliminations the player has already made, so asking again moves on to the next step. A wrong digit on the board is flagged first. If no named technique applies (only possible for imported puzzles), the hint says so and reveals a cell.

Auto-notes fills and maintains every candidate. Focus mode highlights every cell a chosen digit can still go in. Mistake checking is optional and **never ends a game**: there is no mistake limit.

### Technique trainer

- `/learn/` is a ten-lesson path. Each lesson shows a real board walked through with the hint stages, then five practice positions where the player must find and apply the technique.
- `/practice/<technique>/` gives unlimited drills for one technique.
- Drill positions are mid-solve positions where that technique is the next required step. `npm run drills` extracts 120 per technique (62 for swordfish, which is rare) from the puzzle library into `public/drills/<technique>.json`. Each file is about 12 KB and is fetched only on the practice page. Puzzles in `public/puzzles` are also tagged with their `hardest` technique.
- Progress is stored locally (`sh:skills`): a technique is "known" after its lesson or three clean drills and "mastered" after ten. The skills overview on `/learn/` shows what you know and what to learn next.

### Solve review

After a win, "Review your solve" loads a separate chunk (not part of first load) showing a timeline of time per digit, the longest pause with the technique that would have unlocked it, techniques used, hints and mistakes, and a replay scrubber. The move history is recorded locally during play and, for daily games, saved with the game.

### Play any puzzle

`/play/` accepts an 81-character string (validated for exactly one solution and rated by technique), a photo, or a shared link. Imported puzzles get hints, rating and review. Imported games are not counted in statistics.

- **Links**: `/play/#p=<code>` holds the puzzle (about 53 base-36 characters); a challenge link adds `&t=<ms>`. Everything is after the `#`, so it never reaches a server. After solving, "Challenge a friend" copies a link with the puzzle and your time, and the friend sees a comparison at the end.
- **Photo import** (`src/photo/`) runs entirely in the browser and is loaded only when the photo tab is opened: it finds the grid as the largest connected network of dark lines, straightens it with a perspective transform, and recognises digits by matching against templates rendered from the fonts available on the device. Low-confidence cells are outlined for the player to confirm in an editable grid. On synthetic photos (rotated, skewed, noisy) in five typefaces it read every digit correctly or flagged the cell, but it flags some correct cells too, and it needs a reasonably straight, well-lit photo of the whole grid.

### Reasons to return

- The daily share text is spoiler-free: date, difficulty, time, hints, mistakes and streak, never the grid.
- A local skill rating (`src/game/skill.ts`) combines solve times against a par per level, hints and mistakes, and suggests the next level. Milestones (streaks, puzzles solved, techniques mastered) appear quietly in the statistics panel; nothing pops up during play.

### Reach

- **`/embed/`** is a minimal playable daily puzzle for iframes (query: `theme=light|dark`, `difficulty=easy|medium|hard|expert`) with a "Powered by" link. It is `noindex`, its canonical points to the daily page, and it is excluded from the sitemap. **`/widget/`** generates the embed code with a live preview.
- **`/printable/<difficulty>/`** pages hold a weekly pack of 12 puzzles with solutions on a separate page, driven by the print stylesheet: 1, 2, 4 or 6 puzzles per page, large print, and a solutions toggle. `/printable/` still makes custom random sheets. The pack rotates by calendar week at build time, so the daily rebuild keeps it current.
- **`/kids/`** has 4x4 and 6x6 boards with big buttons, no timer and gentle explanations of why a number does not fit. Puzzles are pre-generated (`public/kids`), unique and solvable by singles.
- **Accessibility settings** (in the game's settings panel; applied everywhere through attributes on `<html>`): large print, a colour-blind-safe palette with extra shape cues, a left-handed layout and reduced motion. The contrast tests cover both palettes.
- **Archive walkthroughs**: each `/daily/<date>/` page has a collapsible step-by-step solution generated at build time by the human-style solver.

## Languages

The site is built to scale to 28 languages. Everything about a language comes from one file, [src/i18n/registry.ts](src/i18n/registry.ts): its code, native name, URL prefix, text direction, script, wave, status, Open Graph locale and the text-length limits that suit its script.

| Wave | Languages | Status now |
| --- | --- | --- |
| original | en, ja, de, fr | live |
| 1 | es, pt-BR, it, nl, pl, ko, zh-Hant | live (switched on without native review: see each folder's `REVIEW.md`) |
| 2 | sv, da, nb, fi, cs, hu, ro, el, tr | draft |
| 3 | ru, uk, zh-Hans, id, vi, th, ar, he | draft |

### Language status

Change `status` in the registry. That is the only edit needed.

| Status | Built | Indexable | Sitemap | Switcher | hreflang sets |
| --- | --- | --- | --- | --- | --- |
| `live` | yes | yes | yes | yes | yes |
| `review` | yes, reachable by URL | `noindex` | no | yes (so it can be tried) | not listed |
| `draft` | no | | | | |

New languages start as `review`. Switch one to `live` by hand after a native speaker has checked it, using `REVIEW.md` in its folder as the reviewer's starting point. `npm run check:seo` (after a build) proves each status behaves this way.

### URLs

English lives at the root; every other language under its lowercase prefix (`/es/`, `/pt-br/`, `/zh-hant/`). Slugs are localized per language in `slugs.ts` (for example `/es/dificil`); the original four languages keep English slugs so their URLs do not change. You never write a localized URL by hand: `localePath(locale, '/hard/')` takes the English path and returns the language's own address, so every page knows its equivalent in every other language (the switcher is one plain list of every built language and links to the same page, not the home page). Pages are defined once in [src/routes.ts](src/routes.ts) and rendered by `src/pages/[...route].astro`.

- `hreflang` lists every live language plus `x-default` (English), with the right codes (`pt-BR`, `zh-Hant`, `zh-Hans`). Canonicals are self-referencing.
- One sitemap per live language (`/sitemap-es.xml` ...) plus `/sitemap-index.xml`.
- `<html lang dir>` come from the registry.
- There is **no automatic redirect** by location or browser language. A small dismissible banner ("This page is available in Español", written in that language) offers the same page in the visitor's language; the choice is remembered in `localStorage`. The language names in the banner come from each live language's `ui.langBanner`.

### Adding a language

1. Make sure it is in the registry (all 28 already are). Keep `status: 'draft'` while you work.
2. Read [src/i18n/TRANSLATING.md](src/i18n/TRANSLATING.md). It lists every file and every rule.
3. Create `src/i18n/<prefix>/` (prefix = lowercase code, e.g. `pt-br`) by copying `src/i18n/en/` and translating: `ui.ts`, `game.ts`, `pages.ts`, `howto.ts`, `techniques.ts`, `features.ts`, `slugs.ts`, plus `index.ts` exporting a `Messages` object. Write `GLOSSARY.md` first and `REVIEW.md` last (see below).
4. While drafting, run `npx tsx scripts/check-content.ts <code>`; it loads the folder straight from disk.
5. Register it: import it in [src/i18n/index.ts](src/i18n/index.ts) and add it to `catalogue`, then set `status: 'review'` in the registry.
6. `npm run build`. The build runs the locale checks first and fails on any problem.

All text is in these per-language files, split by area: interface (`ui`), the game (`game`), game pages and general pages (`pages`), the rules (`howto`), strategy guides (`techniques`), lessons, hints, review and extra features (`features`), and URLs (`slugs`). Page titles and descriptions sit next to their page's copy. English is the source of truth for structure, and `Messages` is derived from it, so a missing key is also a TypeScript error.

### Glossary and review checklist

Each new language folder holds two Markdown files:

- `GLOSSARY.md` is written **before** translating. It records the game's name as players there search for it (a line `Game name: ...`; the check requires the home page to use it), and the local term for row, column, box, candidate, notes, hint and each of the ten solving techniques, using terms the local puzzle community already uses and keeping the English name, explained once, where none exists.
- `REVIEW.md` lists everything the translator was unsure about, most important first, so a native reviewer knows where to look first.

### Locale checks

`scripts/check-content.ts` runs in `prebuild` and fails the build when any language has: missing or extra keys (lists included), untranslated English, placeholders that differ from English, plural blocks missing a form the language needs (Polish needs `one`, `few`, `many`, `other`), game-page text outside the length range for its script (words, or characters for CJK and Thai), titles or descriptions out of range or duplicated, invalid or still-English slugs, or a missing glossary or review file. Japanese must always say ナンプレ.

### Numbers, dates, plurals and fonts

- Plurals use ICU syntax inside a message, `{count, plural, one {# day} other {# days}}`, resolved with `Intl.PluralRules`. Dates, numbers, lists and durations always go through `Intl` ([src/i18n/intl.ts](src/i18n/intl.ts)) with Western digits forced, so the board and the text show 1-9 in every language.
- Right-to-left languages (ar, he) mirror automatically because the CSS uses logical properties. The board, the number pad, digits, the timer and time axes stay left to right. The language-specific font stacks are system fonts per script; nothing is downloaded.
- Text can grow 40% without breaking buttons, and CJK, Korean and Thai have their own line-breaking rules. `npx tsx scripts/check-layout.ts [locale ...]` stress-tests every kind of page at 360px (plain, 40% longer text, longer compound words, right-to-left, unbroken Thai-style text) against a running preview.

## Project layout

```
src/engine/       solver, generator, human solver, rater, teaching hints, drills, small boards, daily selection (+ tests)
src/game/         Preact islands: game, trainer, review, play/import, kids, widget builder, solver and printable tools
src/photo/        in-browser photo reader (loaded only on demand)
src/i18n/         per-language copy (en is the source of truth) and helpers
src/pages/        Astro routes under [...locale]/, plus 404 and robots.txt
src/data/         language-independent diagram data for the guides
scripts/          puzzle, drill and kids generation, service worker build, asset rendering, content, SEO and size checks
public/puzzles/   generated puzzle chunks (with each puzzle's hardest technique)
public/drills/    technique drill positions
public/kids/      4x4 and 6x6 puzzles
```

## Deploying (Vercel)

1. Push the repository to GitHub or GitLab and import it in Vercel (Add New → Project).
2. Build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`, Node.js 22.
3. Deploy. Add your custom domain under Domains and make **`sudokutoki.com` the primary domain** (set `www.sudokutoki.com` to redirect to it), so it matches `SITE_URL` in `src/config.ts`. Canonical URLs, sitemaps, hreflang and `ads.txt` all assume the apex domain.
4. Add the daily deploy hook described above.

[vercel.json](vercel.json) sets long-lived caching for hashed assets, `no-cache` for `sw.js`, and a few security headers. The 404 page is a single multilingual `404.html` that shows the language matching the URL.

You can also deploy from the command line: `npm run build && npx vercel deploy --prebuilt --prod` (or `npx vercel --prod`).

## Privacy and ads

Progress is kept in `localStorage` only, and every access is wrapped in `try/catch`, so the game still works (without saving) when storage is blocked. There are no accounts.

The site uses Google Tag Manager (`GTM_ID`) and Google AdSense (`ADSENSE_CLIENT`), both set in [src/config.ts](src/config.ts) and both skipped when set to `''`. The Privacy Policy, Terms, Disclaimer and Contact pages describe this, are linked from every footer, and exist in every live language. Keep them in step with the code.

- **Where ads load:** the AdSense script is added by [Base.astro](src/layouts/Base.astro) on indexable content pages only. It is never loaded on noindex pages, the 404 page, the embeddable widget or the child-directed Kids page (which also skips Tag Manager).
- **Consent:** Base.astro sets Google Consent Mode defaults (denied in the EEA, UK and Switzerland) before any Google tag loads. Turn on the GDPR message in AdSense → Privacy & messaging so visitors there are asked.
- **Ad units:** `ADSENSE_SLOTS` in `src/config.ts` holds the ad unit IDs. An empty ID renders nothing, so there are no blank boxes before approval. Paste the IDs after approval and the reserved, fixed-size containers appear without shifting the layout.
- **ads.txt:** [public/ads.txt](public/ads.txt) must match `ADSENSE_CLIENT`; `npm run build` checks it, along with where the script is and is not loaded.
