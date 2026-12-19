-- =====================================================================
-- Rota Plena — Schema Supabase (Área de Usuário, Diário e Depoimentos)
-- Endurecido com boas práticas de segurança RLS e Postgres (2026-12)
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- Schema privado para funções auxiliares SECURITY DEFINER (não exposto via Data API)
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

-- 1. Perfis de usuário (vinculados ao auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  city text not null default '',
  vehicle text not null default '',
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Diário de bordo privado (sincronizado entre dispositivos)
create table if not exists public.diary_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 2 and 140),
  location text not null default '' check (char_length(location) <= 140),
  trip_date date,
  km numeric(9,1) check (km is null or km >= 0),
  cost_brl numeric(10,2) check (cost_brl is null or cost_brl >= 0),
  rating smallint check (rating is null or (rating between 1 and 5)),
  body text not null check (char_length(trim(body)) between 3 and 8000),
  photo_url text check (photo_url is null or char_length(photo_url) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_diary_entries_user_date
  on public.diary_entries (user_id, trip_date desc nulls last, created_at desc);

-- 3. Depoimentos e relatos (sempre entram pendentes até aprovação do admin)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null check (char_length(trim(author_name)) between 2 and 80),
  city text not null default '' check (char_length(city) <= 80),
  vehicle text not null default '' check (char_length(vehicle) <= 80),
  destination text not null default '' check (char_length(destination) <= 120),
  quote text not null check (char_length(trim(quote)) between 10 and 280),
  body text not null default '' check (char_length(body) <= 4000),
  rating smallint check (rating is null or (rating between 1 and 5)),
  photo_url text check (photo_url is null or char_length(photo_url) <= 500),
  consent_public boolean not null default false,
  status text not null default 'pendente' check (status in ('pendente', 'aprovado', 'recusado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_testimonials_public
  on public.testimonials (status, created_at desc)
  where status = 'aprovado' and consent_public = true;

create index if not exists idx_testimonials_user
  on public.testimonials (user_id, created_at desc);

-- 4. Funções internas (schema private, search_path fixo vazio)
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
      split_part(coalesce(new.email, 'Viajante'), '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create or replace function private.enforce_testimonial_moderation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text := coalesce(nullif(current_setting('role', true), ''), 'none');
begin
  if v_role in ('anon', 'authenticated') and not private.is_admin() then
    if tg_op = 'INSERT' then
      new.status := 'pendente';
    elsif tg_op = 'UPDATE' then
      new.status := 'pendente';
      new.user_id := old.user_id;
    end if;
  end if;
  return new;
end;
$$;

create or replace function private.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text := coalesce(nullif(current_setting('role', true), ''), 'none');
begin
  if v_role in ('anon', 'authenticated') and not private.is_admin() then
    new.role := old.role;
  end if;
  return new;
end;
$$;

-- 5. Triggers
drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated
  before update on public.profiles
  for each row execute function private.set_updated_at();

drop trigger if exists trg_diary_updated on public.diary_entries;
create trigger trg_diary_updated
  before update on public.diary_entries
  for each row execute function private.set_updated_at();

drop trigger if exists trg_testimonials_updated on public.testimonials;
create trigger trg_testimonials_updated
  before update on public.testimonials
  for each row execute function private.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

drop trigger if exists trg_testimonials_moderation on public.testimonials;
create trigger trg_testimonials_moderation
  before insert or update on public.testimonials
  for each row execute function private.enforce_testimonial_moderation();

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function private.protect_profile_role();

-- 6. Grants explícitos mínimos (Data API)
revoke all on table public.profiles from anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;

revoke all on table public.diary_entries from anon, authenticated;
grant select, insert, update, delete on table public.diary_entries to authenticated;

revoke all on table public.testimonials from anon, authenticated;
grant select on table public.testimonials to anon;
grant select, insert, update, delete on table public.testimonials to authenticated;

-- 7. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.diary_entries enable row level security;
alter table public.testimonials enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or (select private.is_admin()));

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id and role = 'member');

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Policies: diary_entries (estritamente privado ao dono)
drop policy if exists "diary_select_own" on public.diary_entries;
create policy "diary_select_own"
  on public.diary_entries for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "diary_insert_own" on public.diary_entries;
create policy "diary_insert_own"
  on public.diary_entries for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "diary_update_own" on public.diary_entries;
create policy "diary_update_own"
  on public.diary_entries for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "diary_delete_own" on public.diary_entries;
create policy "diary_delete_own"
  on public.diary_entries for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Policies: testimonials (público lê só aprovados com consentimento)
drop policy if exists "testimonials_select_public_anon" on public.testimonials;
create policy "testimonials_select_public_anon"
  on public.testimonials for select
  to anon
  using (status = 'aprovado' and consent_public = true);

drop policy if exists "testimonials_select_authenticated" on public.testimonials;
create policy "testimonials_select_authenticated"
  on public.testimonials for select
  to authenticated
  using (
    (status = 'aprovado' and consent_public = true)
    or (select auth.uid()) = user_id
    or (select private.is_admin())
  );

drop policy if exists "testimonials_insert_own" on public.testimonials;
create policy "testimonials_insert_own"
  on public.testimonials for insert
  to authenticated
  with check ((select auth.uid()) = user_id and status = 'pendente');

drop policy if exists "testimonials_update_own_or_admin" on public.testimonials;
create policy "testimonials_update_own_or_admin"
  on public.testimonials for update
  to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()))
  with check ((select auth.uid()) = user_id or (select private.is_admin()));

