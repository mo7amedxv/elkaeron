/* Public Supabase settings. Committed EMPTY on purpose: with no values the account features stay hidden and the
   site works as before. `npm run site` writes the real values into dist/ (never into this file) from the
   environment or .env. The publishable key is meant to be visible in a browser; the database's row level
   security is what protects data. A secret or service_role key must never appear here. */
export default { supabaseUrl: '', supabaseKey: '' };
