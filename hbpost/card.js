/* Birthday Post — ของที่ใช้ร่วมกันระหว่างฟอร์ม (คนทำ) กับหน้าคนรับ
   การ์ด, สติกเกอร์, เทป, แสตมป์, ตราประทับ, ซอง, ครั่ง, พื้นโต๊ะกระดาษพีช, เสียง, คอนเฟตติ
   วาดเองทั้งหมด (ไม่ใช้รูป/ลายของร้านอื่น) */
(function(){
const HB=window.HB={};
const NS='http://www.w3.org/2000/svg';
const K='#3a2421';/* สีเส้น */
const S=`stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;

/* ===== สีกระดาษ / เทป / หมึก ===== */
HB.PAPERS=[['cream','#f8f4ec'],['white','#fdfcf9'],['blush','#f6dcd7'],['butter','#f5e8bf'],['mint','#dcebdc'],['sky','#d9e5ef'],['kraft','#dcc39f']];
HB.paper=k=>(HB.PAPERS.find(p=>p[0]===k)||HB.PAPERS[0])[1];
HB.TAPES=[['pink','#f1a5a0','dots'],['butter','#f2d36e','plain'],['matcha','#a9cf8e','plain'],['cherry','#d85a51','stripe'],['sky','#9dc4e2','grid'],['kraft','#d6b487','plain']];
HB.INKS=[['white','#fbf7ef'],['black','#26201e'],['red','#cf3b33'],['gold','#e4ac2c']];

/* ===== เนื้อกระดาษ (สร้างครั้งเดียว) ===== */
let GR=null;HB.grain=function(){if(GR)return GR;const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n),d=im.data;
  for(let i=0;i<n*n;i++){const v=236+(Math.random()-.5)*30;d[i*4]=d[i*4+1]=d[i*4+2]=v;d[i*4+3]=255}x.putImageData(im,0,0);
  x.globalAlpha=.22;for(let i=0;i<90;i++){x.strokeStyle=Math.random()<.6?'#b9ab98':'#ffffff';x.lineWidth=.6+Math.random()*.7;x.beginPath();let px=Math.random()*n,py=Math.random()*n;x.moveTo(px,py);
    for(let k=0;k<4;k++){px+=(Math.random()-.5)*16;py+=(Math.random()-.5)*16;x.lineTo(px,py)}x.stroke()}
  return GR=c.toDataURL('image/png')};

/* ===== ฟิลเตอร์ SVG กลาง: ขอบขาวไดคัท + หมึกตรายาง ===== */
HB.defs=function(){if(document.getElementById('hbdefs'))return;const d=document.createElement('div');d.id='hbdefs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>
  <filter id="hbdc" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5.2" result="d"/><feFlood flood-color="#fffdf7"/><feComposite in2="d" operator="in" result="w"/>
    <feMorphology in="SourceAlpha" operator="dilate" radius="5.8" result="d2"/><feFlood flood-color="#cdbfae"/><feComposite in2="d2" operator="in" result="e"/>
    <feMerge><feMergeNode in="e"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="hbink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="t"/>
    <feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.75" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
  <linearGradient id="hbGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#a8721f"/></linearGradient>
  </defs></svg>`;document.body.appendChild(d)};

/* ===== สติกเกอร์วันเกิด (วาดเอง) viewBox 0 0 100 100 ===== */
const T=(t,f,size,fill,y=60,extra='')=>`<text x="50" y="${y}" text-anchor="middle" font-family="${f}" font-size="${size}" font-weight="700" fill="${fill}" stroke="${K}" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round" ${extra}>${t}</text>`;
HB.ST=[
['cake',`<ellipse cx="50" cy="85" rx="41" ry="7.5" fill="#fff" ${S}/><path d="M17 58h66v22q-33 8-66 0z" fill="#f4aab6" ${S}/><path d="M17 58q0 9 6 9t6-6q2 8 7 8t7-7q2 8 7 8t7-7q2 8 7 8t7-7q2 7 6 7t5-8z" fill="#fff7ec" ${S}/><path d="M28 40h44v18H28z" fill="#fff7ec" ${S}/><path d="M28 47h44" stroke="#f08ea0" stroke-width="3"/><g fill="#e85b52" ${S}><rect x="36" y="25" width="5.5" height="15" rx="1.5"/><rect x="47.5" y="22" width="5.5" height="18" rx="1.5"/><rect x="59" y="25" width="5.5" height="15" rx="1.5"/></g><g fill="#f8c84a" ${S}><path d="M38.7 13q5 6 0 10q-5-4 0-10z"/><path d="M50.2 10q5 6 0 10q-5-4 0-10z"/><path d="M61.7 13q5 6 0 10q-5-4 0-10z"/></g><g fill="#e85b52"><circle cx="30" cy="72" r="2.2"/><circle cx="44" cy="74" r="2.2"/><circle cx="58" cy="74" r="2.2"/><circle cx="71" cy="72" r="2.2"/></g>`],
['cupcake',`<path d="M27 54h46l-7 34H34z" fill="#9fd0e6" ${S}/><path d="M38 56l2 30M50 56v31M62 56l-2 30" stroke="${K}" stroke-width="1.6" opacity=".45"/><path d="M22 56q-4-14 12-16q2-14 16-14t16 14q16 2 12 16z" fill="#fbd3dc" ${S}/><path d="M34 44q6-3 10 2M52 38q6-2 9 3" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><circle cx="50" cy="20" r="7" fill="#d8342f" ${S}/><path d="M50 13q2-6 8-7" fill="none" ${S}/><g fill="#f6c94a"><rect x="31" y="47" width="5" height="2" rx="1" transform="rotate(30 33 48)"/><rect x="60" y="45" width="5" height="2" rx="1" transform="rotate(-20 62 46)"/><rect x="45" y="50" width="5" height="2" rx="1"/></g>`],
['balloon',`<path d="M50 70q-3 10 4 16t-2 12" fill="none" ${S}/><path d="M50 8c-17 0-27 13-27 28c0 18 15 32 27 34c12-2 27-16 27-34c0-15-10-28-27-28z" fill="#e2463e" ${S}/><path d="M46 70l4 6l4-6z" fill="#e2463e" ${S}/><path d="M35 22q5-8 13-8" stroke="#fff" stroke-width="4.5" fill="none" opacity=".75"/>`],
['balloons',`<path d="M34 56q6 18 16 38M66 52q-6 20-16 42M50 60v34" fill="none" ${S}/><ellipse cx="32" cy="38" rx="17" ry="20" fill="#f5bd3a" ${S}/><ellipse cx="68" cy="34" rx="17" ry="20" fill="#7cc2e4" ${S}/><ellipse cx="50" cy="44" rx="18" ry="21" fill="#ef6f8a" ${S}/><path d="M24 28q3-6 9-7M60 24q3-6 9-7M41 33q3-6 9-7" stroke="#fff" stroke-width="3.5" fill="none" opacity=".75"/>`],
['gift',`<rect x="16" y="40" width="68" height="46" rx="3" fill="#e2463e" ${S}/><rect x="12" y="30" width="76" height="14" rx="3" fill="#ec5f55" ${S}/><path d="M44 30h12v56H44z" fill="#f6d06c" ${S}/><path d="M50 30q-22-22-24-6q0 8 24 6zM50 30q22-22 24-6q0 8-24 6z" fill="#f6d06c" ${S}/><circle cx="50" cy="30" r="4.5" fill="#f6d06c" ${S}/>`],
['hat',`<path d="M50 10L76 84H24z" fill="#8fc7ea" ${S}/><path d="M42 33l16 6M36 50l24 9M30 67l32 11" stroke="#f6d06c" stroke-width="5"/><path d="M42 33l16 6M36 50l24 9M30 67l32 11" stroke="${K}" stroke-width="1" opacity=".3"/><ellipse cx="50" cy="84" rx="28" ry="6" fill="#ef6f8a" ${S}/><circle cx="50" cy="10" r="7" fill="#f6d06c" ${S}/>`],
['hbd',T('HBD','Fredoka,sans-serif',40,'#ef6f8a',64,'letter-spacing="1"')+`<g fill="#f6c94a" ${S}><path d="M14 22l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z"/><path d="M86 70l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/></g>`],
['sukson',`<text x="50" y="44" text-anchor="middle" font-family="Mitr,sans-serif" font-size="22" font-weight="600" fill="#e2463e" stroke="${K}" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round">สุขสันต์</text><text x="50" y="74" text-anchor="middle" font-family="Mitr,sans-serif" font-size="22" font-weight="600" fill="#e2463e" stroke="${K}" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round">วันเกิด</text>`],
['banner',`<path d="M6 34q44 14 88 0v30q-44 14-88 0z" fill="#fff4e6" ${S}/><path d="M6 34l-4 15l4 15M94 34l4 15l-4 15" fill="none" ${S}/>`+T('Happy Birthday','Caveat,cursive',21,'#d8342f',57,'stroke-width="0"')],
['heart',`<path d="M50 86C24 68 10 52 12 34c2-14 18-22 30-14c4 3 6 6 8 9c2-3 4-6 8-9c12-8 28 0 30 14c2 18-12 34-38 52z" fill="#e2463e" ${S}/><path d="M24 34q2-8 10-10" stroke="#fff" stroke-width="4.5" fill="none" opacity=".7"/><g fill="#fff" opacity=".95"><path d="M62 40l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z"/></g>`],
['hearts',`<path d="M38 76C20 64 10 52 12 40c2-10 13-15 21-10c3 2 4 4 5 6c1-2 2-4 5-6c8-5 19 0 21 10c2 12-8 24-26 36z" fill="#ef6f8a" ${S}/><path d="M74 54C64 47 58 40 59 33c1-6 8-9 13-6c1 1 2 2 2 3c1-1 2-2 3-3c5-3 12 0 13 6c1 7-5 14-16 21z" fill="#e2463e" ${S}/>`],
['star',`<path d="M50 8l11 26l28 3l-21 19l6 28l-24-14l-24 14l6-28l-21-19l28-3z" fill="#f6c94a" ${S}/><path d="M40 34l6-12" stroke="#fff" stroke-width="4" opacity=".7"/>`],
['sparkle',`<g fill="#f6c94a" ${S}><path d="M40 12l7 22l22 7l-22 7l-7 22l-7-22l-22-7l22-7z"/><path d="M76 56l4 12l12 4l-12 4l-4 12l-4-12l-12-4l12-4z"/></g><circle cx="80" cy="24" r="4" fill="#ef6f8a" ${S}/>`],
['popper',`<path d="M14 88L36 40l26 26z" fill="#f6c94a" ${S}/><path d="M24 66l12 12M30 52l18 18" stroke="#e2463e" stroke-width="4"/><g ${S}><path d="M58 40q8-14 22-12" fill="none"/><path d="M64 54q14-4 24 6" fill="none"/></g><g ${S}><rect x="52" y="14" width="7" height="7" fill="#7cc2e4" transform="rotate(20 55 17)"/><rect x="78" y="40" width="7" height="7" fill="#ef6f8a" transform="rotate(-15 81 43)"/><circle cx="72" cy="16" r="4" fill="#e2463e"/><circle cx="88" cy="74" r="3.5" fill="#f6c94a"/></g>`],
['bow',`<path d="M50 50C34 30 12 24 12 40s20 22 38 10zM50 50C66 30 88 24 88 40S68 62 50 50z" fill="#f29cab" ${S}/><path d="M46 52l-14 34l10-4l6 8l4-36zM54 52l14 34l-10-4l-6 8l-4-36z" fill="#ec8496" ${S}/><ellipse cx="50" cy="50" rx="8" ry="9" fill="#f29cab" ${S}/><path d="M22 38q4-6 12-4" stroke="#fff" stroke-width="3.5" fill="none" opacity=".7"/>`],
['candle',`<rect x="40" y="36" width="20" height="50" rx="3" fill="#fbe9ef" ${S}/><path d="M40 46l20 8M40 62l20 8M40 78l20 8" stroke="#ef6f8a" stroke-width="4" opacity=".85"/><path d="M50 36v-7" ${S}/><path d="M50 6q12 12 0 22q-12-10 0-22z" fill="#f6c94a" ${S}/><path d="M50 14q5 6 0 11q-5-5 0-11z" fill="#e85b52"/>`],
['rak',T('รักนะ','Sriracha,cursive',34,'#ef6f8a',64)+`<path d="M80 26c-6-4-10-1-10 3s4 6 10 10c6-4 10-6 10-10s-4-7-10-3z" fill="#e2463e" ${S}/>`],
['wish',T('make a wish','Caveat,cursive',27,'#3a2421',60,'stroke-width="0"')+`<path d="M18 70q32 10 64 0" fill="none" stroke="#e2463e" stroke-width="3" stroke-linecap="round"/><g fill="#f6c94a" ${S}><path d="M84 22l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/></g>`],
['crown',`<path d="M16 72L12 30l20 18l18-28l18 28l20-18l-4 42z" fill="url(#hbGold)" ${S}/><rect x="16" y="70" width="68" height="12" rx="2" fill="#e8b545" ${S}/><g ${S}><circle cx="50" cy="56" r="5.5" fill="#e2463e"/><circle cx="31" cy="60" r="4" fill="#7cc2e4"/><circle cx="69" cy="60" r="4" fill="#7cc2e4"/></g>`],
['berry',`<path d="M50 30c-22 0-32 14-30 28c3 18 18 32 30 32s27-14 30-32c2-14-8-28-30-28z" fill="#e2463e" ${S}/><path d="M34 30q16-14 32 0q-8 6-16 2q-8 4-16-2z" fill="#79b765" ${S}/><path d="M50 22v-10" ${S}/><g fill="#f8e08a"><ellipse cx="38" cy="50" rx="1.6" ry="2.4"/><ellipse cx="52" cy="46" rx="1.6" ry="2.4"/><ellipse cx="64" cy="54" rx="1.6" ry="2.4"/><ellipse cx="44" cy="64" rx="1.6" ry="2.4"/><ellipse cx="58" cy="70" rx="1.6" ry="2.4"/><ellipse cx="36" cy="72" rx="1.6" ry="2.4"/></g>`],
['cherry',`<path d="M34 64q4-30 22-48q8 22 14 44" fill="none" ${S}/><path d="M56 16q14-6 24 4q-12 8-24-4z" fill="#79b765" ${S}/><circle cx="32" cy="72" r="15" fill="#d8342f" ${S}/><circle cx="70" cy="70" r="15" fill="#e2463e" ${S}/><path d="M24 66q3-5 8-5M62 64q3-5 8-5" stroke="#fff" stroke-width="3.5" fill="none" opacity=".75"/>`],
['daisy',`<g fill="#fff" ${S}>${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="50" cy="24" rx="10" ry="18" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="12" fill="#f6c94a" ${S}/>`],
['bear',`<circle cx="24" cy="28" r="12" fill="#c9905e" ${S}/><circle cx="76" cy="28" r="12" fill="#c9905e" ${S}/><circle cx="24" cy="28" r="5" fill="#e9b996"/><circle cx="76" cy="28" r="5" fill="#e9b996"/><ellipse cx="50" cy="56" rx="34" ry="30" fill="#d39a66" ${S}/><ellipse cx="50" cy="66" rx="14" ry="10" fill="#f1d2b1" ${S}/><circle cx="37" cy="52" r="3.6" fill="${K}"/><circle cx="63" cy="52" r="3.6" fill="${K}"/><path d="M46 62q4 3 8 0" fill="${K}" ${S}/><path d="M50 65v4" ${S}/><circle cx="28" cy="62" r="4.5" fill="#f2949f" opacity=".7"/><circle cx="72" cy="62" r="4.5" fill="#f2949f" opacity=".7"/>`],
['moon',`<path d="M62 12a38 38 0 1 0 24 62a30 30 0 1 1-24-62z" fill="#f6d06c" ${S}/><g fill="#fff" ${S}><path d="M74 26l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z"/></g><circle cx="38" cy="48" r="3" fill="#e7b740"/><circle cx="46" cy="68" r="4" fill="#e7b740"/>`],
['happy',`<text x="50" y="43" text-anchor="middle" font-family="Sriracha,cursive" font-size="19" fill="#3a2421">ขอให้มีความสุข</text><text x="50" y="70" text-anchor="middle" font-family="Sriracha,cursive" font-size="21" fill="#e2463e">มากๆ นะ</text><path d="M20 78q30 8 60 0" fill="none" stroke="#f6c94a" stroke-width="4" stroke-linecap="round"/>`],
['letter',`<rect x="12" y="26" width="76" height="50" rx="4" fill="#fff7ec" ${S}/><path d="M12 28l38 28l38-28" fill="none" ${S}/><path d="M50 62c-6-4-10-2-10 2s4 6 10 10c6-4 10-6 10-10s-4-6-10-2z" fill="#e2463e" ${S}/>`],
['cam',`<rect x="14" y="30" width="72" height="50" rx="8" fill="#f4e7d2" ${S}/><rect x="14" y="30" width="72" height="14" rx="6" fill="#e2463e" ${S}/><circle cx="50" cy="58" r="15" fill="#3b3a3f" ${S}/><circle cx="50" cy="58" r="8" fill="#6c8db0"/><circle cx="46" cy="54" r="3" fill="#fff" opacity=".8"/><rect x="66" y="47" width="12" height="6" rx="2" fill="#fff" ${S}/><rect x="24" y="22" width="16" height="9" rx="2" fill="#3b3a3f" ${S}/>`]
];
HB.stickerSVG=k=>{const s=HB.ST.find(x=>x[0]===k);return s?`<svg viewBox="-10 -10 120 120" class="hb-svg"><g filter="url(#hbdc)">${s[1]}</g></svg>`:''};

/* ===== แสตมป์ (วาดเอง) ===== */
HB.STAMPS=[
['cake','#f6c9cf',`<rect width="80" height="100" fill="#f6c9cf"/><circle cx="64" cy="20" r="10" fill="#fbe3a0"/><path d="M0 74q20-8 40 0t40 0v26H0z" fill="#f3a8b5"/><g transform="translate(14 30) scale(.52)">${HB.ST[0][1]}</g><text x="8" y="94" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="#b8323b">HBD</text><text x="72" y="94" text-anchor="end" font-family="Fredoka,sans-serif" font-size="8" font-weight="600" fill="#b8323b">฿9</text>`],
['sky','#bfe1f2',`<rect width="80" height="100" fill="#bfe1f2"/><path d="M8 30q6-8 14-4q6-8 14 0q8 0 8 6H8z" fill="#fff"/><path d="M46 60q5-6 11-3q5-6 11 0q6 0 6 5H46z" fill="#fff"/><path d="M0 82q22-10 44-2t36-4v24H0z" fill="#8fd18a"/><g transform="translate(14 14) scale(.55)">${HB.ST[3][1]}</g><text x="72" y="95" text-anchor="end" font-family="Fredoka,sans-serif" font-size="8" font-weight="600" fill="#1f5f7d">฿9</text>`],
['gift','#cfe8d6',`<rect width="80" height="100" fill="#cfe8d6"/><g fill="#fff" opacity=".7"><circle cx="12" cy="14" r="3"/><circle cx="66" cy="22" r="2.5"/><circle cx="20" cy="70" r="2"/><circle cx="70" cy="64" r="3"/></g><g transform="translate(13 22) scale(.55)">${HB.ST[4][1]}</g><text x="8" y="94" font-family="Fredoka,sans-serif" font-size="8.5" font-weight="700" fill="#2f6b46">FOR YOU</text>`],
['night','#22305e',`<rect width="80" height="100" fill="#22305e"/><g fill="#ffe7a8">${[[10,14,1.4],[24,9,.9],[40,18,1.1],[70,40,1.2],[8,46,.9],[60,10,.8]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`).join('')}</g><path d="M66 10a12 12 0 1 0 8 20a9.5 9.5 0 1 1-8-20z" fill="#f6d06c"/><circle cx="40" cy="44" r="20" fill="#ffcf7a" opacity=".22"/><circle cx="40" cy="44" r="11" fill="#ffe0a0" opacity=".3"/><g transform="translate(14 26) scale(.52)">${(HB.ST.find(x=>x[0]==='candle')||HB.ST[0])[1]}</g><text x="8" y="94" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="#f6d06c">HBD</text><text x="72" y="94" text-anchor="end" font-family="Fredoka,sans-serif" font-size="8" font-weight="600" fill="#f6d06c">฿9</text>`],
['wish','#2c2452',`<rect width="80" height="100" fill="#2c2452"/><path d="M0 82q20-6 40 0t40 0v18H0z" fill="#3b3170"/><g fill="#ffe7a8">${[[12,12,1.2],[66,16,1.4],[30,30,.9],[70,52,1],[8,58,1.1],[50,8,.8]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`).join('')}</g><path d="M58 22l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z" fill="#fff3c8"/><circle cx="38" cy="40" r="22" fill="#ff9ec0" opacity=".14"/><g transform="translate(12 16) scale(.54)">${(HB.ST.find(x=>x[0]==='balloons')||HB.ST[0])[1]}</g><text x="8" y="94" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="#ffd1e0">WISH</text><text x="72" y="94" text-anchor="end" font-family="Fredoka,sans-serif" font-size="8" font-weight="600" fill="#ffd1e0">฿9</text>`]
];
HB.stampSVG=k=>{const s=HB.STAMPS.find(x=>x[0]===k)||HB.STAMPS[0];return `<svg viewBox="0 0 80 100" preserveAspectRatio="none">${s[2]}<rect x="2" y="2" width="76" height="96" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/></svg>`};

/* ===== ตราไปรษณีย์ (ประทับทับแสตมป์) ===== */
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
HB.PMINKS=[['black','#2f2826'],['navy','#24396a'],['red','#b9342c'],['gold','#a8781e'],['plum','#6b3d7a']];
HB.pmInk=k=>(HB.PMINKS.find(x=>x[0]===k)||HB.PMINKS[0])[1];
HB.starPath=(cx,cy,R,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+' '+(cy+Math.sin(a)*q).toFixed(1)}return d+'z'};
HB.postmarkSVG=(dt,ink)=>{const d=dt instanceof Date?dt:new Date(),c=HB.pmInk(ink);return `<svg viewBox="0 0 200 110" class="hb-pm"><g filter="url(#hbink)" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="round">
  <path d="${HB.starPath(55,58,52,24)}"/><path d="${HB.starPath(55,58,43,19.5)}" stroke-width="1.6"/>
  <text x="55" y="59" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="${c}" stroke="none">${String(d.getDate()).padStart(2,'0')} ${MON[d.getMonth()]}</text>
  <text x="55" y="71" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="9" font-weight="600" fill="${c}" stroke="none">${d.getFullYear()}</text>
  <path d="M104 46q34-14 70-34" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M106 64q36-8 76-10" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="${HB.starPath(180,12,9,4)}" fill="${c}" stroke="none"/><path d="${HB.starPath(188,54,6.5,3)}" fill="${c}" stroke="none"/><path d="${HB.starPath(150,30,4.5,2)}" fill="${c}" stroke="none"/>
  <text x="104" y="96" font-family="Fredoka,sans-serif" font-size="8.5" font-weight="600" fill="${c}" stroke="none" letter-spacing="1.3" textLength="88" lengthAdjust="spacingAndGlyphs">NET1OVE POST</text></g></svg>`};

