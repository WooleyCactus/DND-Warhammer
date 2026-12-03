-- Public bucket for monster-type portraits + a lister the map and GM screen call once.
-- File name = Bestiary id (bestiary.js) + .webp/.png/.jpg, e.g. ork-boy.webp
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('monster-images','monster-images',true, 2097152, array['image/webp','image/png','image/jpeg'])
on conflict (id) do update set public=true;
create or replace function public.monster_images() returns setof text
language sql stable security definer set search_path='' as $$
  select name from storage.objects where bucket_id='monster-images' and name not like '%/%';
$$;
grant execute on function public.monster_images() to anon, authenticated;
