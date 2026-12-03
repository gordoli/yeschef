-- Run after 01-portfolios.sql. Opening times are local to New York.
begin;
set local search_path = public, extensions, pg_catalog;

create type public.venue_kind as enum ('Prep kitchen', 'Restaurant', 'Café');
create type public.space_booking_status as enum ('pending', 'confirmed', 'declined');

create table public.venues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  kind public.venue_kind not null,
  neighborhood text not null check (btrim(neighborhood) <> ''),
  description text not null check (btrim(description) <> ''),
  amenities text[] not null default '{}',
  max_guests integer not null check (max_guests > 0),
  hourly_cents integer not null check (hourly_cents > 0),
  photo_url text,
  photo_alt text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  unique (id, owner_id)
);

create table public.venue_openings (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues(id),
  opening_date date not null,
  start_time time not null,
  end_time time not null check (end_time > start_time),
  is_held boolean not null default false,
  unique (id, venue_id),
  exclude using gist (venue_id with =, tsrange(opening_date + start_time, opening_date + end_time, '[)') with &&)
);

create table public.space_bookings (
  id uuid primary key default gen_random_uuid(),
  opening_id uuid not null,
  venue_id uuid not null,
  host_id uuid not null,
  renter_id uuid not null references auth.users(id),
  title text not null check (char_length(btrim(title)) between 1 and 80),
  headcount integer not null check (headcount > 0),
  notes text not null check (char_length(btrim(notes)) between 1 and 600),
  total_cents integer not null check (total_cents > 0),
  status public.space_booking_status not null default 'pending',
  created_at timestamptz not null default now(),
  foreign key (opening_id, venue_id) references public.venue_openings(id, venue_id),
  foreign key (venue_id, host_id) references public.venues(id, owner_id)
);

create unique index one_active_booking_per_opening on public.space_bookings(opening_id)
  where status in ('pending', 'confirmed');
create index venues_owner on public.venues(owner_id);
create index venue_openings_venue on public.venue_openings(venue_id);
create index space_bookings_renter on public.space_bookings(renter_id);
create index space_bookings_host on public.space_bookings(host_id);
create index space_bookings_venue on public.space_bookings(venue_id);

alter table public.venues enable row level security;
alter table public.venue_openings enable row level security;
alter table public.space_bookings enable row level security;

revoke all on public.venues, public.venue_openings, public.space_bookings from public, anon, authenticated;
grant select on public.venues, public.venue_openings to anon, authenticated;
grant select on public.space_bookings to authenticated;
grant insert (owner_id, slug, name, kind, neighborhood, description, amenities, max_guests, hourly_cents, photo_url, photo_alt, is_published),
  update (slug, name, kind, neighborhood, description, amenities, max_guests, hourly_cents, photo_url, photo_alt, is_published)
  on public.venues to authenticated;
grant insert (venue_id, opening_date, start_time, end_time) on public.venue_openings to authenticated;

create policy "Read published venues" on public.venues for select
  to anon, authenticated using (is_published);

create policy "Read own venue or booked venue" on public.venues for select to authenticated using (
  owner_id = (select auth.uid()) or exists (
    select 1 from public.space_bookings b where b.venue_id = venues.id and b.renter_id = (select auth.uid())
  )
);

create policy "Create own venues" on public.venues for insert
  to authenticated with check (owner_id = (select auth.uid()));

create policy "Edit own venues" on public.venues for update
  to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

create policy "Read public or authorized openings" on public.venue_openings for select
  to anon, authenticated using (
    exists (select 1 from public.venues v where v.id = venue_id and (v.is_published or v.owner_id = (select auth.uid())))
  );

create policy "Read an opening from your booking" on public.venue_openings for select to authenticated using (
  exists (select 1 from public.space_bookings b where b.opening_id = venue_openings.id and b.renter_id = (select auth.uid()))
);

create policy "Add openings to own venue" on public.venue_openings for insert to authenticated with check (
  exists (select 1 from public.venues v where v.id = venue_id and v.owner_id = (select auth.uid()))
);

create policy "Read own space bookings" on public.space_bookings for select
  to authenticated using (renter_id = (select auth.uid()) or host_id = (select auth.uid()));

create function public.space_request_opening(p_opening_id uuid, p_title text, p_headcount integer, p_notes text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  opening public.venue_openings%rowtype;
  venue public.venues%rowtype;
  booking_id uuid;
  total integer;
begin
  if actor is null then raise exception 'Sign in to request an opening.' using errcode = '42501'; end if;
  select * into opening from public.venue_openings where id = p_opening_id for update;
  if not found or opening.is_held then raise exception 'That opening is unavailable.'; end if;
  select * into venue from public.venues where id = opening.venue_id and is_published;
  if not found then raise exception 'That opening is unavailable.'; end if;
  if p_headcount is null or p_headcount < 1 or p_headcount > venue.max_guests then
    raise exception 'Headcount exceeds venue capacity or is missing.';
  end if;
  total := round(venue.hourly_cents::numeric * extract(epoch from (opening.end_time - opening.start_time)) / 3600)::integer;
  insert into public.space_bookings
    (opening_id, venue_id, host_id, renter_id, title, headcount, notes, total_cents)
  values
    (opening.id, venue.id, venue.owner_id, actor, btrim(p_title), p_headcount, btrim(p_notes), total)
  returning id into booking_id;
  update public.venue_openings set is_held = true where id = opening.id;
  return booking_id;
end;
$$;

create function public.space_review_request(p_booking_id uuid, p_accept boolean)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  reviewed_opening uuid;
begin
  if p_accept is null then raise exception 'Choose confirm or decline.'; end if;
  select o.id into reviewed_opening from public.venue_openings o
  join public.space_bookings b on b.opening_id = o.id
  where b.id = p_booking_id and b.host_id = actor for update of o;
  if not found then raise exception 'That booking request is unavailable.' using errcode = '42501'; end if;
  update public.space_bookings
  set status = case when p_accept then 'confirmed'::public.space_booking_status else 'declined'::public.space_booking_status end
  where id = p_booking_id and status = 'pending';
  if not found then raise exception 'This request has already been reviewed.'; end if;
  if not p_accept then
    update public.venue_openings set is_held = false where id = reviewed_opening;
  end if;
  return p_booking_id;
end;
$$;

revoke execute on function public.space_request_opening(uuid, text, integer, text), public.space_review_request(uuid, boolean) from public, anon, authenticated;
grant execute on function public.space_request_opening(uuid, text, integer, text), public.space_review_request(uuid, boolean) to authenticated;

commit;
