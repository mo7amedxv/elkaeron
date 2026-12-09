/* Controllers for the five account pages. Each page's markup comes from src/build.py; forms start hidden and are
   shown here, so a password can never be submitted by the browser itself when this script has not run. */
import './messages.js';
import { t, onLangChange } from '../i18n.js';
import { STORAGE_KEY, isConfigured } from '../account-link.js';
import { emailError, passwordError, normalizeProfile, profileErrors, isHttpsUrl } from './validate.js';

const RECOVERY_KEY = 'elk-recovery';
const announce = () => window.dispatchEvent(new Event('elk-auth'));
const go = (file) => window.location.replace(file);
const session = {
  get() { try { return window.sessionStorage.getItem(RECOVERY_KEY); } catch (e) { return null; } },
  set(v) { try { window.sessionStorage.setItem(RECOVERY_KEY, v); } catch (e) { /* this visit only */ } },
  clear() { try { window.sessionStorage.removeItem(RECOVERY_KEY); } catch (e) { /* nothing stored */ } },
};

function makeUi(root) {
  const notice = root.querySelector('[data-notice]');
  const shown = new Map();                      // element -> message key, so a language switch can redraw it
  const put = (el, key) => {
    if (key) shown.set(el, key); else shown.delete(el);
    el.textContent = key ? t(key) : '';
  };
  onLangChange(() => shown.forEach((key, el) => { el.textContent = t(key); }));
  return {
    say(key, kind = 'info') {
      notice.dataset.kind = kind;
      notice.hidden = !key;
      put(notice.querySelector('span'), key);
    },
    show(name, on = true) { root.querySelectorAll(`[data-show="${name}"]`).forEach((el) => { el.hidden = !on; }); },
    fieldErrors(form, errors) {
      let first = null;
      form.querySelectorAll('input[name]').forEach((input) => {
        const key = errors[input.name] || null;
        put(form.querySelector(`#err-${input.name}`), key);
        if (key) { input.setAttribute('aria-invalid', 'true'); first = first || input; } else input.removeAttribute('aria-invalid');
      });
      if (first) first.focus();
      return !first;
    },
  };
}

/* One submission at a time; the button is disabled while the request is out. */
function onSubmit(form, handler) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    try { await handler(Object.fromEntries(new FormData(form))); } finally { button.disabled = false; }
  });
}

const check = (rules) => Object.fromEntries(Object.entries(rules).filter(([, v]) => v));