drop policy if exists "testimonials_delete_own_or_admin" on public.testimonials;
create policy "testimonials_delete_own_or_admin"
  on public.testimonials for delete
  to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

-- 8. Exclusão definitiva da própria conta e dados (LGPD)
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Usuário não autenticado.';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 9. Newsletter (consentimento LGPD; leitura apenas pelo admin)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(trim(email)) between 5 and 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  name text not null default '' check (char_length(name) <= 80),
  consent boolean not null check (consent = true),
  source text not null default 'site' check (char_length(source) <= 40),
  created_at timestamptz not null default now()
);

create unique index if not exists idx_newsletter_email_lower
  on public.newsletter_subscribers (lower(trim(email)));

revoke all on table public.newsletter_subscribers from anon, authenticated;
grant insert on table public.newsletter_subscribers to anon, authenticated;
grant select, delete on table public.newsletter_subscribers to authenticated;

alter table public.newsletter_subscribers enable row level security;

drop policy if exists "newsletter_insert_public" on public.newsletter_subscribers;
create policy "newsletter_insert_public"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (consent = true);

drop policy if exists "newsletter_select_admin" on public.newsletter_subscribers;
create policy "newsletter_select_admin"
  on public.newsletter_subscribers for select
  to authenticated
  using ((select private.is_admin()));

drop policy if exists "newsletter_delete_admin" on public.newsletter_subscribers;
create policy "newsletter_delete_admin"
  on public.newsletter_subscribers for delete
  to authenticated
  using ((select private.is_admin()));

-- 10. Métricas leves e anônimas sem cookies
create table if not exists public.page_views (
  day date not null default current_date,
  path text not null check (char_length(path) between 1 and 160 and path ~ '^/[a-zA-Z0-9/_-]*$'),
  views integer not null default 1 check (views >= 1),
  primary key (day, path)
);

revoke all on table public.page_views from anon, authenticated;
grant select on table public.page_views to authenticated;

alter table public.page_views enable row level security;

drop policy if exists "page_views_select_admin" on public.page_views;
create policy "page_views_select_admin"
  on public.page_views for select
  to authenticated
  using ((select private.is_admin()));

create or replace function public.track_page_view(p_path text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_clean text := left(regexp_replace(coalesce(trim(p_path), '/'), '[?#].*$', ''), 160);
begin
  if v_clean = '' then
    v_clean := '/';
  end if;
  if v_clean !~ '^/[a-zA-Z0-9/_-]*$' then
    return;
  end if;
  if length(v_clean) > 1 and right(v_clean, 1) <> '/' then
    v_clean := v_clean || '/';
  end if;
  insert into public.page_views (day, path, views)
  values (current_date, v_clean, 1)
  on conflict (day, path) do update
    set views = public.page_views.views + 1;
end;
$$;

revoke all on function public.track_page_view(text) from public;
grant execute on function public.track_page_view(text) to anon, authenticated;

-- 11. Buckets Storage: fotos privadas (diário) e públicas (depoimentos)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('diario-fotos', 'diario-fotos', false, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('depoimentos-fotos', 'depoimentos-fotos', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "diario_fotos_select_own" on storage.objects;
create policy "diario_fotos_select_own"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'diario-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "diario_fotos_insert_own" on storage.objects;
create policy "diario_fotos_insert_own"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'diario-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "diario_fotos_update_own" on storage.objects;
create policy "diario_fotos_update_own"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'diario-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'diario-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "diario_fotos_delete_own" on storage.objects;
create policy "diario_fotos_delete_own"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'diario-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "depoimentos_fotos_public_read" on storage.objects;
create policy "depoimentos_fotos_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'depoimentos-fotos');

drop policy if exists "depoimentos_fotos_insert_own" on storage.objects;
create policy "depoimentos_fotos_insert_own"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'depoimentos-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "depoimentos_fotos_update_own" on storage.objects;
create policy "depoimentos_fotos_update_own"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'depoimentos-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'depoimentos-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "depoimentos_fotos_delete_own" on storage.objects;
create policy "depoimentos_fotos_delete_own"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'depoimentos-fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- =====================================================================
-- Depois que você (Sávio) criar a sua própria conta no site, promova-a
-- para admin executando UMA vez (ou me avisando por aqui):
--
-- update public.profiles
-- set role = 'admin'
-- where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
-- =====================================================================
