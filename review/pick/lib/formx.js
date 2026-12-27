/* ฟอร์มทุกเทมเพลต: ฉากคริสต์มาส + หิมะบางๆ + ช่องเลือกเพลง 2 แบบ (บังสั่ง 27 ธ.ค. 2026)
   วางก่อน </body>: <script src="../lib/formx.js" data-song="s-gacha" data-name="ชื่อเพลง" data-when="ตอนหยอดเหรียญ"></script>
   หิมะใช้ shop/snow.js ตัวเดียวกับหน้าร้าน (เกล็ดน้อยกว่า พักเองตอนดูก่อน/ตอนกำลังส่ง) */
(()=>{
const D=document,me=D.currentScript,$=q=>D.querySelector(q),B=D.body,E=(t,h)=>{const e=D.createElement(t);if(h)e.innerHTML=h;return e};
/* ---------- ฉาก ---------- */
for(const id of['snow','xbg','snowF']){const c=E('canvas');c.id=id;c.setAttribute('aria-hidden','true');id==='snowF'?B.append(c):B.prepend(c)}
const nd=(x,y,A,L)=>{let d='';for(let i=1;i<9;i++){const t=i/9,X=x+Math.cos(A)*L*t,Y=y+Math.sin(A)*L*t,l=(1-t*.55)*7;for(const s of[-1,1])d+=`M${X.toFixed(1)} ${Y.toFixed(1)}l${(Math.cos(A+s*.75)*l).toFixed(1)} ${(Math.sin(A+s*.75)*l).toFixed(1)}`}return d+`M${x} ${y}l${(Math.cos(A)*L).toFixed(1)} ${(Math.sin(A)*L).toFixed(1)}`};
const bow=r=>`<svg class="xbow" viewBox="0 0 54 40" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="${nd(24,20,2.75,25)}${nd(30,20,.4,25)}${nd(27,22,2.15,20)}" stroke="#123f2a" stroke-width="1.9"/><path d="${nd(24,19,2.75,25)}${nd(30,19,.4,25)}" stroke="#4a8a63" stroke-width=".8"/></g><g fill="${r?'#fff':'#c9202f'}"><circle cx="14" cy="27" r="2.6"/><circle cx="41" cy="26.5" r="2.6"/><circle cx="18" cy="30" r="2.2"/></g><g fill="url(#${r?'xgW':'xgR'})" stroke="${r?'#9aa8a1':'#6e1220'}" stroke-width=".8" stroke-linejoin="round"><path d="M25 19l-7 18 5-3 3 4 1-19zM29 19l7 18-5-3-3 4-1-19z"/><path d="M27 18C20 6 8 2 6 9s8 12 21 9z"/><path d="M27 18C34 6 46 2 48 9s-8 12-21 9z"/><ellipse cx="27" cy="18" rx="4.6" ry="4.1"/></g><path d="M12 9c3-2 8 0 11 6M42 9c-3-2-8 0-11 6" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1" stroke-linecap="round"/></svg>`;
B.append(E('div',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="xgR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef5a6c"/><stop offset=".55" stop-color="#b72437"/><stop offset="1" stop-color="#e04a5c"/></linearGradient><linearGradient id="xgW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#d6dfda"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="xgI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d5e2ec" stop-opacity=".75"/></linearGradient></defs></svg>`).firstChild);
D.querySelectorAll('.sec').forEach((s,i)=>{if(i%2)s.classList.add('r');const h=s.querySelector(':scope>h2');h&&h.insertAdjacentHTML('beforeend',bow(i%2))});
const hd=$('.wrap header');if(hd)hd.insertAdjacentHTML('afterbegin','<div class="xbr"><svg viewBox="0 0 26 22" aria-hidden="true"><path d="M3 17C5 8 11 2 19 4c3 1 4 5 3 9" fill="#c22b3d"/><rect x="1" y="15" width="22" height="5" rx="2.5" fill="#fff" stroke="#d3dbe0" stroke-width=".7"/><circle cx="22" cy="13" r="3" fill="#fff" stroke="#d3dbe0" stroke-width=".7"/></svg>Net<i>1ove</i></div>');
/* หิมะเกาะขอบจอด้านบน + น้ำแข็งย้อย (แบบหน้าร้าน) */
const gar=E('div','<svg class="xgar" aria-hidden="true"></svg>').firstChild;B.prepend(gar);let gw=0;
const garland=()=>{const W=D.documentElement.clientWidth;if(!W||W===gw)return;gw=W;gar.setAttribute('viewBox',`0 0 ${W} 64`);let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647,P=[];for(let x=0;x<=W+30;x+=30)P.push([x,12+R()*9]);
  let d=`M0 0L0 ${P[0][1]}`;for(let i=1;i<P.length;i++)d+=`Q${P[i-1][0]+15} ${Math.max(P[i-1][1],P[i][1])+5} ${P[i][0]} ${P[i][1]}`;d+=`L${W+30} 0Z`;let ic='';const n=Math.round(W/44);
  for(let i=0;i<n;i++){const x=(i+.3+R()*.4)*W/n,j=Math.min(P.length-2,x/30|0),y=Math.max(P[j][1],P[j+1][1])-1,l=8+R()*20,w=3+R()*3;ic+=`M${x-w} ${y}Q${x} ${y+l*.6} ${x} ${y+l}Q${x} ${y+l*.5} ${x+w} ${y}Z`}
  gar.innerHTML=`<path d="${d}" fill="#c3d0da" opacity=".55" transform="translate(0 3)"/><path d="${ic}" fill="url(#xgI)" stroke="#c6d4df" stroke-width=".6"/><path d="${d}" fill="#fff"/>`};garland();addEventListener('resize',garland);
window.SNOWCFG={T:[['.xf .sec>h2',13,.55],['.xf #send',8,.5]],n:()=>innerWidth<860?34:64};
const sn=E('script');sn.src='../shop/snow.js?v=4';sn.onload=()=>{SNOW.start();setInterval(()=>{SNOW.off=!!$('.live,.sheet.on,.seeV');SNOW.off||SNOW.scan()},700)};B.append(sn);

/* ---------- เพลง 2 แบบ ---------- */
const file=$('#mfile');if(!file||!me)return;const o=me.dataset,sec=file.closest('.sec'),prev=$('#mprev'),at=$('[name=trackAt]').closest('label'),KEY='xsong:'+location.pathname;
let m='shop';try{if(localStorage.getItem(KEY)==='own')m='own'}catch(e){}
const box=E('div',`<div class="xs-o" data-m="shop"><button type="button" class="xs-h"><span class="xs-d"></span><span><b>ใช้เพลงเดียวกับตัวอย่าง</b><small>เพลงที่ร้านแต่งเอง ใช้ได้เลย ไม่ต้องอัปอะไร</small></span></button>
<div class="xs-b"><button type="button" class="xs-p"><i><svg class="pl" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg><svg class="pa" viewBox="0 0 24 24"><path d="M6 5h4.5v14H6zM13.5 5H18v14h-4.5z"/></svg></i><span><b>${o.name}</b><small>แตะเพื่อฟังอีกรอบ</small><em class="xs-g"><u></u></em></span></button></div></div>
<div class="xs-o" data-m="own"><button type="button" class="xs-h"><span class="xs-d"></span><span><b>อัปเพลงเอง</b><small>คลิปหรือไฟล์เพลง ใช้แค่เสียง</small></span></button>
<div class="xs-b"><div class="xs-s"></div><p class="xs-c"><b>เรื่องลิขสิทธิ์เพลง</b>ใส่เพลงที่คุณมีสิทธิ์ใช้นะคะ เพลงที่อัปมาอยู่ในความรับผิดชอบของผู้สั่ง ถ้าเจ้าของเพลงแจ้งเข้ามา ร้านต้องเอาเพลงออก แต่ของขวัญยังเปิดดูได้ตามปกติ</p></div></div>`);
box.className='xs';const q=s=>box.querySelector(s);file.before(box);q('.xs-s').append(file,prev,at);
const hint=sec.querySelector('.hint');if(hint)hint.textContent='เลือกได้ 2 แบบ · เพลงเริ่ม'+(o.when||'ตอนเปิดของขวัญ');
const A=new Audio();A.preload='none';const pb=q('.xs-p'),bar=q('.xs-g u'),tx=pb.querySelector('small');let raf=0;
const tick=()=>{bar.style.transform=`scaleX(${A.duration?A.currentTime/A.duration:0})`;raf=requestAnimationFrame(tick)};
const stop=()=>{A.pause();cancelAnimationFrame(raf);pb.classList.remove('on');tx.textContent='แตะเพื่อฟังอีกรอบ'};
const ui=()=>box.querySelectorAll('.xs-o').forEach(e=>{const on=e.dataset.m===m;e.classList.toggle('on',on);e.querySelector('.xs-h').setAttribute('aria-pressed',on);if(e.dataset.m==='own')e.querySelector('.xs-b').hidden=!on});
const set=v=>{if(v===m)return;m=v;stop();try{prev.pause()}catch(e){}try{localStorage.setItem(KEY,m)}catch(e){}ui()};
box.querySelectorAll('.xs-h').forEach(h=>h.addEventListener('click',()=>set(h.parentNode.dataset.m)));
pb.addEventListener('click',()=>{if(!A.paused){stop();return}set('shop');if(!A.src)A.src='../media/'+o.song+'.mp3';A.volume=.5;pb.classList.add('on');tx.textContent='กำลังเล่น แตะเพื่อหยุด';cancelAnimationFrame(raf);tick();A.play().catch(stop)});
A.addEventListener('ended',()=>{stop();A.currentTime=0;bar.style.transform='scaleX(0)'});D.addEventListener('visibilitychange',()=>{if(D.hidden)stop()});prev.addEventListener('play',stop);
for(const id of['go','send'])D.getElementById(id)&&D.getElementById(id).addEventListener('click',stop,true);
/* ฟอร์มเรียก: XSONG.file(ไฟล์) → ไฟล์ที่จะส่ง (null = เพลงในตัวอย่าง) · XSONG.miss(ไฟล์) → ข้อความถ้ายังขาด */
window.XSONG={file:f=>m==='own'?f||null:null,miss:f=>m==='own'&&!f?'ไฟล์เพลง (หรือเลือกเพลงเดียวกับตัวอย่าง)':'',reset:()=>{m='shop';stop();try{localStorage.removeItem(KEY)}catch(e){}ui()}};
ui()})();
