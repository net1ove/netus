/* NetUs: ที่อยู่หลังบ้าน (Supabase) — คีย์นี้เป็นคีย์สาธารณะสำหรับหน้าเว็บ (publishable) */
window.NETUS={
  url:'https://quvpxjhajgfxvrzhyber.supabase.co',
  key:'sb_publishable_Mq-2ctKSus6g7aiF0KDjlA_dzOJChWr',
  /* ราคาแยกตามเทมเพลต (บาท) — ซินสั่ง 16 ธ.ค. · normal = 30 วัน, premium = ถาวร
     แก้ราคาตรงนี้ที่เดียว (หน้าร้าน+หน้าสั่งซื้อ+หลังบ้านใช้ร่วมกัน) · 0 = ยังไม่ตั้งราคา (ลูกค้าพิมพ์ 000) */
  price:{
    wish:  {normal:79,premium:159},
    gacha: {normal:69,premium:149},
    ocean: {normal:89,premium:169},
    passport: {normal:79,premium:159},
    keepsake: {normal:99,premium:179},
    lantern: {normal:49,premium:99},
    crumple: {normal:49,premium:99},
    scent: {normal:79,premium:159},
    momtin: {normal:79,premium:159},
    cozy: {normal:89,premium:169},
    papercut: {normal:89,premium:169},
    seed: {normal:99,premium:179},
    fireworks: {normal:49,premium:99},
    plush: {normal:89,premium:169},
    degree: {normal:49,premium:99},
    medal: {normal:49,premium:99},
    openwhen: {normal:49,premium:99}
  },
  priceOf(tpl,plan){return Number(((this.price||{})[tpl]||{})[plan])||0}
};
