/**
 * Computes, from the shipped puzzle library, how many puzzles at each level use
 * each technique, and picks one real board per technique as a worked example.
 * Output: src/data/technique-stats.json (committed, injected into pages at build time).
 *
 *   npm run stats          regenerate the file
 *   npm run stats -- --check   fail if the file is out of date (runs in prebuild)
 *
 * "Uses" means the human-style solver, which always applies the simplest
 * technique that makes progress, applied it at least once on the way to the
 * solution. Nothing here is estimated: every number is counted.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chunkFileName } from '../src/engine/daily';
import { parseGrid } from '../src/engine/grid';
import { findNextStep, hardestTechnique } from '../src/engine/human';
import { applyStep, createState, isComplete, isContradiction, type Step } from '../src/engine/state';
import type { LevelCount, TechniqueStats, WorkedExample } from '../src/data/statsTypes';
import { CHUNK_COUNT, DIFFICULTIES, TECHNIQUE_ORDER, type Difficulty, type Puzzle, type TechniqueId } from '../src/engine/types';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'src', 'data', 'technique-stats.json');

export type { LevelCount, TechniqueStats, WorkedExample };

function walk(dir: string): string[] {
  return readdirSync(dir).sort().flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });
}

/** Hash of everything the numbers depend on: the puzzle files and the solver code. */
export function fingerprint(): string {
  const h = createHash('sha1');
  const files = [...walk(join(root, 'public', 'puzzles')), ...walk(join(root, 'src', 'engine')).filter((f) => /\.ts$/.test(f) && !f.includes('__tests__'))];
  for (const f of files) h.update(f.slice(root.length)).update(readFileSync(f));
  return h.digest('hex').slice(0, 16);
}

function loadPuzzles(): Puzzle[] {
  const out: Puzzle[] = [];
  for (const d of DIFFICULTIES) {
    for (let c = 0; c < CHUNK_COUNT; c++) out.push(...(JSON.parse(readFileSync(join(root, 'public', 'puzzles', d, chunkFileName(c)), 'utf8')) as Puzzle[]));
  }
  return out;
}

function compute(): TechniqueStats {
  const puzzles = loadPuzzles();
  const blank = () => Object.fromEntries(DIFFICULTIES.map((d) => [d, { usedIn: 0, hardestIn: 0 }])) as Record<Difficulty, LevelCount>;
  const techniques = Object.fromEntries(TECHNIQUE_ORDER.map((t) => [t, { byLevel: blank(), usedTotal: 0 }])) as TechniqueStats['techniques'];
  const perLevel = Object.fromEntries(DIFFICULTIES.map((d) => [d, 0])) as Record<Difficulty, number>;
  const best = new Map<TechniqueId, { score: number; example: WorkedExample }>();
  let solved = 0;
  const givens = Object.fromEntries(DIFFICULTIES.map((d) => [d, { min: 81, max: 0 }])) as TechniqueStats['givens'];

  for (const p of puzzles) {
    perLevel[p.difficulty]++;
    const clues = p.givens.replace(/0/g, '').length;
    givens[p.difficulty].min = Math.min(givens[p.difficulty].min, clues);
    givens[p.difficulty].max = Math.max(givens[p.difficulty].max, clues);
    const state = createState(parseGrid(p.givens));
    const used = new Set<TechniqueId>();
    const steps: Step[] = [];
    for (let guard = 0; guard < 700 && !isComplete(state) && !isContradiction(state); guard++) {
      const step = findNextStep(state);
      if (!step) break;
      // Candidate worked examples: small, readable steps from the first puzzles of each level.
      if (!used.has(step.technique) || step.technique !== 'naked-single') {
        const size = step.eliminations.length + step.placements.length;
        const empties = state.cells.reduce((n, v) => n + (v === 0 ? 1 : 0), 0);
        // Prefer few eliminations, then a position that is not too empty (fewer distracting cells).
        const score = Math.abs(size - (step.placements.length ? 1 : 3)) * 100 + empties;
        const idx = Number(p.id.split('-')[1]);
        if (idx < 400 && (!best.has(step.technique) || score < best.get(step.technique)!.score)) {
          const involved = new Set<number>([...step.cells, ...step.eliminations.map((e) => e.cell), ...step.placements.map((x) => x.cell)]);
          const cand: Record<number, number> = {};
          for (const c of involved) cand[c] = state.cand[c];
          best.set(step.technique, {
            score,
            example: {
              puzzleId: p.id,
              board: Array.from(state.cells).join(''),
              cand,
              step: { placements: step.placements, eliminations: step.eliminations, cells: step.cells, digits: step.digits, ...(step.unit !== undefined ? { unit: step.unit } : {}) },
            },
          });
        }
      }
      used.add(step.technique);
      steps.push(step);
      applyStep(state, step);
    }
    if (isComplete(state) && !isContradiction(state)) solved++;
    for (const t of used) {
      techniques[t].byLevel[p.difficulty].usedIn++;
      techniques[t].usedTotal++;
    }
    const hardest = hardestTechnique(steps);
    if (hardest) techniques[hardest].byLevel[p.difficulty].hardestIn++;
  }

  const examples = {} as TechniqueStats['examples'];
  for (const t of TECHNIQUE_ORDER) {
    const b = best.get(t);
    if (!b) throw new Error(`no worked example found for ${t}`);
    examples[t] = b.example;
  }
  return { generatedFrom: { puzzles: puzzles.length, perLevel }, fingerprint: fingerprint(), solvedByLogic: solved, givens, techniques, examples };
}

/** Computes the statistics from the puzzle files on disk and writes src/data/technique-stats.json. */
export function generateStats(): TechniqueStats {
  const started = Date.now();
  const stats = compute();
  writeFileSync(OUT, JSON.stringify(stats, null, 1) + '\n');
  console.log(`Wrote ${OUT.slice(root.length + 1)} for ${stats.generatedFrom.puzzles} puzzles in ${((Date.now() - started) / 1000).toFixed(1)}s; ${stats.solvedByLogic} solved by logic alone.`);
  return stats;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (process.argv.includes('--check')) {
    const current = existsSync(OUT) ? (JSON.parse(readFileSync(OUT, 'utf8')) as TechniqueStats) : null;
    if (!current || current.fingerprint !== fingerprint()) {
      console.error('src/data/technique-stats.json is missing or out of date with the puzzles or solver. Run: npm run stats');
      process.exit(1);
    }
    console.log(`Technique statistics are current (${current.generatedFrom.puzzles} puzzles).`);
  } else {
    const stats = generateStats();
    for (const t of TECHNIQUE_ORDER) console.log(t.padEnd(20), DIFFICULTIES.map((d) => `${d}:${stats.techniques[t].byLevel[d].usedIn}`).join(' '), `total ${stats.techniques[t].usedTotal}`);
  }
}