/* ===== โพสต์อิท (ลูกค้าเลือกสี + พิมพ์เอง) ===== */
HB.NOTES=[['yellow','#f8e27c'],['pink','#f7b8c6'],['blue','#acd5f1'],['mint','#c3e6ad'],['peach','#f9c690']];
HB.noteCol=k=>(HB.NOTES.find(x=>x[0]===k)||HB.NOTES[0])[1];
HB.setNote=function(c,d){const n=c.querySelector('.hb-note');if(!n)return;const t=(d.note||'').trim();n.style.setProperty('--nc',HB.noteCol(d.nc));
  const p=n.querySelector('.hb-nt');p.textContent=t;p.style.fontSize=`calc(var(--u) * ${t.length>60?2.5:t.length>36?2.9:t.length>16?3.4:4})`;return !!t};
/* ลอยเข้ามาจากมุมขวาบน ยกสูงเงาใหญ่ แล้วแปะลงมุมการ์ด */
HB.noteIn=function(c){const n=c.querySelector('.hb-note'),i=n.querySelector('.hb-ni'),u=c.offsetWidth/100,R=matchMedia('(prefers-reduced-motion: reduce)').matches;
  c.classList.add('hb-noted');i.getAnimations().forEach(a=>a.cancel());if(R)return Promise.resolve();HB.sfx.lift&&HB.sfx.lift();
  const sh=h=>`drop-shadow(${(u*(.3+h*2.2)).toFixed(1)}px ${(u*(.5+h*3.6)).toFixed(1)}px ${(u*(.4+h*2.6)).toFixed(1)}px rgba(10,14,34,${(.42-h*.18).toFixed(2)}))`;
  const A=i.animate([{transform:`translate(${-60*u}px,${-70*u}px) rotate(28deg) scale(1.35)`,filter:sh(1),opacity:0,easing:'cubic-bezier(.25,.6,.3,1)'},
    {opacity:1,offset:.25},{transform:`translate(${-2*u}px,${-3*u}px) rotate(-9deg) scale(1.12)`,filter:sh(.75),offset:.72,easing:'cubic-bezier(.5,0,.6,1)'},
    {transform:'rotate(-5deg) scale(.97)',filter:sh(0),offset:.9},{transform:'rotate(-5deg) scale(1)',filter:sh(0),opacity:1}],{duration:1250});
  setTimeout(()=>{HB.sfx.press&&HB.sfx.press()},1250*.88);return A.finished.catch(()=>{})};

