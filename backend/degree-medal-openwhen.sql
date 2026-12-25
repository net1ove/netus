-- Proud of You (degree) + Number One (medal) + Open When… (openwhen) (ซินอนุญาต 26 ธ.ค. 2026 ขึ้นหน้าร้าน ราคา 49/99): เพิ่ม 3 ชื่อในรายชื่อเทมเพลตที่สั่งซื้อในเว็บได้ (นิยามเดิมจาก DB ตรวจ 26 ธ.ค. เปลี่ยนแค่รายชื่อ)
CREATE OR REPLACE FUNCTION public.buy_order(p_id uuid, p_tpl text, p_slip text, p_nick text DEFAULT NULL::text, p_pin text DEFAULT NULL::text, p_plan text DEFAULT 'normal'::text, p_amount numeric DEFAULT NULL::numeric)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t uuid;
begin
  if p_id is null or p_tpl not in ('gacha','cinema','ocean','bloom','wish','vip','orbit','cozy','passport','keepsake','lantern','crumple','scent','momtin','fireworks','plush','seed','papercut','degree','medal','openwhen') then raise exception 'bad order'; end if;
  if p_slip is null or p_slip not like 'orders/'||p_id::text||'/slip.%' then raise exception 'bad slip'; end if;
  if p_pin is not null and p_pin !~ '^[0-9]{4}$' then raise exception 'bad pin'; end if;
  if coalesce(p_plan,'') not in ('normal','premium') then raise exception 'bad plan'; end if;
  if p_amount is not null and (p_amount<0 or p_amount>100000) then raise exception 'bad amount'; end if;
  perform public.rl_hit('buy_order', 10, interval '10 minutes', 200);
  insert into public.orders(id,status,data,web,tpl,pay,slip,nick,unread,pin_hash,plan,amount)
    values (p_id,'paid',jsonb_build_object('tpl',p_tpl),true,p_tpl,'sent',p_slip,left(nullif(trim(p_nick),''),60),1,
      case when p_pin is null then null else extensions.crypt(p_pin, extensions.gen_salt('bf',8)) end, p_plan, p_amount)
    returning token into t;
  return jsonb_build_object('no',upper(left(p_id::text,8)),'token',t);
end $function$;