const PAGES = {
  'sign-in'({ ui, service, form, root, signedIn }) {
    if (signedIn) return go('account.html');
    ui.show('form');
    let lastEmail = '';
    const resend = root.querySelector('[data-resend]');
    onSubmit(form, async ({ email, password }) => {
      ui.say(null);
      ui.show('resend', false);
      if (!ui.fieldErrors(form, check({ email: emailError(email), password: password ? null : 'au.field.required' }))) return;
      const r = await service.signIn(email, password);
      if (r.ok) { announce(); return go('account.html'); }
      lastEmail = email;
      ui.say(r.error, 'error');
      ui.show('resend', r.error === 'au.err.unverified');
    });
    resend.addEventListener('click', async () => {
      resend.disabled = true;
      const r = await service.resendVerification(lastEmail);
      ui.say(r.ok ? 'au.ok.resent' : r.error, r.ok ? 'info' : 'error');
      ui.show('resend', !r.ok);
      resend.disabled = false;
    });
  },

  'sign-up'({ ui, service, form, signedIn }) {
    if (signedIn) return go('account.html');
    ui.show('form');
    onSubmit(form, async ({ email, password, confirm }) => {
      ui.say(null);
      const errors = check({
        email: emailError(email),
        password: passwordError(password),
        confirm: password === confirm ? null : 'au.field.password.match',
      });
      if (!ui.fieldErrors(form, errors)) return;
      const r = await service.signUp(email, password);
      if (!r.ok) return ui.say(r.error, 'error');
      if (r.signedIn) { announce(); return go('account.html'); }
      form.reset();
      ui.show('form', false);
      ui.say('au.ok.checkEmail');
    });
  },

  'forgot-password'({ ui, service, form }) {
    ui.show('form');
    onSubmit(form, async ({ email }) => {
      ui.say(null);
      if (!ui.fieldErrors(form, check({ email: emailError(email) }))) return;
      const r = await service.requestPasswordReset(email);
      if (!r.ok) return ui.say(r.error, 'error');
      form.reset();
      ui.say('au.ok.resetSent');
    });
  },

  async 'reset-password'({ ui, service, form, recovery }) {
    /* The form appears only for someone who arrived through a reset link, not for any open session. */
    const current = await service.session();
    if (recovery() && current) session.set(current.user.id);
    if (!current || session.get() !== current.user.id) {
      ui.show('request');
      return ui.say('au.reset.needLink');
    }
    ui.show('form');
    onSubmit(form, async ({ password, confirm }) => {
      ui.say(null);
      const errors = check({ password: passwordError(password), confirm: password === confirm ? null : 'au.field.password.match' });
      if (!ui.fieldErrors(form, errors)) return;
      const r = await service.updatePassword(password);
      if (!r.ok) return ui.say(r.error, 'error');
      session.clear();
      form.reset();
      ui.show('form', false);
      ui.show('done');
      ui.say(r.othersSignedOut ? 'au.ok.passwordChanged' : 'au.ok.passwordChangedOnly');
    });
  },

  async account({ ui, service, form, root, signedIn }) {
    if (!signedIn) return go('sign-in.html');
    service.onChange((event) => { if (event === 'SIGNED_OUT') { announce(); go('sign-in.html'); } });
    const out = root.querySelector('[data-signout]');
    out.addEventListener('click', async () => {
      out.disabled = true;
      const r = await service.signOut();
      if (r.ok) { announce(); return go('sign-in.html'); }
      out.disabled = false;
      ui.say(r.error, 'error');
    });
    ui.show('session');

    const avatar = root.querySelector('[data-avatar]');
    avatar.addEventListener('error', () => { avatar.hidden = true; });
    const fill = (profile) => {
      for (const name of ['username', 'display_name', 'avatar_url']) form.elements[name].value = profile[name] ?? '';
      if (isHttpsUrl(profile.avatar_url)) { avatar.src = profile.avatar_url; avatar.hidden = false; } else { avatar.removeAttribute('src'); avatar.hidden = true; }
    };

    const r = await service.getProfile();
    if (!r.ok) return ui.say(r.error, 'error');
    root.querySelector('[data-email]').textContent = r.email;
    fill(r.profile);
    ui.show('form');
    onSubmit(form, async (data) => {
      ui.say(null);
      const fields = normalizeProfile(data);
      if (!ui.fieldErrors(form, profileErrors(fields))) return;
      const saved = await service.updateProfile(fields);
      if (!saved.ok) {
        if (saved.error === 'au.err.usernameTaken') return ui.fieldErrors(form, { username: saved.error });
        return ui.say(saved.error, 'error');
      }
      fill(saved.profile);
      ui.say('au.ok.saved');
    });
  },
};

export async function mount(root, config) {
  const ui = makeUi(root);
  if (!isConfigured(config)) return ui.show('unavailable');

  /* Read what an email link put in the address bar before the library consumes it. */
  const url = new URL(window.location.href);
  const hash = new URLSearchParams(url.hash.slice(1));
  const hadCode = url.searchParams.has('code');
  const linkError = ['error', 'error_code'].some((k) => url.searchParams.has(k) || hash.has(k));
  const implicitLink = hash.has('access_token') || hash.has('refresh_token');   // an old-style link this site's PKCE client refuses

  let storage;
  try { window.localStorage.getItem(STORAGE_KEY); storage = window.localStorage; } catch (e) { storage = undefined; }

  const { createAccountService } = await import('./service.js');
  const service = createAccountService({ url: config.supabaseUrl, key: config.supabaseKey, pageUrl: window.location.href, storage });
  let recovered = false;
  service.onChange((event) => { if (event === 'PASSWORD_RECOVERY') recovered = true; });
  const ready = await service.ready();
  await new Promise((resolve) => setTimeout(resolve, 0));   // the library announces PASSWORD_RECOVERY on the next tick
  announce();

  const signedIn = Boolean(await service.session());
  /* The library removes ?code= once it has exchanged it. Still there = it could not. */
  const unusedCode = hadCode && new URL(window.location.href).searchParams.has('code');
  let linkProblem = null;
  if (linkError || implicitLink || (hadCode && !ready.ok)) linkProblem = 'au.link.invalid';
  else if (unusedCode) linkProblem = 'au.link.otherBrowser';
  if (linkProblem) window.history.replaceState(null, '', url.pathname);   // also drops any tokens from the address bar and history

  const name = root.dataset.authPage;
  const context = { ui, service, root, form: root.querySelector('form'), signedIn, recovery: () => recovered };
  if (linkProblem) {
    ui.say(linkProblem, 'error');
    if (!signedIn && (name === 'account' || name === 'reset-password')) return ui.show('request');
    if (name === 'reset-password') return ui.show('request');
  }
  await PAGES[name](context);
}
