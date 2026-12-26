/* ห้องกระจก (Mirror Message) — ใช้ทั้งฟอร์มลูกค้า (form.html: อัดคลิปส่งให้แฟน) และฝั่งแฟน (index.html: เขียนตอบกลับ เซฟลงเครื่อง)
   กล้องหน้า + จับมือ (MediaPipe ใน ../lib/mp/) + 2 โหมด: วาดกลางอากาศ / กระจกฝ้า + ท่ามือ + หัวใจ 2 มือ + เป่าไมค์ + อัดคลิป ≤60 วิ
   ท่ามือ: ชี้นิ้วชี้ = เขียน · กำมือ = หยุด · ชี้ที่แถบสี = เปลี่ยนสี · กางมือโบก = ลบ · มือ 2 ข้างทำหัวใจ = หัวใจระเบิด · เป่า (โหมดฝ้า) = ฝ้าหนาขึ้น
   แตะ/ลากนิ้วบนจอก็เขียนได้ (สำรองเวลาจับมือไม่ได้) */
const U=p=>new URL(p,import.meta.url).href;
const MP=U('../lib/mp/');
export const COLORS=['#ffffff','#ff9cc2','#ff3d61','#ffb547','#ffe36b','#7dffb4','#6fcfff','#b99dff'];
export const BRUSHES=[{k:'neon',n:'ปากกานีออน'},{k:'glow',n:'พู่กันเรืองแสง'},{k:'spray',n:'สเปรย์'}];

/* ---------- ตัวจับมือ ---------- */
let HLP=null;
export function loadHands(){
  if(HLP)return HLP;
  HLP=(async()=>{const V=await import(MP+'vision_bundle.js');
    const fs={wasmLoaderPath:MP+'vision_wasm_internal.js',wasmBinaryPath:MP+'vision_wasm_internal.wasm'};let last;
    for(const delegate of ['GPU','CPU']){try{return await V.HandLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:MP+'hand_landmarker.task',delegate},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5})}catch(e){last=e;console.warn('hands',delegate,e)}}
    throw last||new Error('hands')})();
  HLP.catch(()=>{HLP=null});return HLP}

/* ---------- เป่าไมค์: เสียงลมเป่า = ดัง + เสียงฟู่ (ไม่ใช่เสียงพูด) ---------- */
export class Blow{
  constructor(stream,ctx){this.ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();this.src=this.ctx.createMediaStreamSource(stream);
    this.an=this.ctx.createAnalyser();this.an.fftSize=1024;this.an.smoothingTimeConstant=.3;this.src.connect(this.an);
    this.t=new Float32Array(1024);this.f=new Float32Array(512);this.lv=0;try{this.ctx.resume()}catch(e){}}
  level(){const a=this.an;a.getFloatTimeDomainData(this.t);let r=0;for(let i=0;i<this.t.length;i++)r+=this.t[i]*this.t[i];r=Math.sqrt(r/this.t.length);
    a.getFloatFrequencyData(this.f);const bin=this.ctx.sampleRate/1024,i0=Math.max(1,Math.floor(250/bin)),i1=Math.min(511,Math.floor(6000/bin));let lg=0,ar=0,n=0;
    for(let i=i0;i<i1;i++){const p=Math.pow(10,this.f[i]/10)+1e-12;lg+=Math.log(p);ar+=p;n++}
    const flat=n?Math.exp(lg/n)/(ar/n):0,b=(r>.03&&flat>.1)?Math.min(1,(r-.03)*9+flat*.6):0;
    this.lv+=(b-this.lv)*(b>this.lv?.45:.1);return this.lv}
  close(){try{this.src.disconnect()}catch(e){}}}

/* ---------- ของใช้ร่วม ---------- */
export const heartPath=(()=>{const p=new Path2D('M0 .32C-.18-.05-.62-.12-.62-.48-.62-.78-.3-.92 0-.62.3-.92.62-.78.62-.48.62-.12.18-.05 0 .32Z');return p})();
export function saveBlob(blob,name){
  const f=new File([blob],name,{type:blob.type});
  if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).then(()=>true,e=>{if(e&&e.name==='AbortError')return false;dl();return true});
  dl();return Promise.resolve(true);
  function dl(){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}}
