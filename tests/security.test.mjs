// Guards around configuration and what gets published: no credentials in the repository, no privileged key in the
// site, Supabase code kept off the public pages, and locked-down account pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { makeSite, parseEnv, readConfig } from '../scripts/make-site.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const ACCOUNT_PAGES = ['sign-in.html', 'sign-up.html', 'forgot-password.html', 'reset-password.html', 'account.html'];
const jwt = (role) => `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify({ role })).toString('base64url')}.c2ln`;
const OK = { SUPABASE_URL: 'https://abc.supabase.co', SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc123' };

test('the committed config is empty', async () => {
  const { default: config } = await import('../assets/js/config.js');
  assert.deepEqual(config, { supabaseUrl: '', supabaseKey: '' });
});

test('.env.example names both variables and holds no values; .env is ignored by git', () => {
  assert.deepEqual(parseEnv(read('.env.example')), { SUPABASE_URL: '', SUPABASE_PUBLISHABLE_KEY: '' });
  const ignore = read('.gitignore').split(/\r?\n/);
  for (const line of ['.env', '.env.*', '!.env.example', 'dist/', 'node_modules/']) assert.ok(ignore.includes(line), line);
});

test('only publishable or legacy anon keys are accepted', () => {
  assert.equal(readConfig(OK).supabaseUrl, 'https://abc.supabase.co');
  assert.equal(readConfig({ ...OK, SUPABASE_PUBLISHABLE_KEY: jwt('anon') }).supabaseKey, jwt('anon'));
  assert.deepEqual(readConfig({}), { supabaseUrl: '', supabaseKey: '', origin: '' });
  for (const bad of ['sb_secret_abc123', jwt('service_role'), jwt('supabase_admin'), 'password', 'sb_publishable_a b']) {
    assert.throws(() => readConfig({ ...OK, SUPABASE_PUBLISHABLE_KEY: bad }), /never|publishable/i, bad);
  }
  for (const bad of ['http://abc.supabase.co', 'ftp://x', 'nonsense', 'https://u:p@abc.supabase.co', "https://abc.supabase.co/x'; "]) {
    assert.throws(() => readConfig({ ...OK, SUPABASE_URL: bad }), /SUPABASE_URL/, bad);
  }
  assert.throws(() => readConfig({ SUPABASE_URL: OK.SUPABASE_URL }), /both/);
});

test('the site build writes the config into the output only, and widens connect-src to that project only', () => {
  const out = mkdtempSync(path.join(tmpdir(), 'elk-site-'));
  try {
    makeSite(OK, out);
    assert.match(readFileSync(path.join(out, 'assets/js/config.js'), 'utf8'), /sb_publishable_abc123/);
    for (const f of ACCOUNT_PAGES) assert.match(readFileSync(path.join(out, f), 'utf8'), /connect-src 'self' https:\/\/abc\.supabase\.co;/, f);
    for (const f of ['.env', '.env.example', 'package.json', 'supabase', 'tests', 'node_modules']) assert.ok(!existsSync(path.join(out, f)), `${f} is not published`);
    assert.doesNotMatch(read('assets/js/config.js'), /abc123/);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test('no tracked file contains something shaped like a real Supabase credential', () => {
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n')
    .filter((f) => f && !/\.(woff2|ttf|png|jpg|ico|avif|webp)$/.test(f) && !f.startsWith('tests/') && existsSync(path.join(root, f)));
  assert.ok(files.length > 20);
  for (const f of files) {
    const text = read(f);
    assert.doesNotMatch(text, /sb_(secret|publishable)_[A-Za-z0-9_-]{16,}/, `${f}: API key`);
    assert.doesNotMatch(text, /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, `${f}: JWT`);
    assert.doesNotMatch(text, /https:\/\/[a-z]{20}\.supabase\.co/, `${f}: a real project URL`);
  }
});

test('Supabase code is loaded by the account pages only, never by the public pages or the fit check', () => {
  const main = read('assets/js/main.js');
  assert.doesNotMatch(main, /^import .*(lib\/supabase|auth\/)/m);
  assert.match(main, /import\('\.\/auth\/pages\.js'\)/);
  for (const f of ['assets/js/account-link.js', 'assets/js/fitcheck.js']) assert.doesNotMatch(read(f), /supabase\.js|auth\/service/, f);
  assert.doesNotMatch(read('assets/js/account-link.js'), /fetch\(/);
  for (const f of ['index.html', 'method.html', 'privacy.html', '404.html']) assert.doesNotMatch(read(f), /data-auth-page/, f);
});

test('account pages are locked down and safe before any script runs', () => {
  for (const f of ACCOUNT_PAGES) {
    const html = read(f);
    assert.match(html, /Content-Security-Policy" content="default-src 'self'; script-src 'self';/, f);
    assert.match(html, /<meta name="referrer" content="no-referrer">/, f);
    assert.match(html, /<meta name="robots" content="noindex">/, f);
    for (const form of html.match(/<form[^>]*>/g)) assert.match(form, /method="post"[^>]*hidden/, `${f}: forms are POST and hidden until scripted`);
    assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)/, `${f}: no inline script`);
    assert.doesNotMatch(read('sitemap.xml'), new RegExp(f), 'not in the sitemap');
  }
  assert.equal(readdirSync(root).filter((f) => f.endsWith('.html')).length, 9);
});

test('the committed client bundle matches the pinned package versions', () => {
  const { devDependencies } = JSON.parse(read('package.json'));
  const head = read('assets/js/lib/supabase.js').slice(0, 300);
  for (const name of ['@supabase/auth-js', '@supabase/postgrest-js']) {
    assert.match(devDependencies[name], /^\d+\.\d+\.\d+$/, 'pinned exactly');
    assert.ok(head.includes(`${name}@${devDependencies[name]}`), `${name}: run npm run bundle`);
  }
});
