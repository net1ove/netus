-- Net1ove: แยกบัญชีหลังบ้าน บัง/ซิน + รหัสชั้นที่ 2 จากแอปมือถือ (บังยืนยัน 27 ธ.ค. 2026)
-- บัญชีบัง/ซิน เห็นข้อมูลได้เมื่อผ่านรหัสชั้นที่ 2 แล้ว (aal2) เท่านั้น · บัญชีเดิมใช้ได้จนกว่าทั้งสองบัญชีพร้อม แล้วปิดเอง
create table if not exists public.staff(uid uuid primary key references auth.users(id) on delete cascade, who text not null unique, created_at timestamptz not null default now());
alter table public.staff enable row level security;
revoke all on public.staff from anon, authenticated;
grant select, insert, delete on public.staff to service_role;
insert into public.staff(uid,who) select id,'owner' from auth.users where email='owner@netus.app' on conflict do nothing;

create or replace function public.staff_ready(p_who text) returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.staff s join auth.mfa_factors f on f.user_id=s.uid and f.status='verified' where s.who=p_who) $$;
create or replace function public.is_shop() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select case when s.who='owner' then not (public.staff_ready('bang') and public.staff_ready('zin'))
    else coalesce(auth.jwt()->>'aal','')='aal2' end from public.staff s where s.uid=auth.uid()),false) $$;
create or replace function public.staff_state() returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('me',(select who from public.staff where uid=auth.uid()),'shop',public.is_shop(),
    'bang',case when public.staff_ready('bang') then 'ready' when exists(select 1 from public.staff where who='bang') then 'made' else 'none' end,
    'zin', case when public.staff_ready('zin')  then 'ready' when exists(select 1 from public.staff where who='zin')  then 'made' else 'none' end) $$;
revoke all on function public.staff_ready(text), public.is_shop(), public.staff_state() from public, anon;
revoke all on function public.staff_ready(text) from authenticated;
grant execute on function public.is_shop(), public.staff_state() to authenticated;

drop policy if exists owner_all on public.orders;      create policy owner_all on public.orders      for all to authenticated using ((select public.is_shop())) with check ((select public.is_shop()));
drop policy if exists owner_all on public.order_msgs;  create policy owner_all on public.order_msgs  for all to authenticated using ((select public.is_shop())) with check ((select public.is_shop()));
drop policy if exists "owner all" on public.push_subs; create policy "owner all" on public.push_subs for all to authenticated using ((select public.is_shop())) with check ((select public.is_shop()));
drop policy if exists media_owner_all on storage.objects;   create policy media_owner_all on storage.objects   for all to authenticated using (bucket_id='media' and (select public.is_shop())) with check (bucket_id='media' and (select public.is_shop()));
drop policy if exists slips_owner_all on storage.objects;   create policy slips_owner_all on storage.objects   for all to authenticated using (bucket_id='slips' and (select public.is_shop())) with check (bucket_id='slips' and (select public.is_shop()));
drop policy if exists backup_owner_read on storage.objects; create policy backup_owner_read on storage.objects for select to authenticated using (bucket_id='backup' and (select public.is_shop()));
do $d$ declare s text; begin select pg_get_functiondef('public.junk_files()'::regprocedure) into s;
  if s not like '%is_shop%' then s := replace(s,'where not exists (select 1 from public.orders r','where (select public.is_shop()) and not exists (select 1 from public.orders r'); execute s; end if; end $d$;

-- บันทึกว่าใครกดอะไร (อนุมัติ/เงิน/แพ็ก/ซ่อน/ลบ)
create table if not exists public.order_log(id bigint generated always as identity primary key, order_id uuid not null, no8 text not null, who text not null, act text not null, at timestamptz not null default now());
create index if not exists order_log_o on public.order_log(order_id, id desc);
alter table public.order_log enable row level security;
revoke all on public.order_log from anon, authenticated; grant select on public.order_log to authenticated; grant select on public.order_log to service_role;
drop policy if exists log_read on public.order_log; create policy log_read on public.order_log for select to authenticated using ((select public.is_shop()));
create or replace function public.log_staff() returns trigger language plpgsql security definer set search_path = public as $$
declare w text := (select who from public.staff where uid=auth.uid()); a text[] := '{}';
begin
  if w is null then return null; end if;
  if tg_op='DELETE' then a := array['ลบออเดอร์'];
  else
    if new.status is distinct from old.status then a := a || case new.status when 'approved' then case new.plan when 'premium' then 'อนุมัติ (ถาวร)' else 'อนุมัติ (30 วัน)' end when 'rejected' then 'ไม่ผ่าน' when 'pending' then 'กลับไปรอตรวจ' else new.status end; end if;
    if new.pay is distinct from old.pay then a := a || case new.pay when 'ok' then 'เงินเข้าแล้ว' when 'bad' then 'สลิปไม่ถูก' else 'สลิปรอตรวจ' end; end if;
    if new.hidden is distinct from old.hidden then a := a || case when new.hidden then 'ซ่อน' else 'เอากลับมา' end; end if;
  end if;
  if array_length(a,1)>0 then insert into public.order_log(order_id,no8,who,act) values (old.id,upper(left(old.id::text,8)),w,array_to_string(a,' + ')); end if;
  return null;
end $$;
revoke all on function public.log_staff() from public, anon, authenticated;
drop trigger if exists orders_log on public.orders;
create trigger orders_log after update of status,pay,hidden or delete on public.orders for each row execute function public.log_staff();
