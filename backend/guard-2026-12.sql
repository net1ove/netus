-- Net1ove: เพิ่มการป้องกันหลังบ้าน (ผู้สั่งอนุมัติ 26 ธ.ค. 2026)
-- 1) ตัวกรองข้อมูลฟอร์ม: ไม่รับแท็ก HTML ทุกแบบที่รันโค้ดได้ ("รักนะ <3" ยังใช้ได้)
create or replace function public.data_ok(p jsonb) returns void
language plpgsql immutable set search_path = public as $$
begin
  if p is null then raise exception 'missing'; end if;
  if pg_column_size(p) > 65536 then raise exception 'ข้อความยาวเกินไป กรุณาลดข้อความลงแล้วส่งใหม่'; end if;
  if p::text ~* '(onerror|onload|javascript:|<[^>]*[\s/"'']on[a-z]+\s*=|<\s*script|</?(script|iframe|frame|object|embed|img|image|svg|math|video|audio|source|details|marquee|style|link|meta|base|body|html|form|input|button|select|textarea|template|dialog)[\s/>])'
    then raise exception 'มีข้อความบางคำที่ระบบรับไม่ได้ กรุณาแก้แล้วส่งใหม่'; end if;
end $$;
revoke all on function public.data_ok(jsonb) from public, anon, authenticated;

-- 2) ที่เก็บสลิปส่วนตัว (เปิดดูได้เฉพาะร้านที่ล็อกอิน) + ที่เก็บไฟล์สำรอง
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
  values ('slips','slips',false,15728640,array['image/*']) on conflict (id) do nothing;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
  values ('backup','backup',false,52428800,array['application/json']) on conflict (id) do nothing;

-- 3) กติกาอัปโหลดของลูกค้า: ชื่อ/ชนิดไฟล์ จำนวนต่อออเดอร์ และเพดานรวมต่อชั่วโมง
create or replace function public.up_ok(p_bucket text, p_name text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare f text := split_part(p_name,'/',2); n int; b bigint;
begin
  if p_bucket = 'slips' then
    if p_name !~* '^orders/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/slip[a-z0-9_-]{0,40}\.(jpg|jpeg|png|webp|heic|heif|gif|avif|bmp)$' then return false; end if;
    if (select count(*) from storage.objects o where o.bucket_id='slips' and o.name like 'orders/'||f||'/%') >= 15 then return false; end if;
    return (select count(*) from storage.objects o where o.bucket_id='slips' and o.created_at > now()-interval '1 hour') < 600;
  elsif p_bucket = 'media' then
    if p_name !~* '^orders/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/[a-z0-9_-]{1,80}\.(jpg|jpeg|png|webp|heic|heif|gif|avif|bmp|mp4|mov|m4v|webm|3gp|mkv|avi|mpg|mpeg|mp3|m4a|aac|wav|ogg|oga|opus|flac|aif|aiff|caf|amr|wma)$' then return false; end if;
    if exists(select 1 from public.orders r where r.id::text = lower(f) and r.status='approved') then return false; end if;
    if (select count(*) from storage.objects o where o.bucket_id='media' and o.name like 'orders/'||f||'/%') >= 80 then return false; end if;
    select count(*), coalesce(sum((o.metadata->>'size')::bigint),0) into n,b from storage.objects o where o.bucket_id='media' and o.created_at > now()-interval '1 hour';
    return n < 1000 and b < 629145600;
  end if;
  return false;
end $$;
revoke all on function public.up_ok(text,text) from public;
grant execute on function public.up_ok(text,text) to anon, authenticated;
update storage.buckets set allowed_mime_types = array['image/*','video/*','audio/*','application/octet-stream','application/ogg'] where id='media';
drop policy if exists media_anon_upload on storage.objects;
create policy media_anon_upload on storage.objects for insert to anon with check (bucket_id='media' and public.up_ok(bucket_id,name));
drop policy if exists slips_anon_upload on storage.objects;
create policy slips_anon_upload on storage.objects for insert to anon, authenticated with check (bucket_id='slips' and public.up_ok(bucket_id,name));
drop policy if exists slips_owner_all on storage.objects;
create policy slips_owner_all on storage.objects for all to authenticated using (bucket_id='slips') with check (bucket_id='slips');
drop policy if exists backup_owner_read on storage.objects;
create policy backup_owner_read on storage.objects for select to authenticated using (bucket_id='backup');

-- 4) กันยิงออเดอร์ปลอมจนร้านเต็ม: ต่อเครือข่าย 10 ครั้ง/10 นาที (เดิม) + 25 ครั้ง/ชม. · เพดานรวม 200 → 500/ชม.
do $do$ declare d text; begin
  select pg_get_functiondef('public.buy_order'::regproc) into d;
  if d not like '%buy_order_h%' then
    d := replace(d, $q$perform public.rl_hit('buy_order', 10, interval '10 minutes', 200);$q$,
      $q$perform public.rl_hit('buy_order_h', 25, interval '1 hour');
  perform public.rl_hit('buy_order', 10, interval '10 minutes', 500);$q$); execute d; end if;
  select pg_get_functiondef('public.submit_order'::regproc) into d;
  if d not like '%submit_order_h%' then
    d := replace(d, $q$perform public.rl_hit('submit_order', 10, interval '10 minutes', 200);$q$,
      $q$perform public.rl_hit('submit_order_h', 25, interval '1 hour');
  perform public.rl_hit('submit_order', 10, interval '10 minutes', 500);$q$); execute d; end if;
end $do$;
