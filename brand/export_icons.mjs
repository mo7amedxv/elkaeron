// Rasterises brand/sources/*.svg into assets/icons/*.png and favicon.ico. Needs sharp (dev only, never shipped):
//   npm i --no-save sharp && node brand/export_icons.mjs        (or SHARP_PATH=/path/to/sharp node brand/export_icons.mjs)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(import.meta.url)(process.env.SHARP_PATH || 'sharp');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, 'sources');
const OUT = path.join(HERE, '..', 'assets', 'icons');
const raster = (file, size) => sharp(path.join(SRC, file), { density: Math.max(72, Math.round(72 * (size * 4) / 100)) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const jobs = [['icon-180.svg', 180, 'apple-touch-icon.png'], ['icon-192.svg', 192, 'icon-192.png'], ['icon-512.svg', 512, 'icon-512.png'], ['icon-maskable.svg', 512, 'icon-maskable-512.png']];
for (const [src, size, out] of jobs) { fs.writeFileSync(path.join(OUT, out), await raster(src, size)); console.log('wrote', out, size); }

// favicon.ico: PNG-compressed frames at 16, 32 and 48 px
const frames = await Promise.all([16, 32, 48].map(async (s) => [s, await raster('icon-small.svg', s)]));
const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(frames.length, 4);
let offset = 6 + 16 * frames.length; const dir = [];
for (const [s, png] of frames) { const e = Buffer.alloc(16); e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12); dir.push(e); offset += png.length; }
fs.writeFileSync(path.join(OUT, 'favicon.ico'), Buffer.concat([head, ...dir, ...frames.map(([, p]) => p)]));
console.log('wrote favicon.ico', frames.map(([s]) => s).join('/'));
