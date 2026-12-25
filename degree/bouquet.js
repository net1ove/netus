/* ช่อดอกไม้รับปริญญา: วาด SVG จากข้อมูล { f:['rose-red',...], gyp:true, wrap:'kraft', rib:'red' } (ใช้ทั้งเทมเพลตและฟอร์ม) */
(function(){
const FL={
  rose:{n:'กุหลาบ',c:{red:['#a3122a','#d8283c','#f36a78'],pink:['#c2466e','#f07fa0','#ffc2d3'],white:['#c9b8a6','#f3ebe0','#fffaf2'],peach:['#c8613f','#f6a27a','#ffd2b8']}},
  tulip:{n:'ทิวลิป',c:{pink:['#c0406f','#f28bb0','#ffd0e1'],yellow:['#c98d12','#f6cf4a','#fff0a8'],purple:['#5e3592','#9a6bd0','#d4bdf4'],red:['#9c1328','#e04050','#ff8f98']}},
  sunflower:{n:'ทานตะวัน',c:{yellow:['#d3860b','#f8c22c','#ffe789']}},
  daisy:{n:'เดซี่',c:{white:['#cfc6bd','#fbf8f2','#ffffff'],pink:['#d97b9c','#f9b9cf','#ffe3ec']}},
  lily:{n:'ลิลลี่',c:{white:['#b9c79a','#f6f2e8','#ffffff'],pink:['#c94f7f','#f5a3c0','#ffe0ec']}}
};
const CN={red:'แดง',pink:'ชมพู',white:'ขาว',peach:'พีช',yellow:'เหลือง',purple:'ม่วง'};
const WRAPS={kraft:['คราฟต์','#a57e4f','#c8a475','#e2c79c'],blush:['ชมพูนม','#d79aa8','#f2c4cf','#fbe3e8'],cream:['ครีม','#cfc3b1','#efe7da','#fbf7f0'],black:['ดำ','#141317','#2b2a2f','#4a4950'],navy:['กรมท่า','#1a2644','#2c3c63','#4a5d8c'],sage:['เขียวเซจ','#7c937a','#a9bfa5','#cfdccb']};
const RIBS={red:['แดง','#7e1020','#c3283a','#ee6676'],gold:['ทอง','#8f6420','#d6a64a','#f6dc96'],pink:['ชมพู','#c4567c','#f39ab6','#ffd3e1'],white:['ขาว','#c9c2b6','#f8f4ec','#ffffff'],navy:['กรม','#141d3d','#26346e','#4f62a8']};
const ITEMS=[];for(const t in FL)for(const c in FL[t].c)ITEMS.push(t+'-'+c);
const SAMPLE={f:['rose-red','sunflower-yellow','rose-pink','tulip-yellow','daisy-white','rose-red','lily-white'],gyp:true,wrap:'kraft',rib:'red'};
const parse=it=>{const [t,c]=String(it||'').split('-');if(!FL[t])return null;const cc=FL[t].c[c]?c:Object.keys(FL[t].c)[0];return {t,c:cc,p:FL[t].c[cc]}};
const label=it=>{const p=parse(it);if(!p)return '';const k=Object.keys(FL[p.t].c);return FL[p.t].n+(k.length>1?CN[p.c]:'')};
function norm(b){b=b||{};const f=(Array.isArray(b.f)?b.f:[]).map(parse).filter(Boolean).slice(0,7).map(p=>p.t+'-'+p.c);
  return {f:f.length?f:SAMPLE.f.slice(),gyp:f.length?b.gyp!==false:true,wrap:WRAPS[b.wrap]?b.wrap:'kraft',rib:RIBS[b.rib]?b.rib:'red'}}
/* ===== ดอกแต่ละแบบ (กลางที่ 0,0 รัศมีราว 30) ===== */
function grads(P,id,p){return `<radialGradient id="${P}${id}r" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="${p[0]}"/><stop offset=".45" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>`+
  `<linearGradient id="${P}${id}l" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>`}
function rose(P,id,p){let s=`<circle r="31" fill="${p[0]}" opacity=".55"/>`;
  for(let i=0;i<6;i++)s+=`<path transform="rotate(${i*60+8})" d="M0 0C-21-6-33-28-2-33C30-30 22-6 0 0Z" fill="url(#${P}${id}l)" stroke="${p[0]}" stroke-opacity=".35" stroke-width="1"/>`;
  for(let i=0;i<5;i++)s+=`<path transform="rotate(${i*72+40})" d="M0 0C-14-4-22-19-1-23C20-21 15-4 0 0Z" fill="url(#${P}${id}r)" stroke="${p[0]}" stroke-opacity=".45" stroke-width="1"/>`;
  s+=`<circle r="11" fill="url(#${P}${id}r)"/><path d="M-7 2C-11-8 6-13 9-3C12 6-2 11-6 4C-8-1 0-6 3-2C5 1 1 3-1 1" fill="none" stroke="${p[0]}" stroke-width="1.8" stroke-linecap="round"/>`;
  return s+`<ellipse cx="-9" cy="-14" rx="7" ry="3.5" fill="#fff" opacity=".22" transform="rotate(-30 -9 -14)"/>`}
function sunflower(P,id,p){let s='';
  for(let i=0;i<18;i++)s+=`<ellipse transform="rotate(${i*20+10}) translate(0 -22)" rx="6" ry="14" fill="${p[0]}"/>`;
  for(let i=0;i<18;i++)s+=`<ellipse transform="rotate(${i*20}) translate(0 -21)" rx="5.6" ry="13" fill="url(#${P}${id}l)"/>`;
  s+=`<circle r="14" fill="url(#${P}c)"/>`;for(let i=0;i<34;i++){const a=i*2.4,r=Math.sqrt(i)*2.2;s+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r="1" fill="#2a1406" opacity=".7"/>`}
  return s+`<circle r="14" fill="none" stroke="#3a1c08" stroke-width="1.2" opacity=".6"/>`}
function daisy(P,id,p){let s='';
  for(let i=0;i<16;i++)s+=`<ellipse transform="rotate(${i*22.5}) translate(0 -16)" rx="4.4" ry="14" fill="url(#${P}${id}l)" stroke="${p[0]}" stroke-opacity=".6" stroke-width=".8"/>`;
  return s+`<circle r="7.5" fill="url(#${P}y)"/><circle cx="-2" cy="-2.5" r="2.4" fill="#fff6c4" opacity=".7"/>`}
function tulip(P,id,p){return `<g transform="translate(0 4)"><path d="M-16 8C-21-12-11-30 0-33C11-30 21-12 16 8Z" fill="${p[0]}"/>`+
  `<path d="M-19 5C-24-16-15-29-4-32C-2-16-3 0 1 13C-9 14-16 12-19 5Z" fill="url(#${P}${id}l)" stroke="${p[0]}" stroke-opacity=".4"/>`+
  `<path d="M19 5C24-16 15-29 4-32C2-16 3 0-1 13C9 14 16 12 19 5Z" fill="url(#${P}${id}l)" stroke="${p[0]}" stroke-opacity=".4"/>`+
  `<path d="M-12 11C-16-8-8-26 0-31C8-26 16-8 12 11C6 15-6 15-12 11Z" fill="url(#${P}${id}r)" stroke="${p[0]}" stroke-opacity=".5"/>`+
  `<path d="M-4-22C-7-10-6 2-4 9" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`}
function lily(P,id,p){let s='';
  for(let i=0;i<6;i++)s+=`<path transform="rotate(${i*60+(i%2?0:30)})" d="M0 0C-10-10-8-29 0-40C8-29 10-10 0 0Z" fill="url(#${P}${id}r)" stroke="${p[0]}" stroke-opacity=".45" stroke-width=".9"/><path transform="rotate(${i*60+(i%2?0:30)})" d="M0-4V-32" stroke="${p[0]}" stroke-opacity=".5" stroke-width=".9"/>`;
  for(let i=0;i<10;i++){const a=i*36*Math.PI/180,r=7+(i%3)*2;s+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r=".9" fill="#8a2a3a" opacity=".55"/>`}
  for(let i=0;i<6;i++){const a=(i*60+15)*Math.PI/180,x=Math.cos(a)*15,y=Math.sin(a)*15;s+=`<path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#d9e6a8" stroke-width="1"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.6" ry="1.4" fill="#c8641c" transform="rotate(${i*60+15} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}
  return s+`<circle r="3" fill="#cfe39a"/>`}
const DRAW={rose,sunflower,daisy,tulip,lily};
function flower(P,item,i){const p=parse(item);return p?{p,svg:DRAW[p.t](P,'f'+i,p.p),g:grads(P,'f'+i,p.p)}:null}
const SLOTS=[[150,122,1],[98,140,.9],[202,140,.9],[124,88,.86],[176,88,.86],[66,108,.76],[234,108,.76]];
const COMMON=P=>`<radialGradient id="${P}c" cx="40%" cy="38%" r="70%"><stop offset="0" stop-color="#8a4a18"/><stop offset=".7" stop-color="#4a230b"/><stop offset="1" stop-color="#2a1406"/></radialGradient>`+
  `<radialGradient id="${P}y" cx="40%" cy="38%" r="70%"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#d99a12"/></radialGradient>`+
  `<linearGradient id="${P}lf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5d2c"/><stop offset=".6" stop-color="#4d8a45"/><stop offset="1" stop-color="#8cc07a"/></linearGradient>`;
/* ===== ช่อทั้งช่อ ===== */
function svg(b,P,opt){b=norm(b);P=P||'bq';opt=opt||{};const W=WRAPS[b.wrap],R=RIBS[b.rib];
  let defs=COMMON(P)+`<linearGradient id="${P}wb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${W[1]}"/><stop offset="1" stop-color="${W[2]}"/></linearGradient>`+
    `<linearGradient id="${P}wl" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${W[3]}"/><stop offset=".85" stop-color="${W[2]}"/><stop offset="1" stop-color="${W[1]}"/></linearGradient>`+
    `<linearGradient id="${P}wr" x1="0" y1=".4" x2="1" y2="0"><stop offset="0" stop-color="${W[1]}"/><stop offset=".35" stop-color="${W[2]}"/><stop offset="1" stop-color="${W[1]}"/></linearGradient>`+
    `<linearGradient id="${P}ws" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${W[1]}"/><stop offset=".45" stop-color="${W[3]}"/><stop offset="1" stop-color="${W[1]}"/></linearGradient>`+
    `<linearGradient id="${P}rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${R[3]}"/><stop offset=".5" stop-color="${R[2]}"/><stop offset="1" stop-color="${R[1]}"/></linearGradient>`+
    `<filter id="${P}sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.4" flood-color="#000" flood-opacity=".35"/></filter>`;
  /* ใบไม้ */
  let leaves='';[[150,150,-90,1.3],[60,150,-150,1],[240,150,-30,1],[36,118,-170,.85],[264,118,-10,.85],[105,70,-115,.8],[195,70,-65,.8],[150,60,-90,.7]].forEach(([x,y,a,s])=>{
    leaves+=`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C12-14 34-20 52-12C38 0 18 6 0 0Z" fill="url(#${P}lf)"/><path d="M2 0C18-5 34-9 50-12" stroke="#1f4220" stroke-opacity=".5" fill="none"/></g>`});
  /* ดอก */
  const items=b.f.map((it,i)=>({f:flower(P,it,i),s:SLOTS[i],i})).filter(o=>o.f);items.forEach(o=>defs+=o.f.g);
  const K=items.length<=3?1.62:items.length<=5?1.45:1.32;const order=items.slice().sort((a,c)=>a.s[1]-c.s[1]);
  let flowers='';order.forEach(o=>{const [x,y,s]=o.s,rot=((x*7+y*3)%40)-20;flowers+=`<g class="fl" data-i="${o.i}"><g transform="translate(${x} ${y}) scale(${(s*K).toFixed(2)}) rotate(${o.f.p.t==='tulip'?rot*.4:rot})" filter="url(#${P}sh)">${o.f.svg}</g></g>`});
  /* ยิปโซ */
  let gyp='';if(b.gyp){let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let i=0;i<46;i++){const a=Math.PI*(1.08+r()*.84),d=50+r()*95,x=150+Math.cos(a)*d*1.15,y=170+Math.sin(a)*d*.9;if(y>170)continue;
      gyp+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6+r()*1.6).toFixed(1)}" fill="#fffdf8" stroke="#cfc8bd" stroke-width=".5"/>`;
      if(r()<.5)gyp+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(r()*6-3).toFixed(1)} 7" stroke="#7d9a6e" stroke-width=".6"/>`}}
  /* การ์ด */
  const card=opt.card===false?'':`<g class="bqcard" transform="translate(222 176) rotate(9)"><path d="M-6-40V0" stroke="#8d7550" stroke-width="1"/><rect x="-24" y="-6" width="48" height="34" rx="3" fill="#fffaf0" stroke="#d8c8a8" filter="url(#${P}sh)"/><path d="M-16 6h32M-16 13h24M-16 20h28" stroke="#b9a37c" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M0-3c-3-4-8-1-5 3l5 4 5-4c3-4-2-7-5-3z" fill="${R[2]}" transform="translate(14 0) scale(.55)"/></g>`;
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="bqsvg"><defs>${defs}</defs>`+
    /* กระดาษหลัง */
    `<path d="M14 104L52 46L104 72L150 20L196 72L248 46L286 104L176 302H124Z" fill="url(#${P}wb)"/>`+
    `<path d="M14 104L52 46L104 72L150 20L196 72L248 46L286 104" fill="none" stroke="${W[3]}" stroke-opacity=".7" stroke-width="1.4"/>`+
    leaves+gyp+flowers+card+
    /* กระดาษหน้า 2 ทบ */
    `<path d="M6 166C50 182 104 206 150 226V304H124Z" fill="url(#${P}wl)"/>`+
    `<path d="M294 166C250 182 196 206 150 226V304H176Z" fill="url(#${P}wr)"/>`+
    `<path d="M6 166C50 182 104 206 150 226C196 206 250 182 294 166" fill="none" stroke="${W[3]}" stroke-width="1.6" opacity=".9"/>`+
    `<path d="M150 226V302" stroke="${W[1]}" stroke-opacity=".6" stroke-width="1.2"/>`+
    `<path d="M40 182L132 300M262 180L168 300" stroke="${W[1]}" stroke-opacity=".28" stroke-width="2"/>`+
    /* กระโปรงล่าง */
    `<path d="M124 302H176L198 388C182 394 118 394 102 388Z" fill="url(#${P}ws)"/>`+
    `<path d="M102 388C118 394 182 394 198 388" fill="none" stroke="${W[1]}" stroke-opacity=".6"/>`+
    /* ริบบิ้น */
    `<path d="M140 304C120 330 110 352 104 372L118 366L124 380C130 356 138 330 148 306Z" fill="url(#${P}rb)"/>`+
    `<path d="M160 304C180 330 190 352 196 372L182 366L176 380C170 356 162 330 152 306Z" fill="url(#${P}rb)"/>`+
    `<rect x="118" y="292" width="64" height="16" rx="4" fill="url(#${P}rb)"/>`+
    `<path d="M150 300C132 276 98 272 96 290C94 308 128 310 150 302Z" fill="url(#${P}rb)" stroke="${R[1]}" stroke-opacity=".5"/>`+
    `<path d="M150 300C168 276 202 272 204 290C206 308 172 310 150 302Z" fill="url(#${P}rb)" stroke="${R[1]}" stroke-opacity=".5"/>`+
    `<path d="M108 286C116 280 130 282 140 292M192 286C184 280 170 282 160 292" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>`+
    `<rect x="141" y="291" width="18" height="18" rx="6" fill="${R[2]}" stroke="${R[1]}" stroke-opacity=".6"/><rect x="144" y="293" width="7" height="5" rx="2.5" fill="#fff" opacity=".3"/>`+
    `</svg>`}
function icon(item,P){const f=flower(P||'ic',item,0);if(!f)return '';return `<svg viewBox="-40 -42 80 80" xmlns="http://www.w3.org/2000/svg"><defs>${COMMON(P||'ic')}${f.g}</defs>${f.svg}</svg>`}
window.BQ={FL,WRAPS,RIBS,ITEMS,SAMPLE,norm,svg,icon,label,parse};
})();
