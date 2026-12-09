/* Input rules for the account forms. The server and the database enforce their own; these only give early, clear
   feedback. The profile rules mirror the check constraints in supabase/migrations. Each returns an error key or null. */
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;

export function emailError(value) {
  const v = value.trim();
  if (!v) return 'au.field.required';
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'au.field.email';
}

export function passwordError(value) {
  if (!value) return 'au.field.required';
  if (value.length < PASSWORD_MIN) return 'au.field.password.short';
  return new TextEncoder().encode(value).length > PASSWORD_MAX ? 'au.field.password.long' : null;
}

/* Empty optional fields become null, which clears the column. */
export function normalizeProfile({ username = '', display_name = '', avatar_url = '' }) {
  return {
    username: username.trim().toLowerCase() || null,
    display_name: display_name.trim() || null,
    avatar_url: avatar_url.trim() || null,
  };
}

export function profileErrors(p) {
  const errors = {};
  if (p.username !== null && !/^[a-z0-9_]{3,30}$/.test(p.username)) errors.username = 'au.field.username';
  if (p.display_name !== null && [...p.display_name].length > 50) errors.display_name = 'au.field.displayName';
  if (p.avatar_url !== null && !isHttpsUrl(p.avatar_url)) errors.avatar_url = 'au.field.avatar';
  return errors;
}

export function isHttpsUrl(value) {
  if (typeof value !== 'string' || value.length > 2048 || !/^https:\/\/\S+$/.test(value)) return false;
  try { return new URL(value).protocol === 'https:'; } catch (e) { return false; }
}
