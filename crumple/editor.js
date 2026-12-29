/* ตัวแต่งหน้าการ์ดในฟอร์ม (จดหมายยับ รอบ 6 · ซินสั่ง 29 ธ.ค.)
   รอบ 7: การ์ดแนวนอน 3:2 แบบเดียวกับหน้าเล่น (เดิม 1:1.25): รูป (เลื่อน/ซูม) · สติกเกอร์ · เทปกาว · ปากกาวาด · สีกระดาษ · แสตมป์ด้านหลัง
   พิกัดของตกแต่ง = หน่วยความกว้างการ์ด (x,y จากมุมซ้ายบน · y คูณความกว้าง) ตรงกับ CardKit.item
   window.CEdit = {get(), set(d), drawBlob(), reset(), onChange(fn), photo(src|null), layout()} */
(function(){
const K=window.CardKit,$=s=>document.querySelector(s);
const card=$('#ecard'),pp=$('#phb'),img=$('#phImg'),dk=$('#ecDk'),pen=$('#ecPen'),pg=pen.getContext('2d'),tray=$('#etray'),tabs=$('#etabs'),pin=$('[name="photo"]');
/* รอบ 7: การ์ดแนวนอน 3:2 · y ยังเป็นหน่วยเดิม (ความสูงการ์ด = 1.25) เพื่อให้ข้อมูลเก่าใช้ต่อได้ */
const DEF=[];
const S={paper:'',deco:DEF.map(d=>({...d})),photoT:{x:0,y:0,s:1},stamp:0,pc:'#2b211b',pw:8};
let strokes=[],base=null,sel=-1,tool='photo',hasPhoto=false,cb=null,cw=300,ch=200;
const changed=()=>{cb&&cb()};
/* ===== เสียงเล็กๆ ===== */
let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
const OUT=a=>{if(!a.__o){const g=a.createGain(),c=a.createDynamicsCompressor();g.gain.value=3.5;c.threshold.value=-12;c.knee.value=6;c.ratio.value=10;c.attack.value=.002;c.release.value=.2;g.connect(c);c.connect(a.destination);a.__o=g}window.__snd=performance.now();return a.__o};
function blip(f,d,v,type){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT(a));o.start(t);o.stop(t+d+.05)}
function rip(v){const a=ac();if(!a)return;const n=a.sampleRate*.18|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(Math.random()<.3?1:.3)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=2600;g.gain.value=v||.12;s.connect(f);f.connect(g);g.connect(OUT(a));s.start()}
/* เสียงแบบในคลิป: คีย์พิมพ์ดีด (ตีแป้น + ปล่อยแป้น) · ปากกาขูดกระดาษ · แสตมป์ตุ้บ · สติกเกอร์ป๊อป */
let NZ=null;const nz=a=>{if(!NZ){const n=a.sampleRate*.4|0;NZ=a.createBuffer(1,n,a.sampleRate);const c=NZ.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1}return NZ};
function burst(d,f,q,v,hp,at){const a=ac();if(!a)return;const t=a.currentTime+(at||0),s=a.createBufferSource(),b=a.createBiquadFilter(),h=a.createBiquadFilter(),g=a.createGain();s.buffer=nz(a);s.playbackRate.value=.8+Math.random()*.4;
  b.type='bandpass';b.frequency.value=f;b.Q.value=q;h.type='highpass';h.frequency.value=hp||200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(h);h.connect(b);b.connect(g);g.connect(OUT(a));s.start(t,Math.random()*.3,d+.02)}
function body(f,d,v,at){const a=ac();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT(a));o.start(t);o.stop(t+d+.03)}
let lastScr=0;
const SND={key:big=>{const r=.85+Math.random()*.3;burst(.11,2900*r,.7,big?.34:.26,900);body(190*r,.06,.1);burst(.045,3600*r,1.2,.06,1500,.11)},
  scratch:sp=>{const a=ac();if(!a)return;const n=a.currentTime;if(n-lastScr<.09)return;lastScr=n;const v=Math.min(.09,.025+sp*.012);burst(.07,2200+Math.random()*1800,.6,v,700)},
  thud:()=>{body(92,.22,.42);burst(.12,260,.8,.14,40);burst(.05,1400,1,.05,600)},
  stick:()=>{body(150,.08,.12);burst(.06,1200,.8,.07,300)},
  peel:()=>{burst(.16,1800,.5,.1,500);blip(760,.1,.05,'triangle')}};
