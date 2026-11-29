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

// One share image per kind of page, so a shared link shows something that matches the page.
// They carry no sentences, only the site name and a picture, so the same file works in every language.
const frame = (art) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#13161e"/>
${art}
<text x="80" y="330" fill="#eceff6" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="92">Sudoku Haven</text>
<rect x="80" y="365" width="150" height="10" rx="5" fill="#1f4fc2"/>
</svg>`;
const board = (x, y, size, fills = {}, digits = {}) => {
  const cell = size / 9;
  let out = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="14" fill="#fff"/>`;
  for (const [key, color] of Object.entries(fills)) {
    const [r, c] = key.split(',').map(Number);
    out += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
  }
  out += `<g stroke="#c3c8d4" stroke-width="2">`;
  for (let i = 1; i < 9; i++) if (i % 3) out += `<path d="M${x + i * cell} ${y}v${size}M${x} ${y + i * cell}h${size}"/>`;
  out += `</g><g stroke="#1a1f2e" stroke-width="6">`;
  for (const i of [3, 6]) out += `<path d="M${x + i * cell} ${y}v${size}M${x} ${y + i * cell}h${size}"/>`;
  out += `</g><g fill="#1a1f2e" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${cell * 0.62}" text-anchor="middle">`;
  for (const [key, d] of Object.entries(digits)) {
    const [r, c] = key.split(',').map(Number);
    out += `<text x="${x + (c + 0.5) * cell}" y="${y + (r + 0.5) * cell + cell * 0.22}">${d}</text>`;
  }
  return out + '</g>';
};
const blue = '#c9d8fb';
const variants = {
  game: board(740, 95, 400, { '4,4': blue }, { '0,0': 5, '0,1': 3, '1,0': 6, '2,1': 9, '2,2': 8, '4,0': 8, '4,4': '', '8,8': 9, '6,6': 2, '7,3': 4, '3,7': 3, '5,5': 6 }),
  guide: board(740, 95, 400, { '1,1': blue, '1,7': blue, '6,1': blue, '6,7': blue }, { '1,1': 7, '1,7': 7, '6,1': 7, '6,7': 7, '3,4': 2, '4,4': 5 }) +
    `<path d="M${740 + 1.5 * 44.44} ${95 + 1.5 * 44.44}L${740 + 7.5 * 44.44} ${95 + 6.5 * 44.44}M${740 + 7.5 * 44.44} ${95 + 1.5 * 44.44}L${740 + 1.5 * 44.44} ${95 + 6.5 * 44.44}" stroke="#1f4fc2" stroke-width="6" stroke-linecap="round"/>`,
  tool: board(740, 95, 400, {}, { '0,0': 1, '0,4': 6, '1,2': 9, '2,6': 4, '3,1': 8, '4,5': 3, '5,8': 7, '6,3': 5, '7,7': 2, '8,4': 9 }) +
    `<g fill="#1f4fc2"><circle cx="760" cy="540" r="14"/><circle cx="810" cy="540" r="14" opacity="0.6"/><circle cx="860" cy="540" r="14" opacity="0.3"/></g>`,
  print: `<rect x="790" y="70" width="300" height="420" rx="10" fill="#fff"/>` +
    board(815, 100, 250, {}, { '1,1': 4, '2,5': 8, '4,3': 2, '6,6': 5, '7,2': 1 }) +
    `<g stroke="#c3c8d4" stroke-width="8" stroke-linecap="round"><path d="M815 400h250M815 430h250M815 460h160"/></g>`,
  kids: (() => {
    const cell = 90;
    const x = 760;
    const y = 120;
    let out = `<rect x="${x}" y="${y}" width="360" height="360" rx="14" fill="#fff"/>`;
    for (const [r, c, color] of [[0, 0, '#ffd9a8'], [1, 1, '#ffd9a8'], [2, 2, '#c9d8fb'], [3, 3, '#c9d8fb']]) out += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
    out += '<g stroke="#c3c8d4" stroke-width="3">';
    for (let i = 1; i < 4; i++) out += `<path d="M${x + i * cell} ${y}v360M${x} ${y + i * cell}h360"/>`;
    out += `</g><g stroke="#1a1f2e" stroke-width="8"><path d="M${x + 180} ${y}v360M${x} ${y + 180}h360"/></g><g fill="#1a1f2e" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="64" text-anchor="middle">`;
    for (const [r, c, d] of [[0, 0, 1], [0, 2, 3], [1, 1, 4], [2, 3, 2], [3, 0, 3], [3, 2, 1]]) out += `<text x="${x + (c + 0.5) * cell}" y="${y + (r + 0.5) * cell + 22}">${d}</text>`;
    return out + '</g>';
  })(),
};
for (const [name, art] of Object.entries(variants)) {
  await sharp(Buffer.from(frame(art))).png({ compressionLevel: 9 }).toFile(join(root, `og-${name}.png`));
}
console.log('Share images written');
