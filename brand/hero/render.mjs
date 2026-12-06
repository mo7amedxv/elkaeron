// Renders the hero still: a CPU hovering over its socket, lit in monochrome. It is a procedural three.js scene (hero.mjs),
// drawn offline. There is no photograph and no vendor model in it, so the picture carries no third-party rights.
//
//   npm i --no-save three@0.187.0 playwright sharp && npx playwright install chromium     (from the repository root)
//   node brand/hero/render.mjs hero.png "$(cat brand/hero/hero.json)"
//   node brand/hero/encode.mjs hero.png                                                  (writes assets/img/hero-*)
//
// The scene needs WebGL2. On a machine without a GPU the flags below select the software rasteriser, which takes
// about 40 s for 2400 x 1350 at 1.5x supersampling. hero.json holds the options of the shipped image.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MODULES = path.join(HERE, '..', '..', 'node_modules');
const [, , out = 'hero.png', json = '{}'] = process.argv;
const opt = JSON.parse(json);
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log('[page]', m.type(), m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 400)));

// the scene's files and three.js are served from memory under a fake origin, so nothing touches the network
await page.route('http://assets.local/**', (route) => {
  const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
  const file = pathname.startsWith('/hero/') ? path.join(HERE, pathname.slice(6)) : pathname === '/scene.html' ? path.join(HERE, 'scene.html') : path.join(MODULES, pathname);
  if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: 'not found: ' + file });
  route.fulfill({ body: fs.readFileSync(file), contentType: TYPES[path.extname(file)] || 'application/octet-stream' });
});
await page.goto('http://assets.local/scene.html');
await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });

const W = opt.w || 960, H = opt.h || 600, ss = opt.ss || 1;
const started = Date.now();
const result = await page.evaluate((o) => window.__render(o), { ...opt, w: W * ss, h: H * ss });
const png = Buffer.from(result.url.split(',')[1], 'base64');
await (ss > 1 ? sharp(png).resize(W, H, { kernel: 'lanczos3' }) : sharp(png)).png().toFile(out);
console.log(`rendered ${out} (${W} x ${H}, ${ss}x supersampling) in ${Date.now() - started} ms`);
await browser.close();