/* ===== ตัวการ์ตูนประจำร้าน: คัพเค้กตัวเล็ก (วาดเอง) ===== */
HB.MASCOT=`<svg viewBox="0 0 80 84" class="hb-masc"><g ${S} stroke-width="2.4"><path d="M18 46h44l-6 30H24z" fill="#fff"/><path d="M28 48l2 26M40 48v27M52 48l-2 26" stroke-width="1.4" opacity=".5"/>
 <path d="M12 48q-4-12 10-14q2-12 18-12t18 12q14 2 10 14z" fill="#fff"/><path d="M40 22v-9" /><path d="M40 2q6 6 0 10q-6-4 0-10z" fill="#e2463e"/>
 <path class="arm" d="M62 52q10-4 12-14" fill="none"/><path d="M18 54q-9 2-10 10" fill="none"/><path d="M30 86l2-10M50 86l-2-10" /></g>
 <circle cx="32" cy="58" r="2.4" fill="${K}"/><circle cx="48" cy="58" r="2.4" fill="${K}"/><path d="M36 63q4 3 8 0" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="26" cy="63" r="3" fill="#f2949f" opacity=".75"/><circle cx="54" cy="63" r="3" fill="#f2949f" opacity=".75"/></svg>`;

/* ===== ปากกาหมึกซึม (ปลายปากกา = มุมซ้ายบนของรูป) ===== */
HB.PEN=`<svg viewBox="0 0 420 60" class="hb-pen"><defs><linearGradient id="pnB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e655c"/><stop offset=".35" stop-color="#3c3632"/><stop offset=".7" stop-color="#1f1b19"/><stop offset="1" stop-color="#4a423c"/></linearGradient>
 <linearGradient id="pnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7a8"/><stop offset=".5" stop-color="#c9973a"/><stop offset="1" stop-color="#7e5a1c"/></linearGradient>
 <linearGradient id="pnN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2efe9"/><stop offset=".5" stop-color="#a9a49c"/><stop offset="1" stop-color="#5f5a54"/></linearGradient></defs>
 <path d="M2 30L38 22q8 8 0 16z" fill="url(#pnN)"/><path d="M4 30L30 29" stroke="#3a3530" stroke-width="1"/>
 <path d="M36 21h40q6 9 0 18H36q-5-9 0-18z" fill="url(#pnB)"/><rect x="74" y="19" width="12" height="22" rx="2" fill="url(#pnG)"/>
 <path d="M86 17h300q30 0 32 13q-2 13-32 13H86z" fill="url(#pnB)"/><rect x="250" y="16" width="9" height="28" rx="2" fill="url(#pnG)"/>
 <path d="M96 22h260" stroke="#fff" stroke-width="2.5" opacity=".22" stroke-linecap="round"/></svg>`;

