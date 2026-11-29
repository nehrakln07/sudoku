/**
 * Generates the puzzle library: 2,000 puzzles per difficulty written to
 * public/puzzles/<difficulty>/NN.json in chunks of 100.
 *
 *   npm run puzzles             generate everything (deterministic)
 *   npm run puzzles:validate    re-check the files already on disk
 *
 * Work is split into fixed "shards" with their own seeds, so the output is the
 * same no matter how many CPU cores run it.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { chunkFileName } from '../src/engine/daily';
import { hasConflicts, parseGrid } from '../src/engine/grid';
import { ratePuzzle } from '../src/engine/rater';
import { countSolutions, solve } from '../src/engine/solver';
import {
  CHUNK_COUNT,
  CHUNK_SIZE,
  DIFFICULTIES,
  PUZZLES_PER_DIFFICULTY,
  puzzleId,
  type Difficulty,
  type Puzzle,
  type TechniqueId,
} from '../src/engine/types';
import { generateDrills } from './drills';
import { generateStats } from './technique-stats';
import { generateKids } from './generate-kids';
import type { ShardResult, ShardTask } from './generate-worker';

const SHARDS = 16;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'puzzles');

function validate(): boolean {
  let failures = 0;
  const fail = (msg: string) => {
    failures++;
    if (failures <= 25) console.error(`  ✗ ${msg}`);
  };
  for (const difficulty of DIFFICULTIES) {
    const seen = new Set<string>();
    let total = 0;
    for (let chunk = 0; chunk < CHUNK_COUNT; chunk++) {
      const file = join(outDir, difficulty, chunkFileName(chunk));
      if (!existsSync(file)) {
        fail(`missing ${difficulty}/${chunkFileName(chunk)}`);
        continue;
      }
      const puzzles = JSON.parse(readFileSync(file, 'utf8')) as Puzzle[];
      if (puzzles.length !== CHUNK_SIZE) fail(`${difficulty}/${chunkFileName(chunk)} has ${puzzles.length} puzzles`);
      puzzles.forEach((p, i) => {
        total++;
        const expectedId = puzzleId(difficulty, chunk * CHUNK_SIZE + i);
        if (p.id !== expectedId) return fail(`${p.id} should be ${expectedId}`);
        if (p.difficulty !== difficulty) return fail(`${p.id} has difficulty ${p.difficulty}`);
        if (seen.has(p.givens)) return fail(`${p.id} duplicates another puzzle`);
        seen.add(p.givens);
        if (!/^[0-9]{81}$/.test(p.givens) || !/^[1-9]{81}$/.test(p.solution)) return fail(`${p.id} has malformed strings`);
        const givens = parseGrid(p.givens);
        const solution = parseGrid(p.solution);
        if (hasConflicts(solution)) return fail(`${p.id} solution has conflicts`);
        for (let c = 0; c < 81; c++) if (givens[c] !== 0 && givens[c] !== solution[c]) return fail(`${p.id} givens disagree with solution`);
        if (countSolutions(givens, 2) !== 1) return fail(`${p.id} does not have exactly one solution`);
        const solved = solve(givens);
        if (!solved || solved.join('') !== p.solution) return fail(`${p.id} solver result differs from stored solution`);
        const rating = ratePuzzle(givens);
        if (rating.difficulty !== difficulty) fail(`${p.id} is rated ${rating.difficulty}`);
        if (!rating.solvedByLogic) fail(`${p.id} needs trial and error`);
        if (p.hardest !== rating.hardest) fail(`${p.id} is tagged ${p.hardest} but needs ${rating.hardest}`);
      });
    }
    console.log(`${difficulty}: ${total} puzzles checked`);
  }
  console.log(failures === 0 ? 'All puzzles valid.' : `${failures} problem(s) found.`);
  return failures === 0;
}

async function generateAll(): Promise<void> {
  const workerCount = Math.max(1, Math.min(availableParallelism(), SHARDS));
  const queue: ShardTask[] = [];
  const perShard = Math.ceil(PUZZLES_PER_DIFFICULTY / SHARDS);
  // Hard puzzles are the slowest to find, so queue them first.
  for (const difficulty of [...DIFFICULTIES].reverse()) {
    for (let shard = 0; shard < SHARDS; shard++) queue.push({ difficulty, shard, count: perShard });
  }

  const results = new Map<string, ShardResult>();
  const started = Date.now();
  const total = queue.length;

  await new Promise<void>((resolve, reject) => {
    let active = 0;
    const spawn = () => {
      const worker = new Worker(new URL('./generate-worker.ts', import.meta.url));
      active++;
      const next = () => {
        const task = queue.shift();
        if (task) worker.postMessage(task);
        else void worker.terminate().then(() => { if (--active === 0) resolve(); });
      };
      worker.on('message', (r: ShardResult) => {
        results.set(`${r.difficulty}:${r.shard}`, r);
        const done = results.size;
        console.log(`[${done}/${total}] ${r.difficulty} shard ${r.shard} (${(r.ms / 1000).toFixed(1)}s, ${((Date.now() - started) / 1000).toFixed(0)}s elapsed)`);
        next();
      });
      worker.on('error', reject);
      next();
    };
    for (let i = 0; i < workerCount; i++) spawn();
  });

  for (const difficulty of DIFFICULTIES) {
    const seen = new Set<string>();
    const merged: Array<{ givens: string; solution: string; hardest: TechniqueId | null }> = [];
    for (let shard = 0; shard < SHARDS; shard++) {
      for (const p of results.get(`${difficulty}:${shard}`)!.puzzles) {
        if (seen.has(p.givens) || merged.length >= PUZZLES_PER_DIFFICULTY) continue;
        seen.add(p.givens);
        merged.push(p);
      }
    }
    if (merged.length < PUZZLES_PER_DIFFICULTY) {
      throw new Error(`${difficulty}: only ${merged.length} unique puzzles after merging shards`);
    }
    const dir = join(outDir, difficulty);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (let chunk = 0; chunk < CHUNK_COUNT; chunk++) {
      const puzzles: Puzzle[] = merged.slice(chunk * CHUNK_SIZE, (chunk + 1) * CHUNK_SIZE).map((p, i) => ({
        id: puzzleId(difficulty as Difficulty, chunk * CHUNK_SIZE + i),
        givens: p.givens,
        solution: p.solution,
        difficulty,
        hardest: p.hardest,
      }));
      writeFileSync(join(dir, chunkFileName(chunk)), JSON.stringify(puzzles));
    }
    console.log(`${difficulty}: wrote ${merged.length} puzzles in ${CHUNK_COUNT} chunks`);
  }
  console.log(`Done in ${((Date.now() - started) / 1000).toFixed(0)}s`);
}

if (process.argv.includes('--validate')) {
  process.exit(validate() ? 0 : 1);
} else {
  generateAll()
    .then(() => {
      if (!validate()) process.exit(1);
      generateDrills();
      generateKids();
      generateStats();
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