const SFX={pop:()=>{SND.peel();blip(880,.12,.06);blip(1320,.08,.03,'triangle')},tape:()=>rip(.3),del:()=>{blip(300,.14,.1,'triangle');burst(.08,1600,.6,.08,400)},tick:()=>{blip(1500,.04,.07);burst(.03,2800,1.2,.06,900)}};
/* ===== ขนาดการ์ด ===== */
function layout(){cw=card.offsetWidth||cw;ch=card.offsetHeight||ch;card.style.setProperty('--cw',cw+'px');if(typeof hand==='function')hand()}
new ResizeObserver(layout).observe(card);
/* ===== สีกระดาษ ===== */
function paint(){const p=K.PAPER[S.paper]||K.PAPER[''];card.style.background=S.paper?`linear-gradient(165deg,${p.a},${p.b})`:'linear-gradient(165deg,#fffdf9 0%,#f7f1e7 65%,#efe6d8)';card.style.setProperty('--capc',p.ink||'#4a2a22');card.classList.toggle('dark',!!p.ink)}
/* ===== รูป: เลื่อน/ซูม ===== */
/* รอบ 15: ปรับรูปแบบในคลิป ซูมออกให้เห็นทั้งรูปได้ (s<1) เลื่อนได้ทุกทางที่รูปล้นกรอบ */
function geom(){const bw=pp.offsetWidth||cw,bh=pp.offsetHeight||ch,iw=img.naturalWidth||bw,ih=img.naturalHeight||bh,c=Math.max(bw/iw,bh/ih);return{bw,bh,iw,ih,c,smin:Math.min(1,Math.min(bw/iw,bh/ih)/c),ok:!!img.naturalWidth}}
function photoT(){const t=S.photoT,g=geom();if(g.ok){t.s=Math.max(g.smin,Math.min(3,t.s));const mx=Math.abs(g.iw*g.c*t.s-g.bw)/2/g.bw,my=Math.abs(g.ih*g.c*t.s-g.bh)/2/g.bh;t.x=Math.max(-mx,Math.min(mx,t.x));t.y=Math.max(-my,Math.min(my,t.y))}
  if(g.ok){const wd=g.iw/g.ih>g.bw/g.bh;img.classList.toggle('fitw',wd);img.classList.toggle('fith',!wd)}phw.style.transform=`translate(${t.x*100}%,${t.y*100}%) scale(${t.s})`;pp.classList.toggle('whole',hasPhoto&&t.s<.999);const z=$('#ezoom');if(z){z.min=g.smin.toFixed(3);z.value=t.s}}
