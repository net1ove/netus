/* ช่อดอกไม้ลายวาดมือ (Proud of You แบบจดหมาย) ข้อมูลเหมือนเดิม { f:['rose-red',...], gyp, wrap, rib } → window.BQH */
(function(){
const K='#3a2421',S=`stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const FL={
  rose:{n:'กุหลาบ',c:{red:['#a3122a','#e0424f','#f7a0a6'],pink:['#c2466e','#f59ab3','#ffd3df'],white:['#c9b8a6','#fbf4ea','#ffffff'],peach:['#c8613f','#f8b08c','#ffdcc6']}},
  tulip:{n:'ทิวลิป',c:{pink:['#c0406f','#f49cbc','#ffd9e6'],yellow:['#c98d12','#f8d55a','#fff3b8'],purple:['#5e3592','#b08de0','#e2d4f7'],red:['#9c1328','#ea5662','#ffa3aa']}},
  sunflower:{n:'ทานตะวัน',c:{yellow:['#d3860b','#f9c93f','#ffe98f']}},
  daisy:{n:'เดซี่',c:{white:['#cfc6bd','#ffffff','#ffffff'],pink:['#d97b9c','#fbc4d6','#ffe8ef']}},
  lily:{n:'ลิลลี่',c:{white:['#b9c79a','#fffdf6','#ffffff'],pink:['#c94f7f','#f8b2cb','#ffe4ee']}}
};
const CN={red:'แดง',pink:'ชมพู',white:'ขาว',peach:'พีช',yellow:'เหลือง',purple:'ม่วง'};
const WRAPS={kraft:['คราฟต์','#a57e4f','#d9b98a','#ecd6b0'],blush:['ชมพูนม','#d79aa8','#f6cdd6','#fde9ed'],cream:['ครีม','#cfc3b1','#f4ede1','#fdf9f2'],black:['ดำ','#141317','#3a3940','#5b5a62'],navy:['กรมท่า','#1a2644','#3e5282','#6a7fae'],sage:['เขียวเซจ','#7c937a','#b6cab2','#d9e5d5']};
const RIBS={red:['แดง','#7e1020','#e0424f','#f4868f'],gold:['ทอง','#8f6420','#e8bb5a','#f8dc98'],pink:['ชมพู','#c4567c','#f59ab6','#ffd3e1'],white:['ขาว','#c9c2b6','#fdfaf3','#ffffff'],navy:['กรม','#141d3d','#3e4f8c','#7284c4']};
const ITEMS=[];for(const t in FL)for(const c in FL[t].c)ITEMS.push(t+'-'+c);
const SAMPLE={f:['rose-red','sunflower-yellow','rose-pink','tulip-yellow','daisy-white','rose-red','lily-white'],gyp:true,wrap:'kraft',rib:'red'};
const parse=it=>{const [t,c]=String(it||'').split('-');if(!FL[t])return null;const cc=FL[t].c[c]?c:Object.keys(FL[t].c)[0];return {t,c:cc,p:FL[t].c[cc]}};
const label=it=>{const p=parse(it);if(!p)return '';const k=Object.keys(FL[p.t].c);return FL[p.t].n+(k.length>1?CN[p.c]:'')};
function norm(b){b=b||{};const f=(Array.isArray(b.f)?b.f:[]).map(parse).filter(Boolean).slice(0,7).map(p=>p.t+'-'+p.c);
  return {f:f.length?f:SAMPLE.f.slice(),gyp:f.length?b.gyp!==false:true,wrap:WRAPS[b.wrap]?b.wrap:'kraft',rib:RIBS[b.rib]?b.rib:'red'}}
const pet=(n,rx,ry,dy,fill,extra='')=>{let s='';for(let i=0;i<n;i++)s+=`<ellipse cx="0" cy="${-dy}" rx="${rx}" ry="${ry}" fill="${fill}" ${S} ${extra} transform="rotate(${(360/n*i).toFixed(1)})"/>`;return s};
/* ดอกแต่ละแบบ วาดรอบจุด 0,0 รัศมีราว 30 */
function flower(it){const p=parse(it);if(!p)return null;const [d,m,l]=p.p;let g='';
  if(p.t==='rose')g=`<path d="M-27 4C-31-14-15-29 2-28C21-27 31-12 27 6C23 22 7 29-6 27C-19 25-25 16-27 4Z" fill="${m}" ${S}/>`+
    `<path d="M-14-6C-10-17 6-20 14-12C20-5 16 8 6 12C-4 15-13 8-12 0" fill="${l}" fill-opacity=".55" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`+
    `<path d="M-3 1C-3-6 7-8 9-2C11 4 4 8-1 6C-6 4-6-3-2-6" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/>`+
    `<path d="M-22 8Q-14 20 0 22" fill="none" stroke="${d}" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M-18-14q5-7 12-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
  else if(p.t==='tulip')g=`<path d="M-19-18C-22 2-13 20 0 22C13 20 22 2 19-18L9-6L0-26L-9-6Z" fill="${m}" ${S}/><path d="M0-26C-7-12-7 8 0 22C7 8 7-12 0-26Z" fill="${l}" fill-opacity=".6" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M-13-10q-2 12 4 22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  else if(p.t==='sunflower')g=pet(14,6.5,15,20,m)+`<circle r="14" fill="#7a4a2a" ${S}/><g fill="#4e2c17">${[[-5,-4],[3,-6],[6,2],[-1,5],[-7,3],[1,-1]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="1.8"/>`).join('')}</g><path d="M-8-8q4-4 9-4" stroke="#c99a6b" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  else if(p.t==='daisy')g=pet(11,5.6,13,15,m)+`<circle r="9" fill="#f6c94a" ${S}/><path d="M-4-3q2-3 6-3" stroke="#fff3b8" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  else g=`<g>${[0,60,120,180,240,300].map(a=>`<path d="M0 0C-7-10-6-24 0-32C6-24 7-10 0 0Z" fill="${m}" ${S} transform="rotate(${a})"/><path d="M0-4V-24" stroke="${d}" stroke-width="1.6" stroke-linecap="round" opacity=".6" transform="rotate(${a})"/>`).join('')}</g>`+
    `<g stroke="#8a6a2a" stroke-width="1.6" stroke-linecap="round">${[-30,0,30].map(a=>`<path d="M0 0L0-15" transform="rotate(${a})"/>`).join('')}</g><g fill="#e59a2b">${[-30,0,30].map(a=>`<circle cx="0" cy="-16" r="2.4" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="#c9d67a" ${S} stroke-width="1.8"/>`;
  return g}
const SLOT=[[150,148,-3],[103,128,-14],[197,128,12],[127,84,-8],[173,86,8],[84,176,-20],[216,176,20]];
/* ดอกเล็กเติมช่องว่าง (อยู่หลังดอกหลัก) ให้ช่อดูเต็มเสมอ */
const FILL=[['bud',150,196,'#f2a7b5'],['berry',122,200,0],['mini',178,202,0],['bud',112,176,'#c9a6e6'],['mini',188,176,0],['berry',150,110,0],['bud',150,56,'#f6b98f'],
  ['mini',104,92,0],['bud',196,92,'#f2a7b5'],['berry',78,140,0],['mini',222,140,0],['bud',62,176,'#f6b98f'],['bud',238,176,'#c9a6e6'],['mini',130,160,0],['mini',170,160,0],['berry',210,110,0],['bud',90,110,'#f2a7b5']];
function filler(t,x,y,c){const at=`transform="translate(${x} ${y})"`;
  if(t==='bud')return `<g ${at}><path d="M-9 6C-12-4-6-13 0-13C6-13 12-4 9 6C6 11-6 11-9 6Z" fill="${c}" ${S} stroke-width="2"/><path d="M-3-8Q1-3-1 3" stroke="${K}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-9 6Q-4 2 0 9Q4 2 9 6Q4 12 0 11Q-4 12-9 6Z" fill="#9cc58a" ${S} stroke-width="1.6"/></g>`;
  if(t==='berry')return `<g ${at}><path d="M0 12Q-2 2-8-4M0 12Q1 0 7-6M0 12V-2" stroke="#7a5a3a" stroke-width="1.4" fill="none" stroke-linecap="round"/>${[[-8,-5],[7,-7],[0,-4],[-3,-12],[5,-14]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="3.6" fill="#e0526a" stroke="${K}" stroke-width="1.4"/>`).join('')}</g>`;
  return `<g ${at}>${pet(8,3.2,6.5,7,'#fffaf0')}<circle r="3.8" fill="#f6c94a" stroke="${K}" stroke-width="1.5"/></g>`}
function leaf(x,y,r,s=1){return `<path d="M0 0C10-10 30-10 40 0C30 10 10 10 0 0Z" fill="#9cc58a" ${S} transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/><path d="M4 0H34" stroke="#5f8f52" stroke-width="1.6" stroke-linecap="round" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`}
function svg(b,P,opt){if(P&&typeof P==='object'){opt=P}opt=opt||{};b=norm(b);const W=WRAPS[b.wrap],R=RIBS[b.rib],n=b.f.length;
  const order=[3,4,1,2,0,5,6].filter(i=>i<n);
  let stems='',fl='';
  order.forEach(i=>{const [x,y,r]=SLOT[i];stems+=`<path d="M${x} ${y+10}Q${(x+150)/2} ${(y+250)/2} 150 262" fill="none" stroke="#6f9a5c" stroke-width="3.2" stroke-linecap="round"/>`;
    fl+=`<g class="bqf" data-i="${i}" transform="translate(${x} ${y}) rotate(${r}) scale(1.22)"><circle r="32" fill="transparent"/>${flower(b.f[i])}</g>`});
  const fills=FILL.map(a=>filler(...a)).join('')+leaf(112,196,-120,.6)+leaf(188,196,-60,.6)+leaf(150,206,-90,.55);
  let gyp='';if(b.gyp){let sd=11;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let i=0;i<34;i++){const a=Math.PI*(1.1+rr()*.8),d=60+rr()*80,x=150+Math.cos(a)*d*1.15,y=150+Math.sin(a)*d*.85;if(y>165)continue;
      gyp+=`<path d="M${x.toFixed(1)} ${(y+4).toFixed(1)}l${(rr()*6-3).toFixed(1)} 9" stroke="#7d9a6e" stroke-width="1.2" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.6+rr()*1.6).toFixed(1)}" fill="#fff" stroke="${K}" stroke-width="1.3"/>`}}
  const leaves=leaf(70,176,-150,1)+leaf(230,176,-30,1)+leaf(96,120,-130,.8)+leaf(204,120,-50,.8)+leaf(150,40,-95,.7);
  const card=opt.card===false?'':`<g class="bqcard" transform="translate(226 246) rotate(9)"><path d="M-12-44Q-6-22-4-2" stroke="#8d7550" stroke-width="1.4" stroke-dasharray="3 3"/><rect x="-24" y="-4" width="48" height="34" rx="3" fill="#fffaf0" ${S} stroke-width="2"/><path d="M-15 8h30M-15 15h22M-15 22h26" stroke="#c9b48f" stroke-width="1.6" stroke-linecap="round"/><path d="M0-1c-3-4-8-1-5 3l5 4 5-4c3-4-2-7-5-3z" fill="${R[1]}" transform="translate(14 1) scale(.6)"/></g>`;
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="bqsvg">`+
    `<path d="M22 110L60 52L106 80L150 26L194 80L240 52L278 110L178 300H122Z" fill="${W[2]}" ${S}/>`+
    `<path d="M60 52L112 240M240 52L188 240M150 26V230" stroke="${W[1]}" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>`+
    leaves+stems+fills+gyp+fl+
    `<path d="M10 168C54 184 106 208 150 228V306H122Z" fill="${W[3]}" ${S}/>`+
    `<path d="M290 168C246 184 194 208 150 228V306H178Z" fill="${W[2]}" ${S}/>`+
    `<path d="M40 184L128 298M260 182L172 298" stroke="${W[1]}" stroke-width="1.8" stroke-linecap="round" opacity=".35"/>`+
    `<path d="M28 176q20 8 36 14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`+
    `<path d="M122 306H178L198 386Q150 398 102 386Z" fill="${W[2]}" ${S}/><path d="M136 312l-6 70M164 312l6 70" stroke="${W[1]}" stroke-width="1.6" opacity=".4"/>`+
    `<path d="M142 304C124 330 114 352 106 374L120 368L126 382C132 358 140 332 150 308Z" fill="${R[1]}" ${S}/>`+
    `<path d="M158 304C176 330 186 352 194 374L180 368L174 382C168 358 160 332 150 308Z" fill="${R[1]}" ${S}/>`+
    `<path d="M150 300C132 274 98 272 96 290C94 310 128 310 150 302Z" fill="${R[1]}" ${S}/>`+
    `<path d="M150 300C168 274 202 272 204 290C206 310 172 310 150 302Z" fill="${R[1]}" ${S}/>`+
    `<path d="M106 288q8-8 22-4M194 288q-8-8-22-4" stroke="${R[3]}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`+
    `<rect x="140" y="290" width="20" height="20" rx="7" fill="${R[2]}" ${S}/>`+
    card+`</svg>`}
function icon(item){const f=flower(item);if(!f)return '';return `<svg viewBox="-40 -40 80 80" xmlns="http://www.w3.org/2000/svg">${f}</svg>`}
window.BQH={FL,WRAPS,RIBS,ITEMS,SAMPLE,norm,svg,icon,label,parse};
})();
