// Access control, tested against a real PostgreSQL server: the migrations in supabase/migrations are applied to a
// throwaway cluster that imitates Supabase's roles and auth schema (tests/db/supabase-stub.sql).
// Needs the PostgreSQL server binaries (initdb, pg_ctl, psql). Without them these tests are skipped,
// unless REQUIRE_DB_TESTS=1 (set in CI), in which case they fail.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function findBin() {
  const candidates = [process.env.PG_BIN];
  if (existsSync('/usr/lib/postgresql')) {
    for (const v of readdirSync('/usr/lib/postgresql').sort((a, b) => b - a)) candidates.push(`/usr/lib/postgresql/${v}/bin`);
  }
  candidates.push(...(process.env.PATH ?? '').split(path.delimiter));
  return candidates.find((d) => d && existsSync(path.join(d, 'initdb')) && existsSync(path.join(d, 'pg_ctl')));
}
const bin = process.platform === 'win32' ? undefined : findBin();
const skip = !bin && process.env.REQUIRE_DB_TESTS !== '1' ? 'PostgreSQL server binaries not found' : false;

// initdb refuses to run as root, so drop to the postgres user when the tests do.
const asRoot = process.getuid?.() === 0;
const cmd = (name, args) => (asRoot ? ['runuser', ['-u', 'postgres', '--', path.join(bin, name), ...args]] : [path.join(bin, name), args]);
let dir;

