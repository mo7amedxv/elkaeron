/* The only module that talks to Supabase. No DOM here, so tests drive it with a fake fetch.
   Every method resolves to { ok: true, ... } or { ok: false, error: '<message key>' }; nothing throws to the UI. */
import { AuthClient, PostgrestClient } from '../lib/supabase.js';
import { STORAGE_KEY } from '../account-link.js';

const PROFILE_COLUMNS = 'username,display_name,avatar_url,created_at,updated_at';

/* Supabase error codes -> message keys. Anything unlisted gets the generic message, never the raw server text. */
const AUTH_ERRORS = {
  invalid_credentials: 'au.err.credentials',
  email_not_confirmed: 'au.err.unverified',
  weak_password: 'au.err.weak',
  same_password: 'au.err.samePassword',
  over_email_send_rate_limit: 'au.err.rate',
  over_request_rate_limit: 'au.err.rate',
  signup_disabled: 'au.err.signupDisabled',
  email_address_invalid: 'au.field.email',
  email_address_not_authorized: 'au.err.emailSend',
  reauthentication_needed: 'au.err.reauth',
  session_not_found: 'au.err.session',
  session_expired: 'au.err.session',
};

export function errorKey(error) {
  if (!error) return 'au.err.generic';
  if (error.name === 'AuthRetryableFetchError') return 'au.err.network';
  if (error.name === 'AuthSessionMissingError') return 'au.err.session';
  if (error.status === 429) return 'au.err.rate';
  return AUTH_ERRORS[error.code] ?? 'au.err.generic';
}

const fail = (error) => ({ ok: false, error });
const guard = async (fn) => {
  try { return await fn(); } catch (e) { return fail(errorKey(e)); }
};

export function createAccountService({ url, key, pageUrl, storage, fetch: fetchImpl, autoRefreshToken = true }) {
  const base = url.replace(/\/+$/, '');
  const doFetch = fetchImpl ?? ((...a) => globalThis.fetch(...a));
  const auth = new AuthClient({
    url: `${base}/auth/v1`,
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    storageKey: STORAGE_KEY,
    storage,
    persistSession: true,
    autoRefreshToken,
    detectSessionInUrl: true,
    flowType: 'pkce',
    fetch: doFetch,
  });

  const session = async () => (await auth.getSession()).data.session;

  /* Database requests carry the signed-in user's token, so row level security applies to them as that user. */
  const db = new PostgrestClient(`${base}/rest/v1`, {
    headers: { apikey: key },
    fetch: async (input, init = {}) => {
      const headers = new Headers(init.headers);
      const s = await session();
      if (s) headers.set('Authorization', `Bearer ${s.access_token}`);
      return doFetch(input, { ...init, headers });
    },
  });

  const page = (file) => new URL(file, pageUrl).href;

  return {
    /* Resolves after any email-link code in the address bar has been processed. */
    ready: () => guard(async () => {
      const { error } = await auth.initialize();
      return error ? fail(errorKey(error)) : { ok: true };
    }),
    session,
    onChange: (fn) => auth.onAuthStateChange((event, s) => fn(event, s)),

    signUp: (email, password) => guard(async () => {
      const { data, error } = await auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: page('account.html') } });
      /* With email confirmation on, Supabase already hides whether an address is registered. Keep it that way
         when confirmation is off and it says so outright. */
      if (error?.code === 'user_already_exists') return { ok: true, signedIn: false };
      if (error) return fail(errorKey(error));
      return { ok: true, signedIn: Boolean(data.session) };
    }),

    resendVerification: (email) => guard(async () => {
      const { error } = await auth.resend({ type: 'signup', email: email.trim(), options: { emailRedirectTo: page('account.html') } });
      return error ? fail(errorKey(error)) : { ok: true };
    }),

    signIn: (email, password) => guard(async () => {
      const { error } = await auth.signInWithPassword({ email: email.trim(), password });
      return error ? fail(errorKey(error)) : { ok: true };
    }),

    /* Ends the session on this device only. The library clears it here even if the server cannot be reached. */
    signOut: () => guard(async () => {
      const { error } = await auth.signOut({ scope: 'local' });
      return (error && await session()) ? fail(errorKey(error)) : { ok: true };
    }),

    requestPasswordReset: (email) => guard(async () => {
      const { error } = await auth.resetPasswordForEmail(email.trim(), { redirectTo: page('reset-password.html') });
      return error ? fail(errorKey(error)) : { ok: true };
    }),

    /* After a reset, other devices are signed out: whoever had the old password should not stay in. */
    updatePassword: (password) => guard(async () => {
      const { error } = await auth.updateUser({ password });
      if (error) return fail(errorKey(error));
      const others = await auth.signOut({ scope: 'others' });
      return { ok: true, othersSignedOut: !others.error };
    }),

    getProfile: () => guard(async () => {
      const s = await session();
      if (!s) return fail('au.err.session');
      const { data, error, status } = await db.from('profiles').select(PROFILE_COLUMNS).eq('id', s.user.id).maybeSingle();
      if (error) return fail(status === 401 ? 'au.err.session' : 'au.err.profileLoad');
      return data ? { ok: true, profile: data, email: s.user.email } : fail('au.err.profileLoad');
    }),

    updateProfile: (fields) => guard(async () => {
      const s = await session();
      if (!s) return fail('au.err.session');
      const { username, display_name, avatar_url } = fields;
      const { data, error, status } = await db.from('profiles')
        .update({ username, display_name, avatar_url }).eq('id', s.user.id).select(PROFILE_COLUMNS).single();
      if (error?.code === '23505') return fail('au.err.usernameTaken');
      if (error) return fail(status === 401 ? 'au.err.session' : 'au.err.profileSave');
      return { ok: true, profile: data };
    }),
  };
}
