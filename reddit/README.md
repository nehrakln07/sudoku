# Sudoku Toki for Reddit

Play free Sudoku without leaving Reddit. Sudoku Toki adds an interactive post to a subreddit with:

- **A daily puzzle** that is the same for everyone (changes at 00:00 UTC), with a leaderboard of the day's fastest solvers.
- **Practice games** in four levels: Easy, Medium, Hard and Expert. Every puzzle has exactly one solution.
- Pencil-mark notes, undo/redo, erase, hints (practice only), mistake highlighting, a timer, and keyboard or touch input.
- A link to the full game at [sudokutoki.com](https://www.sudokutoki.com/).

The post opens on a small launch screen. **Play Sudoku** opens the game in Reddit's expanded view.

**Privacy.** The app stores only your Reddit username and your daily solve time (in the subreddit's app storage) to show the leaderboard. It makes no outside network requests and uses no cookies or local storage.

**For moderators.** After installing, open the subreddit menu and choose **Create a Sudoku Toki post** (a first post is also created on install). The app needs no settings.

---

# Developer guide

This folder is a self-contained [Devvit Web](https://developers.reddit.com/docs/capabilities/devvit-web/devvit_web_overview) app inside the Sudoku Toki website repository. It reuses the website's engine and game code by importing it from `../src`, and it has its own `package.json`, so the website's dependencies, build and deployment are untouched.

## Architecture

```
reddit/
  devvit.json            Devvit config: inline splash + expanded game entrypoints, server, Redis, menu, install trigger
  src/client/            Webviews (Preact). splash.tsx = inline post, game.tsx = expanded game
  src/server/            Hono server (built to CommonJS): /api/* for the client, /internal/* for Reddit
  src/shared/api.ts      Request/response types shared by client and server
  tests/                 Vitest tests (server logic, routes, components, config)
  scripts/browser-check.mjs   Real-Chrome smoke test of the built webviews
```

Reused from the website (imported, not copied):

| Website file | Used for |
| --- | --- |
| `src/engine/*` | Puzzle types, solver, `dailyChoice` (deterministic daily puzzle), grid helpers, teaching hints |
| `src/game/state.ts` | The pure game reducer: notes, undo/redo, mistakes, hints, given cells, win detection |
| `src/game/Board.tsx`, `NumberPad.tsx`, `Icons.tsx` | The board, number pad and icons |
| `src/styles/{tokens,base,board}.css` | Branding, colours (light and dark) and layout |
| `src/i18n/en/game.ts` | English labels and accessible names |
| `public/puzzles/**` | The pre-generated puzzle library (2,000 puzzles per level), bundled into the server |

Only the browser-coupled parts are new: the game screen, timer, menu and completion screen, and all server code. The site's `localStorage`, `fetch('/puzzles/...')` and settings code are not used.

### How it works

- **Inline vs expanded.** `devvit.json` makes `splash.html` the inline `default` entrypoint and `game.html` the expanded `game` entrypoint. Reddit does not allow scrolling inside inline posts, so the inline view is a fixed launch screen and `requestExpandedMode` opens the game.
- **Puzzles.** Nothing is generated at request time. The server picks from the bundled library: random for practice, `dailyChoice(utcDate)` for the daily puzzle.
- **Daily leaderboard (Redis).** When a signed-in player first loads today's puzzle, the server stores the time (`SET NX`, so reloading cannot reset it). On completion the client sends only the solved grid. The server checks it against the stored solution and computes the time itself (`now - start`). It rejects grids that are wrong, times faster than 0.4 s per empty cell, repeat submissions, and logged-out players. The client's own clock is never trusted for ranking.
- **Logged-out players** can play everything. Their daily result is not ranked, and a log-in button is offered on the menu and completion screens.

## Requirements

- **Node.js 24.18 or newer** (Devvit requirement). The website now requires the same version. With nvm: `nvm install 24 && nvm use 24`.
- A Reddit account connected to [developers.reddit.com](https://developers.reddit.com/).
- For the browser smoke test only: Google Chrome, and `npm install` run once in the repo root (it provides `playwright-core`).

No environment variables or secrets are needed. The app uses no HTTP fetch permission and no Devvit settings.

## Commands

Run these in `reddit/` on Node 24:

| Command | What it does |
| --- | --- |
| `npm install` | Installs dependencies (uses `package-lock.json`) |
| `npm run test:types` | Type-checks client, server and tests |
| `npm test` | Unit and component tests (Vitest) |
| `npm run build` | Builds `dist/client` and `dist/server/index.cjs` |
| `npm run check:browser` | Plays full games in real Chrome against the built webviews, at 320, 360 and 1280 px, with a mock API |
| `npm run login` | `devvit login` |
| `npm run dev` | `devvit playtest`: installs the app in a test subreddit and rebuilds on every save |
| `npm run deploy` | Type-check, test, then `devvit upload` (a private version) |
| `npm run launch` | `deploy`, then `devvit publish` (submits for review) |

## First-time setup on Reddit (needs your account)

1. `cd reddit && nvm use 24 && npm install`
2. `npx devvit login`. This opens a browser to authorise the CLI.
3. Register the app: run `npx devvit init` inside `reddit/` and follow the browser flow, using the app name **sudokutoki** (3–20 chars, lowercase letters, numbers, hyphens; it becomes the app's URL slug and cannot be changed later). If the name is taken, pick another and update `name` in `devvit.json`. **After this step run `git diff`** to confirm the command did not overwrite `devvit.json`; this was not run in development.

## Playtest in a test subreddit

1. `npm run dev`. If you have no test subreddit, Devvit creates `r/sudokutoki_dev` for you. To use your own, run `npx devvit playtest r/YOUR_TEST_SUBREDDIT` (it must have fewer than 200 members and you must moderate it).
2. The terminal prints a playtest URL such as `https://www.reddit.com/r/<subreddit>/?playtest=sudokutoki`. Open it and refresh after each rebuild.
3. **Create a test post.** Installing the app creates one post. To make another, open the subreddit menu (the three dots or mod tools), choose **Create a Sudoku Toki post**, then open the post and tap **Play Sudoku**.
4. Test as a moderator, as a regular user, and logged out (open the post in a private window), on desktop web and in the Reddit mobile app.
5. `npx devvit logs r/<subreddit>` streams server logs.

## Publish

1. Make sure `npm run test:types`, `npm test` and `npm run build` pass.
2. Reddit expects a dedicated, non-test subreddit for a game (for example `r/SudokuToki`) and posts to show reviewers. Cross-posting to r/Devvit (Feedback Friday flair) and r/GamesOnReddit is recommended before launch.
3. `npm run launch` (or `npx devvit publish --bump patch`). This uploads a new version with the source and `README.md` for review. Add `--public` only if you want it listed in the public Apps Directory; for a single game the default (unlisted) is recommended.
4. Track review in the Developer Portal. Reviews usually take 1–2 business days and pause during some holidays. You get an email when it is approved.
5. **Installing.** Apps must be approved before they can be installed in subreddits with more than 200 members. A moderator with full ("Everything") permissions installs an unlisted app from its details page (or you run `npx devvit install r/<subreddit>` for a subreddit you moderate). Unlisted apps cannot be installed by arbitrary communities. To let specific communities install it, ask about "Public Limited" mode on r/Devvit modmail, or publish with `--public`.

## Known limitations

- **The leaderboard is not cheat-proof.** The client needs the solution for mistake highlighting, so a determined player can read it and solve instantly. The server mitigates this by timing the attempt itself, rejecting impossible times and refusing repeat submissions, but it cannot stop someone solving slowly with a solver. Hints are disabled in the daily puzzle for the same reason.
- **A refresh loses the board.** In-progress games are not saved. For the daily puzzle the server's clock keeps running, so reloading costs time but never resets it.
- **The daily clock cannot be paused.** It counts from the first time you opened that day's puzzle.
- **One board per subreddit installation.** Redis storage is per installation, so each subreddit has its own leaderboard.
- **English only.** The website has 11 languages; the Reddit version uses the English labels.
- **Mistakes are checked against the solution**, not just row/column/box duplicates, so a digit that does not conflict yet but is wrong is also highlighted.
- Devvit Web limits apply: no external requests from the client, 30 s request limit, no inline scrolling. The inline post is a fixed launch screen by design.
- Not verified without a Reddit account: how the post renders in the Reddit app and on reddit.com, `devvit init`/`playtest`/`publish` themselves, and Redis behaviour. Automated tests use an in-memory Redis stand-in.
- `npm audit` reports advisories in Devvit's own dependency tree. They are in packages pinned by `devvit`/`@devvit/*` and are not fixable here; update with `npx devvit update app` when Reddit releases a new version.

## Files

Created (all under `reddit/`): `devvit.json`, `package.json`, `package-lock.json`, `vite.config.ts`, `vitest.config.ts`, `tsconfig.json`, `tools/tsconfig.{base,client,server}.json`, `.gitignore`, `README.md`, `src/shared/api.ts`, `src/server/{index.ts,core/{library,leaderboard,grid,post}.ts,routes/{api,menu,triggers}.ts}`, `src/client/{splash.html,game.html,splash.tsx,game.tsx,App.tsx,Play.tsx,Menu.tsx,WinScreen.tsx,Leaderboard.tsx,Timer.tsx,api.ts,clock.ts,format.ts,keymap.ts,labels.ts,styles.css}`, `tests/**`, `scripts/browser-check.mjs`.

The website itself was not modified.
