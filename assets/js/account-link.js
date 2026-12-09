/* Navigation state for accounts. Runs on every page, so it loads no Supabase code and makes no request:
   it only looks at whether this browser has a stored session. The account pages do the real verification. */
export const STORAGE_KEY = 'elk-auth';

export const isConfigured = (config) => Boolean(config?.supabaseUrl && config?.supabaseKey);

export function hasStoredSession(storage) {
  try {
    return Boolean(JSON.parse(storage.getItem(STORAGE_KEY))?.refresh_token);
  } catch (e) {
    return false;
  }
}

export function initAccountNav(config, doc = document, win = window) {
  const item = doc.getElementById('navAccount');
  if (!item || !isConfigured(config)) return;
  const render = () => {
    let signedIn = false;
    try { signedIn = hasStoredSession(win.localStorage); } catch (e) { /* storage blocked */ }
    item.querySelector('[data-when="signed-out"]').hidden = signedIn;
    item.querySelector('[data-when="signed-in"]').hidden = !signedIn;
    item.querySelector('a').setAttribute('href', item.dataset[signedIn ? 'account' : 'signin']);
    item.hidden = false;
  };
  render();
  win.addEventListener('storage', render);      // sign-in or sign-out in another tab
  win.addEventListener('elk-auth', render);     // sign-in or sign-out in this tab
}
