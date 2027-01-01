/* Proud of You แบบจดหมาย (ร่าง รอบ 5): ต่อยอด ../hbpost/card.js โดยไม่แก้ไฟล์ต้นฉบับ
   ฟอนต์ตัวเขียนอังกฤษ สติกเกอร์/แสตมป์รับปริญญา ด้านหลังเป็นใบปริญญา ตัวการ์ตูนน้องม้วน สีพื้นหลัง และแปลงออเดอร์แบบเดิม */
(function(){const HB=window.HB;if(!HB)return;
const K='#3a2421',S=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const T=(t,f,size,fill,y=60,extra='')=>`<text x="50" y="${y}" text-anchor="middle" font-family="${f}" font-size="${size}" font-weight="700" fill="${fill}" stroke="${K}" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round" ${extra}>${t}</text>`;

/* ===== ฟอนต์ตัวเขียน (อังกฤษน่ารัก + ตัวไทยที่เข้ากัน) ===== */
Object.assign(HB.FONTS,{hand:'"Caveat","Sriracha",cursive',cute:'"Patrick Hand","Mali",cursive',marker:'"Gochi Hand","Itim",cursive',script:'"Dancing Script","Charm",cursive',typed:'"Courier Prime","Sarabun",monospace'});
Object.assign(HB.FSCALE,{hand:1.32,cute:1.1,marker:1.12,script:1.2,typed:1});
HB.DFONTS=[['hand','Handwritten'],['cute','Cute'],['marker','Marker'],['script','Script'],['typed','Typed']];

/* ===== สติกเกอร์รับปริญญา (วาดเอง) viewBox 0 0 100 100 ===== */
const CAP=`<path d="M50 56L22 45v17q28 14 56 0V45z" fill="#3b3a52" ${S}/><path d="M50 16L94 34L50 52L6 34z" fill="#4d4c6b" ${S}/><path d="M24 31l26-10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/><path d="M50 34L78 42v20" fill="none" stroke="#f0b93a" stroke-width="3.2" stroke-linecap="round"/><path d="M73 60h10l2 15H71z" fill="#f0b93a" ${S}/><circle cx="50" cy="34" r="4" fill="#f0b93a" ${S}/>`;
const bear=(HB.ST.find(s=>s[0]==='bear')||[0,''])[1];
const GRAD=[
['cap',CAP],
['scroll',`<path d="M16 38h62a8 12 0 0 1 0 24H16a8 12 0 0 1 0-24z" fill="#fff7ec" ${S}/><ellipse cx="78" cy="50" rx="8" ry="12" fill="#f1e1c4" ${S}/><ellipse cx="78" cy="50" rx="3.4" ry="5.4" fill="#d9bf8e"/><path d="M42 38h10v24H42z" fill="#e5485b" ${S}/><path d="M47 60l-8 20l6-3l3 6l2-21zM47 60l8 20l-6-3l-3 6l-2-21z" fill="#e5485b" ${S}/><path d="M22 45h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
['medal',`<path d="M28 6h16l14 36H42z" fill="#7cc2e4" ${S}/><path d="M72 6H56L42 42h16z" fill="#e2463e" ${S}/><circle cx="50" cy="63" r="25" fill="url(#hbGold)" ${S}/><circle cx="50" cy="63" r="17" fill="none" stroke="#a8721f" stroke-width="2"/><path d="${HB.starPath?HB.starPath(50,64,10,4.4):''}" fill="#fff3c8" ${S} stroke-width="2"/><path d="M34 52q4-7 11-9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".7"/>`],
['books',`<rect x="14" y="68" width="72" height="16" rx="2" fill="#7cc2e4" ${S}/><rect x="20" y="52" width="62" height="16" rx="2" fill="#ef6f8a" ${S}/><rect x="16" y="36" width="66" height="16" rx="2" fill="#f6c94a" ${S}/><path d="M26 36v16M30 68v16M72 52v16" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="58" cy="25" r="9" fill="#e2463e" ${S}/><path d="M58 16q2-6 8-6" fill="none" ${S}/><path d="M53 22q1-3 4-4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`],
['owl',`<path d="M22 44q0-22 28-22t28 22v22q0 22-28 22t-28-22z" fill="#c9905e" ${S}/><path d="M32 64q18 14 36 0q0 18-18 18t-18-18z" fill="#f1d9b8"/><circle cx="38" cy="47" r="11" fill="#fff" ${S}/><circle cx="62" cy="47" r="11" fill="#fff" ${S}/><circle cx="39" cy="48" r="4.6" fill="${K}"/><circle cx="61" cy="48" r="4.6" fill="${K}"/><circle cx="40.5" cy="46.5" r="1.4" fill="#fff"/><circle cx="62.5" cy="46.5" r="1.4" fill="#fff"/><path d="M46 57l4 6l4-6z" fill="#f6a23a" ${S}/><path d="M50 4L80 15L50 26L20 15z" fill="#4d4c6b" ${S}/><path d="M50 15L72 20v11" fill="none" stroke="#f0b93a" stroke-width="2.8" stroke-linecap="round"/>`],
['gbear',bear+`<g transform="translate(24 -8) scale(.52)">${CAP}</g>`],
['trophy',`<path d="M30 16h40v14q0 24-20 28q-20-4-20-28z" fill="url(#hbGold)" ${S}/><path d="M30 22q-14 0-12 12q2 10 14 10M70 22q14 0 12 12q-2 10-14 10" fill="none" ${S}/><path d="M45 58h10v12H45z" fill="#d9a441" ${S}/><rect x="32" y="70" width="36" height="14" rx="2" fill="#8a5a34" ${S}/><path d="M40 76h20" stroke="#f6d98a" stroke-width="2.4" stroke-linecap="round"/><path d="M38 24q0 12 5 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`],
['bqt',`<path d="M28 50q12-10 22-4q10-8 22 4" fill="#8cc07a" ${S}/><circle cx="36" cy="40" r="12" fill="#f29cab" ${S}/><circle cx="64" cy="40" r="12" fill="#f6c94a" ${S}/><circle cx="50" cy="27" r="13" fill="#e2463e" ${S}/><path d="M46 24q4-5 9-1q-1 6-6 5" fill="none" ${S} stroke-width="2"/><circle cx="36" cy="40" r="3.6" fill="#fff3c8"/><circle cx="64" cy="40" r="3.6" fill="#c9905e"/><path d="M30 50L50 94L70 50z" fill="#e8c79b" ${S}/><path d="M40 58l10 30l10-30" fill="none" stroke="#c9a06c" stroke-width="2"/><path d="M42 70q8 6 16 0" fill="none" stroke="#e5485b" stroke-width="4" stroke-linecap="round"/>`],
['congrats',T('Congrats!','Caveat,cursive',31,'#e2463e',58,'stroke-width="0"')+`<path d="M16 68q34 10 68 0" fill="none" stroke="#f6c94a" stroke-width="3.4" stroke-linecap="round"/><g fill="#f6c94a" ${S} stroke-width="2"><path d="M86 18l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/><path d="M12 24l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z"/></g>`],
['proud',T('proud of you','Caveat,cursive',24,K,52,'stroke-width="0"')+`<path d="M50 80c-7-5-12-3-12 2s5 7 12 12c7-5 12-7 12-12s-5-7-12-2z" fill="#e2463e" ${S} stroke-width="2"/>`],
['youdid',`<path d="M6 34q44 14 88 0v30q-44 14-88 0z" fill="#fff4e6" ${S}/><path d="M6 34l-4 15l4 15M94 34l4 15l-4 15" fill="none" ${S}/>`+T('You did it!','Caveat,cursive',22,'#d8342f',57,'stroke-width="0"')],
['yindee',T('ยินดีด้วย','Sriracha,cursive',25,'#ef6f8a',58)+`<g fill="#f6c94a" ${S} stroke-width="2"><path d="M84 66l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/><path d="M16 22l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z"/></g>`],
['grad',T('GRAD','Fredoka,sans-serif',34,'#7cc2e4',66,'letter-spacing="1"')+`<g transform="translate(58 4) scale(.36)">${CAP}</g>`]
];
const KEEP=['heart','hearts','star','sparkle','bow','daisy','balloons','balloon','crown','letter','bear','moon'];
HB.ST=GRAD.concat(HB.ST.filter(s=>KEEP.includes(s[0])));

/* ===== แสตมป์รับปริญญา ===== */
const stp=(k,bg,hill,lc,lab)=>{const s=GRAD.find(x=>x[0]===k)[1];return [k,bg,`<rect width="80" height="100" fill="${bg}"/><circle cx="64" cy="20" r="10" fill="#fff" opacity=".55"/><path d="M0 74q20-8 40 0t40 0v26H0z" fill="${hill}"/><g transform="translate(14 24) scale(.52)">${s}</g><text x="8" y="94" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="${lc}">${lab}</text><text x="72" y="94" text-anchor="end" font-family="Fredoka,sans-serif" font-size="8" font-weight="600" fill="${lc}">฿9</text>`]};
HB.STAMPS=[stp('cap','#f6c9cf','#f3a8b5','#b8323b','GRAD'),stp('scroll','#bfe1f2','#93c8e6','#1f5f7d','CLASS'),stp('medal','#fbe7a8','#f3cf72','#8a5a12','PROUD'),
  stp('books','#d3e9d3','#a9d3a9','#2f6b3a','SMART'),stp('owl','#e2d8f1','#c6b6e6','#5b3d85','HOOT'),stp('bqt','#fbd9c6','#f4b696','#a8472a','YAY')];

/* ===== ตัวการ์ตูนน้องม้วนปริญญา ===== */
HB.MASCOT=`<svg class="hb-masc dg-masc" viewBox="0 0 100 110" aria-hidden="true"><defs><linearGradient id="dgPap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f6e7c8"/><stop offset="1" stop-color="#e2c894"/></linearGradient></defs><path class="dc" d="M20 48h60a10 14 0 0 1 0 28H20a10 14 0 0 1 0-28zM62 46q-8-9-15-4q-2 7 9 10l-5 12l4 2l7-12l7 12l4-2l-5-12q11-3 9-10q-7-5-15 4z"/><path d="M20 48h60a10 14 0 0 1 0 28H20a10 14 0 0 1 0-28z" fill="url(#dgPap)"/><ellipse cx="80" cy="62" rx="9" ry="13" fill="#efdcb4"/><ellipse cx="80" cy="62" rx="4" ry="6.5" fill="#d2b681" stroke="#5b2614" stroke-width="2"/><path class="ln" d="M20 48h60a10 14 0 0 1 0 28H20a10 14 0 0 1 0-28z"/><path d="M24 54h28" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M58 48h8v28h-8z" fill="#c2384b"/><path class="ln" d="M58 48v28M66 48v28" stroke-width="2.2"/><g class="rb"><path d="M60 48l-6 13l4-1l2 4l3-15zM64 48l6 13l-4-1l-2 4l-3-15z" fill="#c2384b" stroke="#5b2614" stroke-width="2" stroke-linejoin="round"/><path d="M62 46q-8-9-15-4q-2 7 9 10zM62 46q8-9 15-4q2 7-9 10z" fill="#e5485b" stroke="#5b2614" stroke-width="2.2" stroke-linejoin="round"/><circle cx="62" cy="47" r="3.2" fill="#e5485b" stroke="#5b2614" stroke-width="2"/></g><g class="blk"><circle cx="32" cy="62" r="2.9" fill="#5b2614"/><circle cx="46" cy="62" r="2.9" fill="#5b2614"/></g><ellipse cx="27" cy="68" rx="4" ry="2.4" fill="#e8637d" opacity=".55"/><ellipse cx="51" cy="68" rx="4" ry="2.4" fill="#e8637d" opacity=".55"/><path class="ln" d="M36 67q3 3.2 6 0" stroke-width="2.3"/></svg>`;

/* ===== ด้านหลัง = ใบปริญญา (หัวข้อภาษาอังกฤษ ข้อความลูกค้าพิมพ์ไทยได้) ===== */
const ISO=/^\d{4}-\d{2}-\d{2}$/;
const RB=HB.renderBack;
HB.renderBack=function(c,d,o={}){const B=c.querySelector('.hb-back');
  if(!B.querySelector('.dg-h')){B.classList.add('dg-back');B.querySelector('.hb-ft').textContent='NET1OVE POST · GRADUATION MAIL';
    B.querySelector('.hb-hi').insertAdjacentHTML('beforebegin','<div class="dg-h">Certificate of Graduation</div><div class="dg-pt">proudly presented to</div>');
    B.querySelector('.hb-msg').insertAdjacentHTML('beforebegin','<div class="dg-deg"></div>');
    B.querySelector('.hb-ft').insertAdjacentHTML('beforebegin','<div class="dg-seal"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#e2607a"/><circle cx="30" cy="30" r="21" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-dasharray="2 2.4"/><g transform="translate(30 31)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M0-11L-15-4.5L0 2L15-4.5z" fill="#fff"/><path d="M-9-1.5v5.5c0 3 4 5 9 5s9-2 9-5V-1.5"/><path d="M13-3.6v8"/></g></svg></div>')}
  RB(c,Object.assign({},d,{date:ISO.test(d.date||'')?d.date:''}),o);
  B.querySelector('.hb-dt').textContent=d.date&&!ISO.test(d.date)?String(d.date):HB.fmtDate(HB.parseDate(d.date));
  B.querySelector('.hb-hi').textContent=d.to||'';
  const dg=[d.degree,d.uni].map(x=>String(x||'').trim()).filter(Boolean);
  B.querySelector('.dg-deg').textContent=dg.join('  ·  ');B.classList.toggle('dg-nodeg',!dg.length);
  B.querySelector('.hb-fr').textContent=d.from?`With love, ${d.from}`:'';
  HB.fitMsg(c,d.msg||'')};

/* ===== สีพื้นหลัง 6 สีพาสเทล ===== */
HB.DBG={cream:['#f7eddc','#eedcc0'],pink:['#fbe4e8','#f4ccd5'],peach:['#fde7d6','#f7d0b5'],mint:['#e3f2e6','#c9e6d2'],sky:['#e1edf8','#c9dcf0'],lilac:['#ece4f6','#d9ccee']};
HB.setBg=function(k){const c=HB.DBG[k]||HB.DBG.cream,r=document.documentElement;r.style.setProperty('--bgw',c[0]);r.style.setProperty('--bgd',c[1]);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c[0]};
HB.dots=function(el){const d=document.createElement('div');d.className='mdots';let h='';let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const C=['#f2a7b5','#f6cf7a','#a9d3b4','#a9c8ea','#cdb9ec','#f4b896'];
  for(let i=0;i<22;i++){const s=4+r()*9;h+=`<i style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;background:${C[i%6]};animation-delay:${(-r()*7).toFixed(2)}s;opacity:${(.35+r()*.35).toFixed(2)}"></i>`}
  d.innerHTML=h;el.prepend(d)};

/* ===== แปลงออเดอร์แบบเดิม (ม้วนปริญญา) ให้เปิดในแบบจดหมายได้ ===== */
HB.fromOld=function(d){if(!d||Array.isArray(d.objs))return d;const o=Object.assign({},d);
  o.msg=d.msg||d.message||'';o.objs=[];
  if(d.photo)o.objs.push({t:'ph',src:d.photo,x:.5,y:.52,w:.44,r:-2,ar:1.333});
  o.objs.push({t:'tp',k:'pink',x:.36,y:.15,w:.17,r:-12},{t:'st',k:'cap',x:.15,y:.26,w:.18,r:-10},{t:'st',k:'congrats',x:.82,y:.78,w:.22,r:6},{t:'st',k:'heart',x:.86,y:.24,w:.11,r:12},{t:'st',k:'scroll',x:.15,y:.76,w:.17,r:-6});
  if(!HB.FONTS[o.font])o.font='hand';o.stamp=o.stamp||'cap';o.pm=o.pm||'red';o.bqcard=d.bqcard||(d.bouquet&&d.bouquet.card)||'';
  return o};
})();
