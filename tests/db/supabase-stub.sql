-- The parts of a Supabase database the migrations depend on, for testing against plain PostgreSQL.
-- This imitates Supabase; it is not Supabase.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;

create schema auth;
create table auth.users (
  id uuid primary key,
  email text unique,
  raw_user_meta_data jsonb not null default '{}'
);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;

grant usage on schema public, auth to anon, authenticated, service_role;
grant execute on function auth.uid() to anon, authenticated, service_role;
-- The permissive defaults older Supabase projects apply to new objects, so the migration's revokes are exercised.
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;

-- A user who signed up before the migrations ran.
insert into auth.users (id, email) values ('99999999-9999-4999-8999-999999999999', 'early@example.test');
