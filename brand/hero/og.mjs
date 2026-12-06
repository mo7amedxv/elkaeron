// Composes assets/img/og-image.jpg (1200 x 630): the hero still, the logo and the headline. Text is set in the site's own fonts.
//   node brand/hero/og.mjs hero.png            (hero.png is the render from render.mjs; needs playwright and sharp, as there)
// The headline and the address are written below. Change them here if the site moves.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = path.resolve(process.argv[2] || 'hero.png');
const HEADLINE = 'Check the fit before you buy.';
const KICKER = 'PC compatibility check · early build';
const ADDRESS = 'mo7amedxv.github.io/elkaeron-v2';

const logo = fs.readFileSync(path.join(ROOT, 'assets/brand/elkaeron-logo-on-dark.svg'));
const css = `
@font-face{font-family:"Archivo";src:url(http://og.local/archivo.woff2) format("woff2");font-weight:300 600;font-stretch:100% 125%}
@font-face{font-family:"Martian Mono";src:url(http://og.local/martian.woff2) format("woff2");font-weight:300 600;font-stretch:87.5% 112.5%}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:#08090A;overflow:hidden;color:#F3F4F5;font-family:"Archivo",sans-serif}
.still{position:absolute;inset:0;background:url(http://og.local/hero.png) 100% 50%/auto 118% no-repeat}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#08090A 0%,rgba(8,9,10,.94) 36%,rgba(8,9,10,.35) 58%,rgba(8,9,10,0) 74%),linear-gradient(0deg,#08090A 0%,rgba(8,9,10,0) 22%)}
.logo{position:absolute;left:72px;top:64px;height:40px}
h1{position:absolute;left:72px;top:212px;width:620px;font-weight:300;font-stretch:125%;font-size:76px;line-height:.98;letter-spacing:-.032em}
.rule{position:absolute;left:72px;right:72px;bottom:86px;height:1px;background:#24272A}
.meta{position:absolute;left:72px;bottom:46px;font:500 17px "Martian Mono";font-stretch:100%;letter-spacing:.1em;text-transform:uppercase;color:#9CA0A6}
.url{position:absolute;right:72px;bottom:46px;font:500 17px "Martian Mono";font-stretch:100%;letter-spacing:.06em;color:#B6BABF}
`;
const html = `<!doctype html><meta charset=utf-8><style>${css}</style><div class=still></div><div class=fade></div>
<img class=logo src="data:image/svg+xml;base64,${logo.toString('base64')}"><h1>${HEADLINE}</h1><div class=rule></div>
<div class=meta>${KICKER}</div><div class=url>${ADDRESS}</div>`;
const files = {
  '/archivo.woff2': [path.join(ROOT, 'assets/fonts/archivo-latin-var.woff2'), 'font/woff2'],
  '/martian.woff2': [path.join(ROOT, 'assets/fonts/martian-mono-latin-var.woff2'), 'font/woff2'],
  '/hero.png': [src, 'image/png'],
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.route('http://og.local/**', (route) => {
  const pathname = new URL(route.request().url()).pathname;
  if (pathname === '/') return route.fulfill({ body: html, contentType: 'text/html' });
  const file = files[pathname];
  if (!file) return route.fulfill({ status: 404 });
  route.fulfill({ body: fs.readFileSync(file[0]), contentType: file[1] });
});
await page.goto('http://og.local/');
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const png = await page.screenshot({ type: 'png' });
await browser.close();
const out = path.join(ROOT, 'assets/img/og-image.jpg');
await sharp(png).jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(out);
console.log('og-image.jpg', (fs.statSync(out).size / 1024).toFixed(1) + ' KB');
