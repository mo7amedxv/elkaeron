/* Runs before first paint: sets theme, language direction and the "js" flag so there is no flash.
   Storage can throw (private mode, sandboxed frames), so every access is wrapped. */
(function () {
  var root = document.documentElement;
  var theme = null;
  var lang = null;
  try {
    theme = window.localStorage.getItem('elk-theme');
    lang = window.localStorage.getItem('elk-lang');
  } catch (e) { /* keep defaults */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  if (lang !== 'ar' && lang !== 'en') {
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    lang = /^ar\b/i.test(nav) ? 'ar' : 'en';
  }
  root.setAttribute('data-theme', theme);
  root.classList.add('js');
  if (lang === 'ar') {
    root.lang = 'ar';
    root.dir = 'rtl';
    root.classList.add('i18n-pending');
    // never leave the page hidden if the translation file fails to load
    window.setTimeout(function () { root.classList.remove('i18n-pending'); }, 2500);
  }
})();