/* ===== ตรายาง (ด้ามไม้แดง แหวนทอง) มองจากด้านบนเฉียง ===== */
HB.RSTAMP=`<svg viewBox="0 0 240 200" class="hb-rst"><defs><linearGradient id="rsB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b56a55"/><stop offset=".45" stop-color="#8e3e2f"/><stop offset="1" stop-color="#5c2219"/></linearGradient>
 <radialGradient id="rsH" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b0604b"/><stop offset=".6" stop-color="#7d3326"/><stop offset="1" stop-color="#4b1912"/></radialGradient></defs>
 <rect x="14" y="92" width="212" height="96" rx="22" fill="#4a1a13"/><rect x="10" y="80" width="220" height="100" rx="22" fill="url(#rsB)"/>
 <path d="M30 88h180" stroke="#fff" stroke-width="3" opacity=".18" stroke-linecap="round"/>
 <ellipse cx="120" cy="130" rx="46" ry="34" fill="url(#hbGold)"/><ellipse cx="120" cy="128" rx="38" ry="27" fill="#6f2a1f"/>
 <path d="M86 128q0-120 34-120t34 120z" fill="url(#rsH)"/><path d="M98 110q0-80 18-92" stroke="#fff" stroke-width="5" opacity=".16" fill="none" stroke-linecap="round"/></svg>`;

