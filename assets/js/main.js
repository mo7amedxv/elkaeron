/* elKaeron site script: theme, language, navigation, scroll position, the account link, and the fit check and account forms on pages that have them. */
import { initI18n, setLang, getLang, onLangChange } from './i18n.js';
import { initAccountNav } from './account-link.js';
import config from './config.js';

const root = document.documentElement;
const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable: choice lasts for this visit only */ } },
};

/* ---------- Theme ---------- */
function initTheme() {
  const btn = document.getElementById('themeToggle');
  const colors = { light: '#F4F5F6', dark: '#08090A' };
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = (theme, persist) => {
    root.setAttribute('data-theme', theme);
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    metas.forEach((m) => { m.setAttribute('content', colors[theme]); m.removeAttribute('media'); });
    if (persist) store.set('elk-theme', theme);
  };
  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  if (btn) btn.addEventListener('click', () => apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true));
  // follow the operating system until the visitor makes their own choice
  if (mq.addEventListener) mq.addEventListener('change', (e) => { if (!store.get('elk-theme')) apply(e.matches ? 'dark' : 'light', false); });
}

/* ---------- Language ---------- */
function initLang() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;
  const label = () => {
    const ar = getLang() === 'ar';
    btn.textContent = ar ? 'English' : '\u0627\u0644\u0639\u0631\u0628\u064a\u0629';
    btn.lang = ar ? 'en' : 'ar';
  };
  label();
  onLangChange(label);
  btn.addEventListener('click', () => setLang(getLang() === 'ar' ? 'en' : 'ar'));
}

/* ---------- Mobile navigation ---------- */
function initNav() {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    const use = btn.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/* ---------- Mark the nav link for the section in view ---------- */
function initSpy() {
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section[id]')];
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.removeAttribute('aria-current'));
      const a = byId.get(en.target.id);
      if (a) a.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* ---------- Print ---------- */
/* A printed result must carry its "not checked" list, so closed disclosures are opened for the print and put back after. */
function initPrint() {
  let reopened = [];
  window.addEventListener('beforeprint', () => {
    reopened = [...document.querySelectorAll('details:not([open])')];
    reopened.forEach((d) => d.setAttribute('open', ''));
  });
  window.addEventListener('afterprint', () => {
    reopened.forEach((d) => d.removeAttribute('open'));
    reopened = [];
  });
}

(async function start() {
  initTheme();
  initNav();
  initPrint();
  initAccountNav(config);
  await initI18n();
  initLang();
  initSpy();
  const fc = document.getElementById('fitcheck');
  if (fc) {
    const mod = await import('./fitcheck.js');
    mod.mount(fc);
  }
  const account = document.querySelector('[data-auth-page]');
  if (account) {
    const mod = await import('./auth/pages.js');   // Supabase code loads on the account pages only
    await mod.mount(account, config);
  }
})();