function mixW(hex,k){const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=v=>Math.round(v+(255-v)*k);return `rgb(${f(r)},${f(g)},${f(b)})`}
function cover(g,v,W,H){const vw=v.videoWidth||v.width,vh=v.videoHeight||v.height;if(!vw)return;const s=Math.max(W/vw,H/vh);g.drawImage(v,(W-vw*s)/2,(H-vh*s)/2,vw*s,vh*s)}
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function fogTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,0,w,h);
  for(let i=0;i<w*h/90;i++){const x=Math.random()*w,y=Math.random()*h,r=Math.random()<.92?Math.random()*1.3+.3:Math.random()*3.2+1.4,a=.25+Math.random()*.45;
    const gr=g.createRadialGradient(x-r*.3,y-r*.35,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.7,`rgba(255,255,255,${a*.35})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  return c}
function sprite(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.25,mixW(col,.35));gr.addColorStop(.6,col+'55');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,64,64);return c}

/* ---------- เครื่องยนต์: วาดกล้อง + ฝ้า + หมึก + หัวใจ + ท่ามือ ---------- */
export class Engine{
  constructor(cv,opt={}){this.cv=cv;this.g=cv.getContext('2d');this.mode='air';this.brush='neon';this.color=COLORS[1];this.on=opt.onEvent||(()=>{});
    this.parts=[];this.hearts=[];this.drips=[];this.lab='none';this.cand='none';this.cc=0;this.wave=[];this.cd={heart:0,erase:0};this.hk=0;this.pen=null;this.tpen=null;this.sm=null;this.blowLv=0;this.fogBoost=0;this.fade=null;this.spr={};
    this.paletteHit=opt.paletteHit||null;this.size();
    const P=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*this.W,y:(e.clientY-r.top)/r.height*this.H}};
    cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);this.tpen=P(e);this.stroke(this.tpen,this.tpen,8)});
    cv.addEventListener('pointermove',e=>{if(!this.tpen)return;const p=P(e);this.stroke(this.tpen,p,8);this.tpen=p});
    const up=()=>{this.tpen=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
  size(){const w=innerWidth,h=innerHeight,L=1280;if(h>=w){this.H=L;this.W=Math.round(L*w/h/2)*2}else{this.W=L;this.H=Math.round(L*h/w/2)*2}
    const W=this.W,H=this.H;this.S=Math.min(W,H);const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
    this.cv.width=W;this.cv.height=H;this.ink=mk(W,H);this.ig=this.ink.getContext('2d');
    this.W2=W>>1;this.H2=H>>1;this.fm=mk(this.W2,this.H2);this.fmg=this.fm.getContext('2d');this.fl=mk(this.W2,this.H2);this.flg=this.fl.getContext('2d');
    this.tiny=mk(40,Math.round(40*H/W));this.tg=this.tiny.getContext('2d');this.mid=mk(120,Math.round(120*H/W));this.mg=this.mid.getContext('2d');
    this.tex=fogTex(this.W2,this.H2);this.fmg.fillStyle='#fff';this.fmg.fillRect(0,0,this.W2,this.H2)}
  async start(){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw Object.assign(new Error('nocam'),{code:'nocam'});
    const vc={facingMode:'user',width:{ideal:1280},height:{ideal:720}};let s;
    try{s=await navigator.mediaDevices.getUserMedia({video:vc,audio:{echoCancellation:true,noiseSuppression:true}})}
    catch(e){if(e&&e.name==='NotAllowedError')throw Object.assign(e,{code:'deny'});s=await navigator.mediaDevices.getUserMedia({video:vc}).catch(er=>{throw Object.assign(er,{code:er.name==='NotAllowedError'?'deny':'nocam'})})}
    this.stream=s;this.mic=s.getAudioTracks()[0]||null;
    const v=this.v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.srcObject=new MediaStream(s.getVideoTracks());await v.play().catch(()=>{});
    if(this.mic){try{this.blow=new Blow(new MediaStream([this.mic]))}catch(e){}}
    this.run=true;this.t0=performance.now();const loop=t=>{if(!this.run)return;this.tick(t);this.raf=requestAnimationFrame(loop)};this.raf=requestAnimationFrame(loop);
    loadHands().then(h=>{this.hl=h;this.on({type:'hands',ok:true})},e=>{this.on({type:'hands',ok:false,e})})}
  stop(){this.run=false;cancelAnimationFrame(this.raf);if(this.stream)this.stream.getTracks().forEach(t=>t.stop());if(this.blow)this.blow.close();this.stream=null}
  setMode(m){if(m===this.mode)return;this.mode=m;this.pen=null;if(m==='fog'){this.fmg.globalCompositeOperation='source-over';this.fmg.fillStyle='rgba(255,255,255,.5)';this.fmg.fillRect(0,0,this.W2,this.H2);this.fogBoost=1.2}}
  clear(){if(this.mode==='fog'){this.fogBoost=.7}else{const c=document.createElement('canvas');c.width=this.W;c.height=this.H;c.getContext('2d').drawImage(this.ink,0,0);this.fade={c,t:0};this.ig.clearRect(0,0,this.W,this.H)}this.on({type:'erase'})}
  heart(x,y){const now=performance.now();if(now<this.cd.heart)return;this.cd.heart=now+2200;x=x??this.W/2;y=y??this.H*.45;
    this.hearts.push({x,y,t:0,big:true});for(let i=0;i<30;i++){const a=Math.random()*Math.PI*2,sp=(.25+Math.random()*.75)*this.W*.9;this.hearts.push({x,y,t:0,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-this.W*.25,s:(.03+Math.random()*.05)*this.W,r:(Math.random()-.5)*.8,c:['#ff3d61','#ff9cc2','#ffffff','#ff6f91'][i%4],life:1.4+Math.random()*.8})}
    this.on({type:'heart'})}
  /* ---- ลากเส้น 1 ช่วง ---- */
  stroke(a,b,sp){if(this.mode==='fog'){this.wipe(a,b);return}
    const g=this.ig,W=this.S,col=this.color,len=D(a,b);
    if(this.brush==='neon'){g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.lineWidth=W*.016;g.shadowColor=col;g.shadowBlur=W*.03;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x+.01,b.y);g.stroke();
      g.strokeStyle=mixW(col,.7);g.lineWidth=W*.006;g.shadowBlur=W*.01;g.stroke();g.restore()}
    else if(this.brush==='glow'){const s=this.spr[col]||(this.spr[col]=sprite(col)),r=W*Math.max(.02,.045-len/W*.5),n=Math.max(1,Math.ceil(len/(r*.25)));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.32;
      for(let i=0;i<=n;i++){const k=i/n,x=a.x+(b.x-a.x)*k,y=a.y+(b.y-a.y)*k;g.drawImage(s,x-r,y-r,r*2,r*2)}g.restore()}
    else{g.save();g.fillStyle=col;const R=W*.032,n=Math.max(12,Math.ceil(len*1.2));for(let i=0;i<n;i++){const k=Math.random(),x=a.x+(b.x-a.x)*k,y=a.y+(b.y-a.y)*k,an=Math.random()*7,rr=R*Math.pow(Math.random(),1.6);g.globalAlpha=.35+Math.random()*.6;g.beginPath();g.arc(x+Math.cos(an)*rr,y+Math.sin(an)*rr,.6+Math.random()*1.8*(1-rr/R),0,7);g.fill()}g.restore()}
    if(Math.random()<.6)this.parts.push({x:b.x,y:b.y,vx:(Math.random()-.5)*60,vy:(Math.random()-.5)*60-20,t:0,life:.5+Math.random()*.5,c:col})}
  wipe(a,b){const g=this.fmg,k=.5;g.save();g.globalCompositeOperation='destination-out';g.lineCap=g.lineJoin='round';
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=this.S*.042*k;g.beginPath();g.moveTo(a.x*k,a.y*k);g.lineTo(b.x*k+.01,b.y*k);g.stroke();
    g.strokeStyle='#000';g.lineWidth=this.S*.028*k;g.stroke();g.restore();
    if(this.drips.length<40&&Math.random()<.08)this.drips.push({x:b.x*k+(Math.random()-.5)*this.S*.012*k,y:b.y*k+this.S*.012*k,v:6+Math.random()*14,left:20+Math.random()*90,r:.8+Math.random()*1.2})}
  /* ---- จับมือ ---- */
  map(p){const v=this.v,vw=v.videoWidth,vh=v.videoHeight,s=Math.max(this.W/vw,this.H/vh);return {x:this.W-(p.x*vw*s+(this.W-vw*s)/2),y:p.y*vh*s+(this.H-vh*s)/2}}
  hands(r){const now=performance.now(),L=(r&&r.landmarks)||[],P=L.map(l=>l.map(p=>this.map(p)));
    const cls=h=>{const w=h[0],e=(t,p)=>D(h[t],w)>D(h[p],w)*1.12,i=e(8,6),m=e(12,10),rg=e(16,14),pk=e(20,18);
      if(i&&!m&&!rg&&!pk)return 'point';if(i&&m&&rg&&pk)return 'open';if(!i&&!m&&!rg&&!pk)return 'fist';return 'other'};
    const labs=P.map(cls);this.nh=P.length;
    // หัวใจ 2 มือ: ปลายนิ้วชี้ชนกันด้านบน ปลายนิ้วโป้งชนกันด้านล่าง
    let heart=false;if(P.length===2){const a=P[0][8],b=P[1][8],c=P[0][4],d=P[1][4],W=this.W,top=(a.y+b.y)/2,bot=(c.y+d.y)/2;heart=D(a,b)<W*.14&&D(c,d)<W*.14&&bot-top>this.H*.04}
    if(heart){this.hk++;if(this.hk===3){const P4=[P[0][8],P[1][8],P[0][4],P[1][4]];this.heart(P4.reduce((s,p)=>s+p.x,0)/4,P4.reduce((s,p)=>s+p.y,0)/4)}}else this.hk=0;
    const pi=labs.indexOf('point'),oi=labs.indexOf('open');let lab=this.hk?'heart':pi>=0?'point':oi>=0?'open':labs.length?labs[0]:'none';
    if(lab===this.cand)this.cc++;else{this.cand=lab;this.cc=1}
    if(this.cc>=2&&lab!==this.lab){this.lab=lab;if(lab!=='point'){this.pen=null;this.sm=null}if(lab!=='open')this.wave=[];this.on({type:'gesture',lab})}
    this.tip=null;
    if(this.lab==='point'&&pi>=0){const t=P[pi][8];this.sm=this.sm?{x:this.sm.x+(t.x-this.sm.x)*.55,y:this.sm.y+(t.y-this.sm.y)*.55}:{x:t.x,y:t.y};this.tip=this.sm;
      const c=this.mode==='air'&&this.paletteHit?this.paletteHit(this.sm.x/this.W,this.sm.y/this.H):null;
      if(c){this.pen=null;if(c!==this.color){this.hc=(this.hc||0)+1;if(this.hc>=4){this.color=c;this.hc=0;this.on({type:'color',c})}}}
      else{this.hc=0;if(this.pen){if(D(this.pen,this.sm)>1.5){this.stroke(this.pen,this.sm,D(this.pen,this.sm));this.pen={...this.sm}}}else this.pen={...this.sm}}}
    if(this.lab==='open'&&oi>=0){const x=P[oi][9].x;this.wave.push({x,t:now});while(this.wave.length&&now-this.wave[0].t>1300)this.wave.shift();
      let n=0,dir=0,ext=this.wave[0]?this.wave[0].x:x;for(const w of this.wave){const d=w.x-ext;if(dir>=0&&d<-this.W*.05){if(dir>0)n++;dir=-1;ext=w.x}else if(dir<=0&&d>this.W*.05){if(dir<0)n++;dir=1;ext=w.x}else if((dir>0&&w.x>ext)||(dir<0&&w.x<ext)||!dir)ext=dir?w.x:ext}
      this.waveN=n;if(n>=2&&now>this.cd.erase){this.cd.erase=now+1500;this.wave=[];this.clear()}}else this.waveN=0}
  /* ---- วาดทุกเฟรม ---- */
  tick(t){const g=this.g,W=this.W,H=this.H,v=this.v,dt=Math.min(.05,(t-(this.lt||t))/1000);this.lt=t;
    /* จับมือ: เครื่องช้าจะเว้นเฟรมเอง ไม่ให้ภาพกระตุก */
    if(this.hl&&v.readyState>=2&&v.currentTime!==this.lvt&&t>=(this.nextDet||0)){this.lvt=v.currentTime;const a=performance.now();try{this.hands(this.hl.detectForVideo(v,t))}catch(e){}const dd=performance.now()-a;this.detAvg=this.detAvg==null?dd:this.detAvg*.8+dd*.2;this.nextDet=t+Math.max(0,this.detAvg*1.6-16)}
    if(this.blow)this.blowLv=this.blow.level();
    g.save();g.translate(W,0);g.scale(-1,1);cover(g,v,W,H);g.restore();
    /* หมึกอยู่ใต้ฝ้า: สลับไปกระจกฝ้าแล้วเช็ดฝ้า จะเห็นที่เขียนไว้ */
    if(this.fade){this.fade.t+=dt;const k=1-this.fade.t/.5;if(k<=0)this.fade=null;else{g.save();g.globalAlpha=k;g.drawImage(this.fade.c,0,0);g.restore()}}g.drawImage(this.ink,0,0);
    if(this.mode==='fog')this.fog(dt);
    // ประกายตามปลายนิ้ว
    if(this.parts.length){g.save();g.globalCompositeOperation='lighter';this.parts=this.parts.filter(p=>{p.t+=dt;if(p.t>p.life)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;const k=1-p.t/p.life,r=W*.008*k;g.globalAlpha=k;g.fillStyle=mixW(p.c,.6);g.beginPath();g.moveTo(p.x,p.y-r*2.4);g.lineTo(p.x+r*.5,p.y-r*.5);g.lineTo(p.x+r*2.4,p.y);g.lineTo(p.x+r*.5,p.y+r*.5);g.lineTo(p.x,p.y+r*2.4);g.lineTo(p.x-r*.5,p.y+r*.5);g.lineTo(p.x-r*2.4,p.y);g.lineTo(p.x-r*.5,p.y-r*.5);g.fill();return true});g.restore()}
    // หัวใจระเบิด
    if(this.hearts.length){this.hearts=this.hearts.filter(h=>{h.t+=dt;g.save();
      if(h.big){const k=h.t/1.1;if(k>=1){g.restore();return false}const s=W*(.18+.32*Math.sin(Math.min(1,k*1.6)*Math.PI/2))*(1+.06*Math.sin(h.t*18));g.translate(h.x,h.y);g.scale(s,s);g.globalAlpha=k<.7?1:(1-k)/.3;g.shadowColor='#ff3d61';g.shadowBlur=W*.06;g.fillStyle='#ff3d61';g.fill(heartPath);g.restore();return true}
      if(h.t>h.life){g.restore();return false}h.vy+=W*.5*dt;h.vx*=.985;h.x+=h.vx*dt;h.y+=h.vy*dt;h.r+=dt*1.2;const k=h.t/h.life;g.translate(h.x,h.y);g.rotate(h.r);g.scale(h.s*(k<.15?k/.15:1),h.s*(k<.15?k/.15:1));g.globalAlpha=k>.7?(1-k)/.3:1;g.fillStyle=h.c;g.fill(heartPath);g.restore();return true})}
    // จุดปลายนิ้ว (โหมดวาด)
    if(this.mode==='air'&&this.tip){g.save();g.globalCompositeOperation='lighter';const r=W*.012;const gr=g.createRadialGradient(this.tip.x,this.tip.y,0,this.tip.x,this.tip.y,r*3);gr.addColorStop(0,'#fff');gr.addColorStop(.3,this.color);gr.addColorStop(1,this.color+'00');g.fillStyle=gr;g.beginPath();g.arc(this.tip.x,this.tip.y,r*3,0,7);g.fill();g.restore()}
    if(this.onFrame)this.onFrame(dt)}
  fog(dt){const g=this.g,fm=this.fmg,fl=this.flg,W2=this.W2,H2=this.H2;
    this.fogBoost=Math.max(0,this.fogBoost-dt);
    const rate=Math.min(.5,(.0007+this.blowLv*.045+(this.fogBoost>0?.06:0))*dt*60);
    fm.globalCompositeOperation='source-over';fm.fillStyle=`rgba(255,255,255,${rate})`;fm.fillRect(0,0,W2,H2);
    // หยดน้ำไหลลงตามรอยนิ้ว
    if(this.drips.length){fm.save();fm.globalCompositeOperation='destination-out';fm.fillStyle='#000';this.drips=this.drips.filter(d=>{const s=d.v*dt;d.y+=s;d.left-=s;d.v*=.995;fm.beginPath();fm.arc(d.x,d.y,d.r,0,7);fm.fill();return d.left>0&&d.y<H2});fm.restore()}
    // ภาพฝ้า = กล้องเบลอ + ไอขาว + หยดน้ำ แล้วตัดด้วยหน้ากากฝ้า
    const tg=this.tg,tw=this.tiny.width,th=this.tiny.height;tg.save();tg.translate(tw,0);tg.scale(-1,1);cover(tg,this.v,tw,th);tg.restore();
    this.mg.drawImage(this.tiny,0,0,this.mid.width,this.mid.height);
    fl.globalCompositeOperation='source-over';fl.globalAlpha=1;fl.drawImage(this.mid,0,0,W2,H2);fl.fillStyle='rgba(226,233,238,.46)';fl.fillRect(0,0,W2,H2);fl.globalAlpha=.6;fl.drawImage(this.tex,0,0);fl.globalAlpha=1;
    fl.globalCompositeOperation='destination-in';fl.drawImage(this.fm,0,0);fl.globalCompositeOperation='source-over';
    g.drawImage(this.fl,0,0,this.W,this.H);
    if(this.drips.length){g.save();g.fillStyle='rgba(255,255,255,.75)';for(const d of this.drips){g.beginPath();g.arc(d.x*2,d.y*2+2,d.r*1.6,0,7);g.fill()}g.restore()}}
  /* ---- อัดคลิป ---- */
  record(maxSec,onTick){return new Promise((res,rej)=>{
    if(!window.MediaRecorder||!this.cv.captureStream){rej(Object.assign(new Error('norec'),{code:'norec'}));return}
    const vs=this.cv.captureStream(30),tr=[...vs.getVideoTracks()];if(this.mic)tr.push(this.mic);const ms=new MediaStream(tr);
    const T=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
    const mime=T.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
    let rec;try{rec=new MediaRecorder(ms,mime?{mimeType:mime,videoBitsPerSecond:3e6,audioBitsPerSecond:128e3}:{})}catch(e){rej(e);return}
    const ch=[],t0=performance.now();let snap=null,done=false;
    rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
    rec.onstop=()=>{clearInterval(iv);vs.getVideoTracks().forEach(t=>t.stop());const type=(rec.mimeType||mime||'video/webm').split(';')[0];
      const blob=new Blob(ch,{type});const fin=s=>res({blob,type,snap:s,dur:(performance.now()-t0)/1000,mode:this.mode});snap?snap.then(fin):fin(null)};
    const stop=()=>{if(done)return;done=true;snap=new Promise(r=>this.cv.toBlob(b=>r(b),'image/jpeg',.9));setTimeout(()=>{try{rec.stop()}catch(e){}},60)};
    this.stopRec=stop;rec.start(1000);
    const iv=setInterval(()=>{const s=(performance.now()-t0)/1000;onTick&&onTick(s);if(s>=maxSec)stop()},200)})}
}

/* ---------- หน้าตาห้องกระจก ---------- */
const CSS=`
.ms{position:fixed;inset:0;z-index:900;background:#050506;color:#f5efe6;font:500 15px/1.5 "IBM Plex Sans Thai",system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .4s cubic-bezier(.22,1,.36,1);overscroll-behavior:none;touch-action:none}
.ms.on{opacity:1}
.ms [hidden]{display:none!important}
.ms *{box-sizing:border-box}
.ms-cv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;touch-action:none}
.ms-g{background:rgba(16,15,18,.5);border:1px solid rgba(245,239,230,.16);-webkit-backdrop-filter:blur(16px) saturate(150%);backdrop-filter:blur(16px) saturate(150%);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 28px rgba(0,0,0,.35)}
.ms button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.ms-top{position:absolute;left:0;right:0;top:0;padding:calc(10px + env(safe-area-inset-top)) 12px 0;display:flex;align-items:center;gap:10px;z-index:3}
.ms-x{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:0;transition:transform .15s cubic-bezier(.22,1,.36,1)}.ms-x:active{transform:scale(.92)}
.ms-x svg,.ms-ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ms-mode{position:relative;display:flex;padding:4px;border-radius:999px;margin:0 auto}
.ms-mode .pl{position:absolute;top:4px;bottom:4px;left:4px;border-radius:999px;background:rgba(245,239,230,.92);transition:transform .45s cubic-bezier(.22,1,.36,1),width .45s cubic-bezier(.22,1,.36,1)}
.ms-mode button{position:relative;border:0;background:none;height:36px;padding:0 14px;border-radius:999px;font-weight:600;font-size:14px;color:rgba(245,239,230,.75);transition:color .3s}
.ms-mode button[aria-pressed=true]{color:#141216}
.ms-time{flex:none;display:flex;align-items:center;gap:7px;height:44px;padding:0 14px;border-radius:999px;font:600 15px/1 "IBM Plex Mono",ui-monospace,monospace}
.ms-time i{width:9px;height:9px;border-radius:50%;background:#ff3d4f;box-shadow:0 0 12px #ff3d4f;animation:msb 1s steps(2) infinite}@keyframes msb{50%{opacity:.25}}
.ms-time small{opacity:.55;font-size:13px}
.ms-st{position:absolute;left:50%;top:calc(66px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100% - 24px);padding:7px 14px;border-radius:999px;font-size:13.5px;z-index:3;white-space:nowrap;transition:opacity .3s}
.ms-st i{flex:none;width:8px;height:8px;border-radius:50%;background:#e6c27a}.ms-st.ok i{background:#7dffb4;box-shadow:0 0 10px #7dffb4}.ms-st.bad i{background:#ff6b6b}
.ms-st span{overflow:hidden;text-overflow:ellipsis}
.ms-pal,.ms-br{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:9px;padding:10px 8px;border-radius:999px;z-index:3;transition:opacity .35s,transform .45s cubic-bezier(.22,1,.36,1)}
.ms-pal{right:10px}.ms-br{left:10px}
.ms[data-mode=fog] .ms-pal{opacity:0;pointer-events:none;transform:translate(20px,-50%)}.ms[data-mode=fog] .ms-br{opacity:0;pointer-events:none;transform:translate(-20px,-50%)}
.ms-pal button{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.85);padding:0;box-shadow:0 2px 8px rgba(0,0,0,.4);transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s}
.ms-pal button[aria-pressed=true]{transform:scale(1.28);box-shadow:0 0 0 3px rgba(255,255,255,.35),0 0 16px currentColor}
.ms-br button{width:42px;height:42px;border-radius:50%;border:0;background:none;display:grid;place-items:center;color:rgba(245,239,230,.6);transition:color .2s,background .2s,transform .15s}
.ms-br button[aria-pressed=true]{color:#141216;background:rgba(245,239,230,.92)}.ms-br button:active{transform:scale(.92)}
.ms-br svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.ms-bot{position:absolute;left:0;right:0;bottom:0;padding:0 18px calc(18px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;z-index:3}
.ms-sb{width:76px;height:48px;border-radius:999px;border:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:12px;transition:transform .15s,opacity .3s}.ms-sb:active{transform:scale(.94)}
.ms-rec{position:relative;width:82px;height:82px;border-radius:50%;border:0;background:none;padding:0;transition:transform .15s}.ms-rec:active{transform:scale(.94)}
.ms-rec svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.ms-rec circle{fill:none;stroke-width:4}.ms-rec .bg{stroke:rgba(255,255,255,.85)}.ms-rec .pr{stroke:#ff3d4f;stroke-linecap:round;stroke-dasharray:239;stroke-dashoffset:239}
.ms-rec i{position:absolute;inset:11px;border-radius:50%;background:#ff3d4f;transition:inset .3s cubic-bezier(.22,1,.36,1),border-radius .3s cubic-bezier(.22,1,.36,1);box-shadow:0 0 24px rgba(255,61,79,.5)}
.ms.rec .ms-rec i{inset:27px;border-radius:7px}
.ms.rec .ms-mode{opacity:.35}.ms.rec .ms-help,.ms.rec .ms-x{opacity:0;pointer-events:none}
.ms-cd{position:absolute;inset:0;display:grid;place-items:center;font:400 min(38vw,220px)/1 "DM Serif Display",Georgia,serif;color:#fff;text-shadow:0 0 40px rgba(0,0,0,.5);pointer-events:none;z-index:4;opacity:0}
.ms-cd.go{animation:mscd .9s cubic-bezier(.22,1,.36,1)}@keyframes mscd{0%{opacity:0;transform:scale(1.5)}20%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(.85)}}
.ms-tt{position:absolute;left:50%;bottom:calc(122px + env(safe-area-inset-bottom));transform:translate(-50%,12px);padding:9px 18px;border-radius:999px;font-weight:600;opacity:0;transition:opacity .3s,transform .4s cubic-bezier(.22,1,.36,1);pointer-events:none;z-index:4;white-space:nowrap}
.ms-tt.on{opacity:1;transform:translate(-50%,0)}
.ms-hp{position:absolute;left:12px;right:12px;bottom:calc(116px + env(safe-area-inset-bottom));max-width:420px;margin:0 auto;border-radius:24px;padding:16px 16px 8px;z-index:5;opacity:0;transform:translateY(14px) scale(.98);transform-origin:50% 100%;pointer-events:none;transition:opacity .3s,transform .45s cubic-bezier(.22,1,.36,1)}
.ms-hp.on{opacity:1;transform:none;pointer-events:auto}
.ms-hp h3{margin:0 0 8px;font:600 16px/1.4 inherit}
.ms-hp ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.ms-hp li{display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:center;padding:6px 0;border-top:1px solid rgba(245,239,230,.1)}.ms-hp li:first-child{border:0}
.ms-hp li svg{width:40px;height:40px;fill:none;stroke:#f5efe6;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.ms-hp b{display:block;font-size:14px}.ms-hp small{display:block;font-size:12.5px;color:rgba(245,239,230,.62);line-height:1.4}
.ms-rv{position:absolute;inset:0;z-index:6;background:#050506;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .35s}
.ms-rv.on{opacity:1;pointer-events:auto}
.ms-rv video{flex:1;min-height:0;width:100%;object-fit:contain;background:#000}
.ms-rv .row{display:flex;gap:10px;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}
.ms-rv .row button{flex:1;height:54px;border-radius:999px;border:1px solid rgba(245,239,230,.22);background:rgba(245,239,230,.08);font-weight:600;font-size:16px;transition:transform .15s}.ms-rv .row button:active{transform:scale(.96)}
.ms-rv .row .pri{background:#f5efe6;color:#141216;border-color:transparent}
.ms-rv .cap{padding:10px 16px 0;font-size:13.5px;color:rgba(245,239,230,.7);text-align:center}
.ms-er{position:absolute;inset:0;z-index:7;display:none;place-items:center;padding:24px;text-align:center;background:#0b0a0c}
.ms-er.on{display:grid}.ms-er .bx{max-width:360px}.ms-er h3{font:600 20px/1.4 inherit;margin:0 0 8px}.ms-er p{margin:0 0 16px;color:rgba(245,239,230,.72)}
.ms-er button{display:block;width:100%;height:50px;margin-top:10px;border-radius:999px;border:1px solid rgba(245,239,230,.22);background:rgba(245,239,230,.08);font-weight:600}
.ms-er .pri{background:#f5efe6;color:#141216}
@media (prefers-reduced-motion:reduce){.ms *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
const IC={
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  neon:'<svg viewBox="0 0 24 24"><path d="M4 20l3.2-.8L19 7.4a2 2 0 0 0-2.8-2.8L4.4 16.4z"/><path d="M14.5 6.3l2.8 2.8"/><path d="M3 12c1.5-.6 2.4-1.8 2.8-3.4M20.5 15.5c-.4 1.6-1.5 2.7-3.1 3.2"/></svg>',
  glow:'<svg viewBox="0 0 24 24"><path d="M14.5 3.5l6 6-8.2 8.2a3 3 0 0 1-2.1.9H6.5"/><path d="M6.5 18.6c-1.6 0-3-1.3-3-3 0-1.6 3-5.6 3-5.6s3 4 3 5.6"/><path d="M12.3 5.7l6 6"/></svg>',
  spray:'<svg viewBox="0 0 24 24"><rect x="5" y="9" width="8" height="12" rx="1.6"/><path d="M7 9V6.5h4V9M9 6.5V4.5h3"/><path d="M16 5h.01M18.5 3.5h.01M18.5 6.5h.01M21 5h.01M16.5 8.5h.01"/></svg>',
  trash:'<svg viewBox="0 0 24 24" class="ms-ic"><path d="M4 7h16M9 7V4.8h6V7M6.5 7l.8 12.2a1.8 1.8 0 0 0 1.8 1.6h5.8a1.8 1.8 0 0 0 1.8-1.6L17.5 7"/></svg>',
  hand:'<svg viewBox="0 0 24 24" class="ms-ic"><path d="M8.5 12V5.5a1.5 1.5 0 0 1 3 0V11M11.5 10V4a1.5 1.5 0 0 1 3 0v7M14.5 10.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6.5 7-2.7 0-4.3-1.3-5.7-3.6L3.6 14a1.4 1.4 0 0 1 2.3-1.6l2.6 2.6"/></svg>'};
const G={
  point:'<svg viewBox="0 0 40 40"><path d="M16 22V7.5a2.2 2.2 0 0 1 4.4 0V19"/><path d="M20.4 18.5l7.4 1.6c1.5.3 2.4 1.6 2.2 3.1l-.8 6.2c-.4 3.2-3 5.6-6.3 5.6h-4.3c-2.1 0-4-1-5.2-2.7L9.2 26a2 2 0 0 1 3-2.6l3.8 3"/><path d="M24 7l2-2M26 11h3M12 7l-2-2" opacity=".55"/></svg>',
  fist:'<svg viewBox="0 0 40 40"><path d="M11 18.5c0-2 1.4-3.5 3.3-3.5h11.4c2 0 3.3 1.5 3.3 3.5v6.5c0 5.5-3.8 10-9 10s-9-4.5-9-10z"/><path d="M15 15v4M19 15v4M23 15v4M11.5 22.5c2.5-1 5.8-.4 7 2"/></svg>',
  pal:'<svg viewBox="0 0 40 40"><path d="M13 24V11a2 2 0 0 1 4 0v10.5"/><path d="M17 21l6 1.4c1.3.3 2.1 1.5 1.9 2.8l-.6 4.6c-.4 2.8-2.7 4.9-5.6 4.9h-3.4c-1.9 0-3.6-.9-4.6-2.4L7.6 27.6a1.8 1.8 0 0 1 2.7-2.3l2.7 2.4"/><circle cx="32" cy="8" r="2.6"/><circle cx="32" cy="16" r="2.6"/><circle cx="32" cy="24" r="2.6"/></svg>',
  wave:'<svg viewBox="0 0 40 40"><path d="M14.5 22V9.5a1.8 1.8 0 0 1 3.6 0V20M18.1 19V7.5a1.8 1.8 0 0 1 3.6 0V20M21.7 19.5V9a1.8 1.8 0 0 1 3.6 0v11M25.3 20v-6a1.8 1.8 0 0 1 3.6 0v9c0 6-3.6 10-8.6 10-3.4 0-5.6-1.7-7.3-4.6l-3.3-5.6a1.7 1.7 0 0 1 2.8-1.9l2.6 3"/><path d="M5 10c-1.2 1.8-1.2 4.2 0 6M34.5 7c1.2 1.8 1.2 4.2 0 6" opacity=".6"/></svg>',
  heart:'<svg viewBox="0 0 40 40"><path d="M20 33C12 27.5 5 22 5 14.8 5 10.4 8.3 7 12.4 7c3.1 0 5.9 2 7.6 4.8C21.7 9 24.5 7 27.6 7 31.7 7 35 10.4 35 14.8 35 22 28 27.5 20 33z"/><path d="M13 13.5c-1.5.6-2.5 2-2.5 3.6" opacity=".6"/></svg>',
  blow:'<svg viewBox="0 0 40 40"><circle cx="13" cy="20" r="8.5"/><path d="M13 22.5a1.8 1.8 0 1 0 0-.01M10 16.8h.01M16 16.8h.01"/><path d="M24 15c3-1 6 0 8 2M24 20.5h10M24 26c3 1 6 0 8-2" opacity=".7"/></svg>'};
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let cssOn=false;
/* openStudio({maxSec,title,useLabel,hint}) → Promise<{blob,type,snap,dur,mode}|null> (null = ปิดเอง) */
export function openStudio(o={}){
  const max=o.maxSec||60;
  if(!cssOn){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);cssOn=true}
  const R=document.createElement('div');R.className='ms';R.dataset.mode='air';R.setAttribute('role','dialog');R.setAttribute('aria-label',o.title||'ห้องกระจก');
  R.innerHTML=`<canvas class="ms-cv"></canvas>
  <div class="ms-top"><button type="button" class="ms-x ms-g" aria-label="ปิด">${IC.x}</button>
    <div class="ms-mode ms-g"><span class="pl"></span><button type="button" data-m="air" aria-pressed="true">วาดกลางอากาศ</button><button type="button" data-m="fog" aria-pressed="false">กระจกฝ้า</button></div>
    <div class="ms-time ms-g" hidden><i></i><b>0:00</b><small>/ ${fmt(max)}</small></div></div>
  <div class="ms-st ms-g"><i></i><span>กำลังเปิดกล้อง…</span></div>
  <div class="ms-pal ms-g" aria-label="สีปากกา">${COLORS.map((c,i)=>`<button type="button" data-c="${c}" aria-label="สี ${i+1}" aria-pressed="${c===COLORS[1]}" style="background:${c};color:${c}"></button>`).join('')}</div>
  <div class="ms-br ms-g" aria-label="แบบเส้น">${BRUSHES.map(b=>`<button type="button" data-b="${b.k}" aria-label="${b.n}" aria-pressed="${b.k==='neon'}">${IC[b.k]}</button>`).join('')}</div>
  <div class="ms-bot"><button type="button" class="ms-sb ms-g ms-clr">${IC.trash}<span>ล้าง</span></button>
    <button type="button" class="ms-rec" aria-label="เริ่มอัด"><svg viewBox="0 0 82 82"><circle class="bg" cx="41" cy="41" r="38"/><circle class="pr" cx="41" cy="41" r="38"/></svg><i></i></button>
    <button type="button" class="ms-sb ms-g ms-help" aria-expanded="false">${IC.hand}<span>ท่ามือ</span></button></div>
  <div class="ms-hp ms-g"><h3>ยกมือขึ้นมาในกล้อง แล้วใช้ท่าพวกนี้</h3><ul>
    <li>${G.point}<div><b>ชี้นิ้วชี้ = เขียน</b><small>งอนิ้วอื่นไว้ แล้วลากนิ้วชี้กลางอากาศ</small></div></li>
    <li>${G.fist}<div><b>กำมือ = หยุดเขียน</b><small>ย้ายมือไปที่ใหม่ แล้วชี้นิ้วเขียนต่อ</small></div></li>
    <li>${G.pal}<div><b>ชี้ที่แถบสี = เปลี่ยนสี</b><small>เลื่อนนิ้วไปแตะวงกลมสีทางขวา (โหมดวาด)</small></div></li>
    <li>${G.wave}<div><b>กางมือโบกไปมา = ลบ</b><small>โบกซ้าย-ขวา 2–3 ครั้ง</small></div></li>
    <li>${G.heart}<div><b>2 มือทำหัวใจ = หัวใจระเบิด</b><small>ปลายนิ้วชี้ชนกันข้างบน นิ้วโป้งชนกันข้างล่าง</small></div></li>
    <li>${G.blow}<div><b>เป่าที่ไมค์ = ฝ้าหนาขึ้น</b><small>โหมดกระจกฝ้า แล้วใช้นิ้วเช็ดฝ้าเป็นตัวหนังสือ</small></div></li></ul>
    <p style="margin:8px 0 6px;font-size:12.5px;color:rgba(245,239,230,.6)">ถ้ากล้องจับมือไม่ได้ ใช้นิ้วลากบนจอแทนได้</p></div>
  <div class="ms-cd"></div><div class="ms-tt ms-g"></div>
  <div class="ms-rv"><p class="cap">ดูคลิปก่อน ถ้าชอบแล้วกด "${o.useLabel||'ใช้คลิปนี้'}"</p><video playsinline controls></video><div class="row"><button type="button" class="again">อัดใหม่</button><button type="button" class="pri use">${o.useLabel||'ใช้คลิปนี้'}</button></div></div>
  <div class="ms-er"><div class="bx"><h3>เปิดกล้องไม่ได้</h3><p class="msg"></p><button type="button" class="pri retry">ลองอีกครั้ง</button><button type="button" class="copy">คัดลอกลิงก์หน้านี้</button><button type="button" class="close">ปิด</button></div></div>`;
  document.body.appendChild(R);const html=document.documentElement,ov=html.style.overflow;html.style.overflow='hidden';requestAnimationFrame(()=>R.classList.add('on'));
  const $=s=>R.querySelector(s),$$=s=>[...R.querySelectorAll(s)];
  const st=(t,c)=>{const e=$('.ms-st');e.className='ms-st ms-g'+(c?' '+c:'');e.querySelector('span').textContent=t};
  let tt;const toast=t=>{const e=$('.ms-tt');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1400)};
  const pal=$$('.ms-pal button');
  const E=new Engine($('.ms-cv'),{paletteHit:(nx,ny)=>{const x=nx*innerWidth,y=ny*innerHeight;for(const b of pal){const r=b.getBoundingClientRect();if(x>r.left-12&&x<r.right+12&&y>r.top-6&&y<r.bottom+6)return b.dataset.c}return null},
    onEvent:ev=>{if(ev.type==='hands'){if(ev.ok){handsOK=true;showSt()}else st('จับมือไม่ได้ในเครื่องนี้ ใช้นิ้วลากบนจอแทนได้','bad')}
      else if(ev.type==='gesture')showSt();else if(ev.type==='color')setC(ev.c);else if(ev.type==='erase')toast(E.mode==='fog'?'ฝ้ากลับมาแล้ว':'ลบแล้ว');else if(ev.type==='heart')toast('หัวใจ!')}});
  let handsOK=false,recOn=false,res=null,closed=false;
  if(/[?&]qa=1/.test(location.search))window.__msE=E;
  const LAB={point:'กำลังเขียน',fist:'หยุดเขียน',open:'โบกมือเพื่อลบ',heart:'หัวใจ!',other:'ชี้นิ้วชี้เพื่อเขียน',none:'ยกมือขึ้นมาในกล้อง'};
  function showSt(){if(!handsOK)return;const l=E.lab||'none';st(E.mode==='fog'&&l==='point'?'กำลังเช็ดฝ้า':LAB[l]||LAB.other,l==='none'?'':'ok')}
  E.onFrame=()=>{if(E.mode==='fog'&&E.blowLv>.25)st('ฝ้ากำลังหนาขึ้น','ok')};
  function setC(c){E.color=c;pal.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===c)))}
  pal.forEach(b=>b.addEventListener('click',()=>setC(b.dataset.c)));
  $$('.ms-br button').forEach(b=>b.addEventListener('click',()=>{E.brush=b.dataset.b;$$('.ms-br button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));toast(BRUSHES.find(x=>x.k===b.dataset.b).n)}));
  const mb=$$('.ms-mode button'),pl=$('.ms-mode .pl');
  function pill(){const b=mb.find(x=>x.getAttribute('aria-pressed')==='true');pl.style.width=b.offsetWidth+'px';pl.style.transform=`translateX(${b.offsetLeft-4}px)`}
  mb.forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.m;E.setMode(m);R.dataset.mode=m;mb.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pill();toast(m==='fog'?'ใช้นิ้วเช็ดฝ้า · เป่าให้ฝ้าหนาขึ้น':'ชี้นิ้วชี้เขียนกลางอากาศ');showSt()}));
  requestAnimationFrame(pill);addEventListener('resize',pill);
  $('.ms-clr').addEventListener('click',()=>E.clear());
  const hp=$('.ms-hp'),hb=$('.ms-help');hb.addEventListener('click',()=>{const on=!hp.classList.contains('on');hp.classList.toggle('on',on);hb.setAttribute('aria-expanded',String(on))});
  $('.ms-cv').addEventListener('pointerdown',()=>{hp.classList.remove('on');hb.setAttribute('aria-expanded','false')});
  let done;const P=new Promise(r=>{done=r});
  function close(v){if(closed)return;closed=true;E.stop();removeEventListener('resize',pill);R.classList.remove('on');setTimeout(()=>R.remove(),400);html.style.overflow=ov;done(v)}
  $('.ms-x').addEventListener('click',()=>{if(recOn)return;close(null)});
  const cd=$('.ms-cd');const count=n=>new Promise(r=>{let i=n;const s=()=>{if(closed){r();return}if(!i){r();return}cd.textContent=i;cd.classList.remove('go');void cd.offsetWidth;cd.classList.add('go');i--;setTimeout(s,900)};s()});
  const pr=$('.ms-rec .pr'),tm=$('.ms-time');
  $('.ms-rec').addEventListener('click',async()=>{if(!E.run)return;if(recOn){E.stopRec&&E.stopRec();return}
    recOn=true;hp.classList.remove('on');$('.ms-rec').setAttribute('aria-label','หยุดอัด');await count(3);if(closed)return;
    R.classList.add('rec');tm.hidden=false;
    try{res=await E.record(max,s=>{tm.querySelector('b').textContent=fmt(s);pr.style.strokeDashoffset=String(239*(1-Math.min(1,s/max)))})}
    catch(e){recOn=false;R.classList.remove('rec');tm.hidden=true;err(e.code==='norec'?'เครื่องหรือเบราว์เซอร์นี้อัดคลิปไม่ได้ ลองเปิดหน้านี้ใน Safari หรือ Chrome':'อัดคลิปไม่สำเร็จ ลองอีกครั้ง');return}
    recOn=false;R.classList.remove('rec');tm.hidden=true;pr.style.strokeDashoffset='239';$('.ms-rec').setAttribute('aria-label','เริ่มอัด');
    if(res.dur<1.5){toast('สั้นไป ลองอัดใหม่');return}
    const v=$('.ms-rv video');v.src=URL.createObjectURL(res.blob);$('.ms-rv').classList.add('on');v.play().catch(()=>{})});
  $('.ms-rv .again').addEventListener('click',()=>{const v=$('.ms-rv video');v.pause();URL.revokeObjectURL(v.src);v.removeAttribute('src');$('.ms-rv').classList.remove('on');res=null});
  $('.ms-rv .use').addEventListener('click',()=>{const v=$('.ms-rv video');v.pause();close(res)});
  function err(m){$('.ms-er .msg').textContent=m;$('.ms-er').classList.add('on')}
  $('.ms-er .retry').addEventListener('click',()=>{$('.ms-er').classList.remove('on');boot()});
  $('.ms-er .close').addEventListener('click',()=>close(null));
  $('.ms-er .copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='คัดลอกแล้ว'}catch(er){e.target.textContent=location.href}});
  async function boot(){try{await E.start();st(handsOK?'ยกมือขึ้นมาในกล้อง':'กำลังเตรียมตัวจับมือ… ใช้นิ้วลากบนจอไปก่อนได้');if(!E.mic)toast('ไม่ได้เปิดไมค์ คลิปจะไม่มีเสียง')}
    catch(e){err(e.code==='deny'?'ยังไม่ได้อนุญาตให้ใช้กล้อง แตะ "ลองอีกครั้ง" แล้วเลือกอนุญาต ถ้าเปิดจากในแอปแชต ลองเปิดลิงก์นี้ใน Safari หรือ Chrome':'เครื่องหรือแอปนี้เปิดกล้องจากเว็บไม่ได้ ลองเปิดลิงก์นี้ใน Safari หรือ Chrome')}}
  boot();
  return P}
export const GESTURES=G;
