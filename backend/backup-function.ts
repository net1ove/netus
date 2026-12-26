// Net1ove: สำรองข้อมูลออเดอร์ + แชต ทุกวัน ลง bucket ส่วนตัว "backup" เก็บย้อนหลัง 14 วัน (ผู้สั่งอนุมัติ 26 ธ.ค. 2026)
// body {"slips":true} = ย้ายสลิปที่ยังค้างในที่สาธารณะ (หน้าเว็บเก่าที่ลูกค้าเปิดค้าง) ไป bucket ส่วนตัว "slips"
import { createClient } from "jsr:@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.headers.get("x-cron-secret") !== Deno.env.get("NETUS_CRON_SECRET")) return new Response("forbidden", { status: 403 });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("NETUS_SB_KEY")!);
  const opt = await req.json().catch(() => ({}));
  const all = async (t: string, key: string) => {
    const out: unknown[] = [];
    for (let i = 0; ; i += 1000) {
      const { data, error } = await sb.from(t).select("*").order(key).range(i, i + 999);
      if (error) throw new Error(t + ": " + error.message);
      out.push(...data);
      if (data.length < 1000) return out;
    }
  };
  try {
    const orders = await all("orders", "id") as { id: string; slip?: string }[], msgs = await all("order_msgs", "id");
    const day = new Date().toISOString().slice(0, 10), B = sb.storage.from("backup");
    const body = new Blob([JSON.stringify({ at: new Date().toISOString(), orders, order_msgs: msgs })], { type: "application/json" });
    const { error } = await B.upload(`${day}.json`, body, { upsert: true, contentType: "application/json" });
    if (error) throw error;
    // ลบเฉพาะไฟล์สำรองที่เก่ากว่า 14 วัน และต้องเหลืออย่างน้อย 7 ไฟล์
    const { data: L } = await B.list("", { limit: 1000, sortBy: { column: "name", order: "asc" } });
    const names = (L ?? []).map((f) => f.name).filter((n) => /^\d{4}-\d\d-\d\d\.json$/.test(n));
    const cut = new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10) + ".json";
    const old = names.slice(0, Math.max(0, names.length - 7)).filter((n) => n < cut);
    if (old.length) await B.remove(old);
    let moved = 0; const failed: string[] = [];
    if (opt.slips) {
      for (const o of orders) {
        const { data: F } = await sb.storage.from("media").list(`orders/${o.id}`, { limit: 1000, search: "slip" });
        for (const f of (F ?? []).filter((x) => /^slip[.-]/.test(x.name))) {
          const p = `orders/${o.id}/${f.name}`;
          const { error: e } = await sb.storage.from("media").move(p, p, { destinationBucket: "slips" });
          if (e) failed.push(o.id.slice(0, 8) + " " + e.message); else moved++;
        }
      }
    }
    return Response.json({ orders: orders.length, msgs: msgs.length, kept: names.length - old.length, moved, failed });
  } catch (e) { return new Response(String((e as Error).message ?? e), { status: 500 }); }
});