function psql(sql) {
  const [file, args] = cmd('psql', ['-X', '-q', '-A', '-t', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose', '-h', dir, '-U', 'postgres', '-d', 'postgres', '-f', '-']);
  const r = spawnSync(file, args, { input: sql, encoding: 'utf8' });
  return { ok: r.status === 0, out: (r.stdout ?? '').trim(), err: r.stderr ?? '' };
}
const must = (sql) => { const r = psql(sql); assert.ok(r.ok, r.err); return r.out; };

const ALICE = '11111111-1111-4111-8111-111111111111';
const BOB = '22222222-2222-4222-8222-222222222222';
const as = (role, sub, sql) => `set role ${role}; select set_config('request.jwt.claim.sub', '${sub}', false) \\g /dev/null\n${sql}`;
const alice = (sql) => as('authenticated', ALICE, sql);
const anon = (sql) => as('anon', '', sql);
const denied = (sql, code = '42501') => {
  const r = psql(sql);
  assert.ok(!r.ok, `expected a refusal, got: ${r.out}`);
  assert.match(r.err, new RegExp(`ERROR:\\s+${code}`), r.err);
};

before(() => {
  if (skip) return;
  assert.ok(bin, 'REQUIRE_DB_TESTS=1 but PostgreSQL server binaries were not found (set PG_BIN)');
  dir = mkdtempSync(path.join(tmpdir(), 'elk-pg-'));
  if (asRoot) execFileSync('chown', ['postgres', dir]);
  chmodSync(dir, 0o700);
  const run = (name, args) => execFileSync(...cmd(name, args), { stdio: 'ignore' });
  run('initdb', ['-D', `${dir}/data`, '-U', 'postgres', '--auth=trust', '-E', 'UTF8', '--locale=C']);
  run('pg_ctl', ['-D', `${dir}/data`, '-w', '-l', `${dir}/log`, '-o', `-k ${dir} -c listen_addresses=''`, 'start']);
  must(readFileSync(path.join(root, 'tests/db/supabase-stub.sql'), 'utf8'));
  const migrations = path.join(root, 'supabase/migrations');
  for (const f of readdirSync(migrations).sort()) must(readFileSync(path.join(migrations, f), 'utf8'));
  must(`insert into auth.users (id, email, raw_user_meta_data) values
        ('${ALICE}', 'alice@example.test', '{"username":"admin","display_name":"Injected"}'),
        ('${BOB}', 'bob@example.test', '{}');
        update public.profiles set username = 'bob', display_name = 'Bob' where id = '${BOB}';`);
});

after(() => {
  if (!dir) return;
  spawnSync(...cmd('pg_ctl', ['-D', `${dir}/data`, '-m', 'immediate', 'stop']), { stdio: 'ignore' });
  rmSync(dir, { recursive: true, force: true });
});

test('signing up creates exactly one empty profile and ignores user-supplied metadata', { skip }, () => {
  assert.equal(must(`select count(*), count(username), count(display_name) from public.profiles where id = '${ALICE}'`), '1|0|0');
});

test('accounts that existed before the migration get a profile', { skip }, () => {
  assert.equal(must("select count(*) from public.profiles where id = '99999999-9999-4999-8999-999999999999'"), '1');
});

test('row level security is on for every table in the public schema', { skip }, () => {
  assert.equal(must("select coalesce(string_agg(relname, ','), '') from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity"), '');
});

test('a signed-out visitor cannot read, add, change or delete profiles', { skip }, () => {
  denied(anon('select * from public.profiles'));
  denied(anon(`insert into public.profiles (id) values ('${ALICE}')`));
  denied(anon("update public.profiles set display_name = 'x'"));
  denied(anon('delete from public.profiles'));
});

test('a signed-in user sees only their own profile', { skip }, () => {
  assert.equal(must(alice('select id from public.profiles')), ALICE);
  assert.equal(must(alice(`select count(*) from public.profiles where id = '${BOB}'`)), '0');
});

test('a signed-in user can edit their own profile and updated_at moves', { skip }, () => {
  const out = must(alice(`update public.profiles set username = 'alice_1', display_name = 'أليس', avatar_url = 'https://example.test/a.png'
                          where id = '${ALICE}' returning username, display_name, updated_at > created_at`));
  assert.equal(out, 'alice_1|أليس|t');
});

test('a signed-in user cannot change another profile', { skip }, () => {
  assert.equal(must(alice(`update public.profiles set display_name = 'hacked' where id = '${BOB}' returning id`)), '');
  must(alice("update public.profiles set display_name = 'mine'"));   // no filter: still only their own row
  assert.equal(must(`select display_name from public.profiles where id = '${BOB}'`), 'Bob');
});

test('id and timestamps cannot be written, and rows cannot be added or removed by users', { skip }, () => {
  denied(alice(`update public.profiles set id = '${BOB}' where id = '${ALICE}'`));
  denied(alice(`update public.profiles set created_at = now() - interval '1 year'`));
  denied(alice(`update public.profiles set updated_at = now() - interval '1 year'`));
  denied(alice(`insert into public.profiles (id) values ('33333333-3333-4333-8333-333333333333')`));
  denied(alice(`delete from public.profiles where id = '${ALICE}'`));
  denied(alice('truncate public.profiles'));
});

test('a token without a user id matches no row', { skip }, () => {
  assert.equal(must(as('authenticated', '', 'select count(*) from public.profiles')), '0');
});

test('the database rejects invalid and duplicate values', { skip }, () => {
  denied(alice("update public.profiles set username = 'Bad Name'"), '23514');
  denied(alice("update public.profiles set username = 'ab'"), '23514');
  denied(alice("update public.profiles set display_name = '   '"), '23514');
  denied(alice(`update public.profiles set display_name = repeat('x', 51)`), '23514');
  denied(alice("update public.profiles set avatar_url = 'javascript:alert(1)'"), '23514');
  denied(alice("update public.profiles set avatar_url = 'http://example.test/a.png'"), '23514');
  denied(alice("update public.profiles set username = 'bob'"), '23505');
});

test('the trigger functions cannot be executed by clients', { skip }, () => {
  for (const role of ['anon', 'authenticated']) {
    assert.equal(must(`select has_function_privilege('${role}', 'public.handle_new_user()', 'execute')`), 'f');
  }
});

test('deleting an account deletes its profile', { skip }, () => {
  must(`delete from auth.users where id = '${BOB}'`);
  assert.equal(must(`select count(*) from public.profiles where id = '${BOB}'`), '0');
});