/* ===== ครั่ง (ทองเบจ) ===== */
/* ===== ตราครั่ง: ตัวอักษร A–Z × สี แดง/ทอง/ดำ (ซินสั่ง 30 ธ.ค.) ===== */
HB.WAXC={gold:{n:'Gold',a:'#f4e0b0',b:'#d6b077',c:'#a47b45',i0:'#ead1a0',i1:'#b48a52',rim:'#9c7440',hl:'#f8e8c4',ink:'#8e6634',lt:'#fbf0d4'},
  red:{n:'Red',a:'#e88a7c',b:'#b8322a',c:'#7a1612',i0:'#c9483d',i1:'#8c1c16',rim:'#6e1410',hl:'#f2a497',ink:'#5e0f0b',lt:'#f6b3a8'},
  black:{n:'Black',a:'#6c6a70',b:'#2d2c31',c:'#121115',i0:'#3a393f',i1:'#18171b',rim:'#0b0b0d',hl:'#8d8b93',ink:'#0d0d10',lt:'#b9b7c0',lo:.85}};
HB.WAXL='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
let UID=0;HB.uid=svg=>{const n=++UID;return svg.replace(/id="([\w-]+)"/g,`id="$1_${n}"`).replace(/url\(#([\w-]+)\)/g,`url(#$1_${n})`)};
HB.waxSVG=function(L,k){const c=HB.WAXC[k]||HB.WAXC.gold;L=HB.WAXL.includes(L)?L:'N';
  return HB.uid(`<svg viewBox="0 0 120 120" class="hb-wax"><defs><radialGradient id="wxG" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${c.a}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.c}"/></radialGradient>
 <radialGradient id="wxI" cx=".6" cy=".65" r=".7"><stop offset="0" stop-color="${c.i0}"/><stop offset="1" stop-color="${c.i1}"/></radialGradient></defs>
 <path d="M60 6c14 0 18 6 28 9s18 12 20 24s8 18 4 30s-8 20-16 28s-22 14-36 14s-24-4-34-12s-14-18-16-30s0-22 6-32s14-18 26-24s10-7 18-7z" fill="url(#wxG)"/>
 <circle cx="60" cy="60" r="38" fill="url(#wxI)"/><circle cx="60" cy="60" r="38" fill="none" stroke="${c.rim}" stroke-width="2.5" opacity=".7"/><circle cx="60" cy="60" r="33" fill="none" stroke="${c.hl}" stroke-width="1.4" opacity=".6"/>
 <g font-family="'Playfair Display','Times New Roman',serif" font-weight="600" font-size="50" text-anchor="middle">
 <text x="61.2" y="78.4" fill="${c.lt}" opacity="${c.lo||.55}">${L}</text><text x="60" y="77" fill="${c.ink}">${L}</text><text x="59.4" y="76.2" fill="none" stroke="${c.rim}" stroke-width=".8" opacity=".6">${L}</text></g>
 <path d="M30 34q10-12 24-14" stroke="#fff" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/></svg>`)};
HB.WAX=HB.waxSVG('N','gold');
HB.dropSVG=k=>{const c=HB.WAXC[k]||HB.WAXC.gold;return HB.uid(`<svg viewBox="0 0 40 56"><defs><radialGradient id="wdG" cx=".38" cy=".62" r=".7"><stop offset="0" stop-color="${c.a}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.c}"/></radialGradient></defs><path d="M20 1C24 14 37 27 37 38.5A17 17 0 0 1 3 38.5C3 27 16 14 20 1z" fill="url(#wdG)"/><ellipse cx="13.5" cy="37" rx="3.6" ry="5.6" fill="#fff" opacity=".35"/></svg>`)};
/* สีซอง (ซินสั่ง 30 ธ.ค.) */
HB.ENVS=[['cream','#f3ede3'],['white','#fbf9f5'],['blush','#f1d6d3'],['sage','#d7dfca'],['sky','#d3e0ee'],['kraft','#d4b78e']];
function hx(h){h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}
function shd(h,k){return'#'+hx(h).map(v=>Math.max(0,Math.min(255,Math.round(k<1?v*k:v+(255-v)*(k-1)))).toString(16).padStart(2,'0')).join('')}
HB.styleEnv=function(e,o={}){const base=(HB.ENVS.find(x=>x[0]===o.env)||HB.ENVS[0])[1];
  e.querySelector('.hb-eback').style.backgroundColor=base;e.querySelector('.hb-fo').style.backgroundColor=shd(base,1.08);
  const st=(id,a,b)=>{const g=e.querySelector(`[id^="${id}_"]`);if(!g)return;const s=g.querySelectorAll('stop');s[0].setAttribute('stop-color',shd(base,a));s[1].setAttribute('stop-color',shd(base,b))};
  st('epL',.955,1.01);st('epR',.94,.995);st('epB',1.06,.985);
  e.querySelectorAll('.hb-epocket path[stroke]').forEach((p,i)=>{if(p.getAttribute('stroke')!=='#fff')p.setAttribute('stroke',shd(base,i?.88:.82))});
  e.querySelector('.hb-ewax').innerHTML=HB.waxSVG(o.wl||'N',o.wax||'gold');e.querySelector('.hb-wdrop').innerHTML=HB.dropSVG(o.wax||'gold');
  e.querySelector('.hb-ewax').style.filter=o.wax==='black'?'drop-shadow(calc(var(--u)*.2) calc(var(--u)*.45) calc(var(--u)*.35) rgba(10,8,6,.5))':''};

/* ===== วันที่ ===== */
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
HB.parseDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3],12):new Date()};
HB.fmtDate=d=>`${d.getDate()} ${MONL[d.getMonth()]} ${d.getFullYear()}`;

/* ===== ฟอนต์ตัวหนังสือด้านหลัง ===== */
HB.FONTS={typed:'"Courier Prime","Sarabun",monospace',hand:'"Caveat","Sriracha",cursive',pixel:'"VT323","Chakra Petch",monospace'};
HB.FSCALE={typed:1,hand:1.32,pixel:1.34};

