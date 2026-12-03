-- Run after 01-portfolios.sql. Dates and times are local to New York.
begin;
set local search_path = public, extensions, pg_catalog;

create type public.crew_shift_visibility as enum ('open', 'direct');
create type public.crew_response_status as enum ('applied', 'invited', 'booked', 'declined', 'closed');

create table public.crew_shifts (
  id uuid primary key default gen_random_uuid(),
  chef_id uuid not null references auth.users(id),
  kitchen_name text not null check (char_length(btrim(kitchen_name)) between 1 and 80),
  title text not null check (char_length(btrim(title)) between 1 and 80),
  shift_date date not null,
  start_time time not null,
  end_time time not null check (end_time > start_time),
  pay_cents integer not null check (pay_cents > 0),
  details text not null check (char_length(btrim(details)) between 1 and 600),
  visibility public.crew_shift_visibility not null,
  is_filled boolean not null default false,
  created_at timestamptz not null default now(),
  unique (id, chef_id)
);

create table public.crew_responses (
  id uuid primary key default gen_random_uuid(),
  shift_id uuid not null,
  chef_id uuid not null,
  cook_id uuid not null references public.cook_profiles(user_id),
  status public.crew_response_status not null,
  booked_range tsrange,
  created_at timestamptz not null default now(),
  foreign key (shift_id, chef_id) references public.crew_shifts(id, chef_id) on delete cascade,
  unique (shift_id, cook_id),
  check ((status = 'booked') = (booked_range is not null)),
  exclude using gist (cook_id with =, booked_range with &&) where (status = 'booked')
);

create unique index crew_one_active_offer_per_shift on public.crew_responses(shift_id)
  where status in ('invited', 'booked');
create index crew_shifts_chef on public.crew_shifts(chef_id);
create index crew_responses_cook on public.crew_responses(cook_id);
create index crew_responses_chef on public.crew_responses(chef_id);

alter table public.crew_shifts enable row level security;
alter table public.crew_responses enable row level security;

revoke all on public.crew_shifts, public.crew_responses from public, anon, authenticated;
grant select on public.crew_shifts to anon, authenticated;
grant select on public.crew_responses to authenticated;

create policy "Read open shifts" on public.crew_shifts for select
  to anon, authenticated using (visibility = 'open');

create policy "Read own private shifts" on public.crew_shifts for select to authenticated using (
  chef_id = (select auth.uid()) or exists (
    select 1 from public.crew_responses r where r.shift_id = crew_shifts.id and r.cook_id = (select auth.uid())
  )
);

create policy "Read own Crew responses" on public.crew_responses for select
  to authenticated using (chef_id = (select auth.uid()) or cook_id = (select auth.uid()));

create function public.crew_post_shift(
  p_kitchen_name text, p_title text, p_shift_date date, p_start_time time,
  p_end_time time, p_pay_cents integer, p_details text, p_cook_id uuid default null
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  new_shift uuid;
  shift_visibility public.crew_shift_visibility := 'open';
begin
  if actor is null then raise exception 'Sign in to post a shift.' using errcode = '42501'; end if;
  if p_cook_id is not null then
    if p_cook_id = actor or not exists (
      select 1 from public.cook_profiles where user_id = p_cook_id and is_published
    ) then raise exception 'Choose an available cook.'; end if;
    shift_visibility := 'direct';
  end if;
  insert into public.crew_shifts
    (chef_id, kitchen_name, title, shift_date, start_time, end_time, pay_cents, details, visibility)
  values
    (actor, btrim(p_kitchen_name), btrim(p_title), p_shift_date, p_start_time, p_end_time, p_pay_cents, btrim(p_details), shift_visibility)
  returning id into new_shift;
  if p_cook_id is not null then
    insert into public.crew_responses (shift_id, chef_id, cook_id, status)
    values (new_shift, actor, p_cook_id, 'invited');
  end if;
  return new_shift;
end;
$$;

create function public.crew_apply(p_shift_id uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  shift_row public.crew_shifts%rowtype;
  new_response uuid;
begin
  if actor is null or not exists (select 1 from public.cook_profiles where user_id = actor and is_published) then
    raise exception 'Publish a cook profile before applying.' using errcode = '42501';
  end if;
  select * into shift_row from public.crew_shifts where id = p_shift_id for update;
  if not found or shift_row.visibility <> 'open' or shift_row.is_filled or shift_row.chef_id = actor then
    raise exception 'That shift is unavailable.';
  end if;
  insert into public.crew_responses (shift_id, chef_id, cook_id, status)
  values (p_shift_id, shift_row.chef_id, actor, 'applied') returning id into new_response;
  return new_response;
end;
$$;

create function public.crew_offer_booking(p_response_id uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  shift_id uuid;
begin
  select s.id into shift_id from public.crew_shifts s
  join public.crew_responses r on r.shift_id = s.id
  where r.id = p_response_id and s.chef_id = actor and not s.is_filled for update of s;
  if not found then raise exception 'That shift is unavailable.' using errcode = '42501'; end if;
  update public.crew_responses set status = 'invited'
  where id = p_response_id and status = 'applied';
  if not found then raise exception 'That application is unavailable.'; end if;
  return shift_id;
end;
$$;

create function public.crew_answer_booking(p_response_id uuid, p_accept boolean)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  shift_row public.crew_shifts%rowtype;
begin
  if p_accept is null then raise exception 'Choose accept or decline.'; end if;
  select s.* into shift_row from public.crew_shifts s
  join public.crew_responses r on r.shift_id = s.id
  where r.id = p_response_id and r.cook_id = actor and not s.is_filled for update of s;
  if not found then raise exception 'That booking offer is unavailable.' using errcode = '42501'; end if;
  if p_accept then
    update public.crew_responses
    set status = 'booked', booked_range = tsrange(shift_row.shift_date + shift_row.start_time, shift_row.shift_date + shift_row.end_time, '[)')
    where id = p_response_id and status = 'invited';
    if not found then raise exception 'That booking offer is unavailable.'; end if;
    update public.crew_responses set status = 'closed' where shift_id = shift_row.id and status = 'applied';
    update public.crew_shifts set is_filled = true where id = shift_row.id;
  else
    update public.crew_responses set status = 'declined' where id = p_response_id and status = 'invited';
    if not found then raise exception 'That booking offer is unavailable.'; end if;
  end if;
  return shift_row.id;
end;
$$;

revoke execute on function public.crew_post_shift(text, text, date, time, time, integer, text, uuid) from public, anon, authenticated;
revoke execute on function public.crew_apply(uuid), public.crew_offer_booking(uuid), public.crew_answer_booking(uuid, boolean) from public, anon, authenticated;
grant execute on function public.crew_post_shift(text, text, date, time, time, integer, text, uuid) to authenticated;
grant execute on function public.crew_apply(uuid), public.crew_offer_booking(uuid), public.crew_answer_booking(uuid, boolean) to authenticated;

commit;
