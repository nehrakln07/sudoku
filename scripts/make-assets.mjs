// Renders the PNG icons and the social image from SVG sources. Output is committed.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const icon = readFileSync(join(root, 'icons', 'icon.svg'));

for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  await sharp(icon, { density: 384 }).resize(size, size).png().toFile(join(root, 'icons', name));
}

// Maskable icon: full-bleed background with the artwork inside the safe zone.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#1f4fc2"/><g transform="translate(76.8 76.8) scale(0.7)">${readFileSync(join(root, 'icons', 'icon.svg'), 'utf8').replace(/<\/?svg[^>]*>/g, '').replace(/<rect width="512" height="512"[^>]*\/>/, '')}</g></svg>`;
await sharp(Buffer.from(maskable), { density: 384 }).resize(512, 512).png().toFile(join(root, 'icons', 'maskable-512.png'));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#13161e"/>
<rect x="760" y="75" width="380" height="380" rx="14" fill="#fff"/>
<g stroke="#c3c8d4" stroke-width="2"><path d="M823 75v380M887 75v380M1013 75v380M1077 75v380M760 138h380M760 202h380M760 328h380M760 391h380"/></g>
<g stroke="#1a1f2e" stroke-width="6"><path d="M886.7 75v380M1013.3 75v380M760 201.7h380M760 328.3h380"/></g>
<g fill="#1a1f2e" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="46" text-anchor="middle"><text x="791" y="122">5</text><text x="855" y="186">3</text><text x="950" y="250">7</text><text x="1045" y="313" fill="#1f4fc2">9</text><text x="918" y="377">1</text><text x="1108" y="440" fill="#1f4fc2">6</text></g>
<text x="80" y="280" fill="#eceff6" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="86">Sudoku Haven</text>
<text x="80" y="350" fill="#a6aec1" font-family="Arial,Helvetica,sans-serif" font-size="38">Free Sudoku · Easy to Expert</text>
<text x="80" y="410" fill="#a6aec1" font-family="Arial,Helvetica,sans-serif" font-size="38">English · 日本語 · Deutsch · Français</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(join(root, 'og.png'));
console.log('Assets written');
