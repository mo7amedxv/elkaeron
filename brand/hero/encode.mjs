// Encodes the rendered still into the files the page serves: assets/img/hero-{2400,1200}.{avif,webp}.
//   node brand/hero/encode.mjs hero.png
// The AVIF files are 10-bit with full-resolution colour (4:4:4). 8-bit or subsampled AVIF shows a cool tint and vertical
// streaks in the near-black of this image; 10-bit 4:4:4 does not. Given the render the shipped files came from, these
// settings reproduce them byte for byte (checked with the sharp version noted in brand/README.md).
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'assets', 'img');
const src = process.argv[2] || 'hero.png';
for (const width of [2400, 1200]) {
  const base = sharp(src).resize({ width, kernel: 'lanczos3' });
  const avif = await base.clone().avif({ quality: 80, bitdepth: 10, chromaSubsampling: '4:4:4', effort: 7 }).toFile(path.join(OUT, `hero-${width}.avif`));
  const webp = await base.clone().webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(path.join(OUT, `hero-${width}.webp`));
  console.log(`hero-${width}.avif ${avif.size} bytes, hero-${width}.webp ${webp.size} bytes`);
}
