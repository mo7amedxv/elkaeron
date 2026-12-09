// Authentication flows, driven through assets/js/auth/service.js and the real bundled Supabase client against a
// fake server (an in-memory fetch). This checks what the site sends and how it handles each reply. It does not
// test Supabase itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createAccountService, errorKey } from '../assets/js/auth/service.js';
import { hasStoredSession, initAccountNav, isConfigured, STORAGE_KEY } from '../assets/js/account-link.js';
import { emailError, passwordError, normalizeProfile, profileErrors } from '../assets/js/auth/validate.js';

const URL_ = 'https://project.example.test';
const KEY = 'sb_publishable_test';
const PAGE = 'https://site.example.test/elkaeron-v2/sign-in.html';
const USER = { id: '11111111-1111-4111-8111-111111111111', aud: 'authenticated', role: 'authenticated', email: 'a@example.test' };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: USER.id, role: 'authenticated', exp: 4102444800, session_id: 's1' })}.c2ln`;
const SESSION = { access_token: jwt, refresh_token: 'refresh-1', token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, user: USER };

const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), size: () => m.size };
};

function setup(routes = {}, storage = memory()) {
  const calls = [];
  const fetch = async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url ?? input.href);
    const call = { method: init.method ?? 'GET', path: url.pathname, query: url.searchParams, headers: new Headers(init.headers), body: init.body ? JSON.parse(init.body) : null };
    calls.push(call);
    const route = routes[`${call.method} ${call.path}`];
    if (!route) throw new TypeError(`no route for ${call.method} ${call.path}`);
    const [status, body] = route(call);
    return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  };
  const service = createAccountService({ url: URL_, key: KEY, pageUrl: PAGE, storage, fetch, autoRefreshToken: false });
  return { service, calls, storage };
}
const signedIn = async (routes = {}) => {
  const ctx = setup({ 'POST /auth/v1/token': () => [200, SESSION], ...routes });
  assert.deepEqual(await ctx.service.signIn('a@example.test', 'correct horse'), { ok: true });
  ctx.calls.length = 0;
  return ctx;
};
const err = (status, code) => () => [status, { code: status, error_code: code, msg: 'raw server text' }];

test('sign up sends a PKCE challenge, returns to the account page and waits for email verification', async () => {
  const { service, calls, storage } = setup({ 'POST /auth/v1/signup': () => [200, { ...USER, identities: [] }] });
  assert.deepEqual(await service.signUp(' a@example.test ', 'correct horse'), { ok: true, signedIn: false });
  assert.equal(calls[0].body.email, 'a@example.test');
  assert.equal(calls[0].body.code_challenge_method, 's256');
  assert.ok(calls[0].body.code_challenge);
  assert.match(calls[0].query.get('redirect_to'), /^https:\/\/site\.example\.test\/elkaeron-v2\/account\.html/);
  assert.equal(calls[0].headers.get('apikey'), KEY);
  assert.equal(hasStoredSession(storage), false, 'no session before the address is confirmed');
});

test('sign up does not reveal that an address is already registered', async () => {
  const { service } = setup({ 'POST /auth/v1/signup': err(422, 'user_already_exists') });
  assert.deepEqual(await service.signUp('a@example.test', 'correct horse'), { ok: true, signedIn: false });
});

test('sign in stores a session that a new visit picks up (persistent sessions)', async () => {
  const { storage } = await signedIn();
  assert.equal(hasStoredSession(storage), true);
  const again = setup({}, storage);
  assert.deepEqual(await again.service.ready(), { ok: true });
  assert.equal((await again.service.session()).user.id, USER.id);
  assert.equal(again.calls.length, 0, 'a fresh session needs no request');
});

test('wrong password and unverified address give their own messages, never raw server text', async () => {
  const wrong = setup({ 'POST /auth/v1/token': err(400, 'invalid_credentials') });
  assert.deepEqual(await wrong.service.signIn('a@example.test', 'nope'), { ok: false, error: 'au.err.credentials' });
  assert.equal(hasStoredSession(wrong.storage), false);
  const unverified = setup({ 'POST /auth/v1/token': err(400, 'email_not_confirmed') });
  assert.deepEqual(await unverified.service.signIn('a@example.test', 'correct horse'), { ok: false, error: 'au.err.unverified' });
  assert.equal(errorKey({ code: 'something_new', message: 'internal detail' }), 'au.err.generic');
});

test('an unreachable server is reported as a connection problem', async () => {
  const { service } = setup({});
  assert.deepEqual(await service.signIn('a@example.test', 'correct horse'), { ok: false, error: 'au.err.network' });
});

test('the confirmation email can be sent again', async () => {
  const { service, calls } = setup({ 'POST /auth/v1/resend': () => [200, {}] });
  assert.deepEqual(await service.resendVerification('a@example.test'), { ok: true });
  assert.equal(calls[0].body.type, 'signup');
});

test('sign out removes the session here and revokes it on the server', async () => {
  const { service, calls, storage } = await signedIn({ 'POST /auth/v1/logout': () => [204] });
  assert.deepEqual(await service.signOut(), { ok: true });
  assert.equal(calls[0].query.get('scope'), 'local');
  assert.equal(calls[0].headers.get('authorization'), `Bearer ${jwt}`);
  assert.equal(await service.session(), null);
  assert.equal(hasStoredSession(storage), false);
});

test('sign out still clears this device when the server cannot be reached', async () => {
  const { service, storage } = await signedIn();
  assert.deepEqual(await service.signOut(), { ok: true });
  assert.equal(hasStoredSession(storage), false);
});

test('password reset asks for a link back to the reset page', async () => {
  const { service, calls } = setup({ 'POST /auth/v1/recover': () => [200, {}] });
  assert.deepEqual(await service.requestPasswordReset('a@example.test'), { ok: true });
  assert.match(calls[0].query.get('redirect_to'), /\/elkaeron-v2\/reset-password\.html/);
  assert.ok(calls[0].body.code_challenge, 'PKCE');
  const limited = setup({ 'POST /auth/v1/recover': err(429, 'over_email_send_rate_limit') });
  assert.deepEqual(await limited.service.requestPasswordReset('a@example.test'), { ok: false, error: 'au.err.rate' });
});

test('setting a new password signs out the other devices', async () => {
  const { service, calls } = await signedIn({ 'PUT /auth/v1/user': () => [200, USER], 'POST /auth/v1/logout': () => [204] });
  assert.deepEqual(await service.updatePassword('a much better one'), { ok: true, othersSignedOut: true });
  assert.equal(calls.find((c) => c.path.endsWith('/logout')).query.get('scope'), 'others');
  assert.ok(await service.session(), 'this device stays signed in');
});

test('a password cannot be changed without a session', async () => {
  const { service, calls } = setup({});
  assert.deepEqual(await service.updatePassword('a much better one'), { ok: false, error: 'au.err.session' });
  assert.equal(calls.length, 0);
});

test('profile requests carry the user\'s own token and ask only for their own row', async () => {
  const row = { username: null, display_name: null, avatar_url: null };
  const { service, calls } = await signedIn({ 'GET /rest/v1/profiles': () => [200, [row]] });
  const r = await service.getProfile();
  assert.equal(r.ok, true);
  assert.equal(r.email, USER.email);
  assert.equal(calls[0].headers.get('authorization'), `Bearer ${jwt}`);
  assert.equal(calls[0].headers.get('apikey'), KEY);
  assert.equal(calls[0].query.get('id'), `eq.${USER.id}`);
});

test('saving a profile sends the three editable columns and nothing else', async () => {
  const { service, calls } = await signedIn({ 'PATCH /rest/v1/profiles': (c) => [200, c.body] });
  const r = await service.updateProfile({ username: 'alice', display_name: 'Alice', avatar_url: null, id: 'someone-else', created_at: 'x' });
  assert.equal(r.ok, true);
  assert.deepEqual(calls[0].body, { username: 'alice', display_name: 'Alice', avatar_url: null });
  assert.equal(calls[0].query.get('id'), `eq.${USER.id}`);
});

test('a taken username and an expired token are recognised', async () => {
  const taken = await signedIn({ 'PATCH /rest/v1/profiles': () => [409, { code: '23505', message: 'duplicate key' }] });
  assert.deepEqual(await taken.service.updateProfile({ username: 'bob' }), { ok: false, error: 'au.err.usernameTaken' });
  const expired = await signedIn({ 'GET /rest/v1/profiles': () => [401, { code: 'PGRST301', message: 'JWT expired' }] });
  assert.deepEqual(await expired.service.getProfile(), { ok: false, error: 'au.err.session' });
});

test('signed out, no profile request is made at all', async () => {
  const { service, calls } = setup({});
  assert.deepEqual(await service.getProfile(), { ok: false, error: 'au.err.session' });
  assert.deepEqual(await service.updateProfile({ username: 'x' }), { ok: false, error: 'au.err.session' });
  assert.equal(calls.length, 0);
});

test('auth state changes are announced', async () => {
  const ctx = setup({ 'POST /auth/v1/token': () => [200, SESSION], 'POST /auth/v1/logout': () => [204] });
  const events = [];
  ctx.service.onChange((e) => events.push(e));
  await ctx.service.signIn('a@example.test', 'correct horse');
  await ctx.service.signOut();
  assert.deepEqual(events.filter((e) => e !== 'INITIAL_SESSION'), ['SIGNED_IN', 'SIGNED_OUT']);
});

test('the navigation link appears only when accounts are configured, and reflects the stored session', () => {
  const part = () => ({ hidden: false });
  const parts = { '[data-when="signed-out"]': part(), '[data-when="signed-in"]': part(), a: { setAttribute(k, v) { this[k] = v; } } };
  const item = { hidden: true, dataset: { signin: 'sign-in.html', account: 'account.html' }, querySelector: (s) => parts[s] };
  const doc = { getElementById: () => item };
  const storage = memory();
  const handlers = {};
  const win = { localStorage: storage, addEventListener: (n, fn) => { handlers[n] = fn; } };

  initAccountNav({ supabaseUrl: '', supabaseKey: '' }, doc, win);
  assert.equal(item.hidden, true);
  initAccountNav({ supabaseUrl: URL_, supabaseKey: KEY }, doc, win);
  assert.deepEqual([item.hidden, parts.a.href, parts['[data-when="signed-in"]'].hidden], [false, 'sign-in.html', true]);
  storage.setItem(STORAGE_KEY, JSON.stringify(SESSION));
  handlers['elk-auth']();
  assert.deepEqual([parts.a.href, parts['[data-when="signed-out"]'].hidden], ['account.html', true]);
  assert.equal(hasStoredSession({ getItem: () => 'not json' }), false);
  assert.equal(isConfigured(undefined), false);
});

test('form rules: email, password length and profile fields', () => {
  assert.equal(emailError('a@example.test'), null);
  assert.equal(emailError('a@b'), 'au.field.email');
  assert.equal(passwordError('1234567'), 'au.field.password.short');
  assert.equal(passwordError('12345678'), null);
  assert.equal(passwordError('ب'.repeat(37)), 'au.field.password.long', '72 bytes, not characters');
  assert.deepEqual(normalizeProfile({ username: ' Alice_1 ', display_name: '  ', avatar_url: '' }), { username: 'alice_1', display_name: null, avatar_url: null });
  assert.deepEqual(profileErrors({ username: 'a b', display_name: 'x'.repeat(51), avatar_url: 'javascript:alert(1)' }),
    { username: 'au.field.username', display_name: 'au.field.displayName', avatar_url: 'au.field.avatar' });
  assert.deepEqual(profileErrors({ username: null, display_name: null, avatar_url: 'https://example.test/a.png' }), {});
});
