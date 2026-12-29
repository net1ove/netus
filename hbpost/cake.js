/* Net1ove Birthday Post · เค้ก
   ฟอร์ม: ลูกค้าเลือกทรง/สีเค้ก ลากนิ้วบีบวิปครีมเอง (มีเสียง) เลือกเทียน
   คนรับ: เค้กขึ้นมาหลังโพสต์อิท เป่าไมค์ให้เทียนดับ (แตะเปลวไฟแทนได้)
   วาดด้วย canvas 2D: ด้านข้างคำนวณแสงทีละหน้า (lambert) ครีมเป็นสไปรต์ที่ลงเงาไว้แล้ว */
(function(){
const HB=window.HB;
const W=400,H=440,KY=.36,BY=318,CX=200;
HB.CAKE_SHAPES=[['round','Round'],['heart','Heart'],['square','Square'],['tier','2 tiers']];
HB.CAKE_COLS=[['vanilla','#f1e3c8'],['pink','#f0afbf'],['choco','#6a4030'],['matcha','#b5c986'],['lavender','#c8b5e2'],['blue','#a5c3e4']];
HB.CREAM_COLS=[['white','#fbf6ec'],['pink','#f7c1cf'],['choco','#8a5a40'],['butter','#f5dd94'],['mint','#c3e7d1'],['blue','#bad3f1']];
HB.CANDLE_COLS=[['white','#f5eee2'],['pink','#ef97ae'],['gold','#dfb44c'],['blue','#82aadd'],['red','#d4503f']];
HB.TIPS=[['round','Round'],['star','Star'],['shell','Shell']];
const col=(L,k,d)=>(L.find(x=>x[0]===k)||L.find(x=>x[0]===d)||L[0])[1];
HB.cakeDefault=()=>({on:true,shape:'round',col:'vanilla',cream:'white',tip:'star',cnd:'big',cc:'pink',st:[]});
HB.cakeClean=function(c){const d=HB.cakeDefault();if(!c||typeof c!=='object')return d;
  if(c.on===false)d.on=false;
  for(const [k,L] of [['shape',HB.CAKE_SHAPES],['col',HB.CAKE_COLS],['cream',HB.CREAM_COLS],['tip',HB.TIPS],['cc',HB.CANDLE_COLS]])if(L.some(x=>x[0]===c[k]))d[k]=c[k];
  if(c.cnd==='spark')d.cnd='spark';
  if(Array.isArray(c.st)){let n=0;/* จำกัดที่จำนวนจุดรวม (ฟอร์มหยุดรับที่ ~1600 จุด) ไม่จำกัดจำนวนเส้น: แตะทีละจุดหลายร้อยครั้งต้องขึ้นครบ */
    for(const s of c.st){if(n>=2400)break;if(!s||!Array.isArray(s.p)||s.p.length<3)continue;const p=s.p.slice(0,3*Math.floor((2400-n))).map(v=>Math.round(+v||0));p.length-=p.length%3;if(!p.length)continue;n+=p.length/3;
      d.st.push({t:HB.TIPS.some(x=>x[0]===s.t)?s.t:'round',c:HB.CREAM_COLS.some(x=>x[0]===s.c)?s.c:'white',p})}}
  return d};

/* ---------- สี ---------- */
function rgb(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function sh(h,k,a=1){const c=rgb(h).map(v=>k<1?v*k:v+(255-v)*(k-1));return`rgba(${c.map(v=>Math.max(0,Math.min(255,v|0))).join(',')},${a})`}
/* แสงอุ่นของห้อง: ผสมเหลืองนิดๆ ให้เข้ากับแสงเทียน */
function warm(h,k,a=1){const c=rgb(h),w=[255,214,160];const m=c.map((v,i)=>(k<1?v*k:v+(255-v)*(k-1))*(.9)+w[i]*.1*Math.min(1,k));return`rgba(${m.map(v=>Math.max(0,Math.min(255,v|0))).join(',')},${a})`}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- รูปทรง (พิกัดพื้น x,z; z บวก = เข้าหาคนดู) ---------- */
function outline(shape){const P=[],N=160;
  if(shape==='heart'){for(let i=0;i<N;i++){const t=i/N*Math.PI*2,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);P.push([x*8.5,-(y+2.6)*8.5])}return P}
  if(shape==='square'){const a=104,r=16,an=-.28,pts=[];
    for(const [cx,cz,s] of [[a-r,a-r,0],[-(a-r),a-r,1],[-(a-r),-(a-r),2],[a-r,-(a-r),3]])for(let j=0;j<=10;j++){const t=s*Math.PI/2+j/10*Math.PI/2;pts.push([cx+Math.cos(t)*r,cz+Math.sin(t)*r])}
    return pts.map(([x,z])=>[x*Math.cos(an)-z*Math.sin(an),x*Math.sin(an)+z*Math.cos(an)])}
  const R=shape==='tierT'?84:shape==='tierB'?136:128;for(let i=0;i<N;i++){const t=i/N*Math.PI*2;P.push([Math.cos(t)*R,Math.sin(t)*R])}return P}
function tiers(shape){if(shape==='tier')return[{o:outline('tierB'),h0:0,h1:84},{o:outline('tierT'),h0:84,h1:158}];
  return[{o:outline(shape),h0:0,h1:shape==='heart'?104:shape==='square'?106:112}]}
const pj=(x,z,h)=>[CX+x,BY+z*KY-h];
HB.cakeTop=function(shape){const T=tiers(shape),t=T[T.length-1];return{x:CX,y:BY-t.h1,h:t.h1}};

function pathOf(x,o,h){o.forEach(([a,b],i)=>{const [sx,sy]=pj(a,b,h);i?x.lineTo(sx,sy):x.moveTo(sx,sy)});x.closePath()}

/* ---------- วาดตัวเค้ก + จาน ---------- */
function drawBase(x,d){const base=col(HB.CAKE_COLS,d.col,'vanilla'),T=tiers(d.shape);seed=11;
  x.clearRect(0,0,W,H);
  const maxR=Math.max(...T[0].o.map(p=>Math.hypot(p[0],p[1]))),pr=maxR*1.2,py=BY+6;
  /* จาน: เงาใต้จาน ขอบหนา หน้าจาน */
  x.save();x.filter='blur(10px)';x.fillStyle='rgba(2,5,16,.55)';x.beginPath();x.ellipse(CX-6,py+16,pr*1.02,pr*KY*1.05,0,0,7);x.fill();x.restore();
  let g=x.createLinearGradient(CX-pr,0,CX+pr,0);g.addColorStop(0,'#8a8f9e');g.addColorStop(.6,'#c9ccd6');g.addColorStop(1,'#e9e4dc');
  x.fillStyle=g;x.beginPath();x.ellipse(CX,py+7,pr,pr*KY,0,0,7);x.fill();
  g=x.createRadialGradient(CX+pr*.35,py-pr*KY*.5,10,CX,py,pr);g.addColorStop(0,'#fbf7f0');g.addColorStop(.7,'#dfe0e6');g.addColorStop(1,'#b9bcc8');
  x.fillStyle=g;x.beginPath();x.ellipse(CX,py,pr,pr*KY,0,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.2;x.beginPath();x.ellipse(CX,py,pr*.86,pr*KY*.86,0,Math.PI*.05,Math.PI*.95);x.stroke();
  x.strokeStyle='rgba(120,124,140,.35)';x.beginPath();x.ellipse(CX,py,pr*.86,pr*KY*.86,0,Math.PI*1.05,Math.PI*1.95);x.stroke();
  T.forEach((t,ti)=>{
    /* เงาที่ตัวเค้กทิ้งลงจาน/ชั้นล่าง */
    x.save();x.filter='blur(7px)';x.fillStyle=ti?'rgba(40,20,10,.32)':'rgba(10,10,25,.4)';x.beginPath();
    t.o.forEach(([a,b],i)=>{const [sx,sy]=pj(a*1.04-4,b*1.04+6,t.h0);i?x.lineTo(sx,sy):x.moveTo(sx,sy)});x.closePath();x.fill();x.restore();
    side(x,t,base);top(x,t,base,ti)})}
function side(x,t,base){const o=t.o,n=o.length;let A=0;for(let i=0;i<n;i++){const p=o[i],q=o[(i+1)%n];A+=p[0]*q[1]-q[0]*p[1]}
  const Q=[];for(let i=0;i<n;i++){const p=o[i],q=o[(i+1)%n],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)||1;let nx=dz/L,nz=-dx/L;if(A<0){nx=-nx;nz=-nz}
    if(nz<=0.005)continue;Q.push({p,q,nx,nz,z:(p[1]+q[1])/2})}
  Q.sort((a,b)=>a.z-b.z);
  const clip=new Path2D();
  for(const s of Q){const lam=Math.max(0,s.nx*.62+s.nz*.55),k=.62+.5*lam,[ax,ay]=pj(s.p[0],s.p[1],t.h1),[bx,by]=pj(s.q[0],s.q[1],t.h1),[cx,cy]=pj(s.q[0],s.q[1],t.h0),[dx,dy]=pj(s.p[0],s.p[1],t.h0);
    const g=x.createLinearGradient(0,Math.min(ay,by),0,Math.max(cy,dy));g.addColorStop(0,warm(base,k*1.04));g.addColorStop(.25,warm(base,k));g.addColorStop(1,warm(base,k*.72));
    x.fillStyle=g;x.strokeStyle=g;x.lineWidth=1;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.lineTo(cx,cy);x.lineTo(dx,dy);x.closePath();x.fill();x.stroke();
    clip.moveTo(ax,ay);clip.lineTo(bx,by);clip.lineTo(cx,cy);clip.lineTo(dx,dy);clip.closePath()}
  /* รอยปาดครีมแนวตั้ง + ขอบล่างแตะจาน */
  x.save();x.clip(clip);
  for(let i=0;i<46;i++){const s=Q[(rnd()*Q.length)|0];if(!s)break;const [sx,sy]=pj(s.p[0],s.p[1],t.h1),hh=(t.h1-t.h0)*(.15+rnd()*.5);
    x.strokeStyle=rnd()<.5?'rgba(255,255,255,.045)':'rgba(60,30,15,.035)';x.lineWidth=2+rnd()*5;x.beginPath();x.moveTo(sx+rnd()*2,sy+2+rnd()*8);x.lineTo(sx+rnd()*3-1.5,sy+hh);x.stroke()}
  x.strokeStyle='rgba(40,20,10,.22)';x.lineWidth=3;x.lineCap='round';x.beginPath();for(const s of Q){const [ax,ay]=pj(s.p[0],s.p[1],t.h0),[bx,by]=pj(s.q[0],s.q[1],t.h0);x.moveTo(ax,ay);x.lineTo(bx,by)}x.stroke();
  x.restore()}
function top(x,t,base,ti){const o=t.o;
  x.save();x.beginPath();pathOf(x,o,t.h1);
  const [tx,ty]=pj(0,0,t.h1);const g=x.createRadialGradient(tx+60,ty-26,8,tx,ty,180);g.addColorStop(0,warm(base,1.2));g.addColorStop(.6,warm(base,1.08));g.addColorStop(1,warm(base,.95));
  x.fillStyle=g;x.fill();x.clip();
  /* รอยปาดวนบนหน้าเค้ก */
  for(let i=0;i<16;i++){const r=30+rnd()*110,a0=rnd()*6.28,a1=a0+.4+rnd()*.9;x.strokeStyle=rnd()<.55?'rgba(255,255,255,.07)':'rgba(70,40,20,.04)';x.lineWidth=2+rnd()*4;
    x.beginPath();x.ellipse(tx+(rnd()-.5)*20,ty+(rnd()-.5)*8,r,r*KY,0,a0,a1);x.stroke()}
  x.restore();
  /* ขอบบนมนๆ: เส้นไฮไลต์ด้านหน้า + เงาใต้ขอบ */
  const fr=o.filter(p=>p[1]>-6);x.lineCap='round';
  x.strokeStyle='rgba(255,250,240,.45)';x.lineWidth=2.6;x.beginPath();
  const srt=fr.slice().sort((a,b)=>a[0]-b[0]);
  o.forEach(([a,b],i)=>{});
  let first=true;for(let i=0;i<o.length;i++){const [a,b]=o[i];if(b<0){first=true;continue}const [sx,sy]=pj(a,b,t.h1);if(first){x.moveTo(sx,sy);first=false}else x.lineTo(sx,sy)}x.stroke();
  x.strokeStyle='rgba(50,25,10,.12)';x.lineWidth=4;x.beginPath();first=true;for(let i=0;i<o.length;i++){const [a,b]=o[i];if(b<0){first=true;continue}const [sx,sy]=pj(a,b,t.h1-4);if(first){x.moveTo(sx,sy);first=false}else x.lineTo(sx,sy)}x.stroke()}

/* ---------- ครีม: สไปรต์ลงแสงไว้แล้ว (แสงมาจากขวาบน) ---------- */
const SPR={};
function sprite(tip,c){const key=tip+c;if(SPR[key])return SPR[key];const S=96,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d'),m=S/2,r=S*.44;
  if(tip==='shell'){/* ทรงหยดน้ำ ปลายชี้ไปทาง +x */
    x.translate(m,m);x.beginPath();x.moveTo(r*1.05,0);x.bezierCurveTo(r*.4,-r*.2,-r*.2,-r*.95,-r*.62,-r*.62);x.arc(-r*.25,0,r*.72,-2.1,2.1);x.bezierCurveTo(-r*.2,r*.95,r*.4,r*.2,r*1.05,0);x.closePath();
    let g=x.createRadialGradient(-r*.45,-r*.4,2,-r*.1,0,r*1.2);g.addColorStop(0,sh(c,1.32));g.addColorStop(.45,sh(c,1.04));g.addColorStop(1,sh(c,.74));x.fillStyle=g;x.fill();x.save();x.clip();
    for(let k=-3;k<=3;k++){x.strokeStyle=k%2?'rgba(255,255,255,.35)':sh(c,.72,.55);x.lineWidth=3.2;x.beginPath();x.moveTo(-r*.95,k*r*.24);x.quadraticCurveTo(0,k*r*.18,r*1.05,0);x.stroke()}
    x.restore();x.fillStyle='rgba(255,255,255,.65)';x.beginPath();x.ellipse(-r*.45,-r*.38,r*.16,r*.09,-.5,0,7);x.fill()}
  else{x.translate(m,m);let g=x.createRadialGradient(-r*.32,-r*.36,2,0,0,r);g.addColorStop(0,sh(c,1.35));g.addColorStop(.5,sh(c,1.03));g.addColorStop(.88,sh(c,.82));g.addColorStop(1,sh(c,.7));
    x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();
    if(tip==='star'){x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();
      for(let k=0;k<8;k++){const a=k/8*Math.PI*2;
        x.strokeStyle=sh(c,.68,.6);x.lineWidth=r*.16;x.beginPath();x.moveTo(Math.cos(a)*r*.12,Math.sin(a)*r*.12);x.lineTo(Math.cos(a)*r*1.05,Math.sin(a)*r*1.05);x.stroke();
        const b=a+Math.PI/8;x.strokeStyle='rgba(255,255,255,.42)';x.lineWidth=r*.1;x.beginPath();x.moveTo(Math.cos(b)*r*.18,Math.sin(b)*r*.18);x.lineTo(Math.cos(b)*r*.95,Math.sin(b)*r*.95);x.stroke()}
      g=x.createRadialGradient(r*.3,r*.35,2,0,0,r*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,20,10,.25)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore()}
    x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-r*.38,-r*.42,r*.17,r*.1,-.6,0,7);x.fill()}
  return SPR[key]=cv}
let SHD=null;function shadowSpr(){if(SHD)return SHD;const S=96,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d'),g=x.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
  g.addColorStop(0,'rgba(30,14,6,.42)');g.addColorStop(.55,'rgba(30,14,6,.2)');g.addColorStop(1,'rgba(30,14,6,0)');x.fillStyle=g;x.fillRect(0,0,S,S);return SHD=cv}
const BASE={round:10,star:11.5,shell:11};
/* วางครีมตามจุดของเส้น: ระยะห่างต่อชิ้นตามหัวบีบ */
function stamps(st,from=0){const p=st.p,out=[];let acc=0,dist=from;const gap=st.t==='shell'?.95:st.t==='round'?.16:.3;
  for(let i=0;i+2<p.length;i+=3){const x0=p[i],y0=p[i+1],s0=p[i+2]/10;
    if(i===0){out.push([x0,y0,s0,0,0]);continue}
    const xa=p[i-3],ya=p[i-2],L=Math.hypot(x0-xa,y0-ya);
    if(L<.01){/* กดค้างที่เดิม: ก้อนโตขึ้น วนเป็นดอก */out.push([x0+Math.cos(i)*s0*.22,y0+Math.sin(i)*s0*.16,s0,Math.atan2(y0-ya,x0-xa)||0,i*.6]);continue}
    const ang=Math.atan2(y0-ya,x0-xa);let t=acc;
    while(t<L){const k=t/L,s=p[i-1]/10*(1-k)+s0*k;out.push([xa+(x0-xa)*k,ya+(y0-ya)*k,s,ang,dist+t]);t+=Math.max(1.2,s*gap)}
    acc=t-L;dist+=L}
  return out}
function drawStroke(x,st,startIdx=0){const c=col(HB.CREAM_COLS,st.c,'white'),sp=sprite(st.t,c),sd=shadowSpr(),A=stamps(st),from=startIdx;
  const part=A.slice(from);
  x.save();x.globalCompositeOperation='destination-over';
  for(const [px,py,s] of part){const r=s*1.5;x.drawImage(sd,px-r-2.4,py-r+3.6,r*2,r*2*.9)}
  x.restore();
  for(const [px,py,s,ang,dd] of part){x.save();x.translate(px,py);
    if(st.t==='shell')x.rotate(ang);else if(st.t==='star')x.rotate(dd*.13);
    x.scale(1,st.t==='shell'?.86:.84);const r=s*1.12;x.drawImage(sp,-r,-r,r*2,r*2);x.restore()}
  return A.length}

/* ---------- เสียงบีบครีม: เสียงนุ่มชื้นๆ ตามความเร็วนิ้ว ---------- */
const Sq={on:false,src:null,g:null,f:null,lp:null};
function sqStart(){const a=HB.ac&&HB.ac();if(!a||HB.muted)return;const out=HB.out?HB.out():a.destination;
  if(!Sq.src){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.6+(Math.random()*2-1)*.4;d[i]=l*(.6+.4*Math.sin(i/n*Math.PI*46)*Math.sin(i/n*Math.PI*7))}
    const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;f.frequency.value=420;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;const g=a.createGain();g.gain.value=0;
    s.connect(f);f.connect(lp);lp.connect(g);g.connect(out);s.start();Sq.src=s;Sq.g=g;Sq.f=f;Sq.lp=lp}
  const t=a.currentTime;Sq.g.gain.cancelScheduledValues(t);Sq.g.gain.setTargetAtTime(.16,t,.03);Sq.on=true;
  /* เสียงแรกตอนเริ่มบีบ */
  blob(a,out,150,70,.12,.09)}
