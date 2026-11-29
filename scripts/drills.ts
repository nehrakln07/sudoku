/**
 * Extracts technique drill positions from the generated puzzle library:
 * public/drills/<technique>.json, 60 positions each.
 *
 *   npm run drills        (also runs at the end of npm run puzzles)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chunkFileName } from '../src/engine/daily';
import { extractDrills } from '../src/engine/drill';
import { createRng } from '../src/engine/rng';
import { CHUNK_COUNT, DIFFICULTIES, TECHNIQUE_ORDER, type Puzzle } from '../src/engine/types';

export const DRILLS_PER_TECHNIQUE = 120;
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

export function generateDrills(): void {
  const puzzles: Puzzle[] = [];
  for (const difficulty of DIFFICULTIES) {
    for (let chunk = 0; chunk < CHUNK_COUNT; chunk++) {
      puzzles.push(...(JSON.parse(readFileSync(join(root, 'puzzles', difficulty, chunkFileName(chunk)), 'utf8')) as Puzzle[]));
    }
  }
  mkdirSync(join(root, 'drills'), { recursive: true });
  for (const technique of TECHNIQUE_ORDER) {
    // Singles come from the whole library; harder techniques only exist in harder puzzles.
    const drills = extractDrills(puzzles, technique, DRILLS_PER_TECHNIQUE, createRng(`drills:${technique}`));
    if (drills.length < 60) throw new Error(`${technique}: only ${drills.length} positions found`);
    writeFileSync(join(root, 'drills', `${technique}.json`), JSON.stringify(drills));
    console.log(`${technique}: ${drills.length} positions`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) generateDrills();
