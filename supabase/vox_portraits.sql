-- Public bucket for Vox picts: green pict-feed portraits shown when a vox rings and in the Vox log.
-- Kept apart from character-images so these never get used as normal faces on the sheet, map or turn bar.
-- File name = the speaker as written in the vox "From" field, lowercased with hyphens, e.g. gaius.png,
-- talia-voss.png, deacon-morrow.png. Matching rule is in vox.js (any name word of 3+ letters; most words wins).
insert into storage.buckets (id, name, public, allowed_mime_types)
values ('vox-portraits','vox-portraits', true, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;
create or replace function public.vox_portraits() returns setof text
language sql stable security definer set search_path='' as $$
  select name from storage.objects where bucket_id='vox-portraits' and name not like '%/%';
$$;
grant execute on function public.vox_portraits() to anon, authenticated;
