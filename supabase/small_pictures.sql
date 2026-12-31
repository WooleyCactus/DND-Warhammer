-- Small WebP copies of the pictures. A copy of <bucket>/<file> is <bucket>/s/<file>.webp ("garrus.png" -> "s/garrus.png.webp"),
-- made by the edge function small-pictures. The four list functions skip anything in a folder, so copies never show up as pictures.
-- small_pictures(): {have: {bucket: {file: version}}, todo: number of pictures with no copy, or one older than the picture}.
-- The version goes in the copy's address, so a replaced picture gets a new address and copies can be cached for a year.
create or replace function public.small_pictures() returns json
language sql stable security definer set search_path='' as $$
  with p as (
    select o.bucket_id b, o.name n, extract(epoch from o.updated_at)::bigint v, coalesce(s.updated_at >= o.updated_at, false) ok
    from storage.objects o left join storage.objects s on s.bucket_id=o.bucket_id and s.name='s/'||o.name||'.webp'
    where o.bucket_id in ('item-images','monster-images','character-images','vox-portraits') and o.name not like '%/%'
      and o.metadata->>'mimetype' like 'image/%' and coalesce((o.metadata->>'size')::bigint,0)>0)
  select json_build_object('have',(select coalesce(json_object_agg(b,m),'{}'::json) from (select b, json_object_agg(n,v) m from p where ok group by b) x),
    'todo',(select count(*) from p where not ok));
$$;
grant execute on function public.small_pictures() to anon, authenticated;

-- The edge function's work list. Server only.
create or replace function public.small_pictures_todo(p_limit int default 1) returns table(bucket text, name text)
language sql volatile security definer set search_path='' as $$
  select o.bucket_id, o.name
  from storage.objects o left join storage.objects s on s.bucket_id=o.bucket_id and s.name='s/'||o.name||'.webp'
  where o.bucket_id in ('item-images','monster-images','character-images','vox-portraits') and o.name not like '%/%'
    and o.metadata->>'mimetype' like 'image/%' and coalesce((o.metadata->>'size')::bigint,0)>0
    and (s.updated_at is null or s.updated_at<o.updated_at)
  order by random() limit least(p_limit,10);
$$;
revoke execute on function public.small_pictures_todo(int) from public, anon, authenticated;
grant execute on function public.small_pictures_todo(int) to service_role;
