// Assembles the publishable site in dist/: the committed static files, plus assets/js/config.js written from
// SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (environment first, then .env). With neither set, accounts stay off.
//   npm run site && python3 -m http.server 4173 -d dist
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function parseEnv(text) {
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
  }
  return out;
}

const jwtRole = (key) => {
  try { return JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString('utf8')).role; } catch { return undefined; }
};

/* Returns { supabaseUrl, supabaseKey, origin }. Throws rather than publish a key that bypasses row level security. */
export function readConfig(env) {
  const url = (env.SUPABASE_URL ?? '').trim();
  const key = (env.SUPABASE_PUBLISHABLE_KEY ?? '').trim();
  if (!url && !key) return { supabaseUrl: '', supabaseKey: '', origin: '' };
  if (!url || !key) throw new Error('Set both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY, or neither.');
  let u;
  try { u = new URL(url); } catch { throw new Error('SUPABASE_URL is not a URL.'); }
  const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
  if (u.protocol !== 'https:' && !(local && u.protocol === 'http:')) throw new Error('SUPABASE_URL must use https.');
  if (u.username || u.password || (u.pathname !== '/' && u.pathname !== '') || u.search || u.hash) throw new Error('SUPABASE_URL must be only the project origin.');
  /* An allow-list: a publishable key, or a legacy anon key. Everything else is refused. */
  if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key) && !(/^[\w-]+\.[\w-]+\.[\w-]+$/.test(key) && jwtRole(key) === 'anon')) {
    throw new Error('SUPABASE_PUBLISHABLE_KEY is not a publishable (or legacy anon) key. Never use a secret or service_role key.');
  }
  return { supabaseUrl: u.origin, supabaseKey: key, origin: u.origin };
}

export function makeSite(env, outDir = path.join(root, 'dist')) {
  const config = readConfig(env);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  for (const f of ['manifest.webmanifest', 'sitemap.xml', '.nojekyll']) cpSync(path.join(root, f), path.join(outDir, f));
  cpSync(path.join(root, 'assets'), path.join(outDir, 'assets'), { recursive: true });
  for (const f of readdirSync(root).filter((n) => n.endsWith('.html'))) {
    let html = readFileSync(path.join(root, f), 'utf8');
    // account pages may connect to this site and to the configured project, nowhere else
    if (config.origin) html = html.replace("connect-src 'self'", `connect-src 'self' ${config.origin}`);
    writeFileSync(path.join(outDir, f), html);
  }
  const { supabaseUrl, supabaseKey } = config;
  writeFileSync(path.join(outDir, 'assets/js/config.js'),
    `/* Written by scripts/make-site.mjs. */\nexport default ${JSON.stringify({ supabaseUrl, supabaseKey })};\n`);
  return config;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = path.join(root, '.env');
  const fromFile = existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {};
  const fromEnv = Object.fromEntries(Object.entries(process.env).filter(([, v]) => v));
  try {
    const config = makeSite({ ...fromFile, ...fromEnv });
    console.log(config.origin ? `dist/ written. Accounts: on (${config.origin}).` : 'dist/ written. Accounts: off (no Supabase settings).');
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
