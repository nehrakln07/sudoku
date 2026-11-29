// Fails (exit 1) when any shipped puzzle would need trial and error. Runs before every build.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyDrills, verifyLibrary } from '../src/lib/verify-puzzles';

const started = Date.now();
const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const library = verifyLibrary(publicDir);
const drills = verifyDrills(publicDir);
const checked = library.checked;
const problems = [...library.problems, ...drills.problems];
if (problems.length > 0) {
  console.error(problems.slice(0, 20).join('\n'));
  console.error(`\n${problems.length} puzzle problem(s): the no-guessing guarantee is broken.`);
  process.exit(1);
}
console.log(`No-guessing guarantee holds for all ${checked} puzzles; ${drills.checked} drill positions verified (${((Date.now() - started) / 1000).toFixed(1)}s).`);