const phw=document.createElement('span');phw.className='phw';img.parentNode.insertBefore(phw,img);phw.appendChild(img);
img.addEventListener('load',()=>{if(hasPhoto)photoT()});
function photo(src){hasPhoto=!!src;if(src){img.src=src;img.hidden=false;S.photoT={x:0,y:0,s:1};photoT()}else{img.hidden=true;img.removeAttribute('src')}pp.classList.toggle('ok',hasPhoto);if(!hasPhoto)pp.classList.remove('whole');if(tool==='photo')fill()}
/* ===== ของตกแต่ง ===== */
/* รอบ 11: ปุ่มลบ/หมุน อยู่ชั้นลอยนอกหน้าการ์ด (หน้าการ์ดตัดขอบ overflow:hidden → สติกเกอร์ชิดขอบแล้วปุ่มโดนตัดหาย) */
const ov=document.createElement('div');ov.className='ek-ov';ov.innerHTML='<i class="ek-x" aria-label="Delete"></i><i class="ek-r" aria-label="Rotate / resize"></i>';(card.closest('#cardw')||card.parentNode).appendChild(ov);
const oX=ov.firstChild,oR=ov.lastChild;
function hand(){const e=sel>=0&&tool!=='pen'?dk.querySelector(`[data-i="${sel}"]`):null;if(!e){ov.classList.remove('on');return}
  const d=S.deco[sel],R=card.getBoundingClientRect(),P=ov.getBoundingClientRect(),k=(R.width/(card.offsetWidth||1))||1;
  const bx=(R.left-P.left)/k+d.x*cw,by=(R.top-P.top)/k+d.y/1.25*ch,a=d.r*Math.PI/180,c=Math.cos(a),sn=Math.sin(a),w=e.offsetWidth/2+6,h=e.offsetHeight/2+6;
  const at=(el,x,y)=>{el.style.transform=`translate(${bx+x*c-y*sn}px,${by+x*sn+y*c}px)`};at(oX,-w,-h);at(oR,w,h);ov.classList.add('on')}
function render(){dk.innerHTML='';S.deco.forEach((d,i)=>{const e=K.item(d);e.dataset.i=i;if(i===sel)e.classList.add('sel');dk.appendChild(e)});hand()}
function place(i){const d=S.deco[i],e=dk.querySelector(`[data-i="${i}"]`);if(!e)return;const up=e.classList.contains('lift');e.style.left=(d.x*100)+'%';e.style.top=(d.y/1.25*100)+'%';e.style.width=(d.s*100)+'%';e.style.transform=`translate(-50%,-50%) rotate(${d.r}deg)`+(up?' translate(3%,-6%) scale(1.12)':'');if(i===sel)hand()}
function add(d){if(S.deco.length>=40){toast2('40 items max');return}S.deco.push(d);sel=S.deco.length-1;render();const e=dk.querySelector(`[data-i="${sel}"]`);
  /* แบบในคลิป: ของชิ้นใหม่ลอยสูงเหนือการ์ด (ใหญ่ เอียง เงาไกล) แล้วหล่นลงแปะ */
  const T=`translate(-50%,-50%) rotate(${d.r}deg)`;
  if(e&&e.animate&&!RMo){e.animate([{transform:`${T} translate(26%,-34%) rotate(-9deg) scale(1.5)`,filter:'drop-shadow(14px 22px 10px rgba(40,20,10,.34))',opacity:0},{transform:`${T} translate(26%,-34%) rotate(-9deg) scale(1.5)`,filter:'drop-shadow(14px 22px 10px rgba(40,20,10,.34))',opacity:1,offset:.14},{transform:`${T} translate(2%,-3%) scale(1.04)`,filter:'drop-shadow(3px 5px 3px rgba(40,20,10,.26))',offset:.84},{transform:T,filter:'drop-shadow(0 0 0 rgba(40,20,10,0))',opacity:1}],{duration:480,easing:'cubic-bezier(.5,0,.7,.45)'});
    setTimeout(()=>{d.t==='t'?SFX.tape():SFX.pop()},400)}else d.t==='t'?SFX.tape():SFX.pop();
  changed()}
function toast2(t){if(window.toast)window.toast(t)}
const RMo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ลาก / หมุน / ลบ */
let drag=null;
card.addEventListener('pointerdown',e=>{ac();if(tool==='pen')return;const it=e.target.closest('.dk-i');
  if(it){e.preventDefault();const i=+it.dataset.i,d=S.deco[i];
    if(sel!==i){sel=i;render()}
    drag={k:'m',i,px:e.clientX,py:e.clientY,x0:d.x,y0:d.y};if(drag.k==='m'){const el=dk.querySelector(`[data-i="${i}"]`);if(el){el.classList.add('lift');place(i);SFX.tick()}}
    try{card.setPointerCapture(e.pointerId)}catch(_){}return}
  if(sel>=0){sel=-1;render()}
  if(e.target.closest('#phb')){if(!hasPhoto)return;if(tool==='photo'){e.preventDefault();drag={k:'p',px:e.clientX,py:e.clientY,x0:S.photoT.x,y0:S.photoT.y,w:pp.offsetWidth||cw,h:pp.offsetHeight||ch};try{card.setPointerCapture(e.pointerId)}catch(_){}}}});
