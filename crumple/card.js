/* ชุดตกแต่งการ์ด (จดหมายยับ รอบ 6) — สติกเกอร์ เทปกาว สีกระดาษ แสตมป์ ของเราเองทั้งหมด วาดด้วย SVG
   ใช้ร่วมกันระหว่างฟอร์ม (หน้าแต่งการ์ด) กับหน้าที่แฟนเปิด
   ตำแหน่งของตกแต่ง: x,y = จุดกลาง (สัดส่วนของความกว้างการ์ด · การ์ดสูง 1.25 เท่าของกว้าง) · s = ความกว้าง (สัดส่วน) · r = องศา
   CardKit.STK[k] → svg · CardKit.TAPE[k] → {bg} · CardKit.PAPER[k] → {a,b,ink} · CardKit.stamp(i) → svg · CardKit.deco(el,list) */
(function(){
const W='#fff',SW='stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"';
const S=(vb,body)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const hl=(d,w)=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="${w||3}" stroke-linecap="round"/>`;
const HEART='M50 88C20 66 8 50 12 34 16 18 34 15 44 27c2.4 3 4.6 6 6 8.4 1.4-2.4 3.6-5.4 6-8.4 10-12 28-9 32 7 4 16-8 32-38 54z';
const TH='"Sriracha","Mali",cursive',EN='"Caveat","Sriracha",cursive';
const txt=(t,fill,font,size,y,extra)=>`<text x="50" y="${y||58}" text-anchor="middle" font-family='${font}' font-size="${size}" fill="${fill}" ${extra||''}>${t}</text>`;
/* สติกเกอร์ 26 แบบ ไดคัทขอบขาว */
const STK={
 heart:S('0 0 100 100',`<path d="${HEART}" fill="#e2475a" ${SW}/>`+hl('M24 34c3-7 10-9 15-5',4)),
 hearts:S('0 0 100 100',`<path d="${HEART}" transform="translate(-6 8) scale(.78)" fill="#f59ab0" ${SW}/><path d="${HEART}" transform="translate(40 -4) scale(.58)" fill="#e2475a" ${SW}/>`),
 candle:S('0 0 100 100',`<path d="M50 6c9 12 12 20 12 27a12 12 0 0 1-24 0c0-7 3-15 12-27z M34 46h32v44H34z" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M50 8c8 11 11 19 11 25a11 11 0 0 1-22 0c0-6 3-14 11-25z" fill="#f6a93b"/><path d="M50 20c4 6 5 10 5 13a5 5 0 0 1-10 0c0-3 1-7 5-13z" fill="#ffe08a"/><rect x="35" y="47" width="30" height="42" rx="3" fill="#f7ead8"/><path d="M41 47v12a3 3 0 0 0 6 0v-8" fill="#fff8ee"/><path d="M50 44v4" stroke="#5b3a2e" stroke-width="2"/><rect x="35" y="47" width="30" height="42" rx="3" fill="none" stroke="#e6cfb3" stroke-width="1.5"/>`),
 moon:S('0 0 100 100',`<path d="M62 10A40 40 0 1 0 88 66 32 32 0 1 1 62 10z" fill="#f4d27a" ${SW}/><circle cx="40" cy="58" r="5" fill="#e6bb5a"/><circle cx="30" cy="40" r="3" fill="#e6bb5a"/><path d="M80 18l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fff6d0" ${SW.replace('7','4')}/>`),
 star:S('0 0 100 100',`<path d="M50 6l12.7 26 28.6 4.2-20.7 20.2 4.9 28.5L50 71.4 24.5 84.9l4.9-28.5L8.7 36.2 37.3 32z" fill="#f4c64e" ${SW}/>`+hl('M50 16l9 18 20 3',3)),
 sparkle:S('0 0 100 100',`<path d="M50 4c4 26 10 34 40 46-30 12-36 20-40 46-4-26-10-34-40-46 30-12 36-20 40-46z" fill="#ffe39a" ${SW}/><path d="M82 12c1.5 8 3 10 12 13-9 3-10.5 5-12 13-1.5-8-3-10-12-13 9-3 10.5-5 12-13z" fill="#bfe3ff" ${SW.replace('7','4')}/>`),
 shell:S('0 0 100 100',`<path d="M50 88L18 70C4 50 10 22 50 12c40 10 46 38 32 58z" fill="#f6c9b8" ${SW}/><g stroke="#d98d78" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M50 84V18M50 84L30 24M50 84L70 24M50 84L16 42M50 84L84 42"/></g><path d="M40 80h20l-4 10H44z" fill="#e8a48f"/>`),
 starfish:S('0 0 100 100',`<path d="M50 6c5 0 7 20 10 26 6 3 30 2 31 7s-18 13-22 18c0 7 9 27 5 30s-19-12-24-14c-5 2-20 17-24 14s5-23 5-30C27 52 8 44 9 39s25-4 31-7C43 26 45 6 50 6z" fill="#f29a6b" ${SW}/><g fill="#ffd9b8"><circle cx="50" cy="26" r="2.4"/><circle cx="50" cy="40" r="3"/><circle cx="70" cy="40" r="2.4"/><circle cx="30" cy="40" r="2.4"/><circle cx="62" cy="62" r="2.4"/><circle cx="38" cy="62" r="2.4"/></g>`),
 wave:S('0 0 100 100',`<path d="M8 70c10-34 34-50 60-44 18 4 26 18 22 30-8-10-20-10-24 0 10 0 16 6 16 14z" fill="#5fb6d9" ${SW}/><path d="M8 70c18-6 30 6 50 2s28 2 34-2v16H8z" fill="#3e8fbf" ${SW}/>`+hl('M30 46c8-10 20-14 30-12',3)),
 boat:S('0 0 100 100',`<path d="M10 58h80L74 82H26z" fill="#fff" ${SW}/><path d="M10 58h80L74 82H26z" fill="#9dd0ef"/><path d="M50 58V12l30 46z" fill="#fff8ec" ${SW}/><path d="M48 58V24L24 58z" fill="#f6c3c8" ${SW}/>`),
 daisy:S('0 0 100 100',`<g ${SW}>${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="50" cy="24" rx="11" ry="20" fill="#fffdf8" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="13" fill="#f6c343"/><circle cx="46" cy="46" r="3" fill="#fff3c0"/>`),
 tulip:S('0 0 100 100',`<path d="M50 92V50" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M50 92V50" stroke="#6fae6a" stroke-width="5" stroke-linecap="round"/><path d="M50 80c-14-4-22-14-22-26 12 2 20 10 22 26z" fill="#7fbf77" ${SW}/><path d="M30 18c0 22 6 34 20 34s20-12 20-34l-10 10-10-16-10 16z" fill="#f26f8c" ${SW}/>`+hl('M37 26c0 8 2 14 6 18',3)),
 cherry:S('0 0 100 100',`<path d="M64 10c-6 18-18 30-30 44M64 10c2 18 6 32 14 46" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M64 10c-6 18-18 30-30 44M64 10c2 18 6 32 14 46" stroke="#5f8f4a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64 10c10-6 22-4 26 4-10 4-20 3-26-4z" fill="#7fbf77" ${SW}/><circle cx="32" cy="68" r="20" fill="#d9333f" ${SW}/><circle cx="76" cy="70" r="18" fill="#e2475a" ${SW}/>`+hl('M22 62c2-5 6-7 10-7',4)),
 letter:S('0 0 100 100',`<rect x="8" y="24" width="84" height="56" rx="5" fill="#fff6ea" ${SW}/><path d="M10 28l40 30 40-30" fill="none" stroke="#e0c3a3" stroke-width="3" stroke-linejoin="round"/><path d="${HEART}" transform="translate(37 46) scale(.26)" fill="#d64559"/>`),
 bow:S('0 0 100 100',`<path d="M50 50C34 30 12 26 10 40s16 26 40 10zM50 50c16-20 38-24 40-10S74 66 50 50z" fill="#f08aa4" ${SW}/><path d="M46 52L30 90l10-4 6 8 4-38M54 52l16 38-10-4-6 8-4-38" fill="#e46a8a" ${SW}/><circle cx="50" cy="50" r="9" fill="#d9557a" ${SW.replace('7','4')}/>`),
 cloud:S('0 0 100 100',`<path d="M24 76a16 16 0 0 1-2-32 22 22 0 0 1 42-10 18 18 0 0 1 16 42z" fill="#eaf5ff" ${SW}/><circle cx="40" cy="58" r="3" fill="#5b3a2e"/><circle cx="62" cy="58" r="3" fill="#5b3a2e"/><path d="M46 66q5 5 10 0" stroke="#5b3a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="34" cy="65" r="4" fill="#f8b9c4"/><circle cx="68" cy="65" r="4" fill="#f8b9c4"/>`),
 plaster:S('0 0 100 100',`<g transform="rotate(-30 50 50)"><rect x="6" y="34" width="88" height="32" rx="16" fill="#f3cfa6" ${SW}/><rect x="34" y="36" width="32" height="28" rx="4" fill="#fbe6cc"/><g fill="#d9a877">${[14,22,78,86].map(x=>`<circle cx="${x}" cy="44" r="1.6"/><circle cx="${x}" cy="56" r="1.6"/>`).join('')}</g><path d="${HEART}" transform="translate(39 39) scale(.22)" fill="#e2475a"/></g>`),
 mug:S('0 0 100 100',`<path d="M18 40h52v34a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14z" fill="#f6efe6" ${SW}/><path d="M70 48h6a10 10 0 0 1 0 20h-6" fill="none" stroke="#fff" stroke-width="12"/><path d="M70 48h6a10 10 0 0 1 0 20h-6" fill="none" stroke="#e7d6c4" stroke-width="5"/><path d="M18 40h52v8H18z" fill="#8a5a3c"/><path d="${HEART}" transform="translate(32 54) scale(.24)" fill="#e2475a"/><path d="M34 32c-4-6 4-8 0-16M48 32c-4-6 4-8 0-16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M34 32c-4-6 4-8 0-16M48 32c-4-6 4-8 0-16" stroke="#cbb7a6" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
 lips:S('0 0 100 100',`<path d="M8 50c12-16 24-22 32-18 4 2 7 4 10 4s6-2 10-4c8-4 20 2 32 18-14 18-28 26-42 26S22 68 8 50z" fill="#d63a4e" ${SW}/><path d="M10 50c14 2 26 4 40 4s26-2 40-4" stroke="#8e1f30" stroke-width="2.6" fill="none"/>`+hl('M30 40c4-2 8-2 12 0',3)),
 cat:S('0 0 100 100',`<path d="M16 34L20 8l20 16h20L80 8l4 26c6 8 8 16 8 24 0 20-18 32-42 32S8 78 8 58c0-8 2-16 8-24z" fill="#f2e3d0" ${SW}/><path d="M22 14l3 16 10-6zM78 14l-3 16-10-6z" fill="#f6b9c4"/><circle cx="36" cy="52" r="4.6" fill="#4a3530"/><circle cx="64" cy="52" r="4.6" fill="#4a3530"/><path d="M46 62l4 3 4-3" stroke="#4a3530" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="26" cy="62" r="5" fill="#f8b9c4"/><circle cx="74" cy="62" r="5" fill="#f8b9c4"/>`),
 lock:S('0 0 100 100',`<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="#fff" stroke-width="16"/><path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="#c9a44d" stroke-width="7"/><path d="${HEART}" transform="translate(6 30) scale(.88)" fill="#f0b94a" ${SW}/><circle cx="50" cy="60" r="6" fill="#8a6420"/><path d="M48 62h4v10h-4z" fill="#8a6420"/>`),
 sorry:S('0 0 120 70',`<rect x="5" y="8" width="110" height="54" rx="27" fill="#fff6ea" ${SW}/><rect x="5" y="8" width="110" height="54" rx="27" fill="none" stroke="#e2475a" stroke-width="3" stroke-dasharray="6 5"/>${txt('sorry','#d63a4e',EN,38,50).replace('x="50"','x="60"')}`),
 khotot:S('0 0 120 70',`<rect x="5" y="8" width="110" height="54" rx="12" fill="#ffd9e0" ${SW}/>${txt('ขอโทษนะ','#b8293f',TH,26,46).replace('x="50"','x="60"')}`),
 loveu:S('0 0 120 70',`<path d="M10 14h100l-8 21 8 21H10l8-21z" fill="#e2475a" ${SW}/>${txt('love you','#fff',EN,30,45).replace('x="50"','x="60"')}`),
 miss:S('0 0 120 70',`<rect x="6" y="10" width="108" height="50" rx="25" fill="#c8e6f5" ${SW}/>${txt('คิดถึงนะ','#2f6f93',TH,25,44).replace('x="50"','x="60"')}`),
 forgive:S('0 0 120 70',`<rect x="6" y="10" width="108" height="50" rx="8" fill="#fff3c4" ${SW} transform="rotate(-3 60 35)"/>${txt('ยกโทษให้นะ','#8a5a12',TH,20,43).replace('x="50"','x="60"')}`),
 xoxo:S('0 0 120 70',`${txt('xoxo','#e2475a',EN,52,52,`stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round"`).replace('x="50"','x="60"')}`)
};
const ORDER=['heart','hearts','candle','moon','star','sparkle','shell','starfish','wave','boat','daisy','tulip','cherry','letter','bow','cloud','plaster','mug','lips','cat','lock','sorry','khotot','loveu','miss','forgive','xoxo'];
/* สติกเกอร์ตัวหนังสือกว้างกว่าสูง */
const WIDE={sorry:1,khotot:1,loveu:1,miss:1,forgive:1,xoxo:1};
/* เทปกาว (วาชิ) โปร่งแสงนิดๆ */
const TAPE={
 pink:{bg:'repeating-linear-gradient(90deg,rgba(246,170,186,.82) 0 8px,rgba(250,196,207,.82) 8px 16px)'},
 dots:{bg:'radial-gradient(circle,rgba(226,71,90,.55) 1.6px,transparent 2px) 0 0/9px 9px,rgba(255,246,232,.85)'},
 stripe:{bg:'repeating-linear-gradient(-45deg,rgba(143,198,232,.85) 0 6px,rgba(244,250,255,.85) 6px 12px)'},
 grid:{bg:'linear-gradient(rgba(90,150,120,.35) 1px,transparent 1px) 0 0/8px 8px,linear-gradient(90deg,rgba(90,150,120,.35) 1px,transparent 1px) 0 0/8px 8px,rgba(200,236,214,.82)'},
 kraft:{bg:'linear-gradient(90deg,rgba(196,160,120,.86),rgba(214,182,142,.86) 50%,rgba(196,160,120,.86))'},
 gold:{bg:'linear-gradient(100deg,rgba(212,170,80,.9),rgba(250,226,160,.9) 40%,rgba(200,152,62,.9) 70%,rgba(240,206,130,.9))'}
};
const TORDER=['pink','dots','stripe','grid','kraft','gold'];
/* สีกระดาษการ์ด ('' = ครีมเดิม) */
const PAPER={
 '':{a:'#fffdf9',b:'#efe6d8',n:'ครีม',ne:'Cream'},
 white:{a:'#ffffff',b:'#f2f0ec',n:'ขาว',ne:'White'},
 blush:{a:'#ffeef0',b:'#f6d4d8',n:'ชมพู',ne:'Blush'},
 sky:{a:'#eef6fd',b:'#d3e6f4',n:'ฟ้าทะเล',ne:'Sea'},
 sage:{a:'#f0f6ee',b:'#d6e5d2',n:'เขียว',ne:'Sage'},
 butter:{a:'#fff8e2',b:'#f3e4b5',n:'เนย',ne:'Butter'},
 kraft:{a:'#e9d3b5',b:'#d2b48d',n:'คราฟต์',ne:'Kraft'},
 night:{a:'#2f3550',b:'#1f2338',n:'กลางคืน',ne:'Night',ink:'#f3e6d6'}
};
const PORDER=['','white','blush','sky','sage','butter','kraft','night'];
/* แสตมป์ 4 แบบ (หลังการ์ด) */
let sid=0;
function stamp(i){i=(i|0)%4;const id='pf'+(++sid),g='sg'+sid;const holes=[];for(let y=4;y<72;y+=8)holes.push(`<circle cx="0" cy="${y}" r="2.4"/><circle cx="60" cy="${y}" r="2.4"/>`);for(let x=6;x<60;x+=8)holes.push(`<circle cx="${x}" cy="0" r="2.4"/><circle cx="${x}" cy="72" r="2.4"/>`);
  const T=[['#f7c9c4','#eea6a3','#8e2d3c','LOVE','14',`<path d="M30 50C18 42 13.5 36 15 30.5 16.5 25 23.5 24 27 28.5c1 1.2 2 2.4 3 3.4 1-1 2-2.2 3-3.4 3.5-4.5 10.5-3.5 12 2 1.5 5.5-3 11.5-15 19.5z" fill="#d64559"/>`],
    ['#3a3350','#5b4a6e','#ffd88a','LIGHT','01',`<rect x="25" y="34" width="10" height="20" rx="1.5" fill="#f7ead8"/><path d="M30 20c4 5 5 8 5 10.5a5 5 0 0 1-10 0c0-2.5 1-5.5 5-10.5z" fill="#f6a93b"/><circle cx="30" cy="31" r="11" fill="#ffd88a" opacity=".22"/>`],
    ['#cfe9f5','#9fd0ea','#2c6b8f','SEA','07',`<path d="M10 46c6-4 10-4 16 0s10 4 16 0 8-3 8-3v12H10z" fill="#3e8fbf"/><path d="M10 40c6-4 10-4 16 0s10 4 16 0 8-3 8-3" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="40" cy="28" r="5" fill="#fff3c0"/>`],
    ['#263052','#3d4b7a','#f4d27a','MOON','28',`<path d="M34 22A12 12 0 1 0 42 42 9.5 9.5 0 1 1 34 22z" fill="#f4d27a"/><circle cx="20" cy="26" r="1" fill="#fff"/><circle cx="44" cy="20" r="1.2" fill="#fff"/><circle cx="18" cy="44" r=".9" fill="#fff"/>`]][i];
  return `<svg viewBox="0 0 60 72" xmlns="http://www.w3.org/2000/svg"><defs><mask id="${id}"><rect width="60" height="72" fill="#fff"/><g fill="#000">${holes.join('')}</g></mask><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T[0]}"/><stop offset="1" stop-color="${T[1]}"/></linearGradient></defs><g mask="url(#${id})"><rect width="60" height="72" fill="#fffaf2"/><rect x="5.5" y="5.5" width="49" height="61" fill="url(#${g})"/>${T[5]}<text x="30" y="16" text-anchor="middle" font-size="6" letter-spacing="1.4" fill="${T[2]}" font-family="'Courier Prime',monospace">${T[3]}</text><text x="49" y="62" text-anchor="end" font-size="7" fill="${T[2]}" font-family="'Courier Prime',monospace">${T[4]}</text></g></svg>`}
/* วาดของตกแต่งลงในกล่อง (กล่องต้อง position:relative และกว้าง = การ์ด) */
function item(d){const e=document.createElement('div');e.className='dk-i '+(d.t==='t'?'dk-t':'dk-s');
  e.style.left=(d.x*100)+'%';e.style.top=(d.y/1.25*100)+'%';e.style.width=(d.s*100)+'%';e.style.transform=`translate(-50%,-50%) rotate(${d.r||0}deg)`;
  if(d.t==='t'){const t=TAPE[d.k]||TAPE.pink,i=document.createElement('i');i.style.background=t.bg;e.appendChild(i)}else{e.innerHTML=STK[d.k]||STK.heart;if(WIDE[d.k])e.classList.add('wide')}
  return e}
function deco(el,list){el.querySelectorAll('.dk-i').forEach(n=>n.remove());(list||[]).forEach(d=>{if(d&&(d.t==='t'||STK[d.k]))el.appendChild(item(d))})}
/* ตรวจข้อมูลจากออเดอร์ (กันค่าแปลกๆ) */
function clean(list){if(!Array.isArray(list))return [];const n=v=>{v=+v;return isFinite(v)?v:0};return list.slice(0,40).map(d=>({t:d&&d.t==='t'?'t':'s',k:String(d&&d.k||''),x:Math.min(1.2,Math.max(-.2,n(d.x))),y:Math.min(1.45,Math.max(-.2,n(d.y))),s:Math.min(1.2,Math.max(.05,n(d.s)||.2)),r:Math.max(-360,Math.min(360,n(d.r)))})).filter(d=>d.t==='t'?TAPE[d.k]:STK[d.k])}
const CSS=`.dk-i{position:absolute;pointer-events:none}.dk-s svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 .6px .7px rgba(50,25,15,.5)) drop-shadow(0 3px 4px rgba(50,25,15,.24))}
.dk-t{aspect-ratio:3.4/1}.dk-t>i{position:absolute;inset:0;display:block;box-shadow:0 1px 1.5px rgba(50,25,15,.26),0 2px 4px rgba(50,25,15,.1);clip-path:polygon(0 6%,3% 0,6% 8%,9% 0,12% 6%,15% 0,85% 0,88% 7%,91% 0,94% 6%,97% 0,100% 7%,100% 93%,97% 100%,94% 92%,91% 100%,88% 94%,85% 100%,15% 100%,12% 93%,9% 100%,6% 94%,3% 100%,0 92%)}`;
if(!document.getElementById('dk-css')){const s=document.createElement('style');s.id='dk-css';s.textContent=CSS;document.head.appendChild(s)}
window.CardKit={STK,ORDER,WIDE,TAPE,TORDER,PAPER,PORDER,stamp,deco,item,clean};
})();
