-- Run in the Supabase SQL Editor on a new YesChef project.
begin;

create schema if not exists extensions;
create extension if not exists btree_gist with schema extensions;

create table public.cook_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  neighborhood text not null check (char_length(btrim(neighborhood)) between 1 and 80),
  headline text not null default '',
  bio text not null default '' check (char_length(bio) <= 500),
  specialties text[] not null default '{}',
  projects text[] not null default '{}',
  availability text not null default '' check (char_length(availability) <= 150),
  instagram_url text check (instagram_url ~ '^https://(www\.)?instagram\.com/[A-Za-z0-9._]+/?$'),
  website_url text check (website_url ~ '^https://[^[:space:]]+$'),
  portrait_url text,
  portrait_alt text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.cook_portfolio_photos (
  id uuid primary key default gen_random_uuid(),
  cook_id uuid not null references public.cook_profiles(user_id) on delete cascade,
  image_url text not null check (btrim(image_url) <> ''),
  alt text not null check (btrim(alt) <> ''),
  caption text not null default '',
  position integer not null check (position >= 0),
  unique (cook_id, position)
);

alter table public.cook_profiles enable row level security;
alter table public.cook_portfolio_photos enable row level security;

revoke all on public.cook_profiles, public.cook_portfolio_photos from public, anon, authenticated;
grant select on public.cook_profiles, public.cook_portfolio_photos to anon, authenticated;
grant insert, update on public.cook_profiles to authenticated;
grant insert, update, delete on public.cook_portfolio_photos to authenticated;

create policy "Read published or own cook profile" on public.cook_profiles for select
  to anon, authenticated using (is_published or user_id = (select auth.uid()));

create policy "Create own cook profile" on public.cook_profiles for insert
  to authenticated with check (user_id = (select auth.uid()));

create policy "Edit own cook profile" on public.cook_profiles for update
  to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "Read published or own portfolio photos" on public.cook_portfolio_photos for select
  to anon, authenticated using (
    exists (select 1 from public.cook_profiles p where p.user_id = cook_id)
  );

create policy "Manage own portfolio photos" on public.cook_portfolio_photos for all
  to authenticated using (cook_id = (select auth.uid())) with check (cook_id = (select auth.uid()));

commit;
