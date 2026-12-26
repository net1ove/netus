// Net1ove: สร้างบัญชีหลังบ้านของ บัง/ซิน (คนละบัญชี) — เรียกได้เฉพาะคนที่ล็อกอินหลังบ้านอยู่ และสร้างได้ชื่อละครั้งเดียว
import { createClient } from "jsr:@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const say = (m: string, status = 400) => Response.json({ error: m }, { status, headers: cors });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return say("method", 405);
  const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, ""), key = req.headers.get("apikey") || "";
  if (!jwt || !key) return say("forbidden", 403);
  const url = Deno.env.get("SUPABASE_URL")!;
  const asUser = createClient(url, key, { global: { headers: { Authorization: "Bearer " + jwt } } });
  const { data: st, error: se } = await asUser.rpc("staff_state");
  if (se || !st?.shop) return say("forbidden", 403);
  const b = await req.json().catch(() => ({})), who = String(b.who || ""), pw = String(b.password || "");
  if (!["bang", "zin"].includes(who)) return say("ชื่อบัญชีไม่ถูก");
  if (pw.length < 10 || pw.length > 72) return say("รหัสต้องยาว 10 ตัวขึ้นไป");
  if (st[who] !== "none") return say("บัญชีนี้สร้างไว้แล้ว", 409);
  const sb = createClient(url, Deno.env.get("NETUS_SB_KEY")!);
  const { data, error } = await sb.auth.admin.createUser({ email: `${who}@netus.app`, password: pw, email_confirm: true });
  if (error || !data.user) return say("สร้างไม่สำเร็จ: " + (error?.message || ""), 500);
  const { error: ie } = await sb.from("staff").insert({ uid: data.user.id, who });
  if (ie) { await sb.auth.admin.deleteUser(data.user.id); return say("สร้างไม่สำเร็จ: " + ie.message, 500); }
  return Response.json({ ok: true }, { headers: cors });
});
