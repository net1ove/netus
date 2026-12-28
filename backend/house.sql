-- เกมบ้านของเราสองคน (house/): เก็บบ้านไว้ในฐานข้อมูลร้าน (ผู้สั่งอนุมัติ 28 ธ.ค. 2026)
-- 1 แถว = ของ 1 ชิ้นในบ้าน อันที่ใหม่กว่าชนะ · คนนอกแตะตารางตรงๆ ไม่ได้ ต้องผ่าน 3 ฟังก์ชันและรู้รหัสบ้าน 8 ตัว
-- เพดาน: ชิ้นละ 200KB · บ้านละ 8MB / 4000 ชิ้น · รวมทุกบ้าน 250MB (กันพื้นที่ออเดอร์ของร้านเต็ม)
create table if not exists public.house_kv (
  code text not null check (code ~ '^[A-HJ-NP-Z2-9]{8}$'),
  k text not null check (length(k) between 1 and 80),
  v jsonb, t bigint not null, n int not null default 0,
  primary key (code, k));
alter table public.house_kv enable row level security;
revoke all on public.house_kv from public, anon, authenticated;

create or replace function public.house_index(p_code text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
begin
  perform public.rl_hit('house_index', 120, interval '10 minutes');
  return coalesce((select jsonb_object_agg(k, jsonb_build_array(t, n)) from public.house_kv where code = p_code), '{}'::jsonb);
end $$;

create or replace function public.house_get(p_code text, p_k text[]) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
begin
  if coalesce(array_length(p_k, 1), 0) > 1000 then raise exception 'too many'; end if;
  perform public.rl_hit('house_get', 300, interval '10 minutes');
  return coalesce((select jsonb_agg(jsonb_build_array(k, v, t)) from public.house_kv where code = p_code and k = any(p_k)), '[]'::jsonb);
end $$;

-- p_d = [[key, value, เวลา], ...] คืนจำนวนชิ้นที่ใส่ไม่ลง (บ้านเต็ม/ชิ้นใหญ่เกิน)
create or replace function public.house_put(p_code text, p_d jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare e jsonb; v_k text; v_v jsonb; v_t bigint; v_n int; v_o record; v_sum bigint; v_cnt int; v_skip int := 0;
  v_max bigint := (extract(epoch from now()) * 1000)::bigint + 86400000;
begin
  if p_code is null or p_code !~ '^[A-HJ-NP-Z2-9]{8}$' or jsonb_typeof(p_d) is distinct from 'array'
    or jsonb_array_length(p_d) > 400 or octet_length(p_d::text) > 1500000 then raise exception 'bad'; end if;
  perform public.rl_hit('house_put', 400, interval '10 minutes');
  if pg_total_relation_size('public.house_kv') > 250 * 1048576 then raise exception 'house_store_full'; end if;
  perform pg_advisory_xact_lock(hashtext('house:' || p_code));
  select coalesce(sum(n), 0), count(*) into v_sum, v_cnt from public.house_kv where code = p_code;
  if v_cnt = 0 then
    -- บ้านใหม่ต้องมีข้อมูลบ้านมาด้วย พิมพ์รหัสผิดจะไม่เกิดบ้านเปล่า
    if not exists (select 1 from jsonb_array_elements(p_d) x where x->>0 = 'room' and jsonb_typeof(x->1) = 'object') then raise exception 'no_house'; end if;
    perform public.rl_hit('house_new', 20, interval '1 hour', 300);
  end if;
  for e in select * from jsonb_array_elements(p_d) loop
    if jsonb_typeof(e) <> 'array' or jsonb_typeof(e->0) <> 'string' or jsonb_typeof(e->2) is distinct from 'number' then continue; end if;
    v_k := e->>0; v_v := nullif(e->1, 'null'::jsonb); v_t := (e->>2)::numeric::bigint;
    if length(v_k) not between 1 and 80 or v_t <= 0 or v_t > v_max then continue; end if;
    v_n := length(v_k) + coalesce(octet_length(v_v::text), 0);
    select t, n into v_o from public.house_kv where code = p_code and k = v_k;
    if found and v_o.t >= v_t then continue; end if;
    -- เส้นวาดที่เก่ากว่าการล้างกระดาน ไม่ต้องเก็บ
    if v_k like 'a/%' and exists (select 1 from public.house_kv where code = p_code and k = 'a!' and t >= v_t) then continue; end if;
    if v_n > 200000 or (v_v is not null and (v_sum + v_n - coalesce(v_o.n, 0) > 8388608 or (v_o.t is null and v_cnt >= 4000))) then v_skip := v_skip + 1; continue; end if;
    insert into public.house_kv (code, k, v, t, n) values (p_code, v_k, v_v, v_t, v_n)
      on conflict (code, k) do update set v = excluded.v, t = excluded.t, n = excluded.n;
    v_sum := v_sum + v_n - coalesce(v_o.n, 0);
    if v_o.t is null then v_cnt := v_cnt + 1; end if;
    if v_k = 'a!' then delete from public.house_kv where code = p_code and k like 'a/%' and t <= v_t; end if;
  end loop;
  return jsonb_build_object('skip', v_skip);
end $$;
revoke all on function public.house_index(text), public.house_get(text, text[]), public.house_put(text, jsonb) from public, anon, authenticated;
grant execute on function public.house_index(text), public.house_get(text, text[]), public.house_put(text, jsonb) to anon, authenticated;
