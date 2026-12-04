-- Enemy codex: what each party has learned about monster types (GM reveals it by hand, never automatic).
-- One row per party. data = {types:{<bestiary id>:{fought:bool, e:[{id,k,t}]}}}
--   k = 'tag' (psyker, daemon...), 'tactic', 'weak', 'res', 'note'.
-- Only revealed entries are stored here, so anyone with the party code may read it. Writes need the GM PIN.
create table if not exists public.codex_known (
  party text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.codex_known enable row level security;   -- no policies: closed to direct access
revoke all on public.codex_known from anon, authenticated;

create or replace function public.codex_known_get(p_party text)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce((select data from public.codex_known where party = upper(p_party)), '{}'::jsonb);
$$;

create or replace function public.codex_known_set(p_party text, p_pin text, p_data jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.map_pin_ok(p_party, p_pin) then raise exception 'GM PIN required'; end if;
  if octet_length(coalesce(p_data, '{}'::jsonb)::text) > 300000 then raise exception 'codex too large'; end if;
  insert into public.codex_known (party, data, updated_at) values (upper(p_party), coalesce(p_data, '{}'::jsonb), now())
  on conflict (party) do update set data = excluded.data, updated_at = now();
end $$;
grant execute on function public.codex_known_get(text), public.codex_known_set(text,text,jsonb) to anon, authenticated;
