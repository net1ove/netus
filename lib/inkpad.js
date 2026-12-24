/* inkpad.js — แผ่นเขียนลายมือเต็มจอ ซูม/เลื่อนได้ (Net1ove, เขียนเอง)
   ใช้: const blob = await openInkPad({w:900,h:1200,paper:'#f3e3c4',ink:'#4a2416',title:'เขียนคำอธิษฐาน',start:imgOrNull})
   คืน PNG พื้นใส (เฉพาะเส้นหมึก) หรือ null ถ้ากดยกเลิก · คืน 'clear' ถ้าลบหมดแล้วกดเสร็จ
   นิ้วเดียว = เขียน · สองนิ้ว = ซูม/เลื่อน · ปุ่ม + − พอดีจอ · ปุ่มมือ = ใช้นิ้วเดียวเลื่อนกระดาษ */
(function(){
const CSS=`.ink-pad{position:fixed;inset:0;z-index:300;background:#1b1512;display:flex;flex-direction:column;touch-action:none;font:500 15px/1.3 "IBM Plex Sans Thai",system-ui,sans-serif;color:#f6eee2;opacity:0;transition:opacity .3s cubic-bezier(.22,1,.36,1)}
.ink-pad.on{opacity:1}
.ink-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 8px}
.ink-top b{flex:1;font-weight:600;font-size:16px;text-align:center}
.ink-btn{min-width:44px;height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,238,226,.22);background:rgba(246,238,226,.08);color:inherit;font:inherit;font-weight:600;display:inline-grid;place-items:center;cursor:pointer;transition:transform .15s cubic-bezier(.22,1,.36,1),background .2s}
.ink-btn:active{transform:scale(.94)}.ink-btn.pri{background:#e8b86a;border-color:#e8b86a;color:#2a1a10}.ink-btn.on{background:#f6eee2;color:#1b1512}
.ink-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ink-view{position:relative;flex:1;overflow:hidden;touch-action:none}
.ink-view canvas{position:absolute;left:0;top:0;transform-origin:0 0;box-shadow:0 18px 50px rgba(0,0,0,.55);border-radius:6px;touch-action:none}
.ink-bar{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 12px calc(12px + env(safe-area-inset-bottom));flex-wrap:wrap}
.ink-tip{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:rgba(0,0,0,.55);padding:6px 14px;border-radius:999px;font-size:13px;pointer-events:none;white-space:nowrap;transition:opacity .4s}
.ink-z{min-width:52px;text-align:center;font-size:13px;opacity:.75}
.ink-sz{display:flex;gap:4px}.ink-sz button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(246,238,226,.22);background:none;display:grid;place-items:center;cursor:pointer}
.ink-sz button i{display:block;border-radius:50%;background:#f6eee2}.ink-sz button.on{background:rgba(246,238,226,.18);border-color:#e8b86a}`;
let styled=false;
function css(){if(styled)return;styled=true;const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const I={undo:'<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>',
  hand:'<svg viewBox="0 0 24 24"><path d="M8 13V5.5a1.5 1.5 0 013 0V11"/><path d="M11 11V4.5a1.5 1.5 0 013 0V11"/><path d="M14 11V6a1.5 1.5 0 013 0v7c0 4-2.5 7-6 7-2.6 0-4-1.2-5.6-3.6L3.6 13a1.4 1.4 0 012.2-1.7L8 13.5"/></svg>',
  pen:'<svg viewBox="0 0 24 24"><path d="M15.5 4.5l4 4L8 20H4v-4z"/><path d="M13 7l4 4"/></svg>'};
window.openInkPad=function(o){css();o=Object.assign({w:900,h:1200,paper:'#f3e3c4',ink:'#4a2416',title:'เขียนด้วยลายมือ',lines:false,start:null},o||{});
 return new Promise(res=>{
  const W=o.w,H=o.h,root=document.createElement('div');root.className='ink-pad';
  root.innerHTML=`<div class="ink-top"><button class="ink-btn" data-a="x">ยกเลิก</button><b></b><button class="ink-btn pri" data-a="ok">เสร็จ</button></div>
   <div class="ink-view"><canvas></canvas><div class="ink-tip">นิ้วเดียวเขียน · สองนิ้วซูมหรือเลื่อน</div></div>
   <div class="ink-bar"><button class="ink-btn" data-a="undo" aria-label="ย้อน">${I.undo}</button><button class="ink-btn" data-a="clr">ลบหมด</button>
   <div class="ink-sz"><button data-s="5" aria-label="เส้นเล็ก"><i style="width:5px;height:5px"></i></button><button data-s="9" class="on" aria-label="เส้นกลาง"><i style="width:9px;height:9px"></i></button><button data-s="15" aria-label="เส้นใหญ่"><i style="width:14px;height:14px"></i></button></div>
   <button class="ink-btn" data-a="mode" aria-label="สลับเขียน/เลื่อน">${I.hand}</button>
   <button class="ink-btn" data-a="zo" aria-label="ซูมออก">−</button><span class="ink-z">100%</span><button class="ink-btn" data-a="zi" aria-label="ซูมเข้า">+</button><button class="ink-btn" data-a="fit">พอดีจอ</button></div>`;
  root.querySelector('b').textContent=o.title;document.body.appendChild(root);
  const prevOv=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  requestAnimationFrame(()=>root.classList.add('on'));
  const view=root.querySelector('.ink-view'),cv=view.querySelector('canvas'),tip=root.querySelector('.ink-tip'),zl=root.querySelector('.ink-z');
  cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const ink=document.createElement('canvas');ink.width=W;ink.height=H;const ig=ink.getContext('2d');
  /* กระดาษ: สีพื้น + เยื่อกระดาษ (วาดครั้งเดียว) */
  const paper=document.createElement('canvas');paper.width=W;paper.height=H;const pg=paper.getContext('2d');
  pg.fillStyle=o.paper;pg.fillRect(0,0,W,H);
  for(let i=0;i<W*H/260;i++){pg.fillStyle=`rgba(${Math.random()<.5?'120,90,60':'255,250,240'},${Math.random()*.07})`;const x=Math.random()*W,y=Math.random()*H;pg.fillRect(x,y,1+Math.random()*3,1)}
  pg.strokeStyle='rgba(110,80,50,.09)';pg.lineWidth=1;for(let i=0;i<60;i++){pg.beginPath();const x=Math.random()*W,y=Math.random()*H;pg.moveTo(x,y);pg.quadraticCurveTo(x+20,y+Math.random()*20-10,x+30+Math.random()*40,y+Math.random()*16-8);pg.stroke()}
  if(o.lines){pg.strokeStyle='rgba(120,90,60,.16)';for(let y=H*.24;y<H*.95;y+=H/5.2){pg.beginPath();pg.moveTo(W*.07,y);pg.lineTo(W*.93,y);pg.stroke()}}
  let strokes=[],cur=null,size=9,hand=false;
  if(o.start){try{ig.drawImage(o.start,0,0,W,H)}catch(e){}strokes.push({img:true})}
  const base=document.createElement('canvas');base.width=W;base.height=H;if(o.start)try{base.getContext('2d').drawImage(o.start,0,0,W,H)}catch(e){}
  function seg(c,s,a,b,m){c.lineWidth=s.w*(m?.85:1);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  function drawStroke(c,s){c.strokeStyle=o.ink;c.fillStyle=o.ink;c.lineCap='round';c.lineJoin='round';const p=s.p;
    if(p.length===1){c.beginPath();c.arc(p[0].x,p[0].y,s.w/2,0,7);c.fill();return}
    c.lineWidth=s.w;c.beginPath();c.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length-1;i++){const mx=(p[i].x+p[i+1].x)/2,my=(p[i].y+p[i+1].y)/2;c.quadraticCurveTo(p[i].x,p[i].y,mx,my)}c.lineTo(p[p.length-1].x,p[p.length-1].y);c.stroke()}
  function rebuild(){ig.clearRect(0,0,W,H);ig.drawImage(base,0,0);strokes.forEach(s=>{if(!s.img)drawStroke(ig,s)})}
  function paint(){g.drawImage(paper,0,0);g.drawImage(ink,0,0);if(cur)drawStroke(g,cur)}
  /* มุมมอง */
  let k=1,tx=0,ty=0,fitK=1;
  function apply(){cv.style.transform=`translate(${tx}px,${ty}px) scale(${k})`;zl.textContent=Math.round(k/fitK*100)+'%'}
  function fit(){const r=view.getBoundingClientRect();fitK=Math.min((r.width-24)/W,(r.height-24)/H);k=fitK;tx=(r.width-W*k)/2;ty=(r.height-H*k)/2;apply()}
  function clamp(){const r=view.getBoundingClientRect(),w=W*k,h=H*k,m=60;
    tx=w<r.width?(r.width-w)/2:Math.min(m,Math.max(r.width-w-m,tx));ty=h<r.height?(r.height-h)/2:Math.min(m,Math.max(r.height-h-m,ty))}
  function zoomAt(f,cx,cy){const nk=Math.min(fitK*6,Math.max(fitK,k*f));tx=cx-(cx-tx)*nk/k;ty=cy-(cy-ty)*nk/k;k=nk;clamp();apply()}
  fit();paint();addEventListener('resize',fit);
  const pts=new Map();let pinch=null;
  const loc=e=>{const r=view.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  const toP=q=>({x:(q.x-tx)/k,y:(q.y-ty)/k});
  view.addEventListener('pointerdown',e=>{e.preventDefault();try{view.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,loc(e));tip.style.opacity=0;
    if(pts.size===2){cur=null;paint();const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2}}
    else if(pts.size===1){if(hand||e.button===1){pinch={pan:loc(e)}}else{cur={w:size,p:[toP(loc(e))]};paint()}}});
  view.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const q=loc(e);pts.set(e.pointerId,q);
    if(pts.size>=2&&pinch&&pinch.d){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
      tx+=cx-pinch.cx;ty+=cy-pinch.cy;zoomAt(d/pinch.d,cx,cy);pinch={d,cx,cy};return}
    if(pinch&&pinch.pan){tx+=q.x-pinch.pan.x;ty+=q.y-pinch.pan.y;pinch.pan=q;clamp();apply();return}
    if(cur){const p=toP(q),l=cur.p[cur.p.length-1];if(Math.hypot(p.x-l.x,p.y-l.y)>1.2/k+.6){cur.p.push(p);paint()}}});
  const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
    if(cur&&pts.size===0){strokes.push(cur);drawStroke(ig,cur);cur=null;paint()}
    if(pts.size<2&&pinch&&pinch.d)pinch=null;if(pts.size===0)pinch=null};
  view.addEventListener('pointerup',up);view.addEventListener('pointercancel',e=>{cur=null;up(e);paint()});
  view.addEventListener('wheel',e=>{e.preventDefault();const q=loc(e);zoomAt(e.deltaY<0?1.15:1/1.15,q.x,q.y)},{passive:false});
  root.querySelector('.ink-sz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;size=+b.dataset.s;root.querySelectorAll('.ink-sz button').forEach(x=>x.classList.toggle('on',x===b))});
  const done=v=>{removeEventListener('resize',fit);root.classList.remove('on');document.documentElement.style.overflow=prevOv;setTimeout(()=>root.remove(),300);res(v)};
  root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,r=view.getBoundingClientRect();
    if(a==='undo'){strokes.pop();if(!strokes.some(s=>s.img))base.getContext('2d').clearRect(0,0,W,H);rebuild();paint()}
    else if(a==='clr'){if(strokes.length&&!confirm('ลบลายมือทั้งหมด?'))return;strokes=[];base.getContext('2d').clearRect(0,0,W,H);rebuild();paint()}
    else if(a==='mode'){hand=!hand;b.classList.toggle('on',hand);b.innerHTML=hand?I.pen:I.hand;tip.textContent=hand?'โหมดเลื่อนกระดาษ · แตะปากกาเพื่อกลับไปเขียน':'นิ้วเดียวเขียน · สองนิ้วซูมหรือเลื่อน';tip.style.opacity=1}
    else if(a==='zi')zoomAt(1.4,r.width/2,r.height/2);else if(a==='zo')zoomAt(1/1.4,r.width/2,r.height/2);else if(a==='fit')fit();
    else if(a==='x')done(null);
    else if(a==='ok'){if(!strokes.length){done('clear');return}ink.toBlob(b=>done(b),'image/png')}});
 })};
})();