card.addEventListener('pointermove',e=>{if(!drag)return;
  if(drag.k==='m'){const d=S.deco[drag.i];d.x=Math.max(-.2,Math.min(1.2,drag.x0+(e.clientX-drag.px)/cw));d.y=Math.max(-.2,Math.min(1.45,drag.y0+(e.clientY-drag.py)/ch*1.25));place(drag.i)}
  else if(drag.k==='r'){const d=S.deco[drag.i],a=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx),q=Math.hypot(e.clientX-drag.cx,e.clientY-drag.cy);d.r=Math.round((drag.r0+(a-drag.a0)*180/Math.PI)*10)/10;d.s=Math.max(.06,Math.min(1.1,drag.s0*q/drag.d0));place(drag.i)}
  else if(drag.k==='p'){S.photoT.x=drag.x0+(e.clientX-drag.px)/drag.w/S.photoT.s;S.photoT.y=drag.y0+(e.clientY-drag.py)/drag.h/S.photoT.s;photoT()}});
pp.addEventListener('click',()=>{if(!hasPhoto&&tool!=='pen')pin.click()});
ov.addEventListener('pointerdown',e=>{if(sel<0)return;e.preventDefault();e.stopPropagation();ac();const i=sel,d=S.deco[i];
  if(e.target===oX){S.deco.splice(i,1);sel=-1;render();SFX.del();changed();return}
  if(e.target===oR){const r=dk.querySelector(`[data-i="${i}"]`).getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    drag={k:'r',i,cx,cy,a0:Math.atan2(e.clientY-cy,e.clientX-cx),d0:Math.hypot(e.clientX-cx,e.clientY-cy)||1,r0:d.r,s0:d.s};try{card.setPointerCapture(e.pointerId)}catch(_){}}});
document.addEventListener('pointerdown',e=>{if(sel>=0&&!e.target.closest('#ecard')&&!e.target.closest('#etray')&&!e.target.closest('.ek-ov')){sel=-1;render()}});
const up=()=>{if(drag){const dr=drag;drag=null;if(dr.k==='m'){const el=dk.querySelector(`[data-i="${dr.i}"]`);if(el&&el.classList.contains('lift')){el.classList.remove('lift');place(dr.i);SND.stick()}}changed()}};card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
card.addEventListener('wheel',e=>{if(tool!=='photo'||!hasPhoto)return;e.preventDefault();S.photoT.s=Math.max(.05,Math.min(3,S.photoT.s*(e.deltaY<0?1.08:.93)));photoT();changed()},{passive:false});
/* ===== ปากกา ===== */
function redraw(){pg.clearRect(0,0,pen.width,pen.height);if(base)pg.drawImage(base,0,0,pen.width,pen.height);pg.lineCap='round';pg.lineJoin='round';
  for(const s of strokes){pg.strokeStyle=s.c;pg.lineWidth=s.w;pg.beginPath();const p=s.p;pg.moveTo(p[0][0],p[0][1]);if(p.length<3)pg.lineTo(p[p.length-1][0]+.01,p[p.length-1][1]);else{for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;pg.quadraticCurveTo(p[i][0],p[i][1],mx,my)}pg.lineTo(p[p.length-1][0],p[p.length-1][1])}pg.stroke()}}
