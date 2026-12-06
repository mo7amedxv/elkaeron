/* Minimal i18n: English lives in the HTML, other languages are dictionaries of key -> HTML string.
   Only Arabic exists today; it is loaded on demand so English visitors never download it. */
const KEY = 'elk-lang';
const LOADERS = { ar: () => import('./ar.js') };
const DIR = { en: 'ltr', ar: 'rtl' };
const en = {};            // English strings for text built in JS (registered by modules)
let dict = null;          // active non-English dictionary
let current = 'en';
const listeners = new Set();

export function registerEn(strings) { Object.assign(en, strings); }
export function getLang() { return current; }
export function onLangChange(fn) { listeners.add(fn); }

export function t(key, params) {
  let s = (dict && dict[key]) ?? en[key] ?? key;
  if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
  return s;
}

function store(lang) { try { window.localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ } }

function applyStatic() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!('en' in el.dataset)) el.dataset.en = el.innerHTML;
    const key = el.getAttribute('data-i18n');
    el.innerHTML = dict && dict[key] !== undefined ? dict[key] : el.dataset.en;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (!attr || !key) return;
      const store_ = 'en' + attr.replace(/(^|-)(\w)/g, (m, a, b) => b.toUpperCase());
      if (!(store_ in el.dataset)) el.dataset[store_] = el.getAttribute(attr) ?? '';
      el.setAttribute(attr, dict && dict[key] !== undefined ? dict[key] : el.dataset[store_]);
    });
  });
}

export async function setLang(lang, { persist = true } = {}) {
  if (lang !== 'en' && !LOADERS[lang]) lang = 'en';
  dict = lang === 'en' ? null : (await LOADERS[lang]()).default;
  current = lang;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = DIR[lang];
  applyStatic();
  if (persist) store(lang);
  listeners.forEach((fn) => fn(lang));
  root.classList.remove('i18n-pending');
}

export async function initI18n() {
  const initial = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  try {
    await setLang(initial, { persist: false });
  } catch (e) {
    await setLang('en', { persist: false });
  }
}