function blob(a,out,f0,f1,v,d){const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
function sqMove(v,hold){if(!Sq.on||!Sq.g)return;const a=HB.ac(),t=a.currentTime,out=HB.out?HB.out():a.destination;
  const tg=hold?.13:Math.min(.3,.12+v*.28);Sq.g.gain.setTargetAtTime(tg*(.85+Math.random()*.3),t,.04);Sq.f.frequency.setTargetAtTime(hold?300:360+Math.min(900,v*700),t,.05);
  if(Math.random()<(hold?.18:.1+v*.1))blob(a,out,120+Math.random()*120,60+Math.random()*30,.05+Math.random()*.05,.05+Math.random()*.05)}
function sqEnd(){if(!Sq.on||!Sq.g)return;Sq.on=false;const a=HB.ac(),t=a.currentTime,out=HB.out?HB.out():a.destination;Sq.g.gain.cancelScheduledValues(t);Sq.g.gain.setTargetAtTime(0,t,.05);blob(a,out,220,90,.07,.07)}

/* ---------- ตัวเค้กที่ขยับได้ (เทียน เปลวไฟ ประกายไฟ ควัน) ---------- */
HB.Cake=function(cv,opt={}){const me=this;this.cv=cv;this.d=HB.cakeClean(opt.data);this.lit=true;this.wind=0;this.out=0;this.smoke=[];this.sparks=[];this.burn=0;this.onOut=opt.onOut||null;this.sound=!!opt.sound;
  this.base=document.createElement('canvas');this.cream=document.createElement('canvas');
  this.fit();this.redraw();let raf=0,last=0;
  const loop=now=>{raf=requestAnimationFrame(loop);const dt=Math.min(50,now-(last||now));last=now;me.frame(now,dt)};
  this.play=()=>{if(!raf){last=0;raf=requestAnimationFrame(loop)}};this.stop=()=>{cancelAnimationFrame(raf);raf=0};
  if(opt.edit)this.bindEdit();
  this.ro=new ResizeObserver(()=>{if(me.fit())me.redraw()});this.ro.observe(cv)};
const P=HB.Cake.prototype;
P.fit=function(){const r=this.cv.getBoundingClientRect(),dpr=Math.min(2.5,devicePixelRatio||1),s=Math.max(1,r.width)/W*dpr;if(Math.abs((this.s||0)-s)<.001)return false;this.s=s;
  for(const c of [this.cv,this.base,this.cream]){c.width=Math.round(W*s);c.height=Math.round(H*s)}return true};
P.set=function(d){this.d=HB.cakeClean(d);this.redraw()};
P.redraw=function(){const s=this.s;let x=this.base.getContext('2d');x.setTransform(s,0,0,s,0,0);drawBase(x,this.d);
  x=this.cream.getContext('2d');x.setTransform(s,0,0,s,0,0);x.clearRect(0,0,W,H);for(const st of this.d.st)drawStroke(x,st);this.frame(performance.now(),16)};
P.relight=function(){this.lit=true;this.out=0;this.wind=0;this.smoke=[];this.sparks=[];this.burn=0;this.dead=0};
P.frame=function(now,dt){const x=this.cv.getContext('2d'),s=this.s,d=this.d;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.cv.width,this.cv.height);
  x.drawImage(this.base,0,0);x.drawImage(this.cream,0,0);x.setTransform(s,0,0,s,0,0);
  const tp=HB.cakeTop(d.shape);
  this.nz=(this.nz||0)+((Math.random()-.5)-(this.nz||0)*.1)*.5;this.nz2=(this.nz2||0)+((this.nz||0)-(this.nz2||0))*.15;
  this.wind=Math.max(0,this.wind-dt*.0012);
  if(this.lit&&this.wind>1){this.lit=false;this.out=now;this.puff(d.cnd==='spark');if(this.onOut)this.onOut()}
  const fl=this.lit?Math.max(.6,1+.06*Math.sin(now*.011)+.05*Math.sin(now*.031+1)+this.nz2*.25-this.wind*.35):0;
  if(d.cnd==='spark')this.drawSpark(x,tp,now,dt,fl);else this.drawCandle(x,tp,now,fl);
  if(this.sound&&d.cnd==='spark'&&this.lit&&Math.random()<dt*.018&&HB.cakeSfx)HB.cakeSfx.crackle();
  /* ควัน */
  for(const p of this.smoke){p.t+=dt;p.x+=p.vx*dt*.06+Math.sin(p.t*.003+p.ph)*.25;p.y+=p.vy*dt*.06;p.r+=dt*.008}
  this.smoke=this.smoke.filter(p=>p.t<p.L);
  for(const p of this.smoke){const a=.22*(1-p.t/p.L)*Math.min(1,p.t/150),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(200,205,215,${a})`);g.addColorStop(1,'rgba(200,205,215,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}};
P.puff=function(sp){if(this.sound&&HB.cakeSfx){HB.cakeSfx.out();if(sp)HB.cakeSfx.fizz()}const w=this.wick||[CX,BY-150];for(let i=0;i<34;i++)this.smoke.push({x:w[0]+(Math.random()-.5)*3,y:w[1]-2,vx:(Math.random()-.5)*.5+(this.wdir||0)*.4,vy:-(.6+Math.random()*.7),r:2+Math.random()*2,t:-i*55,L:2200+Math.random()*900,ph:Math.random()*6});
  if(sp)for(let i=0;i<70;i++){const a=Math.random()*6.28,v=2+Math.random()*5;this.sparks.push({x:w[0],y:w[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:0,L:14+Math.random()*16})}};
P.drawCandle=function(x,tp,now,fl){const c=col(HB.CANDLE_COLS,this.d.cc,'pink'),w=24,h=92,bx=tp.x,by=tp.y+2,L=bx-w/2,T=by-h;
  /* แสงเทียนตกบนหน้าเค้ก */
  if(fl){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(bx,T-14,4,bx,by,190);g.addColorStop(0,`rgba(255,170,80,${.2*fl})`);g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
  x.fillStyle='rgba(40,18,8,.28)';x.beginPath();x.ellipse(bx-3,by+1,w*.9,w*.9*KY,0,0,7);x.fill();
  let g=x.createLinearGradient(L,0,L+w,0);g.addColorStop(0,sh(c,.62));g.addColorStop(.35,sh(c,.95));g.addColorStop(.68,sh(c,1.25));g.addColorStop(1,sh(c,.8));
  x.fillStyle=g;x.beginPath();x.moveTo(L,T);x.lineTo(L,by);x.ellipse(bx,by,w/2,w/2*KY,0,Math.PI,0,true);x.lineTo(L+w,T);x.closePath();x.fill();
  /* ลายเกลียว */
  x.save();x.clip();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=5;for(let k=-1;k<6;k++){x.beginPath();x.moveTo(L-2,T+k*18);x.lineTo(L+w+2,T+k*18+12);x.stroke()}x.restore();
  /* หัวเทียนละลาย + หยดไหล */
  x.fillStyle=sh(c,1.12);x.beginPath();x.ellipse(bx,T,w/2,w/2*KY,0,0,7);x.fill();
  x.fillStyle=sh(c,.88);x.beginPath();x.ellipse(bx+1,T+.6,w/2*.62,w/2*KY*.55,0,0,7);x.fill();
  for(const [dx,len] of [[-8,16],[3,26],[9,11]]){g=x.createLinearGradient(bx+dx-2.5,0,bx+dx+2.5,0);g.addColorStop(0,sh(c,.85));g.addColorStop(.6,sh(c,1.28));g.addColorStop(1,sh(c,.9));x.fillStyle=g;
    x.beginPath();x.moveTo(bx+dx-2.6,T+1);x.lineTo(bx+dx-2.2,T+len);x.arc(bx+dx,T+len,2.4,Math.PI,0,true);x.lineTo(bx+dx+2.6,T+1);x.closePath();x.fill()}
  /* ไส้เทียน */
  const wx=bx+1,wy=T-9;this.wick=[wx,wy];x.strokeStyle='#2a1c14';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(bx,T);x.quadraticCurveTo(bx+1.5,T-5,wx,wy);x.stroke();
  const dead=this.out?Math.max(0,1-(now-this.out)/2200):0;
  if(dead){x.fillStyle=`rgba(255,90,40,${dead})`;x.beginPath();x.arc(wx,wy,1.6,0,7);x.fill()}
  if(fl)this.flame(x,wx,wy,fl,now,1)};
P.flame=function(x,fx,fy,fl,now,k){const hf=38*fl*k,wf=10.5*k*(.9+.1*fl),sw=(Math.sin(now*.004)*1.2+this.nz2*4)*k+(this.wdir||1)*this.wind*hf*.9;
  x.save();x.globalCompositeOperation='lighter';
  let g=x.createRadialGradient(fx,fy-hf*.45,2,fx,fy-hf*.45,110*k);g.addColorStop(0,`rgba(255,190,110,${.42*fl})`);g.addColorStop(.35,`rgba(255,150,70,${.14*fl})`);g.addColorStop(1,'rgba(255,140,60,0)');x.fillStyle=g;x.beginPath();x.arc(fx,fy-hf*.45,110*k,0,7);x.fill();x.restore();
  const tip=[fx+sw,fy-hf];
  const tear=(sx,sy,ww,hh)=>{x.beginPath();x.moveTo(sx+(tip[0]-fx)*hh/hf,sy-hh);x.bezierCurveTo(sx+ww*.9,sy-hh*.45,sx+ww,sy+ww*.15,sx,sy+ww*.55);x.bezierCurveTo(sx-ww,sy+ww*.15,sx-ww*.9,sy-hh*.45,sx+(tip[0]-fx)*hh/hf,sy-hh);x.closePath()};
  g=x.createLinearGradient(0,fy-hf,0,fy+wf*.5);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(.25,'rgba(255,150,50,.85)');g.addColorStop(.7,'rgba(255,205,110,.95)');g.addColorStop(1,'rgba(255,170,70,.5)');
  x.fillStyle=g;tear(fx,fy,wf,hf);x.fill();
  g=x.createLinearGradient(0,fy-hf*.7,0,fy+wf*.3);g.addColorStop(0,'rgba(255,250,225,0)');g.addColorStop(.35,'rgba(255,250,228,.95)');g.addColorStop(1,'rgba(255,240,200,.7)');
  x.fillStyle=g;tear(fx,fy-1,wf*.55,hf*.68);x.fill();
  x.fillStyle='rgba(90,130,255,.5)';x.beginPath();x.ellipse(fx,fy+wf*.25,wf*.45,wf*.32,0,0,7);x.fill()};
P.drawSpark=function(x,tp,now,dt,fl){const bx=tp.x,by=tp.y+2,len=128,ang=.1,ex=bx+Math.sin(ang)*len,ey=by-Math.cos(ang)*len;
  x.fillStyle='rgba(40,18,8,.25)';x.beginPath();x.ellipse(bx-2,by+1,7,7*KY,0,0,7);x.fill();
  /* ก้านเหล็ก + ส่วนที่เคลือบดินประสิว */
  const bp=.42+(this.burn||0)*.0;const kx=bx+(ex-bx)*.32,ky=by+(ey-by)*.32;
  x.lineCap='round';x.strokeStyle='#8d9097';x.lineWidth=2.2;x.beginPath();x.moveTo(bx,by);x.lineTo(ex,ey);x.stroke();
  x.strokeStyle='#5e5148';x.lineWidth=5.5;x.beginPath();x.moveTo(kx,ky);x.lineTo(ex,ey);x.stroke();
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1.6;x.beginPath();x.moveTo(kx+1.2,ky);x.lineTo(ex+1.2,ey);x.stroke();
  this.wick=[ex,ey];const dead=this.out?Math.max(0,1-(now-this.out)/2600):0;
  if(fl){x.save();x.globalCompositeOperation='lighter';let g=x.createRadialGradient(ex,ey,1,ex,ey,150);g.addColorStop(0,`rgba(255,235,190,${.55*fl})`);g.addColorStop(.18,`rgba(255,200,120,${.2*fl})`);g.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    g=x.createRadialGradient(bx,by-40,4,bx,by,180);g.addColorStop(0,`rgba(255,200,130,${.12*fl})`);g.addColorStop(1,'rgba(255,200,130,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='rgba(255,255,245,.95)';x.beginPath();x.arc(ex,ey,3.2+Math.random()*1.4,0,7);x.fill();x.restore();
    const n=Math.round(dt*.45*(1+this.wind));for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1.4+Math.random()*3.6;this.sparks.push({x:ex,y:ey,vx:Math.cos(a)*v+(this.wdir||0)*this.wind*3,vy:Math.sin(a)*v,l:0,L:8+Math.random()*16,b:Math.random()<.3})}}
  else if(dead){x.fillStyle=`rgba(255,80,30,${dead})`;x.beginPath();x.arc(ex,ey,2.6,0,7);x.fill()}
  /* ประกายไฟ: เส้นสั้นๆ แตกกิ่ง ตกตามแรงโน้มถ่วง */
  x.save();x.globalCompositeOperation='lighter';x.lineCap='round';const add=[];
  for(const p of this.sparks){const k=dt/16;const ox=p.x,oy=p.y;p.vy+=.09*k;p.vx*=.985;p.x+=p.vx*k;p.y+=p.vy*k;p.l+=k;
    const a=Math.max(0,1-p.l/p.L);x.strokeStyle=`rgba(255,${200+((a*55)|0)},${120+((a*100)|0)},${a})`;x.lineWidth=1.3*a+.4;x.beginPath();x.moveTo(ox,oy);x.lineTo(p.x,p.y);x.stroke();
    if(p.b&&p.l>p.L*.45){p.b=false;for(let j=0;j<3;j++){const q=Math.random()*6.28;add.push({x:p.x,y:p.y,vx:Math.cos(q)*1.6,vy:Math.sin(q)*1.6,l:0,L:5+Math.random()*6})}}}
  x.restore();this.sparks=this.sparks.filter(p=>p.l<p.L).concat(add);if(this.sparks.length>600)this.sparks.splice(0,this.sparks.length-600)};
/* ลม: เป่า/แตะ เพิ่มค่า ถึง 1 แล้วดับ */
P.blow=function(v,dir){if(!this.lit)return;this.wind=Math.min(1.4,this.wind+v);this.wdir=dir==null?(this.wdir||1):dir};
P.hitFlame=function(cx,cy){const r=this.cv.getBoundingClientRect(),x=(cx-r.left)/r.width*W,y=(cy-r.top)/r.height*H,w=this.wick||[CX,150];return Math.hypot(x-w[0],y-(w[1]-14))<46};

/* ---------- โหมดแต่ง: ลากนิ้วบีบครีม ---------- */
P.bindEdit=function(){const me=this,cv=this.cv;let st=null,lt=0,lx=0,ly=0,v=0,hold=0,drawn=0,pid=null;
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const total=()=>me.d.st.reduce((a,s)=>a+s.p.length/3,0);
  const push=(x,y,s)=>{st.p.push(Math.round(x),Math.round(y),Math.round(s*10))};
  const paint=()=>{const c=me.cream.getContext('2d');drawn=drawStroke(c,st,drawn)};
  cv.addEventListener('pointerdown',e=>{if(st||total()>1500){if(!st&&me.onFull)me.onFull();return}pid=e.pointerId;cv.setPointerCapture(pid);e.preventDefault();
    const [x,y]=at(e);st={t:me.d.tip,c:me.d.cream,p:[]};me.d.st.push(st);lx=x;ly=y;lt=performance.now();v=0;drawn=0;push(x,y,BASE[st.t]*.85);paint();sqStart();
    clearInterval(hold);hold=setInterval(()=>{if(!st)return;if(performance.now()-lt>70){const k=st.p.length;const s=Math.min(BASE[st.t]*1.9,st.p[k-1]/10+.5);push(lx,ly,s);paint();sqMove(0,true)}},60);if(me.onStart)me.onStart()});
  cv.addEventListener('pointermove',e=>{if(!st||e.pointerId!==pid)return;const [x,y]=at(e),now=performance.now(),L=Math.hypot(x-lx,y-ly);if(L<2.4)return;
    const sp=L/Math.max(8,now-lt);v=v*.6+sp*.4;const s=BASE[st.t]*Math.max(.62,Math.min(1.3,1.22-v*.55));push(x,y,s);lx=x;ly=y;lt=now;paint();sqMove(v,false);
    if(total()>1600)end()});
  const end=()=>{if(!st)return;clearInterval(hold);sqEnd();if(st.p.length<3)me.d.st.pop();st=null;if(me.onChange)me.onChange()};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('lostpointercapture',end)};
P.undo=function(){this.d.st.pop();this.redraw()};
P.clear=function(){this.d.st=[];this.redraw()};

/* ตัวอย่างหน้าคนรับ: ขอบเปลือกหอยรอบหน้าเค้ก + ดอกครีม */
HB.cakeSample=function(shape='round'){const T=tiers(shape),out=[];
  T.forEach(t=>{const p=[];const o=t.o,n=o.length;for(let i=0;i<=n;i+=2){const [a,b]=o[i%n],[sx,sy]=pj(a*.93,b*.93,t.h1);p.push(Math.round(sx),Math.round(sy),105)}out.push({t:'shell',c:'white',p});
    /* ขอบล่าง: เฉพาะด้านหน้า (ด้านหลังมองไม่เห็น) แบ่งเป็นช่วงต่อเนื่อง */
    let i0=o.findIndex(p=>p[1]<0);if(i0<0)i0=0;let q=[];
    for(let k=0;k<=n;k+=2){const [a,b]=o[(i0+k)%n];if(b>-3){const [sx,sy]=pj(a*1.01,b*1.01,t.h0+5);q.push(Math.round(sx),Math.round(sy),95)}else if(q.length){out.push({t:'star',c:'pink',p:q});q=[]}}
    if(q.length)out.push({t:'star',c:'pink',p:q})});
  const t=T[T.length-1];for(let k=0;k<6;k++){const an=k/6*Math.PI*2+.3,[sx,sy]=pj(Math.cos(an)*55,Math.sin(an)*55,t.h1),p=[];for(let j=0;j<7;j++)p.push(Math.round(sx),Math.round(sy),110+j*8);out.push({t:'star',c:'pink',p})}
  return out};

/* ---------- ไมค์: วัดลมเป่า ---------- */
HB.blowMic=async function(onLv){const a=HB.ac();if(!a||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nomic');
  const ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  if(a.state!=='running')try{await a.resume()}catch(e){}
  const src=a.createMediaStreamSource(ms),an=a.createAnalyser();an.fftSize=1024;src.connect(an);const buf=new Float32Array(an.fftSize);let floor=.008,raf=0,live=true;
  /* เสียงพื้นห้องค่อยๆ ปรับตาม (ไม่ต้องรอวัดตอนเริ่ม เผื่อคนเป่าทันที) ลมเป่าใส่ไมค์ดังกว่าพื้นมาก */
  const tick=()=>{if(!live)return;an.getFloatTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];const rms=Math.sqrt(s/buf.length);HB.micLv=rms;
    if(rms<floor*1.6)floor=floor*.97+rms*.03;else floor=Math.min(.06,floor*1.002);
    onLv(Math.max(0,rms-Math.max(.035,floor*2.2)));raf=requestAnimationFrame(tick)};tick();
  return()=>{live=false;cancelAnimationFrame(raf);try{src.disconnect()}catch(e){}ms.getTracks().forEach(t=>t.stop())}};
})();
/* ---------- เสียงเค้ก (ฝั่งคนรับ) ---------- */
HB.cakeSfx={
  rise(){HB.nz&&HB.nz(.9,300,1400,.05,.8);HB.tn&&HB.tn(523,.5,.03,.1);HB.tn&&HB.tn(659,.6,.03,.28);HB.tn&&HB.tn(784,.9,.035,.46)},
  puff(){HB.nz&&HB.nz(.32,700,260,.16,.7)},
  out(){HB.nz&&HB.nz(.55,900,200,.2,.6);HB.nz&&HB.nz(.9,2400,900,.03,1.2,.12,'highpass')},
  fizz(){HB.nz&&HB.nz(.7,5200,2200,.09,1.4,0,'highpass')},
  crackle(){HB.nz&&HB.nz(.03+Math.random()*.03,3000+Math.random()*4000,2500,.05+Math.random()*.05,3)},
  win(){const t=HB.tn;if(!t)return;[523,659,784,1047].forEach((f,i)=>t(f,1.2,.05,i*.11));t(1568,1.6,.025,.5,'triangle')}};