let cur=null;const pt=e=>{const r=pen.getBoundingClientRect();return[(e.clientX-r.left)/r.width*pen.width,(e.clientY-r.top)/r.height*pen.height]};
pen.addEventListener('pointerdown',e=>{if(tool!=='pen')return;e.preventDefault();ac();cur={c:S.pc,w:S.pw,p:[pt(e)]};strokes.push(cur);try{pen.setPointerCapture(e.pointerId)}catch(_){}redraw()});
pen.addEventListener('pointermove',e=>{if(!cur)return;const q=pt(e),l=cur.p[cur.p.length-1],dd=Math.hypot(q[0]-l[0],q[1]-l[1]);if(dd>1.5){cur.p.push(q);redraw();SND.scratch(dd/6)}});
const pend=()=>{if(cur){cur=null;changed()}};pen.addEventListener('pointerup',pend);pen.addEventListener('pointercancel',pend);
const inked=()=>!!(base||strokes.length);
function drawBlob(){return inked()?new Promise(r=>pen.toBlob(b=>r(b),'image/png')):Promise.resolve(null)}
/* ===== แถบเครื่องมือ ===== */
const PC=[['#ffffff','White'],['#2b211b','Black'],['#d6403a','Red'],['#f2c14e','Yellow']],PW=[[4,'Thin'],[8,'Medium'],[14,'Thick']];
let pk='';
function fill(fx){tray.className='etray t-'+tool;let h='';
  if(tool==='photo')h=hasPhoto?`<label class="ez"><span>Zoom</span><input type="range" id="ezoom" min="${geom().smin.toFixed(3)}" max="3" step=".005" value="${S.photoT.s}"></label><div class="erow"><button type="button" class="pill-btn" id="ePAdj">Adjust</button><button type="button" class="pill-btn" id="ePick">Change</button><button type="button" class="pill-btn" id="phX">Remove</button></div><p class="eh">Drag the photo to move it</p>`
    :`<div class="erow"><button type="button" class="pill-btn hl" id="ePick">Choose photo</button></div><p class="eh">No photo? A heart pattern fills in</p>`;
  else if(tool==='stk'){const PK=K.PACKS||[{id:'all',n:'Stickers',keys:K.ORDER}],P=PK.find(p=>p.id===pk)||PK[0];
    h=(PK.length>1?'<div class="epk">'+PK.map(p=>`<button type="button" class="epkb${p===P?' on':''}" data-p="${p.id}">${p.ne||p.n}</button>`).join('')+'</div>':'')+'<div class="egrid">'+P.keys.map(k=>`<button type="button" class="es${K.WIDE[k]?' w':''}" data-k="${k}" aria-label="${k}">${K.STK[k]}</button>`).join('')+'</div>'}
  else if(tool==='tape')h='<div class="egrid tp">'+K.TORDER.map(k=>`<button type="button" class="et" data-k="${k}" aria-label="${k}"><i style="background:${K.TAPE[k].bg}"></i></button>`).join('')+'</div><p class="eh">Tap a tape to stick it, then drag it anywhere</p>';
  else if(tool==='pen')h='<div class="erow pc">'+PC.map(([c,n])=>`<button type="button" class="ec${S.pc===c?' on':''}" data-c="${c}" aria-label="${n}" style="--c:${c}"></button>`).join('')+'<span class="sep"></span>'+PW.map(([w,n])=>`<button type="button" class="ew${S.pw===w?' on':''}" data-w="${w}" aria-label="${n}"><i style="width:${w+4}px;height:${w+4}px"></i></button>`).join('')+'</div><div class="erow"><button type="button" class="pill-btn" id="eUndo">Undo</button><button type="button" class="pill-btn" id="eClr">Clear</button></div>';
  else if(tool==='paper')h='<div class="egrid pp">'+K.PORDER.map(k=>{const p=K.PAPER[k];return`<button type="button" class="epp${S.paper===k?' on':''}" data-k="${k}"><i style="background:linear-gradient(165deg,${p.a},${p.b})"></i><span>${p.ne||p.n}</span></button>`}).join('')+'</div>';
  tray.innerHTML=h;if(fx&&!RMo&&tray.animate){const its=tray.querySelectorAll('.egrid>button');if(its.length)its.forEach((b,i)=>b.animate([{opacity:0,transform:'translateY(8px) scale(.9)'},{opacity:1,transform:'none'}],{duration:320,delay:Math.min(i,14)*28,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
    tray.querySelectorAll('.erow,.ez,.eh,.epk').forEach((b,i)=>b.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))}
  const z=$('#ezoom');if(z)z.addEventListener('input',()=>{S.photoT.s=+z.value;photoT();changed()})}
function setTool(t){tool=t;card.classList.toggle('penon',t==='pen');card.classList.toggle('pmode',t==='photo');tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));if(sel>=0&&t==='pen'){sel=-1;render()}hand();fill(1);SFX.tick()}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTool(b.dataset.t)});
tray.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ac();
  if(b.id==='ePick'){pin.click();return}
  if(b.id==='ePAdj'){if(window.openPAdj)openPAdj();return}
  if(b.classList.contains('epkb')){pk=b.dataset.p;fill(1);SFX.tick();return}
  if(b.classList.contains('es')){const k=b.dataset.k,P=(K.PACKS||[]).find(p=>p.keys.includes(k));add({t:'s',k,x:rnd(.3,.7),y:rnd(.35,.9),s:K.WIDE[k]?.24:(P&&P.s)||.14,r:Math.round(rnd(-16,16))});return}
  if(b.classList.contains('et')){add({t:'t',k:b.dataset.k,x:rnd(.4,.6),y:rnd(.04,.14),s:.26,r:Math.round(rnd(-12,12))});return}
  if(b.classList.contains('ec')){S.pc=b.dataset.c;fill();SFX.tick();return}
  if(b.classList.contains('ew')){S.pw=+b.dataset.w;fill();SFX.tick();return}
  if(b.id==='eUndo'){if(strokes.length){strokes.pop();redraw();changed()}else if(base){base=null;redraw();changed()}return}
  if(b.id==='eClr'){strokes=[];base=null;redraw();changed();return}
  if(b.classList.contains('epp')){S.paper=b.dataset.k;paint();fill();SFX.pop();changed();if(window.cardLift)window.cardLift()}});
