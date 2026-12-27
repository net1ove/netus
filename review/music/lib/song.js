/* Net1ove: ช่อง "เพลง" ในฟอร์ม — เลือกเพลงของร้าน หรืออัปเพลงเอง (ต้องติ๊กรับรองสิทธิ์ก่อนส่ง)
   ใช้ใน form.html: <script src="../lib/song.js" data-song="เพลงเริ่มต้น"></script> วางท้ายหน้า
   ค่าเพลงร้านเก็บเป็น 'shop:<ชื่อไฟล์>' → เทมเพลตเปิดจาก ../media/<ชื่อไฟล์>.mp3 */
(()=>{
const LIST=[['song','จังหวะหัวใจ','สดใส ขยับตามได้'],['plush-song','กอดอุ่นๆ','นุ่มนวล น่ารัก'],['seed-song','สวนตอนเช้า','โปร่ง สบาย'],['papercut-song','โคมดวงเล็ก','อบอุ่น ฝันๆ'],['dream','โลกความฝัน','กล่องดนตรี ช้า หวาน'],['shadow-song','เต้นรำใต้แสงเทียน','วอลทซ์ เปียโน'],['mom-song','กลับบ้าน','เปียโน เครื่องสาย ซึ้ง'],['cozy-night','คืนหิมะ','เงียบ อบอุ่น']];
window.SHOPSONGS=LIST;const me=document.currentScript;const file=document.querySelector('#mfile');if(!file||!me)return;
const sec=file.closest('.sec'),prev=document.querySelector('#mprev'),at=document.querySelector('[name=trackAt]').closest('label'),KEY='song:'+location.pathname;
let st={m:'shop',s:me.dataset.song||'song'};try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&LIST.some(x=>x[0]===o.s))st={m:o.m==='own'?'own':'shop',s:o.s}}catch(e){}
const first=me.dataset.song||'song',keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const num=document.querySelector('.n'),nc=num&&getComputedStyle(num),clear=nc&&/^(transparent|rgba\(.*, 0(\.[0-4]\d*)?\))$/.test(nc.backgroundColor),ac=!nc?'#d42a35':clear?nc.color:nc.backgroundColor,ai=!nc?'#fff':clear?'#0b0d12':nc.color;
const css=document.createElement('style');css.textContent=`
.sg{--a:${ac};--i:${ai};margin-top:12px}.sg button{font:inherit;color:inherit;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sg-tab{display:grid;grid-template-columns:1fr 1fr;gap:6px;border:1.5px solid var(--line);border-radius:16px;padding:5px}.sg-tab button{border:0;border-radius:12px;padding:11px 6px;min-height:46px;font-weight:600;font-size:15px}.sg-tab button.on{background:var(--a);color:var(--i)}
.sg-list{display:grid;gap:8px;margin-top:12px}.sg-row{display:flex;align-items:center;border:1.5px solid var(--line);border-radius:16px;overflow:hidden}.sg-row.on{border-color:var(--a);box-shadow:inset 0 0 0 1px var(--a)}
.sg-pl{flex:0 0 56px;height:58px;display:grid;place-items:center;border:0;padding:0}.sg-pl i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--a);color:var(--i)}.sg-pl svg{width:16px;height:16px;fill:currentColor}.sg-pl .b{display:none}.sg-pl.play .a{display:none}.sg-pl.play .b{display:block}
.sg-pick{flex:1;display:flex;align-items:center;gap:10px;text-align:left;border:0;padding:8px 14px 8px 2px;min-height:58px}.sg-pick span{flex:1;min-width:0}.sg-pick b{display:block;font-weight:600;font-size:15px;line-height:1.35}.sg-pick small{display:block;font-size:13px;opacity:.65;line-height:1.35}
.sg-dot{flex:0 0 22px;height:22px;border-radius:50%;border:1.5px solid var(--line);display:grid;place-items:center}.sg-row.on .sg-dot{border-color:var(--a);background:var(--a)}.sg-dot svg{width:12px;height:12px;fill:none;stroke:var(--i);stroke-width:3;opacity:0}.sg-row.on .sg-dot svg{opacity:1}
.sg-own{margin-top:4px}label.sg-ok{display:flex;gap:12px;align-items:flex-start;margin-top:14px;border:1.5px solid var(--line);border-radius:16px;padding:14px;cursor:pointer}label.sg-ok.err{border-color:#e23a4c;box-shadow:0 0 0 3px rgba(226,58,76,.18)}.sg-ok input{flex:0 0 24px;width:24px;height:24px;margin:1px 0 0;accent-color:var(--a)}
label.sg-ok>span{margin:0;font-size:14.5px;font-weight:500;line-height:1.55}.sg-note{font-size:13px;opacity:.7;margin:10px 2px 0;line-height:1.55}.sg-note a{color:inherit}.sg [hidden]{display:none!important}`;document.head.appendChild(css);
const box=document.createElement('div');box.className='sg';box.innerHTML=`<div class="sg-tab" role="group" aria-label="เลือกแบบเพลง"><button type="button" data-m="shop">เพลงของร้าน</button><button type="button" data-m="own">อัปเพลงเอง</button></div>
<div class="sg-shop"><div class="sg-list">${LIST.map(x=>`<div class="sg-row" data-s="${x[0]}"><button type="button" class="sg-pl" aria-label="ฟัง ${x[1]}"><i><svg class="a" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg><svg class="b" viewBox="0 0 24 24"><path d="M6 5h4.5v14H6zM13.5 5H18v14h-4.5z"/></svg></i></button><button type="button" class="sg-pick"><span><b>${x[1]}</b><small>${x[2]}</small></span><i class="sg-dot"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button></div>`).join('')}</div><p class="sg-note">ร้านแต่งเอง ใช้ได้เลย ไม่ต้องกังวลเรื่องลิขสิทธิ์</p></div>
<div class="sg-own"><div class="sg-slot"></div><label class="sg-ok"><input type="checkbox"><span>ฉันมีสิทธิ์ใช้เพลงนี้ หรือได้รับอนุญาตแล้ว และรับผิดชอบเองถ้ามีปัญหาลิขสิทธิ์</span></label><p class="sg-note">ถ้าเจ้าของเพลงแจ้งมา ร้านจะเอาเพลงออก แต่ของขวัญยังเปิดได้ <a href="../terms.html#music" target="_blank" rel="noopener">อ่านเงื่อนไขเรื่องเพลง</a></p></div>`;
sec.id=sec.id||'music';file.before(box);if(location.hash==='#'+sec.id)setTimeout(()=>sec.scrollIntoView({block:'start'}),60);const $=q=>box.querySelector(q),slot=$('.sg-slot');slot.append(file,prev,at);
const hint=sec.querySelector('.hint');if(hint)hint.textContent='เลือกเพลงของร้าน หรืออัปเพลงของคุณเอง ไม่คิดเงินเพิ่ม';
const ok=$('.sg-ok input'),A=new Audio();A.preload='none';let now='';
const stop=()=>{A.pause();now='';box.querySelectorAll('.sg-pl').forEach(b=>b.classList.remove('play'))};
function ui(){box.querySelectorAll('.sg-tab button').forEach(b=>{b.classList.toggle('on',b.dataset.m===st.m);b.setAttribute('aria-pressed',b.dataset.m===st.m)});$('.sg-shop').hidden=st.m!=='shop';$('.sg-own').hidden=st.m!=='own';box.querySelectorAll('.sg-row').forEach(r=>r.classList.toggle('on',r.dataset.s===st.s))}
box.addEventListener('click',e=>{const t=e.target.closest('.sg-tab button');if(t){st.m=t.dataset.m;stop();try{prev.pause()}catch(x){}ui();keep();return}
  const r=e.target.closest('.sg-row');if(!r)return;if(e.target.closest('.sg-pl')){const b=r.querySelector('.sg-pl');if(now===r.dataset.s){stop();return}stop();now=r.dataset.s;b.classList.add('play');A.src='../media/'+now+'.mp3';A.volume=.5;A.play().catch(()=>stop());return}
  st.s=r.dataset.s;ui();keep()});
A.addEventListener('ended',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
for(const ev of['change','input'])ok.addEventListener(ev,e=>{e.stopPropagation();$('.sg-ok').classList.remove('err')});
file.querySelector('input').addEventListener('change',()=>{ok.checked=false});
window.SONG={
  value:f=>{stop();return st.m==='shop'?'shop:'+st.s:f||null},
  start:n=>st.m==='shop'?0:n,
  check:f=>{if(st.m==='shop')return'';if(!f)return'ไฟล์เพลง (หรือเลือกเพลงของร้าน)';if(!ok.checked){const l=$('.sg-ok');l.classList.add('err');l.scrollIntoView({block:'center',behavior:'smooth'});return'ติ๊กรับรองสิทธิ์เพลง'}return''},
  rights:()=>st.m==='own'&&ok.checked?new Date().toISOString():null,
  reset:()=>{st={m:'shop',s:first};ok.checked=false;stop();ui();keep()}};
ui()})();