/* ===== สร้าง DOM การ์ด ===== */
HB.makeCard=function(){HB.defs();const c=document.createElement('div');c.className='hb-card';
  c.innerHTML=`<div class="hb-lift"><div class="hb-shd"></div><div class="hb-flip">
   <div class="hb-face hb-front"><div class="hb-pap"></div><div class="hb-objs"></div><img class="hb-inkimg" alt="" hidden><canvas class="hb-ink" width="1500" height="1000"></canvas><div class="hb-light"></div><i class="hb-glow"></i></div>
   <div class="hb-face hb-back"><div class="hb-pap"></div><div class="hb-lines"></div>
     <div class="hb-dt"></div><div class="hb-hi"></div><div class="hb-msg"></div><div class="hb-fr"></div><div class="hb-ft">NET1OVE POST · BIRTHDAY MAIL</div>
     <div class="hb-stp"><div class="hb-stpi"></div></div><div class="hb-pmk"></div><div class="hb-light"></div><i class="hb-glow"></i></div>
   <div class="hb-note"><div class="hb-ni"><p class="hb-nt"></p></div></div>
  </div></div>`;
  c.querySelectorAll('.hb-pap').forEach(p=>p.style.backgroundImage=`url(${HB.grain()})`);
  const ro=new ResizeObserver(()=>c.style.setProperty('--u',(c.clientWidth/100)+'px'));ro.observe(c);c.style.setProperty('--u',(c.clientWidth/100||3)+'px');
  return c};
HB.setPaper=(c,k)=>c.style.setProperty('--pc',HB.paper(k));

/* วัตถุบนการ์ด: {t:'ph'|'st'|'tp', k, x,y (สัดส่วนการ์ด), w (สัดส่วนความกว้างการ์ด), r (องศา), ar (รูป: กว้าง/สูง)} */
/* พลิกการ์ดแบบกระดาษ: ยกขึ้น เอียงนิดๆ หมุน แล้ววางลงเด้งเบาๆ · เงาบางลงตอนยก ไม่เป็นแท่งตอนตั้งฉาก */
HB.bz=function(x1,y1,x2,y2){const B=(t,a,b)=>3*a*t*(1-t)*(1-t)+3*b*t*t*(1-t)+t*t*t;
  return x=>{let lo=0,hi=1,t=x;for(let i=0;i<24;i++){t=(lo+hi)/2;if(B(t,x1,x2)<x)lo=t;else hi=t}return B(t,y1,y2)}};
HB.tAt=function(E,y){let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(E(m)<y)lo=m;else hi=m}return(lo+hi)/2};
/* พลิกการ์ดแบบกระดาษจริง: ความเร็วต่อเนื่องเส้นเดียว (สุ่มคีย์เฟรมจากสมการ) ยก-เอียงตามความสูง สลับหน้าบน compositor */
HB.flipFx=function(card,toBack,T){T=T||820;const lf=card.querySelector('.hb-flip'),sh=card.querySelector('.hb-shd'),lift=card.querySelector('.hb-lift'),
  fr=card.querySelector('.hb-front'),bf=card.querySelector('.hb-back'),nt=card.querySelector('.hb-note'),u=card.offsetWidth/100,a=toBack?0:180,b=toBack?180:0,d=b-a,
  P='perspective('+(u*400).toFixed(0)+'px) ',R=matchMedia('(prefers-reduced-motion: reduce)').matches;
  [lf,sh,lift,fr,bf,nt].forEach(e=>e&&e.getAnimations().forEach(x=>x.cancel()));card.classList.remove('hb-flp');
  if(R){card.classList.toggle('bk',toBack);lf.style.transform=`rotateY(${b}deg)`;return Promise.resolve()}
  const E=HB.bz(.42,0,.2,1),N=40,K=[],S=[],z=n=>(n*u).toFixed(2)+'px',tm=HB.tAt(E,.5);
  for(let i=0;i<=N;i++){const t=i/N,p=E(t),h=Math.sin(Math.PI*p),th=a+d*p,c=Math.abs(Math.cos(th*Math.PI/180));
    K.push({offset:t,transform:`${P}translate3d(0,${z(-1.6*h)},${z(8*h)}) rotateZ(${(-1.1*h).toFixed(2)}deg) rotateX(${(4*h).toFixed(2)}deg) rotateY(${th.toFixed(2)}deg)`});
    if(sh)S.push({offset:t,transform:`translate(${z(1.6+3*h)},${z(2+5*h)}) scale(${(.42+.58*c).toFixed(3)},${(1-.06*h).toFixed(3)})`,filter:`blur(${z(.45+3.2*h)})`,opacity:(1-.55*h).toFixed(3)})}
  const o={duration:T,easing:'linear',fill:'forwards'},A=lf.animate(K,o);sh&&sh.animate(S,{duration:T,easing:'linear'});
  /* สองหน้าเห็นได้ระหว่างพลิก แล้วสลับด้วย opacity ตรงจังหวะตั้งฉากพอดี */
  card.classList.add('hb-flp');const sw=(e,v0)=>e&&e.animate([{opacity:v0},{opacity:v0,offset:tm},{opacity:1-v0,offset:Math.min(1,tm+.001)},{opacity:1-v0}],o);
  sw(fr,toBack?1:0);sw(bf,toBack?0:1);sw(nt,toBack?0:1);
  return A.finished.then(()=>{card.classList.toggle('bk',toBack);card.classList.remove('hb-flp');[fr,bf,nt].forEach(e=>e&&e.getAnimations().forEach(x=>x.cancel()))},()=>{})};
HB.objEl=function(o,src){const e=document.createElement('div');e.className='hb-o hb-'+o.t;
  if(o.t==='ph'){const i=document.createElement('img');i.alt='';i.draggable=false;if(src)i.src=src;e.appendChild(i);e.insertAdjacentHTML('beforeend','<i class="gl"></i>')}
  else if(o.t==='st')e.innerHTML=HB.stickerSVG(o.k);
  else{const tp=HB.TAPES.find(x=>x[0]===o.k)||HB.TAPES[0];e.innerHTML=`<div class="tpi pat-${tp[2]}" style="--tc:${tp[1]}"></div>`}
  HB.placeObj(e,o);return e};
HB.placeObj=function(e,o){e.style.left=(o.x*100)+'%';e.style.top=(o.y*100)+'%';e.style.width=`calc(var(--u) * ${o.w*100})`;
  if(o.t==='ph')e.style.height=`calc(var(--u) * ${o.w*100/(o.ar||1.333)})`;else if(o.t==='tp')e.style.height=`calc(var(--u) * 6.2)`;else e.style.height=`calc(var(--u) * ${o.w*100})`;
  e.style.transform=`translate(-50%,-50%) rotate(${o.r||0}deg)`};

HB.renderBack=function(c,d,o={}){const B=c.querySelector('.hb-back'),f=d.font||'hand';B.dataset.font=f;B.style.setProperty('--bf',HB.FONTS[f]||HB.FONTS.hand);B.style.setProperty('--bs',HB.FSCALE[f]||1);
  B.querySelector('.hb-dt').textContent=HB.fmtDate(HB.parseDate(d.date));
  B.querySelector('.hb-hi').textContent=d.to?`Dear ${d.to},`:'Hello,';
  HB.fitMsg(c,d.msg||'');if(!o.noMsg)B.querySelector('.hb-msg').textContent=d.msg||'';
  B.querySelector('.hb-fr').textContent=d.from?`From ${d.from}`:'';
  B.querySelector('.hb-stpi').innerHTML=HB.stampSVG(d.stamp);
  HB.setNote(c,d);B.querySelector('.hb-pmk').innerHTML=o.sealed?HB.postmarkSVG(HB.parseDate(d.date),d.pm):''};

