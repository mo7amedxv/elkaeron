-- User profiles, one per auth.users row.
--
-- Access model (two independent layers, both must allow a request):
--   1. Table and column privileges: signed-out visitors get nothing; signed-in users may read, and may update
--      only username, display_name and avatar_url. Rows are created and deleted by the database itself.
--   2. Row level security: a signed-in user sees and changes only the row whose id is their own.

create table public.profiles (
  id           uuid        primary key references auth.users (id) on delete cascade,
  username     text        unique,
  display_name text,
  avatar_url   text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint profiles_username_format
    check (username ~ '^[a-z0-9_]{3,30}$'),
  constraint profiles_display_name_length
    check (char_length(display_name) <= 50 and char_length(btrim(display_name)) >= 1),
  constraint profiles_avatar_url_https
    check (char_length(avatar_url) <= 2048 and avatar_url ~ '^https://[^[:space:]]+$')
);

comment on table public.profiles is 'Public-schema profile data for each account. Readable and editable by its owner only.';

alter table public.profiles enable row level security;

-- Supabase may grant broad default privileges on new public tables. Start from nothing.
revoke all on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (username, display_name, avatar_url) on table public.profiles to authenticated;
grant select, insert, update, delete on table public.profiles to service_role;

create policy "Owners can read their profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Owners can update their profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Keep updated_at truthful, whatever the caller sends.
create function public.profiles_touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.created_at := old.created_at;
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.profiles_touch_updated_at();

-- Profile initialisation. Runs inside the sign-up transaction, as the function owner.
-- It copies nothing from raw_user_meta_data, which the person signing up controls.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.profiles_touch_updated_at() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Accounts that existed before this migration.
insert into public.profiles (id) select id from auth.users on conflict (id) do nothing;
