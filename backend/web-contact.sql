-- ลูกค้าที่สั่งซื้อในเว็บต้องกรอกไลน์/เบอร์ในฟอร์มด้วย (ซินสั่ง 23 ธ.ค. 2026 "1ก 2ก อนุญาต")
-- เก็บแยกในคอลัมน์ contact (ไม่ใส่ใน data เพราะหน้าแฟนอ่าน data ได้) · ค่าเดิมจาก DB ตรวจ 23 ธ.ค. + p_contact
begin;
drop function if exists public.submit_paid(uuid,uuid,jsonb);
create or replace function public.submit_paid(p_id uuid, p_token uuid, p_data jsonb, p_contact text default null)
 returns text language plpgsql security definer set search_path to 'public'
as $function$
begin
  perform public.data_ok(p_data);
  perform public.rl_hit('submit_paid', 15, interval '10 minutes');
  update public.orders set data=p_data||jsonb_build_object('tpl',tpl),status='pending',unread=unread+1,
      contact=coalesce(nullif(left(btrim(coalesce(p_contact,'')),200),''),contact)
    where id=p_id and token=p_token and web and status in ('paid','pending');
  if not found then raise exception 'ออเดอร์นี้แก้ไม่ได้แล้ว'; end if;
  return upper(left(p_id::text,8));
end $function$;
revoke all on function public.submit_paid(uuid,uuid,jsonb,text) from public;
grant execute on function public.submit_paid(uuid,uuid,jsonb,text) to anon, authenticated;
commit;
notify pgrst, 'reload schema';
