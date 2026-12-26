-- Net1ove: ลบข้อมูลส่วนตัวลูกค้าของแพ็ก 30 วัน เมื่อหมดอายุเกิน 30 วัน (บังยืนยัน 27 ธ.ค. 2026)
-- ลบ: เบอร์ ชื่อเล่น จดหมาย/ชื่อ/ข้อความทั้งหมดในงาน รหัสติดตาม แชต · เหลือ: เลขออเดอร์ แบบ แพ็ก ยอดเงิน วันที่ (ไว้ดูบัญชี)
-- ไม่แตะ: แพ็กถาวร, งานที่ยังไม่อนุมัติ/ไม่ผ่าน, งานที่ไฟล์ยังไม่ถูกลบ
alter table public.orders add column if not exists wiped_at timestamptz;
create or replace function public.wipe_expired() returns int
language plpgsql security definer set search_path = public as $$
declare ids uuid[];
begin
  select coalesce(array_agg(id),'{}') into ids from public.orders
    where status='approved' and plan='normal' and purged_at is not null and wiped_at is null
      and expires_at is not null and expires_at < now() - interval '30 days';
  delete from public.order_msgs where order_id = any(ids);
  update public.orders set data=jsonb_build_object('tpl',coalesce(tpl,data->>'tpl')), contact=null, nick=null, pin_hash=null, slip=null, wiped_at=now() where id = any(ids);
  return coalesce(array_length(ids,1),0);
end $$;
revoke all on function public.wipe_expired() from public, anon, authenticated;
select cron.schedule('netus-wipe','37 3 * * *','select public.wipe_expired()');
