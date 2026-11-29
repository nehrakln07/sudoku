// Prints gzipped JavaScript loaded on first visit for a list of built pages.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const pages = process.argv.slice(2);
const defaults = ['index.html', 'hard/index.html', 'daily/index.html', 'ja/index.html', 'solver/index.html', 'printable/index.html'];
let worst = 0;
for (const page of pages.length ? pages : defaults) {
  let html;
  try {
    html = readFileSync(join(dist, page), 'utf8');
  } catch {
    console.log(page.padEnd(28), 'not built');
    continue;
  }
  const queue = [...new Set([...html.matchAll(/(?:component-url|renderer-url|src)="(\/_astro\/[^"]+\.js)"/g)].map((m) => m[1]))];
  const seen = new Set();
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    const js = readFileSync(join(dist, file), 'utf8');
    // Only static imports load on first visit; dynamic import() chunks are lazy.
    for (const m of js.matchAll(/(?:from|import)\s*"\.\/([^"]+\.js)"/g)) queue.push(`/_astro/${m[1]}`);
  }
  let total = 0;
  for (const file of seen) total += gzipSync(readFileSync(join(dist, file)), { level: 9 }).length;
  worst = Math.max(worst, total);
  console.log(page.padEnd(28), `${(total / 1024).toFixed(1)} KB gzip`, `${seen.size} files`);
}
if (worst > 60 * 1024) {
  console.error('A page exceeds the 60 KB gzipped JavaScript budget.');
  process.exit(1);
}