/* ย่อตัวหนังสือให้พอดีพื้นที่ (วัดด้วยข้อความเต็ม) */
HB.fitMsg=function(c,t){const B=c.querySelector('.hb-back'),m=B.querySelector('.hb-msg'),keep=m.innerHTML;let k=1;B.style.setProperty('--mk',1);m.textContent=t;
  if(m.clientHeight)for(let i=0;i<10&&m.scrollHeight>m.clientHeight+1;i++){k*=.92;B.style.setProperty('--mk',k)}m.innerHTML=keep;return k};

/* ===== ซอง ===== */
HB.makeEnv=function(){const e=document.createElement('div');e.className='hb-env';
  e.innerHTML=HB.uid(`<div class="hb-eshd"></div><div class="hb-eback"><div class="hb-liner"></div></div><div class="hb-eslot"></div>
   <svg class="hb-epocket" viewBox="0 0 150 100" preserveAspectRatio="none"><defs><linearGradient id="epL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e2d4"/><stop offset="1" stop-color="#f3eee4"/></linearGradient>
    <linearGradient id="epR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#e6dfd1"/><stop offset="1" stop-color="#f1ebe1"/></linearGradient><linearGradient id="epB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f7f3ec"/><stop offset="1" stop-color="#efe8dc"/></linearGradient></defs>
    <path d="M0 0L75 54L0 100z" fill="url(#epL)"/><path d="M150 0L75 54L150 100z" fill="url(#epR)"/><path d="M0 100L75 46L150 100z" fill="url(#epB)"/>
    <path d="M0 100L75 46L150 100" fill="none" stroke="#cfc4b2" stroke-width=".5"/><path d="M0 0L75 54M150 0L75 54" fill="none" stroke="#d8cfbf" stroke-width=".35"/>
    <path d="M1 99L75 47" stroke="#fff" stroke-width=".6" opacity=".7"/></svg>
   <div class="hb-etxt"><b class="hb-eto">To you</b><small class="hb-efr"></small></div>
   <div class="hb-fcs"><i></i></div>
   <div class="hb-flap"><div class="hb-fo"><b class="hb-fsd"></b></div><div class="hb-fi"><div class="hb-liner"></div><b class="hb-fsd"></b></div></div>
   <div class="hb-ewax">${HB.WAX}</div><i class="hb-glow"></i>
   <div class="hb-wdrop"><svg viewBox="0 0 40 56"><defs><radialGradient id="wdG" cx=".38" cy=".62" r=".7"><stop offset="0" stop-color="#f4e0b0"/><stop offset=".55" stop-color="#d6b077"/><stop offset="1" stop-color="#a47b45"/></radialGradient></defs><path d="M20 1C24 14 37 27 37 38.5A17 17 0 0 1 3 38.5C3 27 16 14 20 1z" fill="url(#wdG)"/><ellipse cx="13.5" cy="37" rx="3.6" ry="5.6" fill="#fff" opacity=".35"/></svg></div>`);
  e.querySelectorAll('.hb-eback,.hb-fo').forEach(p=>p.insertAdjacentHTML('afterbegin',`<i class="hb-gr" style="background-image:url(${HB.grain()})"></i>`));
  const ro=new ResizeObserver(()=>e.style.setProperty('--u',(e.clientWidth/100)+'px'));ro.observe(e);
  return e};

/* ===== พื้นโต๊ะกระดาษพีช + เศษกระดาษสี + ไฟประดับ ===== */
HB.desk=function(el,opt={}){el.classList.add('hb-desk');
  el.insertAdjacentHTML('afterbegin',`<div class="hb-dbase"></div><canvas class="hb-dflk"></canvas><div class="hb-dglow"></div><canvas class="hb-dfall"></canvas><div class="hb-dlight"></div>${opt.lights?'<svg class="hb-lights" preserveAspectRatio="none"></svg>':''}`);
  const st=el.querySelector('.hb-dflk'),fc=el.querySelector('.hb-dfall'),gl=el.querySelector('.hb-dglow');
  let W=0,H=0,dpr=1,FL=[];
  /* ผงฝุ่นนิ่งบนโต๊ะ + ละอองลอยในแสงเทียน (ใกล้แสงสว่างกว่า) */
  function paint(){W=el.clientWidth;H=el.clientHeight;dpr=Math.min(2,devicePixelRatio||1);[st,fc].forEach(c=>{c.width=W*dpr;c.height=H*dpr});
    const x=st.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const n=Math.round(W*H/3200);
    for(let i=0;i<n;i++){const px=Math.random()*W,py=Math.random()*H,near=Math.max(0,1-Math.hypot(px/W-.94,py/H-.1)*1.25);
      x.globalAlpha=.08+near*.35*Math.random();x.fillStyle=Math.random()<.5+near*.4?'#ffd9a0':'#9fb2e6';x.beginPath();x.arc(px,py,.4+Math.random()*1.1,0,6.283);x.fill()}
    x.globalAlpha=1;
    FL=Array.from({length:Math.round(W*H/30000)+10},()=>({x:Math.random()*W,y:Math.random()*H,s:.6+Math.random()*1.7,vy:-(.04+Math.random()*.12),vx:(Math.random()-.5)*.08,ph:Math.random()*6.3,b:Math.random()<.3}))}
  paint();let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(paint,120)});
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let nz1=0,nz2=0;
  (function tick(now){now=now||0;const x=fc.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    /* เปลวเทียน: คลื่นช้าหลายความถี่ + สั่นสุ่มที่กรองให้นุ่ม */
    nz1+=(Math.random()-.5-nz1*.08)*.6;nz2+=(nz1-nz2)*.12;
    const f=RM?.9:Math.max(.55,Math.min(1.05,.86+.06*Math.sin(now*.0021)+.04*Math.sin(now*.0067+1.3)+.025*Math.sin(now*.017+2.1)+nz2*.05));
    const LK=HB.lightK;gl.style.opacity=(f*LK).toFixed(3);gl.style.transform=`scale(${(1+(f-.86)*.12).toFixed(4)})`;
    const g=el.ownerDocument.querySelectorAll('.hb-glow');for(const e of g)e.style.opacity=((.62+(f-.86)*1.6)*LK).toFixed(3);
    for(const p of FL){if(!RM){p.y+=p.vy;p.x+=p.vx+Math.sin(now*.0006+p.ph)*.06}if(p.y<-6){p.y=H+6;p.x=Math.random()*W}
      const near=Math.max(0,1-Math.hypot(p.x/W-.94,p.y/H-.1)*1.1),tw=.5+.5*Math.sin(now*.0016+p.ph*3);
      x.globalAlpha=Math.min(1,(.12+near*.75)*(.55+.45*tw)*f);x.fillStyle=near>.3?'#ffe2b0':'#c9d4f5';
      if(p.b){x.globalAlpha*=.35;x.beginPath();x.arc(p.x,p.y,p.s*2.6,0,6.283);x.fill();x.globalAlpha*=1.8}x.beginPath();x.arc(p.x,p.y,p.s,0,6.283);x.fill()}
    requestAnimationFrame(tick)})();
  if(opt.lights){const L=el.querySelector('.hb-lights');const draw=()=>{const w=el.clientWidth,h=Math.min(140,el.clientHeight*.2);L.setAttribute('viewBox',`0 0 ${w} ${h}`);L.style.height=h+'px';
      let d='',b='';const segs=[[-20,h*.25,w*.25,h*.62,w*.5,h*.28],[w*.5,h*.28,w*.75,h*.68,w+20,h*.22]];/* ต่อกันเป็นเส้นเดียว ไม่มีช่องว่างตรงกลาง */
      segs.forEach(([x0,y0,x1,y1,x2,y2],si)=>{d+=`M${x0} ${y0}Q${x1} ${y1+h*.25} ${x2} ${y2}`;for(let i=1;i<9;i++){const t=i/9,bx=(1-t)*(1-t)*x0+2*(1-t)*t*x1+t*t*x2,by=(1-t)*(1-t)*y0+2*(1-t)*t*(y1+h*.25)+t*t*y2;
        b+=`<g class="bulb" style="animation-delay:${(-(si*9+i)*0.37).toFixed(2)}s"><circle cx="${bx}" cy="${by+3}" r="14" fill="url(#lgG)"/><circle cx="${bx}" cy="${by+3}" r="2.6" fill="#fffbe6"/></g>`}
        d+=` M${x0} ${y0+4}Q${x1+30} ${y1+h*.18} ${x2} ${y2+5}`});
      L.innerHTML=`<defs><radialGradient id="lgG"><stop offset="0" stop-color="#fff6cf" stop-opacity=".95"/><stop offset=".25" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc35e" stop-opacity="0"/></radialGradient></defs><path d="${d}" fill="none" stroke="#5a3a22" stroke-width="1.3" opacity=".75"/><path d="M${w*.5-3} ${h*.28-3}q3 6 6 0" fill="none" stroke="#8a6a4a" stroke-width="1.4" stroke-linecap="round"/><circle cx="${w*.5}" cy="${h*.28-4}" r="2.6" fill="#b89a72"/><circle cx="${w*.5-.8}" cy="${h*.28-4.8}" r=".9" fill="#f4e6cc"/>${b}`};
    draw();addEventListener('resize',draw)}};

