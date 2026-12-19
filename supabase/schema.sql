-- =====================================================================
-- Rota Plena — Schema Supabase (Área de Usuário, Diário e Depoimentos)
-- Cole este arquivo inteiro no SQL Editor do Supabase e clique em "Run".
-- =====================================================================

-- Extensão para UUID
create extension if not exists pgcrypto;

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
  on public.testimonials (status, created_at desc);

create index if not exists idx_testimonials_user
  on public.testimonials (user_id, created_at desc);

-- 4. Atualização automática de updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_diary_updated on public.diary_entries;
create trigger trg_diary_updated
  before update on public.diary_entries
  for each row execute function public.set_updated_at();

drop trigger if exists trg_testimonials_updated on public.testimonials;
create trigger trg_testimonials_updated
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- 5. Criação automática do perfil ao cadastrar usuário
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 6. Helper para verificar se o usuário autenticado é admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- 7. Força novos depoimentos a sempre entrarem como "pendente" (não-admins)
create or replace function public.enforce_testimonial_moderation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.status := 'pendente';
    elsif tg_op = 'UPDATE' then
      -- Ao editar um depoimento, ele volta para moderação e não pode se auto-aprovar
      new.status := 'pendente';
      new.user_id := old.user_id;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_testimonials_moderation on public.testimonials;
create trigger trg_testimonials_moderation
  before insert or update on public.testimonials
  for each row execute function public.enforce_testimonial_moderation();

-- 8. Impede que um usuário comum altere o próprio campo role para admin
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    new.role := old.role;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

-- 9. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.diary_entries enable row level security;
alter table public.testimonials enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'member');

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policies: diary_entries (strictly private to owner)
drop policy if exists "diary_select_own" on public.diary_entries;
create policy "diary_select_own"
  on public.diary_entries for select
  using (auth.uid() = user_id);

drop policy if exists "diary_insert_own" on public.diary_entries;
create policy "diary_insert_own"
  on public.diary_entries for insert
  with check (auth.uid() = user_id);

drop policy if exists "diary_update_own" on public.diary_entries;
create policy "diary_update_own"
  on public.diary_entries for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "diary_delete_own" on public.diary_entries;
create policy "diary_delete_own"
  on public.diary_entries for delete
  using (auth.uid() = user_id);

-- Policies: testimonials
drop policy if exists "testimonials_select_public_or_own_or_admin" on public.testimonials;
create policy "testimonials_select_public_or_own_or_admin"
  on public.testimonials for select
  using (
    (status = 'aprovado' and consent_public = true)
    or auth.uid() = user_id
    or public.is_admin()
  );

drop policy if exists "testimonials_insert_own" on public.testimonials;
create policy "testimonials_insert_own"
  on public.testimonials for insert
  with check (auth.uid() = user_id and status = 'pendente');

drop policy if exists "testimonials_update_own_or_admin" on public.testimonials;
create policy "testimonials_update_own_or_admin"
  on public.testimonials for update
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

drop policy if exists "testimonials_delete_own_or_admin" on public.testimonials;
create policy "testimonials_delete_own_or_admin"
  on public.testimonials for delete
  using (auth.uid() = user_id or public.is_admin());

-- 10. Exclusão definitiva da própria conta e dados (LGPD)
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if auth.uid() is null then
    raise exception 'Usuário não autenticado.';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;

-- 11. Estrutura opcional de fotos (bucket Storage — descomente quando quiser ativar upload)
-- insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
-- values ('rota-plena-fotos', 'rota-plena-fotos', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
-- on conflict (id) do nothing;
--
-- create policy "fotos_public_read" on storage.objects for select
--   using (bucket_id = 'rota-plena-fotos');
-- create policy "fotos_user_upload" on storage.objects for insert
--   with check (bucket_id = 'rota-plena-fotos' and (storage.foldername(name))[1] = auth.uid()::text);
-- create policy "fotos_user_delete" on storage.objects for delete
--   using (bucket_id = 'rota-plena-fotos' and (storage.foldername(name))[1] = auth.uid()::text);

-- =====================================================================
-- Depois que você (Sávio) criar a sua própria conta no site, promova-a
-- para admin executando UMA vez (trocando pelo seu e-mail real):
--
-- update public.profiles
-- set role = 'admin'
-- where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
-- =====================================================================
