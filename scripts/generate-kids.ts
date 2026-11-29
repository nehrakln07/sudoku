/** Pre-generates the kids' puzzles: public/kids/4x4.json and 6x6.json. Run with `npm run kids`. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRng } from '../src/engine/rng';
import { SMALL_SPECS, generateSmall, type SmallPuzzle } from '../src/engine/small';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'kids');
mkdirSync(out, { recursive: true });

export function generateKids(): void {
  for (const size of [4, 6] as const) {
    const rng = createRng(`kids:${size}`);
    const seen = new Set<string>();
    const puzzles: SmallPuzzle[] = [];
    // 4x4 boards: 7-8 clues of 16. 6x6 boards: 15-18 clues of 36.
    const floor = size === 4 ? 7 : 15;
    while (puzzles.length < 120) {
      const p = generateSmall(SMALL_SPECS[size], rng, floor + rng.int(size === 4 ? 2 : 4));
      if (seen.has(p.givens)) continue;
      seen.add(p.givens);
      puzzles.push(p);
    }
    writeFileSync(join(out, `${size}x${size}.json`), JSON.stringify(puzzles.map((p) => ({ g: p.givens, s: p.solution }))));
    console.log(`${size}x${size}: ${puzzles.length} puzzles`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) generateKids();
