/**
 * "Last modified" dates for pages, taken from real file history.
 *
 * A page's date is the newest commit date among the files that make its text:
 * its view, its language's copy and the data it shows. A file with uncommitted
 * changes (or one git does not know) uses its file time instead, so a local
 * build never claims a page is older than the edit you just made. Without git
 * (a source download) every file falls back to its file time.
 *
 * Pages whose content changes with every build (the daily puzzle, the weekly
 * printable pack) use the build date, which is when their content really changes.
 *
 * Note: on a shallow clone (some CI systems fetch only the latest commit) git
 * can only report that one commit's date; fetch full history for exact dates.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { addDays, parseUtcDate, utcDateString } from '../engine/daily';
import { info } from '../i18n/registry';
import type { ViewKey } from '../routes';
import { buildDate } from './puzzles-build';

const root = process.cwd();
const cache = new Map<string, string>();
let dirty: Set<string> | null = null;

function git(args: string[]): string {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function dirtyFiles(): Set<string> {
  if (!dirty) {
    dirty = new Set(
      git(['status', '--porcelain'])
        .split('\n')
        .filter(Boolean)
        .map((line) => line.slice(3).replace(/^"|"$/g, '')),
    );
  }
  return dirty;
}

/** YYYY-MM-DD (UTC) of the last change to one file, relative to the project root. */
export function fileDate(file: string): string {
  const hit = cache.get(file);
  if (hit) return hit;
  const abs = join(root, file);
  let date = '';
  if (existsSync(abs)) {
    if (!dirtyFiles().has(file)) {
      const iso = git(['log', '-1', '--format=%cI', '--', file]);
      if (iso) date = utcDateString(new Date(iso));
    }
    if (!date) date = utcDateString(statSync(abs).mtime);
  }
  cache.set(file, date);
  return date;
}

const createdCache = new Map<string, string>();
/** YYYY-MM-DD (UTC) of the first commit that added a file; its file time when git has no record. */
export function fileCreated(file: string): string {
  const hit = createdCache.get(file);
  if (hit) return hit;
  const abs = join(root, file);
  let date = '';
  if (existsSync(abs)) {
    const lines = git(['log', '--diff-filter=A', '--format=%cI', '--', file]).split('\n').filter(Boolean);
    const first = lines.at(-1);
    if (first) date = utcDateString(new Date(first));
    if (!date) date = utcDateString(statSync(abs).birthtime);
  }
  createdCache.set(file, date);
  return date;
}

export const newest = (dates: string[]): string => dates.filter(Boolean).sort().at(-1) ?? buildDate();

const copyFiles = (locale: string, names: string[]) => names.map((n) => `src/i18n/${info(locale).prefix || 'en'}/${n}.ts`);
const SHARED: string[] = [];

/** The files each kind of page is made from, besides its language's copy. */
const SOURCES: Record<ViewKey, { files: string[]; copy: string[] }> = {
  Home: { files: ['src/views/Home.astro', 'src/components/GamePage.astro'], copy: ['pages', 'game'] },
  Level: { files: ['src/views/Level.astro', 'src/components/GamePage.astro'], copy: ['pages', 'game'] },
  Daily: { files: ['src/views/Daily.astro'], copy: ['pages'] },
  DailyArchive: { files: ['src/views/DailyArchive.astro'], copy: ['pages'] },
  HowToPlay: { files: ['src/views/HowToPlay.astro', 'src/data/diagrams.ts'], copy: ['howto', 'guides'] },
  StrategyIndex: { files: ['src/views/StrategyIndex.astro'], copy: ['pages', 'techniques', 'guides'] },
  Technique: {
    files: ['src/views/Technique.astro', 'src/data/diagrams.ts', 'src/data/technique-stats.json', 'src/data/techniqueGraph.ts'],
    copy: ['techniques', 'guides', 'features'],
  },
  Solver: { files: ['src/views/Solver.astro', 'src/game/SolverTool.tsx'], copy: ['pages', 'guides'] },
  PrintableIndex: { files: ['src/views/PrintableIndex.astro'], copy: ['pages', 'features'] },
  PrintPack: { files: ['src/views/PrintPack.astro'], copy: ['features'] },
  About: { files: ['src/views/About.astro', 'src/config.ts'], copy: ['pages', 'guides'] },
  Privacy: { files: ['src/views/Privacy.astro'], copy: ['pages', 'features', 'legal'] },
  Terms: { files: ['src/views/Terms.astro', 'src/config.ts'], copy: ['legal'] },
  Disclaimer: { files: ['src/views/Disclaimer.astro', 'src/config.ts'], copy: ['legal'] },
  Contact: { files: ['src/views/Contact.astro', 'src/config.ts'], copy: ['legal'] },
  Glossary: { files: ['src/views/Glossary.astro'], copy: ['guides'] },
  Levels: { files: ['src/views/Levels.astro', 'src/data/technique-stats.json'], copy: ['guides'] },
  LearnIndex: { files: ['src/views/LearnIndex.astro'], copy: ['features'] },
  Lesson: { files: ['src/views/Lesson.astro'], copy: ['features', 'techniques'] },
  PracticeIndex: { files: ['src/views/PracticeIndex.astro'], copy: ['features'] },
  Practice: { files: ['src/views/Practice.astro'], copy: ['features', 'techniques'] },
  Play: { files: ['src/views/Play.astro'], copy: ['features'] },
  Kids: { files: ['src/views/Kids.astro'], copy: ['features'] },
  Widget: { files: ['src/views/Widget.astro'], copy: ['features'] },
  Embed: { files: ['src/views/Embed.astro'], copy: ['features'] },
};

/** Monday of the week a date falls in: the printable packs rotate weekly. */
function weekStart(date: string): string {
  const day = parseUtcDate(date)!.getUTCDay();
  return addDays(date, -((day + 6) % 7));
}

/** The date a page's content last really changed, as YYYY-MM-DD. */
export function modifiedFor(locale: string, view: ViewKey): string {
  const today = buildDate();
  if (view === 'Daily') return today;
  if (view === 'PrintPack') return newest([weekStart(today), fileDate('src/views/PrintPack.astro')]);
  const { files, copy } = SOURCES[view];
  return newest([...[...SHARED, ...files].map(fileDate), ...copyFiles(locale, copy).map(fileDate)]);
}

/** The date a page's content was first published: the earliest first commit among its files. */
export function publishedFor(locale: string, view: ViewKey): string {
  const { files, copy } = SOURCES[view];
  const dates = [...files, ...copyFiles(locale, copy)].map(fileCreated).filter(Boolean).sort();
  return dates[0] ?? buildDate();
}
