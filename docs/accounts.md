# Accounts (Supabase)

Accounts are optional. The fit check and every public page work without one, and with no Supabase settings the
account link is hidden altogether.

## Set up a project

1. **Create a project** at supabase.com.
2. **Apply the migration.** Either paste `supabase/migrations/20261209000000_create_profiles.sql` into the SQL
   editor and run it once, or with the Supabase CLI: `npx supabase init`, `npx supabase link --project-ref <ref>`,
   `npx supabase db push`.
3. **Authentication settings** (the dashboard's menu names change from time to time):
   - Email provider on, **Confirm email** on.
   - Minimum password length: **8** (the forms assume it).
   - **Secure password change** on.
   - Leave anonymous sign-ins and unused providers off.
4. **URL configuration.**
   - Site URL: `https://mo7amedxv.github.io/elkaeron-v2/`
   - Redirect URLs (exact, no wildcards in production):
     - `https://mo7amedxv.github.io/elkaeron-v2/account.html`
     - `https://mo7amedxv.github.io/elkaeron-v2/reset-password.html`
     - for local work: `http://localhost:4173/account.html` and `http://localhost:4173/reset-password.html`
5. **Copy two values** from the API keys settings: the project URL and the **publishable** key.

Never use a secret key or a `service_role` key. Nothing in this project needs one, and `scripts/make-site.mjs`
refuses to publish one.

## Run locally

```sh
cp .env.example .env      # fill in the two values; git ignores .env
npm run site              # writes dist/
python3 -m http.server 4173 -d dist
```

Open `http://localhost:4173/`. (Serving the repository root instead shows the site with accounts off.)

## Deploy

1. Repository **Settings > Pages > Source: GitHub Actions**.
2. **Settings > Secrets and variables > Actions > Variables**: add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`.
3. Push to `main`, or run the "Test and deploy" workflow by hand.

## Before opening sign-up to the public

- **Set up your own SMTP provider.** Supabase's built-in sender only delivers to your project team's addresses, a
  few per hour. See <https://supabase.com/docs/guides/auth/auth-smtp>.
- **Consider a domain used only for elKaeron.** Every GitHub Pages project under `mo7amedxv.github.io` shares one
  browser origin, so any of them can read this site's stored session. (Moving: set `ORIGIN` and `BASE_PATH` in
  `src/build.py`, rebuild, and update the redirect URLs.)
- **Turn on abuse protection** that fits your traffic (rate limits; CAPTCHA would need a small form change).
- **Run the live check below.**
- Have a native speaker review the Arabic.

## Live check

The automated tests use a fake auth server and a local PostgreSQL that imitates Supabase. After setup, confirm
against the real project:

1. Sign up with a team address. The confirmation email arrives; its link opens your account page, signed in.
2. Save a username and display name; reload; they are still there.
3. Sign out. Use "Forgot your password?", open the link in the same browser, set a new password, sign in with it.
4. In the SQL editor: `select relrowsecurity from pg_class where oid = 'public.profiles'::regclass;` returns `true`.
5. As a signed-out caller, this must be refused (not return rows):
   `curl "$SUPABASE_URL/rest/v1/profiles?select=*" -H "apikey: $SUPABASE_PUBLISHABLE_KEY"`
6. Check the dashboard's Security Advisor for warnings.

## How it fits together

| Piece | File |
|---|---|
| Settings (committed empty) | `assets/js/config.js` |
| Navigation link; no Supabase code, no requests | `assets/js/account-link.js` |
| All Supabase calls | `assets/js/auth/service.js` |
| Page behaviour | `assets/js/auth/pages.js` |
| Bundled client (`auth-js` + `postgrest-js`) | `assets/js/lib/supabase.js`, built by `npm run bundle` |
| Table, trigger, policies | `supabase/migrations/` |

### Decisions

- **Two official packages, not `supabase-js`.** The site needs auth and one table; this is about half the size.
  If storage or realtime is needed later, switch the import in `service.js`.
- **PKCE flow.** Works with Supabase's default email templates. The cost: an email link only completes in the
  browser that asked for it. Opened elsewhere, a confirmation still confirms the address (sign in normally); a
  password reset must be requested again. Links that work on any device need custom templates and `verifyOtp`.
- **Sessions live in local storage** (`elk-auth`). A static host cannot set `HttpOnly` cookies. The account pages
  therefore carry a strict Content Security Policy and load scripts from this site only.
- **Profiles are private.** Only the owner can read a row (a signed-in user can still learn that a username is taken, because usernames are unique). If usernames should be public later, expose chosen
  columns through a view or a new policy in a new migration.
- **The database creates profiles** with a trigger on `auth.users`; clients cannot insert or delete rows, and
  nothing from sign-up metadata is copied.
- **The reset form** opens only after a reset link. That is a convenience; the server-side protection is
  Supabase's "Secure password change".

### Not built

Social sign-in, avatar uploads, changing email, self-service account deletion (delete the user in the dashboard;
the profile goes with it).