/* ===== คอนเฟตติ + ริบบิ้นม้วน ===== */
HB.confetti=function(cv,ox,oy,opt={}){const x=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  const W=cv.clientWidth,H=cv.clientHeight,COL=['#d9432f','#e8b14a','#f7efe2','#c73a2c','#6fa84e','#f29cab','#d6b26a'];const P=[];
  const N=opt.n||170;for(let i=0;i<N;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=6+Math.random()*11;P.push({k:Math.random()<.16?'r':'p',x:ox+(Math.random()-.5)*60,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:3+Math.random()*5,a:Math.random()*6.3,va:(Math.random()-.5)*.3,c:COL[Math.random()*COL.length|0],ph:Math.random()*6.3,len:26+Math.random()*34,life:0})}
  let t0=performance.now();(function f(now){const dt=Math.min(2,(now-t0)/16.7);t0=now;x.clearRect(0,0,W,H);let alive=0;
    for(const p of P){p.life+=dt;p.vx*=Math.pow(.96,dt);p.vy=p.vy*Math.pow(.96,dt)+.22*dt;if(p.vy>2.4)p.vy=2.4;p.x+=p.vx*dt+Math.sin(p.life/14+p.ph)*.7;p.y+=p.vy*dt;p.a+=p.va*dt;if(p.y<H+40)alive++;else continue;
      const fade=Math.min(1,Math.max(0,(H+40-p.y)/120));x.globalAlpha=fade;
      if(p.k==='p'){x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(p.life/6+p.ph));x.fillStyle=p.c;x.fillRect(-p.s,-p.s*.65,p.s*2,p.s*1.3);x.restore()}
      else{x.strokeStyle=p.c;x.lineWidth=2.2;x.lineCap='round';x.beginPath();for(let i=0;i<=16;i++){const t=i/16,yy=p.y-t*p.len,xx=p.x+Math.sin(t*9+p.life/8+p.ph)*5;i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()}}
    x.globalAlpha=1;if(alive)requestAnimationFrame(f);else x.clearRect(0,0,W,H)})(t0)};

/* ===== เสียง (สังเคราะห์เอง) ===== */
let AC=null,OUT=null;HB.muted=false;HB.out=()=>{HB.ac();return OUT};HB.lightK=1;
HB.ac=function(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=4;OUT=AC.createGain();OUT.connect(c);c.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function nz(d,f0,f1,v,q,t0=0,type='bandpass'){const a=HB.ac();if(!a||HB.muted)return;const n=Math.max(1,a.sampleRate*d|0),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++){const t=i/n;c[i]=(Math.random()*2-1)*Math.pow(Math.sin(Math.PI*Math.min(1,t*3)),.5)*(1-t)}
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+t0;s.buffer=b;fl.type=type;fl.Q.value=q||1;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+d);g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(OUT);s.start(t)}
function tn(f,d,v,t0=0,type='sine',f2){const a=HB.ac();if(!a||HB.muted)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT);o.start(t);o.stop(t+d+.05)}
HB.nz=nz;HB.tn=tn;
HB.sfx={
  tap:()=>{nz(.05,2400,1800,.18,2);tn(880,.08,.05)},
  pop:()=>{tn(520,.12,.16,0,'sine',1100);nz(.06,3000,1200,.12,1.5)},
  peel:()=>{nz(.32,1800,5200,.16,.9)},
  stick:()=>{nz(.05,900,500,.22,1.2);tn(180,.07,.1)},
  paper:()=>{nz(.26,1200,3400,.22,.7);nz(.18,3800,2200,.1,1,.08)},
  slide:()=>{nz(.55,700,2600,.2,.6)},
  flip:()=>{nz(.3,600,2200,.26,.6);nz(.12,2400,900,.16,1,.22)},
  whoosh:()=>{nz(.6,300,1800,.25,.5)},
  thump:()=>{tn(120,.22,.5,0,'sine',55);nz(.12,800,200,.4,.8,0,'lowpass');nz(.07,2600,1500,.12,2,.02)},
  wax:()=>{nz(.4,500,180,.32,.7,0,'lowpass');tn(90,.3,.32,0,'sine',60);nz(.12,3000,2000,.06,2,.15)},
  crack:()=>{nz(.08,3200,1400,.35,1.4);nz(.06,1800,900,.25,1.2,.05);tn(220,.1,.08)},
  confetti:()=>{tn(300,.12,.3,0,'sine',900);nz(.5,5000,1800,.22,.8,.04);for(let i=0;i<10;i++)tn(1400+Math.random()*1800,.08,.03,.1+Math.random()*.6,'triangle')},
  scratch:(v)=>{nz(.05,3800,3000,.05*(v||1),3)},
  chime:()=>{[784,988,1175,1568].forEach((f,i)=>tn(f,.9,.07,i*.09,'triangle'))},
  lift:()=>{nz(.2,2200,6400,.11,1.1);nz(.06,7000,5000,.035,3,.12)},
  press:()=>{tn(160,.1,.16,0,'sine',85);nz(.05,1300,500,.26,1.1);nz(.1,5600,4200,.045,2.5,.025)},
  key:(k)=>{const r=.9+Math.random()*.2;if(k==='del'){nz(.025,1500*r,1100,.09,2)}else if(k==='sp'){nz(.045,1100*r,650,.2,1.2);tn(130*r,.05,.06)}else{nz(.03,2700*r,1800,.15,1.8);tn(340*r,.035,.03,0,'triangle')}}
};
})();
