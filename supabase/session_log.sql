-- Rogue Trader Manifest: the running campaign log shown in gm.html's "Session log" tab.
-- Written only by the weekly session-log updater (it reads each new Wispr transcript and writes this row with SQL),
-- so the GM page never saves it and can't overwrite it. GM-only to read: it holds secrets.
-- data = {v, updated, source, processed:[wispr meeting ids], state_md, sessions:[{n,date,title,md,meeting}]}
create table if not exists public.session_log (
  party text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.session_log enable row level security;

create or replace function public.session_log_get(p_party text, p_pin text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.map_pin_ok(p_party, p_pin) then raise exception 'GM PIN required'; end if;
  return coalesce((select jsonb_build_object('data', data, 'updated_at', updated_at) from public.session_log where party = upper(p_party)),
                  jsonb_build_object('data', '{}'::jsonb, 'updated_at', null));
end $$;
grant execute on function public.session_log_get(text, text) to anon, authenticated;

-- Backups the updater takes before each write (one row per run).
create table if not exists public.gm_data_history (
  id bigserial primary key,
  party text not null,
  kind text not null,          -- 'gm_data' or 'session_log'
  data jsonb not null,
  note text,
  taken_at timestamptz not null default now()
);
alter table public.gm_data_history enable row level security;
