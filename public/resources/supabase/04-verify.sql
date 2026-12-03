-- Run after the steps you want to use. This check is read-only.
-- Each applied table should have table_exists = true and row_security = true.
-- Crew uses the first four tables. Spaces uses the final three.
with expected(table_name) as (
  values ('cook_profiles'), ('cook_portfolio_photos'), ('crew_shifts'), ('crew_responses'),
         ('venues'), ('venue_openings'), ('space_bookings')
)
select table_name, c.oid is not null as table_exists, c.relrowsecurity as row_security
from expected
left join pg_catalog.pg_class c on c.relname = table_name
  and c.relnamespace = 'public'::regnamespace and c.relkind = 'r'
order by table_name;

-- Applied RPCs should have rpc_exists and authenticated_can_execute true, anon_can_execute false.
with expected(signature) as (
  values ('public.crew_post_shift(text,text,date,time,time,integer,text,uuid)'),
         ('public.crew_apply(uuid)'), ('public.crew_offer_booking(uuid)'),
         ('public.crew_answer_booking(uuid,boolean)'),
         ('public.space_request_opening(uuid,text,integer,text)'),
         ('public.space_review_request(uuid,boolean)')
)
select signature, p.oid is not null as rpc_exists,
       pg_catalog.has_function_privilege('authenticated', p.oid, 'execute') as authenticated_can_execute,
       pg_catalog.has_function_privilege('anon', p.oid, 'execute') as anon_can_execute
from expected left join pg_catalog.pg_proc p on p.oid = to_regprocedure(signature)
order by signature;
