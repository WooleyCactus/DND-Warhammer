-- Public bucket for player and companion portraits + a lister the sheets, map and GM screen call once.
-- File name = the character's first name (+ more name words), e.g. garrus-rook.png, or the character id.
-- See portraits.js for the matching rule. "-full" files are full-body versions and aren't used for faces.
-- No size limit: ChatGPT 1024x1024 PNGs are often 2-3 MB.
insert into storage.buckets (id, name, public, allowed_mime_types)
values ('character-images','character-images', true, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;
create or replace function public.character_images() returns setof text
language sql stable security definer set search_path='' as $$
  select name from storage.objects where bucket_id='character-images' and name not like '%/%';
$$;
grant execute on function public.character_images() to anon, authenticated;