/* ===== แสตมป์ (ด้านหลัง) ===== */
const sr=$('#stpRow');if(sr){sr.innerHTML=[0,1,2,3].map(i=>`<button type="button" class="esp${i===S.stamp?' on':''}" data-i="${i}">${K.stamp(i)}</button>`).join('');
  sr.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.stamp=+b.dataset.i;sr.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));ac();changed()})}
function stampUI(){if(sr)sr.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.i===S.stamp))}
/* ===== API ===== */
window.CEdit={snd:SND,geom,img:()=>img,pt(t){if(t){Object.assign(S.photoT,t);photoT();changed()}return{...S.photoT}},
  get(){return{paper:S.paper,deco:K.clean(S.deco),photoT:{x:+S.photoT.x.toFixed(4),y:+S.photoT.y.toFixed(4),s:+S.photoT.s.toFixed(3)},stamp:S.stamp}},
  drawBlob,drawURL(){return inked()?pen.toDataURL('image/png'):null},
  set(d){if(!d)return;if(typeof d.paper==='string'&&d.paper in K.PAPER)S.paper=d.paper;if(Array.isArray(d.deco))S.deco=K.clean(d.deco);if(d.photoT&&typeof d.photoT==='object')S.photoT={x:+d.photoT.x||0,y:+d.photoT.y||0,s:Math.max(.05,Math.min(3,+d.photoT.s||1))};
    if(d.stamp!=null)S.stamp=Math.max(0,Math.min(3,d.stamp|0));
    if(d.draw){const im=new Image();im.onload=()=>{base=im;redraw()};im.src=d.draw}paint();render();photoT();stampUI();fill()},
  reset(){S.paper='';S.deco=DEF.map(d=>({...d}));S.photoT={x:0,y:0,s:1};S.stamp=0;strokes=[];base=null;sel=-1;redraw();paint();render();photoT();stampUI();setTool('photo')},
  onChange(f){cb=f},photo,layout,setTool};
paint();render();layout();setTool('photo');
})();
