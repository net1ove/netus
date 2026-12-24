/* เครื่องกลางของเทมเพลตแฮนด์เมด: ลูกค้าทำเอง (make) → คนรับเล่น (gift) → คนรับทำตอบ → คนส่งเปิดดู (reply)
   ลายเส้นทุกเส้นเก็บเป็นตัวอักษรสั้นๆ · คำตอบกลับอยู่ในลิงก์เอง (#r=...) ไม่ต้องใช้ฐานข้อมูล */
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},R=Math.random;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const E={out:t=>1-(1-t)**3,io:t=>t*t*(3-2*t),lin:t=>t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2};
const tween=(ms,f,e=E.out)=>new Promise(r=>{if(RM)ms=Math.min(ms,80);const a=performance.now();(function q(n){const t=clamp((n-a)/ms,0,1);f(e(t),t);t<1?requestAnimationFrame(q):r()})(a)});
const mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const has=s=>typeof s==='string'&&s.trim();
/* ---------- ลายเส้น ↔ ข้อความ (จุดละ 2 ไบต์) ---------- */
const b64=u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un64=s=>{try{return Uint8Array.from(atob(String(s).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))}catch(e){return new Uint8Array(0)}};
function rdp(p,e){if(p.length<3)return p;let m=0,k=0;const [a,b]=[p[0],p[p.length-1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);for(let i=1;i<p.length-1;i++){const d=L<1e-6?Math.hypot(p[i][0]-a[0],p[i][1]-a[1]):Math.abs(dy*p[i][0]-dx*p[i][1]+b[0]*a[1]-b[1]*a[0])/L;if(d>m){m=d;k=i}}return m>e?[...rdp(p.slice(0,k+1),e).slice(0,-1),...rdp(p.slice(k),e)]:[a,b]}
const pack=(S,e=.006,max=700)=>{const o=[];for(const s of S){const q=rdp(s,e);if(o.length/2+q.length>max)break;if(o.length)o.push(255);for(const p of q)o.push(Math.round(clamp(p[0],0,1)*250),Math.round(clamp(p[1],0,1)*250))}return b64(o)};
const unpack=s=>{const u=un64(s),S=[];let q=[];for(let i=0;i<u.length;){if(u[i]===255){S.push(q);q=[];i++;continue}if(i+1>=u.length)break;q.push([clamp(u[i]/250,0,1),clamp(u[i+1]/250,0,1)]);i+=2}if(q.length)S.push(q);return S.filter(x=>x.length)};
/* วาดเส้นโค้งนุ่มผ่านจุด · f = แปลงพิกัด 0-1 เป็นจุดจริง */
const path=(c,p,f=q=>q,close)=>{const P=p.map(f);if(!P.length)return;const n=P.length;if(close&&n>2){const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(P[n-1],P[0]);c.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const e=m(P[i],P[(i+1)%n]);c.quadraticCurveTo(P[i][0],P[i][1],e[0],e[1])}c.closePath();return}
  c.moveTo(P[0][0],P[0][1]);if(n===1){c.lineTo(P[0][0]+.1,P[0][1]);return}for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])};
/* วาดลายเส้นทีละส่วน (k 0-1) */
const ink=(c,S,f,k=1)=>{let n=S.reduce((a,s)=>a+s.length,0)*k;c.lineCap=c.lineJoin='round';for(const s of S){if(n<=0)break;c.beginPath();path(c,s.slice(0,Math.ceil(Math.min(n,s.length))),f);c.stroke();n-=s.length}};
/* เส้นปิด: กระจายจุดเท่าๆ กัน */
const even=(p,n)=>{const q=[...p,p[0]],L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const o=[];let j=1;for(let i=0;i<n;i++){const d=L[L.length-1]*i/n;while(j<L.length-1&&L[j]<d)j++;const t=(d-L[j-1])/((L[j]-L[j-1])||1);o.push([lerp(q[j-1][0],q[j][0],t),lerp(q[j-1][1],q[j][1],t)])}return o};
const area=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a/2};
/* ลายเม็ดละเอียดใช้ทำเนื้อผ้า/กระดาษ/ดิน */
const grain=(w=180,a=26,seed=5)=>{const c=mk(w),x=c.getContext('2d'),d=x.createImageData(w,w),r=rnd(seed);for(let i=0;i<d.data.length;i+=4){const v=r()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*a}x.putImageData(d,0,0);return c};
const heart=(c,x,y,r)=>{c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.9,y-r*.25,x-r*.95,y-r*1.45,x,y-r*.5);c.bezierCurveTo(x+r*.95,y-r*1.45,x+r*1.9,y-r*.25,x,y+r);c.closePath()};
const rr=(c,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};

window.HAND=async(cfg,main)=>{
const Q=location.search,PRE=/[?&]preview/.test(Q),MAKE=/[?&]make/.test(Q),OC=(Q.match(/[?&]o=([\w-]+)/)||[])[1],KEY=cfg.key,$=s=>document.querySelector(s);
const SMP=!PRE&&!OC&&!MAKE;
$('#stage').innerHTML=`<canvas id="cv"></canvas><div class="top"><span class="chip" id="badge" hidden>ตัวอย่าง</span><button class="chip" id="tryme" type="button" hidden>ลองทำเอง</button><button id="mus" type="button" aria-label="เปิดหรือปิดเสียง"><svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="w" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="x" d="M16 9.500l5 5M21 9.500l-5 5"/></svg></button></div><div id="title"><h1></h1><p></p></div><div id="foot"><div id="hint" class="fade" aria-live="polite"></div><div id="tools"></div><div id="btns"></div><button class="ghost" id="help" type="button">ให้เราช่วยนะ</button></div><div id="wipe"></div><div class="veil" id="vC"></div><div class="veil" id="vL"></div><div class="veil" id="vP"></div><div class="veil" id="vA"></div><div class="veil" id="vF"></div><div class="veil" id="vS"></div><div id="toast"></div><audio id="aud" preload="auto" playsinline></audio>`;
const D={...cfg.data},K={D,R:null,sample:SMP,RM,t:0,scenes:{},sc:{},busy:false,clamp,lerp,ss,rand:R,wait,tween,E,mk,rnd,pack,unpack,path,ink,even,area,grain,heart,rr,has,b64,un64};
/* ชั้นแสงมีชีวิต อยู่เหนือภาพ ใต้ตัวหนังสือ */K.light=window.Light?Light($('#stage'),{before:$('#stage .top'),z:1,map:(x,y)=>[K.W/2+x*K.S,K.H/2+y*K.S,K.S]}):null;
/* ---------- ข้อมูล ---------- */
const pub=p=>/^(https?:|data:|blob:)/.test(p)?encodeURI(decodeURI(p)):`${window.NETUS.url}/storage/v1/object/public/media/${encodeURI(p)}`;
K.src=b=>typeof b==='string'?pub(b):URL.createObjectURL(b);
let RAW=null;const apply=d=>{if(!d)return;RAW=d;for(const k in cfg.data){const v=d[k],o=cfg.data[k];if(v==null)continue;if(k==='make'){if(typeof v==='object')D.make=v;continue}if(Array.isArray(o)){if(Array.isArray(v))D[k]=o.map((q,i)=>typeof q==='string'?(has(v[i])?String(v[i]).trim():q):(v[i]&&(v[i].photo||has(v[i].cap))?{photo:v[i].photo||null,cap:has(v[i].cap)?String(v[i].cap):''}:q));continue}if(typeof v==='string'?v.trim():v)D[k]=typeof v==='string'?v.trim():v}D.musicStart=+d.musicStart||0};
if(PRE){try{apply(window.parent['__'+KEY+'Draft'])}catch(e){}}
if(OC){let d=null;try{const N=window.NETUS,r=await fetch(`${N.url}/rest/v1/rpc/get_order`,{method:'POST',headers:{apikey:N.key,Authorization:'Bearer '+N.key,'Content-Type':'application/json'},body:JSON.stringify({p_code:OC})}),j=await r.json();d=Array.isArray(j)&&j[0]?j[0].data:null}catch(e){}
  if(!d){document.body.innerHTML='<div style="position:fixed;inset:0;display:grid;place-items:center;text-align:center;padding:24px;font-size:18px"><p>ลิงก์นี้หมดอายุแล้ว หรือยังไม่เปิดใช้งาน</p></div>';return null}apply(d)}
const enc=o=>b64(new TextEncoder().encode(JSON.stringify(o))),dec=s=>{try{const o=JSON.parse(new TextDecoder().decode(un64(s)));return o&&typeof o==='object'?o:null}catch(e){return null}};
const HR=(location.hash.match(/r=([\w-]+)/)||[])[1];if(HR&&!MAKE)K.R=dec(HR);
/* ---------- เสียง ---------- */
let AC,OUT,NB,WET,muted=false;const A=K.A={};
const ac=()=>{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createGain();OUT.gain.value=muted?0:1;OUT.connect(AC.destination);WET=AC.createConvolver();const n=AC.sampleRate*1.8|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.exp(-i/n*5.5)}WET.buffer=b;const g=AC.createGain();g.gain.value=.22;WET.connect(g);g.connect(OUT)}return AC};
const route=(g,wet)=>{g.connect(OUT);if(wet)g.connect(WET)};
A.tone=(f,t,d,ty,v,f2,wet=1)=>{try{const a=ac(),o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);route(g,wet);o.start(n);o.stop(n+d+.03)}catch(e){}};
A.noise=(t,d,v,f1,f2,ty,q)=>{try{const a=ac(),n=a.currentTime+t;if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const z=NB.getChannelData(0);for(let i=0;i<z.length;i++)z[i]=R()*2-1}const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=NB;s.loop=true;f.type=ty||'bandpass';if(q)f.Q.value=q;f.frequency.setValueAtTime(f1,n);f.frequency.exponentialRampToValueAtTime(f2||f1,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.min(.03,d*.2));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(f);f.connect(g);route(g);s.start(n,R()*.5);s.stop(n+d+.02)}catch(e){}};
const {tone,noise}=A;
/* กล่องดนตรี: ดีดฟันเหล็ก */
A.pick=(f,v=.13,t=0)=>{tone(f,t,1.9,'sine',v);tone(f*3.01,t,.5,'sine',v*.22);tone(f*5.4,t,.16,'sine',v*.12);noise(t,.012,v*.3,5200)};
A.pop=()=>tone(330,0,.2,'sine',.09,880);A.tap=(f=520)=>tone(f,0,.16,'triangle',.06);A.paper=()=>{for(let i=0;i<5;i++)noise(i*.05,.09,.07,2000+R()*2800,1500)};A.snip=()=>{noise(0,.04,.13,5200,3400);noise(.06,.05,.12,3800,6200);tone(2300,.06,.05,'square',.012)};
A.chime=()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,1.6,'sine',.05));A.grand=()=>[262,392,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.12,2.8,'sine',.05));A.heart=()=>{tone(70,0,.16,'sine',.3,46,0);tone(62,.2,.2,'sine',.22,40,0)};A.woosh=()=>noise(0,.45,.1,400,2200);A.pen=()=>noise(0,.03,.016,4200,3000,'highpass');A.stitch=()=>{noise(0,.03,.1,2600);noise(.06,.09,.05,900,2600)};A.sad=()=>tone(392,0,.7,'sine',.06,196);
/* เสียงต่อเนื่อง (ล้อหมุน น้ำ ลม): ตั้งความดังได้ตลอด */
A.loop=(f,q,ty='bandpass')=>{let g=null,F=null;return(v,fr)=>{try{if(!AC||AC.state!=='running')return;if(!g){noise(0,.01,.0001,900);const s=AC.createBufferSource();s.buffer=NB;s.loop=true;F=AC.createBiquadFilter();F.type=ty;F.frequency.value=f;F.Q.value=q||1;g=AC.createGain();g.gain.value=0;s.connect(F);F.connect(g);g.connect(OUT);s.start()}g.gain.setTargetAtTime(v,AC.currentTime,.06);if(fr)F.frequency.setTargetAtTime(fr,AC.currentTime,.06)}catch(e){}}};
const vib=K.vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const aud=$('#aud');let started=false,vol=cfg.vol||.55;const SS=()=>D.music?D.musicStart:0;
const setMus=()=>{const u=D.music?K.src(D.music):cfg.song;if(u&&aud.getAttribute('src')!==u){aud.src=u;aud.loop=!SS()}};setMus();
aud.addEventListener('ended',()=>{try{aud.currentTime=SS()}catch(e){}aud.play().catch(()=>{})});
const startMusic=()=>{try{ac().resume()}catch(e){}if(started||!aud.src||K.quiet)return;aud.volume=vol;const sk=()=>{try{if(SS())aud.currentTime=SS()}catch(e){}};if(aud.readyState>=1)sk();else aud.addEventListener('loadedmetadata',sk,{once:true});aud.play().then(()=>{started=true}).catch(()=>{})};
K.duck=(v,ms=700)=>{const a=aud.volume;return tween(ms,t=>{try{aud.volume=clamp(lerp(a,v*vol,t),0,1)}catch(e){}},E.lin)};
['pointerdown','pointerup','click'].forEach(k=>$('#stage').addEventListener(k,startMusic,{capture:true}));
$('#mus').addEventListener('click',()=>{muted=!muted;$('#mus').classList.toggle('muted',muted);aud.muted=muted;if(K._v)K._v.muted=muted;if(K.vid&&K.vid.el)K.vid.el.muted=muted||K.vid.el.loop;if(OUT)OUT.gain.value=muted?0:1});
/* พักเพลงตอนฉายวิดีโอ */let hs=false;const hush=on=>{if(on===hs)return;hs=on;if(on)K.duck(0,350).then(()=>{if(hs)aud.pause()});else{if(started)aud.play().catch(()=>{});K.duck(1,900)}};
/* เสียงพูดของลูกค้า */
K.voice=()=>new Promise(r=>{if(!D.voice)return r(false);const a=K._v=new Audio(K.src(D.voice));a.muted=muted;K.duck(.15,300);const e=()=>{K.duck(1);r(true)};a.onended=e;a.onerror=e;a.play().catch(e);setTimeout(e,16000)});
/* ---------- จอ: โลก 390x844 จุดกลาง = 0,0 ---------- */
const cv=$('#cv'),c=cv.getContext('2d');let DPR=Math.min(2,devicePixelRatio||1);const CA=new Map();
const size=()=>{const s=$('#stage');K.W=s.clientWidth;K.H=s.clientHeight;K.S=Math.min(K.H/844,K.W/390);K.hw=K.W/2/K.S;K.hh=K.H/2/K.S;s.style.setProperty('--s',K.S);cv.width=Math.round(K.W*DPR);cv.height=Math.round(K.H*DPR);CA.clear();if(K.G)K.G.size()};
K.wrl=(x,y)=>K.G&&K.G.toPlane(x,y)||[(x-K.W/2)/K.S,(y-K.H/2)/K.S];K.scr=(x,y)=>K.G&&K.G.on3()&&K.G.flat===false&&!K.G.free?K.G.toScr(x,y):[K.W/2+x*K.S,K.H/2+y*K.S];
/* ฉากหลังวาดครั้งเดียว */
K.bg=(k,f)=>{if(K.nul)return;let b=CA.get(k);if(!b){b=mk(cv.width,cv.height);const x=b.getContext('2d');x.setTransform(K.S*DPR,0,0,K.S*DPR,cv.width/2,cv.height/2);f(x,K.hw,K.hh);CA.set(k,b)}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(b,0,0);c.restore()};
/* ---------- เศษกระดาษ/หัวใจ/ประกาย ---------- */
let P=[];K.burst=(n,x,y,v=200,cols=['#e8737f','#f3c56b','#fff'],kind='h',g=260)=>{if(RM)n=Math.ceil(n/4);for(let i=0;i<n&&P.length<320;i++){const a=R()*6.283,q=v*(.25+R());P.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.35,g,l:.8+R()*1.1,t:0,s:3+R()*5,r:R()*6,w:R()*8-4,c:cols[i%cols.length],k:kind})}};
const parts=dt=>{for(let i=P.length;i--;){const p=P[i];p.t+=dt;if(p.t>p.l){P.splice(i,1);continue}p.vy+=p.g*dt;p.vx*=1-dt*.9;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;c.save();c.globalAlpha=Math.min(1,(1-p.t/p.l)*2);c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.beginPath();if(p.k==='h')heart(c,0,0,p.s*.8);else if(p.k==='p')c.ellipse(0,0,p.s*.5,p.s,0,0,7);else if(p.k==='s'){for(let j=0;j<8;j++){const q=j%2?p.s*.3:p.s*1.2;c.lineTo(Math.cos(j*.785)*q,Math.sin(j*.785)*q)}}else if(p.k==='c')c.arc(0,0,p.s*.6,0,7);else c.rect(-p.s*.7,-p.s*.4,p.s*1.4,p.s*.8);c.fill();c.restore()}};
/* ---------- UI ---------- */
const hE=$('#hint'),tE=$('#title'),hB=$('#help');let hT=0,act=Date.now(),nud=0;
const bump=K.bump=()=>{act=Date.now();nud=0;hB.classList.remove('on')};
/* ตัดบรรทัดตรงช่องไฟระหว่างวลี ไม่ตัดกลางคำ */const phr=(e,t)=>{e.textContent='';String(t).split(' ').forEach((w,i)=>{if(i)e.append(' ');const b=document.createElement('b');b.style.cssText='display:inline-block;font:inherit';b.textContent=w;e.append(b)})};
K.hint=t=>{clearTimeout(hT);hE.classList.add('fade');if(t)hT=setTimeout(()=>{phr(hE,t);hE.classList.remove('fade')},hE.textContent?240:0);else hT=setTimeout(()=>{hE.textContent=''},300)};
K.title=(h,p)=>{if(!h){tE.classList.remove('on');return}const a=tE.children[0];a.textContent=h;tE.children[1].textContent=p||'';a.style.fontSize='';const w=a.scrollWidth,m=a.clientWidth;if(w>m)a.style.fontSize=(parseFloat(getComputedStyle(a).fontSize)*m/w*.98)+'px';tE.classList.add('on')};
K.toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)};
const btn=(o,cl)=>{const b=document.createElement(o.href?'a':'button');if(o.href){b.href=o.href;b.target='_blank';b.rel='noopener'}else b.type='button';b.className=cl||(o.pri?'pri':'ghost');b.textContent=o.t;if(o.id)b.id=o.id;if(o.fn)b.addEventListener('click',()=>{bump();if(!b.disabled)o.fn(b)});return b};
K.btns=(...a)=>{$('#btns').replaceChildren(...a.filter(Boolean).map(o=>btn(o)))};
/* แถวเครื่องมือ: {c:สี | cv:canvas | t:คำ, on, fn, l:ชื่อ} · g = กลุ่มที่เลือกได้อันเดียว */
K.tools=(...a)=>{const T=$('#tools');T.replaceChildren();a.flat().forEach(o=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',o.l||o.t||'');if(o.c){const i=document.createElement('i');i.style.background=o.c;b.append(i)}else if(o.cv)b.append(o.cv);else{const i=document.createElement('b');i.textContent=o.t;b.append(i)}if(o.on)b.classList.add('on');b.addEventListener('click',()=>{bump();if(o.g!=null){[...T.children].forEach(x=>x._g===o.g&&x.classList.remove('on'));b.classList.add('on')}A.tap(500+R()*200);o.fn(b)});b._g=o.g;T.append(b)})};
const show=(v,html)=>{v.innerHTML=html;v.classList.add('on');bump()};
/* การ์ดข้อความ/รูป → รอจนกดปิด */
K.card=o=>new Promise(r=>{const v=$('#vC');show(v,`<div class="card">${o.img?'<div class="ph"><img alt=""></div>':''}<div class="k"></div><h3></h3><p></p><div class="rowb"></div></div>`);const q=s=>v.querySelector(s);if(o.img){q('img').src=o.img;popPhoto(v,cfg.pop||'spark',A.pop)}else{A.paper()}q('.k').textContent=o.k||'';q('.k').hidden=!o.k;q('h3').textContent=o.h||'';q('h3').hidden=!o.h;q('p').textContent=o.p||'';q('p').hidden=!o.p;q('.rowb').append(...(o.b||['เก็บไว้']).map((t,i)=>btn({t,pri:!i,fn(){if(!v.classList.contains('on'))return;v.classList.remove('on');A.tap(620);r(i)}})))});
K.ask=o=>new Promise(r=>{const v=$('#vC');show(v,'<div class="card"><h3></h3><p></p><textarea></textarea><div class="rowb"></div></div>');v.querySelector('h3').textContent=o.h;v.querySelector('p').textContent=o.p||'';const t=v.querySelector('textarea');t.maxLength=o.max||80;t.placeholder=o.ph||'';t.value=o.v||'';v.querySelector('.rowb').append(btn({t:o.b||'ตกลง',pri:1,fn(){t.blur();v.classList.remove('on');A.tap(660);r(t.value.trim())}}))});
const gr=s=>{try{return[...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(s)].map(q=>q.segment)}catch(e){return[...s]}};let typed=false;
K.letter=()=>new Promise(r=>{const v=$('#vL');show(v,'<div class="card let"><h2></h2><div class="tx"></div><div class="sg"></div><button class="pri" type="button">พับเก็บไว้</button></div>');A.paper();const q=s=>v.querySelector(s),b=q('.tx'),g=q('.sg'),x=q('.pri');q('h2').textContent='ถึง '+D.to;if(D.sign){const i=new Image();i.alt='ลายมือของ '+D.from;i.src=K.src(D.sign);g.append(i)}else g.textContent=D.from;let T=0;const fin=()=>{clearTimeout(T);typed=true;b.textContent=D.letter;g.classList.add('on');x.classList.add('on')};b.addEventListener('click',fin);x.addEventListener('click',()=>{if(!x.classList.contains('on'))return;v.classList.remove('on');A.paper();r()});if(typed||RM)return fin();const L=gr(D.letter);let i=0;(function n(){if(i>=L.length)return fin();const s=b.scrollHeight-b.scrollTop-b.clientHeight<44;b.textContent+=L[i];if(s)b.scrollTop=b.scrollHeight;if(i%3===0)A.pen();T=setTimeout(n,L[i++]==='\n'?560:48)})()});
/* ---------- ฉาก ---------- */
K.wipe=async f=>{const w=$('#wipe');w.classList.add('on');await wait(RM?60:420);await f();await wait(60);w.classList.remove('on')};
K.go=(n,...a)=>{K.sc.leave&&K.sc.leave();K.sc=K.scenes[n];K.sc.name=n;K.busy=false;dn=null;K.tools();K.btns();K.hint('');bump();K.sc.enter&&K.sc.enter(...a)};
let dn=null;const ev=e=>K.wrl(e.clientX-cv.getBoundingClientRect().left,e.clientY-cv.getBoundingClientRect().top);
cv.addEventListener('pointerdown',e=>{if(dn){if(K.sc.multi&&!K.busy&&e.pointerId!==dn.id){bump();K.sc.down(ev(e))}return}bump();const p=ev(e);dn={id:e.pointerId,l:p,s:p,m:0,t:Date.now()};try{cv.setPointerCapture(e.pointerId)}catch(_){}K.dn=true;if(!K.busy&&K.sc.down)K.sc.down(p)});
cv.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;act=Date.now();for(const q of(e.getCoalescedEvents&&K.sc.fine&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){if(!dn)break;const p=ev(q),d=[p[0]-dn.l[0],p[1]-dn.l[1]];dn.m=Math.max(dn.m,Math.hypot(p[0]-dn.s[0],p[1]-dn.s[1]));dn.l=p;if(!K.busy&&K.sc.move)K.sc.move(p,d)}});
const up=e=>{if(!dn||e.pointerId!==dn.id)return;const p=ev(e),q=dn;dn=null;K.dn=false;if(K.sc.up)K.sc.up(p,q);if(!K.busy&&q.m<9&&e.type==='pointerup'&&K.sc.tap)K.sc.tap(p)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
hB.addEventListener('click',()=>{bump();if(!K.busy&&K.sc.help)K.sc.help()});
$('#stage').addEventListener('pointerdown',e=>{if(e.target!==hB)bump()},{capture:true});
setInterval(()=>{if(K.busy||K.watching||dn||$('.veil.on')||!K.sc.help){hB.classList.remove('on');return}const q=(Date.now()-act)/1000;if(q>4+nud*5){nud++;hE.classList.remove('nudge');void hE.offsetWidth;hE.classList.add('nudge')}if(q>(K.sc.slow||6))hB.classList.add('on')},400);
/* แผ่นวาด: เก็บเส้นในกรอบ [x,y,w,h] เป็นพิกัด 0-1 */
K.pen=(b,o={})=>{const p={S:[],box:b,cur:null,in:q=>q[0]>b[0]-14&&q[0]<b[0]+b[2]+14&&q[1]>b[1]-14&&q[1]<b[1]+b[3]+14,n:q=>[clamp((q[0]-b[0])/b[2],0,1),clamp((q[1]-b[1])/b[3],0,1)],f:q=>[b[0]+q[0]*b[2],b[1]+q[1]*b[3]],down(q){if(!p.in(q))return false;p.cur=[p.n(q)];if(!o.hold)p.S.push(p.cur);return true},move(q){if(!p.cur)return;const n=p.n(q),l=p.cur[p.cur.length-1];if(Math.hypot(n[0]-l[0],n[1]-l[1])>.008){p.cur.push(n);if(o.snd&&p.cur.length%3===0)o.snd()}},up(){const c=p.cur;p.cur=null;return c}};return p};
/* ---------- จบงาน: ทำเสร็จ / ส่งกลับ / เซฟรูป ---------- */
K.done=(make,thumb)=>{let t='';try{t=thumb?thumb.toDataURL('image/png'):''}catch(e){}if(MAKE){try{const f=window.parent!==window&&window.parent['__'+KEY+'Made'];if(f)return f(make,t)}catch(e){}}D.make=make;K.mine=true;K.run('gift')};
K.link=()=>location.href.split('#')[0].replace(/[?&](qa|embed)=1/g,'')+'#r='+enc(K.R);
K.reply=async o=>{const t=await K.ask({h:'ฝากคำสั้นๆ กลับไปด้วยไหม',p:`${D.from} จะเห็นข้อความนี้พร้อมชิ้นที่เธอทำ`,ph:'เช่น ชิ้นนี้ทำให้เธอคนเดียวนะ',max:80,b:'ต่อไป'});K.R={...o,t}};
K.send=async()=>{const url=K.link(),text=`${D.to} ทำของตอบกลับให้แล้ว เปิดดูนะ`;try{if(navigator.share){await navigator.share({text,url});return}await navigator.clipboard.writeText(url);K.toast('คัดลอกลิงก์แล้ว เอาไปวางในแชตได้เลย')}catch(e){if(!e||e.name!=='AbortError')K.toast('แชร์ไม่ได้ ลองใหม่อีกครั้งนะ')}};
/* ปุ่มหน้าจบ · draw(x) วาดโปสเตอร์ 1080x1920 */
K.end=(draw,more)=>{const T=K.mode==='gift';K.btns(T&&K.R?{t:'ส่งกลับให้ '+D.from,pri:1,fn:K.send}:{t:'เซฟเป็นรูป',pri:1,fn:()=>K.poster(draw)},T&&K.R&&{t:'เซฟเป็นรูป',fn:()=>K.poster(draw)},{t:'เปิดอัลบั้มของเรา',fn:K.album},K.G&&!K.G.dead&&K.scenes.fin&&K.G.again,more,T&&K.R&&K.sample&&{t:`ดูแบบที่ ${D.from} เห็น`,fn:()=>K.run('reply')},{t:'เล่นอีกครั้ง',fn:()=>{K.run(K.mode)}},!PRE&&T&&{t:'ทำให้คนอื่นบ้าง',href:'../shop/'})};
let blob=null;K.poster=async draw=>{const v=$('#vP');try{const o=mk(1080,1920),x=o.getContext('2d');await K.keepsake(x,draw);show(v,'<div class="card poster"><img alt="รูปที่ระลึก"><div class="rowb"></div></div>');v.querySelector('img').src=o.toDataURL('image/jpeg',.92);o.toBlob(b=>blob=b,'image/jpeg',.92);v.querySelector('.rowb').append(btn({t:'บันทึก / แชร์',pri:1,async fn(){const f=blob&&new File([blob],KEY+'.jpg',{type:'image/jpeg'});try{if(f&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=v.querySelector('img').src;a.download=KEY+'.jpg';document.body.append(a);a.click();a.remove()}}),btn({t:'ปิด',fn(){v.classList.remove('on')}}));popPhoto(v,cfg.pop||'spark',A.pop)}catch(e){console.warn(e);K.toast('สร้างรูปไม่สำเร็จ แคปหน้าจอแทนได้นะ')}};
/* ตัวหนังสือบนโปสเตอร์ ย่อให้พอดีอัตโนมัติ */
K.text=(x,t,y,z,font,col,mw=920,cx=540)=>{x.textAlign='center';x.fillStyle=col;let q=z;x.font=font.replace('$',q);const m=x.measureText(t).width;if(m>mw)q*=mw/m;x.font=font.replace('$',q);x.fillText(t,cx,y)};
K.pic=s=>new Promise(r=>{const i=new Image();if(/^https?:/.test(s))i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
KEEP(K,{$,raw:RAW,pop:cfg.pop||'spark',clip:cfg.clip||'../media/keep.mp4',muted:()=>muted,hush});
/* ---------- ภาพ 3 มิติ (lib/hand3.js) · ไม่มี WebGL = K.G เป็น null ---------- */
if(window.HAND3)try{K.G=window.HAND3(K,cv)}catch(e){console.warn(e);K.G=null}
/* ---------- เริ่ม ---------- */
K.run=async m=>{const f=async()=>{K.sc.leave&&K.sc.leave();document.querySelectorAll('.veil').forEach(v=>v.classList.remove('on'));K.title();if(K.vid.on)K.vid.stop();K.watching=0;P=[];typed=false;K.mode=m;K.scenes={};K.sc={};if(K.G)K.G.reset();if(m==='gift')K.R=null;$('#badge').hidden=!K.sample||m==='make';$('#tryme').hidden=!K.sample;$('#tryme').textContent=m==='make'?'กลับไปดูตัวอย่าง':'ลองทำเอง';K.duck(1,300);await main(K,m)};K.mode?await K.wipe(f):await f()};
$('#tryme').addEventListener('click',()=>{if(K.mode==='make')D.make=K.mine?D.make:cfg.data.make;K.run(K.mode==='make'?'gift':'make')});
let last=performance.now(),fT=0,fN=0;const loop=n=>{const raw=(n-last)/1000||0,dt=Math.min(.04,raw);last=n;K.t+=dt;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(K.S*DPR,0,0,K.S*DPR,cv.width/2,cv.height/2);try{if(!(K.G&&K.G.frame(c,K.t,dt)))K.sc.draw&&K.sc.draw(c,K.t,dt)}catch(e){if(!K._e){K._e=1;setTimeout(()=>{throw e})}}parts(dt);if(!document.hidden&&raw<.4){fT+=raw;if(++fN===50){const a=fT/fN;K.fps=1/a;if(a>.022&&K.G&&K.G.on3()&&K.G.slow()){}else if(a>.027&&DPR>.75){DPR=Math.max(.75,DPR*.78);size()}fT=fN=0}}requestAnimationFrame(loop)};
size();addEventListener('resize',size);$('#stage').addEventListener('contextmenu',e=>{if(e.target.tagName!=='IMG')e.preventDefault()});
try{await Promise.race([(async()=>{const g=document.getElementById('gf');if(g&&!g.ok)await new Promise(r=>{g.addEventListener('load',r);g.addEventListener('error',r)});await Promise.all((cfg.fonts||[]).map(f=>document.fonts.load(f,'กA')))})(),wait(2200)])}catch(e){}
if(/[?&]qa/.test(Q))window.__qa=K;
await K.run(MAKE?'make':K.R?'reply':'gift');requestAnimationFrame(loop);return K};
})();
