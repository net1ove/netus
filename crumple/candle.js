/* ห้องใต้แสงเทียน ริมหน้าต่างวิวทะเล (จดหมายยับ รอบ 6 · ซินสั่ง 29 ธ.ค.)
   ไม่เห็นหน้าต่าง/ทะเล — บอกแค่ด้วยแสงจันทร์สีฟ้าจากด้านซ้าย + แสงคลื่นสะท้อนวิบวับบนผนัง + เปลือกหอยบนโต๊ะ + เสียงคลื่นเบาๆ
   CandleRoom.mount(canvas,{dim}) → {resize(), items, poke(x,y), set(k)} · วาดฐานครั้งเดียวตอนปรับจอ แล้วทุกเฟรมวาดแค่เปลวเทียน/แสงคลื่น/ฝุ่น
   CandleRoom.ambient(ctx,dest) → {vol(v), stop()} เสียงคลื่น + เทียนปะทุ
   ไม่ใช้ ctx.filter (Safari) */
(function(){
let rs=7;const R=()=>{rs=(rs*16807)%2147483647;return(rs-1)/2147483646};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
function grain(n,a){const c=mk(n,n),x=c.getContext('2d'),im=x.createImageData(n,n);for(let i=0;i<n*n;i++){const v=128+(R()-.5)*255*a;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}x.putImageData(im,0,0);return c}
function soft(x,path,col,blur,dx,dy){x.save();const m=x.getTransform(),O=30000,d=m.a||1;x.setTransform(m.a,m.b,m.c,m.d,m.e-O*d,m.f);x.shadowColor=col;x.shadowBlur=blur*d;x.shadowOffsetX=O*d+(dx||0)*d;x.shadowOffsetY=(dy||0)*d;x.fillStyle='#000';x.beginPath();path(x);x.fill();x.restore()}
/* ลายแสงคลื่น (caustics) 2 แผ่น ต่อกันได้ไม่มีรอย */
function caustTile(n,seed){rs=seed;const c=mk(n,n),x=c.getContext('2d'),im=x.createImageData(n,n),P=[];for(let i=0;i<5;i++)P.push([1+((R()*3)|0),1+((R()*3)|0),R()*6.28,R()*6.28]);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i/n*6.2832,v=j/n*6.2832;let s=0;for(const p of P)s+=Math.sin(u*p[0]+Math.sin(v*p[1]+p[2])*1.3+p[3]);
    let k=1-Math.min(1,Math.abs(s)*.55);k=Math.pow(k,5);const o=(j*n+i)*4;im.data[o]=210+45*k;im.data[o+1]=228+27*k;im.data[o+2]=255;im.data[o+3]=255*k}
  x.putImageData(im,0,0);return c}
let CT=null;

function layout(W,H){const WIDE=W>H*1.05,U=Math.min(W,H*.62)/390,ty=H*(WIDE?.8:.84);
  /* เทียน: [x, สูง, กว้าง, แบบ] */
  const C=WIDE?[[W*.08,128,40,'p'],[W*.135,84,34,'p'],[W*.87,104,38,'p'],[W*.925,60,42,'j'],[W*.81,50,26,'t']]
             :[[W*.09,96,34,'p'],[W*.19,62,28,'p'],[W*.9,82,32,'p'],[W*.79,46,36,'j']];
  const cs=C.map(([x,h,w,k],i)=>({x,y:ty+(WIDE?14:10)*U+(i%2)*4*U,h:h*U,w:w*U,k,ph:R()*9,out:0}));
  const sh=WIDE?[[W*.27,ty+30*U,22,-.4,'s'],[W*.66,ty+40*U,26,.5,'f'],[W*.71,ty+26*U,14,1.9,'s']]:[[W*.34,ty+36*U,18,-.4,'s'],[W*.62,ty+44*U,22,.5,'f']];
  return {WIDE,U,ty,cs,sh:sh.map(([x,y,r,a,k])=>({x,y,r:r*U,a,k}))}}

function paintBase(x,W,H,L){const {U,ty,WIDE}=L;rs=21;
  /* ผนังปูนสีอุ่นเข้ม */
  let g=x.createLinearGradient(0,0,0,ty);g.addColorStop(0,'#1a1214');g.addColorStop(.55,'#2b1b18');g.addColorStop(1,'#3a241c');x.fillStyle=g;x.fillRect(0,0,W,ty);
  {const mw=24,mh=Math.max(10,Math.round(24*H/W)),m=mk(mw,mh),mx=m.getContext('2d'),im=mx.createImageData(mw,mh);for(let i=0;i<mw*mh;i++){const v=128+(R()-.5)*60;im.data[i*4]=v;im.data[i*4+1]=v*.97;im.data[i*4+2]=v*.94;im.data[i*4+3]=255}mx.putImageData(im,0,0);
    x.save();x.globalAlpha=.35;x.globalCompositeOperation='soft-light';x.imageSmoothingEnabled=true;x.drawImage(m,0,0,W,ty);x.restore()}
  /* แสงจันทร์จากซ้าย (หน้าต่างอยู่นอกจอ) */
  x.save();x.globalCompositeOperation='screen';
  g=x.createRadialGradient(-W*.15,H*.18,0,-W*.15,H*.18,Math.max(W,H)*1.05);g.addColorStop(0,'rgba(110,140,200,.3)');g.addColorStop(.45,'rgba(70,95,150,.1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  const M=moonPoly(W,H,L);soft(x,c=>{c.moveTo(M[0][0],M[0][1]);for(const p of M.slice(1))c.lineTo(p[0],p[1]);c.closePath()},'rgba(150,180,235,.2)',(WIDE?150:60)*U);x.restore();
  /* โต๊ะไม้วอลนัต */
  g=x.createLinearGradient(0,ty,0,H);g.addColorStop(0,'#4a2e20');g.addColorStop(.25,'#3b2419');g.addColorStop(1,'#1f120c');x.fillStyle=g;x.fillRect(0,ty,W,H-ty);
  x.save();x.beginPath();x.rect(0,ty,W,H-ty);x.clip();
  for(let i=0;i<90;i++){const yy=ty+R()*(H-ty),a=.04+R()*.07;x.strokeStyle=R()<.5?`rgba(20,8,4,${a})`:`rgba(150,95,60,${a*.7})`;x.lineWidth=(.6+R()*1.6)*U;x.beginPath();x.moveTo(-10,yy);
    for(let xx=0;xx<=W+20;xx+=W/8)x.quadraticCurveTo(xx+W/16,yy+(R()-.5)*6*U,xx+W/8,yy+(R()-.5)*3*U);x.stroke()}
  for(let i=1;i<4;i++){const xx=W*i/4+(R()-.5)*W*.1;x.fillStyle='rgba(10,4,2,.35)';x.fillRect(xx,ty,1.2*U,H-ty)}
  /* แสงจันทร์ตกบนโต๊ะ */
  x.globalCompositeOperation='screen';g=x.createLinearGradient(0,ty,W*.6,H);g.addColorStop(0,'rgba(120,150,210,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,ty,W,H-ty);x.restore();
  /* ขอบโต๊ะ */
  g=x.createLinearGradient(0,ty-3*U,0,ty+5*U);g.addColorStop(0,'rgba(255,214,170,0)');g.addColorStop(.5,'rgba(255,200,150,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,ty-3*U,W,8*U);
  soft(x,c=>c.rect(-20,ty-4*U,W+40,6*U),'rgba(0,0,0,.45)',14*U,0,-6*U);
  /* เปลือกหอย ปลาดาว (ทะเลอยู่ข้างนอก) */
  for(const s of L.sh)shell(x,s,U);
  /* แสงเทียนอุ่นบนผนังและโต๊ะ */
  x.save();x.globalCompositeOperation='screen';for(const c of L.cs){const gy=c.y-c.h;g=x.createRadialGradient(c.x,gy,0,c.x,gy,(WIDE?420:300)*U);g.addColorStop(0,'rgba(255,150,70,.30)');g.addColorStop(.4,'rgba(200,95,40,.12)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}x.restore();
  /* เงาเทียนบนผนัง/โต๊ะ */
  for(const c of L.cs){soft(x,cc=>cc.ellipse(c.x+6*U,c.y+3*U,c.w*.9,c.w*.22,0,0,7),'rgba(0,0,0,.55)',12*U)}
  for(const c of L.cs)candleBody(x,c,U);
  /* ขอบมืด */
  g=x.createRadialGradient(W*.5,H*.44,Math.min(W,H)*.28,W*.5,H*.5,Math.hypot(W,H)*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,3,4,.62)');x.fillStyle=g;x.fillRect(0,0,W,H);
  {const p=x.createPattern(grain(140,.5),'repeat');x.save();x.globalAlpha=.06;x.globalCompositeOperation='overlay';x.fillStyle=p;x.fillRect(0,0,W,H);x.restore()}}
function moonPoly(W,H,L){const {WIDE,ty}=L;return WIDE?[[W*.0,H*.05],[W*.3,H*.12],[W*.36,ty*.96],[W*.0,ty*.9]]:[[0,H*.08],[W*.74,H*.16],[W*.86,ty*.95],[0,ty*.92]]}
function shell(x,s,U){x.save();x.translate(s.x,s.y);x.rotate(s.a);const r=s.r;
  soft(x,c=>c.ellipse(4*U,4*U,r*1.05,r*.55,0,0,7),'rgba(0,0,0,.5)',8*U);
  if(s.k==='f'){/* ปลาดาว */x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*.82)}x.closePath();
    let g=x.createRadialGradient(-r*.2,-r*.3,0,0,0,r);g.addColorStop(0,'#d98f68');g.addColorStop(1,'#8a4630');x.fillStyle=g;x.fill();
    x.fillStyle='rgba(255,225,190,.55)';for(let i=0;i<16;i++){const a=R()*6.28,d=R()*r*.7;x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d*.8,.9*U,0,7);x.fill()}}
  else{/* หอยพัด */x.beginPath();x.moveTo(0,r*.5);for(let i=0;i<=8;i++){const a=Math.PI*(1.08+i*.105);x.quadraticCurveTo(Math.cos(a-.05)*r*1.08,Math.sin(a-.05)*r*1.08,Math.cos(a)*r,Math.sin(a)*r)}x.closePath();
    let g=x.createLinearGradient(0,-r,0,r*.5);g.addColorStop(0,'#f4e4d2');g.addColorStop(1,'#b89478');x.fillStyle=g;x.fill();
    x.strokeStyle='rgba(120,80,55,.45)';x.lineWidth=1*U;for(let i=1;i<8;i++){const a=Math.PI*(1.08+i*.105);x.beginPath();x.moveTo(0,r*.45);x.lineTo(Math.cos(a)*r*.96,Math.sin(a)*r*.96);x.stroke()}
    x.fillStyle='#c9a98a';x.fillRect(-r*.18,r*.38,r*.36,r*.18)}
  x.restore()}
function candleBody(x,c,U){const {x:cx,y,h,w,k}=c;x.save();
  if(k==='j'){/* เทียนในแก้ว */const jh=h,jw=w;let g=x.createLinearGradient(cx-jw/2,0,cx+jw/2,0);g.addColorStop(0,'rgba(255,220,180,.18)');g.addColorStop(.5,'rgba(255,240,220,.06)');g.addColorStop(1,'rgba(255,220,180,.2)');
    x.fillStyle='#e9d6bf';x.fillRect(cx-jw*.44,y-jh*.62,jw*.88,jh*.62);{const gg=x.createLinearGradient(0,y-jh*.62,0,y);gg.addColorStop(0,'rgba(255,170,80,.25)');gg.addColorStop(1,'rgba(30,15,8,.55)');x.fillStyle=gg;x.fillRect(cx-jw*.44,y-jh*.62,jw*.88,jh*.62)}x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(cx-jw/2,y-jh,jw,jh,4*U):x.rect(cx-jw/2,y-jh,jw,jh);x.fill();
    x.strokeStyle='rgba(255,235,210,.35)';x.lineWidth=1.2*U;x.stroke();x.fillStyle='rgba(255,255,255,.22)';x.fillRect(cx-jw*.36,y-jh*.92,2.4*U,jh*.75);c.top=y-jh*.62}
  else{const top=y-h;let g=x.createLinearGradient(cx-w/2,0,cx+w/2,0);g.addColorStop(0,'#c7ad8f');g.addColorStop(.35,'#f6e8d4');g.addColorStop(1,'#a88e72');x.fillStyle=g;
    x.beginPath();x.moveTo(cx-w/2,y);x.lineTo(cx-w/2,top+w*.12);x.quadraticCurveTo(cx,top-w*.06,cx+w/2,top+w*.12);x.lineTo(cx+w/2,y);x.closePath();x.fill();
    /* หยดเทียน */x.fillStyle='rgba(255,246,232,.85)';for(let i=0;i<3;i++){const dx=cx-w*.35+R()*w*.7,dl=h*(.08+R()*.18);x.beginPath();x.ellipse(dx,top+w*.1+dl/2,w*.06,dl/2,0,0,7);x.fill()}
    g=x.createLinearGradient(0,top,0,y);g.addColorStop(0,'rgba(255,190,120,.18)');g.addColorStop(.35,'rgba(40,20,10,.12)');g.addColorStop(1,'rgba(20,10,5,.62)');x.fillStyle=g;x.fillRect(cx-w/2-1,top-w*.1,w+2,h+w*.1);
    /* แสงทะลุขี้ผึ้ง */g=x.createRadialGradient(cx,top+w*.1,0,cx,top+w*.1,w*.9);g.addColorStop(0,'rgba(255,190,110,.55)');g.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=g;x.fillRect(cx-w/2,top-w*.1,w,w);c.top=top+w*.04}
  x.strokeStyle='#2a1a12';x.lineWidth=1.6*U;x.beginPath();x.moveTo(c.x,c.top);x.lineTo(c.x+1*U,c.top-6*U);x.stroke();x.restore()}

function mount(cv,opt){opt=opt||{};let W=0,H=0,d=1,base=null,L=null,cc=null,ccx=null,mask=null,last=0,t=0,dust=[],dim=opt.dim||0;const x=cv.getContext('2d');
  function resize(){W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;d=Math.min(1.5,devicePixelRatio||1);cv.width=Math.round(W*d);cv.height=Math.round(H*d);
    rs=3;L=layout(W,H);base=mk(W*d,H*d);const bx=base.getContext('2d');bx.setTransform(d,0,0,d,0,0);paintBase(bx,W,H,L);
    if(!CT)CT=[caustTile(128,5),caustTile(128,9)];
    const q=.5;cc=mk(W*q,H*q);ccx=cc.getContext('2d');mask=mk(W*q,H*q);const mx=mask.getContext('2d');mx.scale(q,q);const M=moonPoly(W,H,L);
    soft(mx,c=>{c.moveTo(M[0][0],M[0][1]);for(const p of M.slice(1))c.lineTo(p[0],p[1]);c.closePath()},'#fff',(L.WIDE?150:90)*L.U);
    {const xr=Math.max(M[1][0],M[2][0]),gg=mx.createLinearGradient(0,0,xr,0);gg.addColorStop(0,'rgba(0,0,0,1)');gg.addColorStop(.55,'rgba(0,0,0,.6)');gg.addColorStop(1,'rgba(0,0,0,0)');mx.globalCompositeOperation='destination-in';mx.fillStyle=gg;mx.fillRect(0,0,W,H);
     const gv=mx.createLinearGradient(0,0,0,L.ty);gv.addColorStop(0,'rgba(0,0,0,.35)');gv.addColorStop(.4,'rgba(0,0,0,1)');gv.addColorStop(1,'rgba(0,0,0,.5)');mx.fillStyle=gv;mx.fillRect(0,0,W,H)}
    dust=[];for(let i=0;i<(L.WIDE?46:28);i++)dust.push({u:Math.random(),v:Math.random(),s:.4+Math.random(),p:Math.random()*9});
    api.items=L.cs.map((c,i)=>({k:'candle',i,x:c.x,y:(c.top||c.y-c.h)-14*L.U,r:Math.max(26*L.U,c.w*.8)})).concat(L.sh.map(s=>({k:s.k==='f'?'star':'shell',x:s.x,y:s.y,r:s.r*1.4})));
    draw(0)}
  function flame(c,i){const U=L.U,k=c.out;if(k>=1)return;const fl=Math.sin(t*9+c.ph)*.5+Math.sin(t*13.7+c.ph*2)*.3+Math.sin(t*3.1+c.ph)*.4,sway=Math.sin(t*2.2+c.ph)*2.2*U+(c.gust||0)*8*U,fh=(17+fl*2.2)*U*(1-k*.9),fw=5.6*U*(1-k*.5),bx=c.x+1*U,by=c.top-5*U;
    /* แสงอุ่นรอบเทียน */let g=x.createRadialGradient(bx,by-fh*.4,0,bx,by-fh*.4,(150+fl*8)*U*(1-k));g.addColorStop(0,`rgba(255,180,90,${.3*(1-k)})`);g.addColorStop(.35,`rgba(255,140,60,${.1*(1-k)})`);g.addColorStop(1,'rgba(255,120,40,0)');
    x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(bx-200*U,by-220*U,400*U,400*U);
    x.save();x.translate(bx,by);x.globalCompositeOperation='lighter';
    g=x.createRadialGradient(0,-fh*.35,0,0,-fh*.35,fh);g.addColorStop(0,'rgba(255,240,200,.9)');g.addColorStop(.5,'rgba(255,170,70,.45)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;
    x.beginPath();x.moveTo(-fw,0);x.bezierCurveTo(-fw*1.1,-fh*.5,sway*.6-fw*.3,-fh*.85,sway,-fh*1.25);x.bezierCurveTo(sway*.6+fw*.3,-fh*.85,fw*1.1,-fh*.5,fw,0);x.quadraticCurveTo(0,fw*.9,-fw,0);x.fill();
    x.globalCompositeOperation='source-over';x.fillStyle='rgba(70,110,220,.55)';x.beginPath();x.ellipse(0,-1*U,fw*.45,fw*.55,0,0,7);x.fill();x.restore();
    if(c.gust)c.gust*=.92}
  function draw(dt){t+=dt;x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.drawImage(base,0,0,W,H);
    /* แสงคลื่นทะเลสะท้อนบนผนัง */
    const q=cc.width/W,cw=cc.width,ch=cc.height;ccx.setTransform(1,0,0,1,0,0);ccx.globalCompositeOperation='source-over';ccx.clearRect(0,0,cw,ch);ccx.globalAlpha=1;
    const sz=(L.WIDE?300:240)*L.U*q;for(let k=0;k<2;k++){const ox=((t*(k?-9:6))*q%sz+sz)%sz,oy=((t*(k?4:-7))*q%sz+sz)%sz;ccx.save();ccx.globalAlpha=k?.7:.85;ccx.translate(-ox,-oy);ccx.transform(1,0,-.18,1,0,0);ccx.scale(sz/128,sz/128*.5);
      const P=ccx.createPattern(CT[k],'repeat');ccx.fillStyle=P;ccx.fillRect(0,0,(cw+sz*2)*128/sz,(ch+sz*2)*128/sz/.5);ccx.restore()}
    ccx.globalCompositeOperation='destination-in';ccx.drawImage(mask,0,0);
    x.save();x.globalCompositeOperation='screen';x.globalAlpha=(.13+.04*Math.sin(t*.7))*(1-dim*.6);x.drawImage(cc,0,0,W,H);x.restore();
    /* เปลวเทียน */
    for(let i=0;i<L.cs.length;i++){const c=L.cs[i];if(c.dead&&c.out<1)c.out=Math.min(1,c.out+dt*3);else if(!c.dead&&c.out>0)c.out=Math.max(0,c.out-dt*2);flame(c,i)}
    x.globalCompositeOperation='source-over';
    /* ฝุ่นในแสงจันทร์ */
    x.globalCompositeOperation='lighter';for(const p of dust){p.u+=dt*.004*p.s;p.v-=dt*.003*p.s;if(p.u>1)p.u-=1;if(p.v<0)p.v+=1;const px=p.u*W*(L.WIDE?.45:.8),py=H*.1+p.v*L.ty*.85,a=(.18+.18*Math.sin(t*1.2+p.p))*(1-dim*.5);
      x.fillStyle=`rgba(200,220,255,${a})`;x.beginPath();x.arc(px,py,(.7+p.s*.8)*L.U,0,7);x.fill()}
    x.globalCompositeOperation='source-over';if(dim>0){x.fillStyle=`rgba(8,4,4,${dim*.45})`;x.fillRect(0,0,W,H)}}
  function loop(ts){const dt=Math.min(.08,(ts-(last||ts))/1000);if(ts-last>=30||!last){last=ts;if(W>40&&H>40)draw(dt)}requestAnimationFrame(loop)}
  const api={items:[],resize,
    poke(px,py){/* แตะเทียน = เป่าดับ/จุดใหม่ ; ใกล้ๆ = ไฟไหว */let hit=null;for(const c of L.cs){const dd=Math.hypot(px-c.x,py-(c.top-14*L.U));if(dd<Math.max(26*L.U,c.w*.8))hit=c;else if(dd<160*L.U)c.gust=(px<c.x?1:-1)*(1-dd/(160*L.U))}
      if(hit){hit.dead=!hit.dead;if(!hit.dead)hit.out=1;return hit.dead?'out':'lit'}return null},
    breeze(v){for(const c of L.cs)c.gust=(c.gust||0)+v},
    set(k,v){if(k==='dim')dim=v}};
  resize();requestAnimationFrame(loop);return api}

/* เสียงบรรยากาศ: คลื่นทะเลไกลๆ (noise กรองต่ำ หายใจเข้าออก) + เทียนปะทุเบาๆ */
function ambient(ac,dest){const sr=ac.sampleRate,len=sr*4,b=ac.createBuffer(1,len,sr),dd=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;dd[i]=l*3.2}
  const src=ac.createBufferSource();src.buffer=b;src.loop=true;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;const sw=ac.createGain();sw.gain.value=.0;const out=ac.createGain();out.gain.value=0;
  src.connect(lp);lp.connect(sw);sw.connect(out);out.connect(dest);src.start();
  let on=true,tm=null;const wave=()=>{if(!on)return;const t=ac.currentTime,p=5.5+Math.random()*3.5;sw.gain.cancelScheduledValues(t);sw.gain.setValueAtTime(sw.gain.value,t);sw.gain.linearRampToValueAtTime(.55+Math.random()*.3,t+p*.38);sw.gain.linearRampToValueAtTime(.12,t+p);
    lp.frequency.setValueAtTime(lp.frequency.value,t);lp.frequency.linearRampToValueAtTime(620,t+p*.4);lp.frequency.linearRampToValueAtTime(300,t+p);tm=setTimeout(wave,p*1000)};wave();
  let ct=null;const crack=()=>{if(!on)return;const t=ac.currentTime,n=1+((Math.random()*3)|0);for(let i=0;i<n;i++){const s=ac.createBufferSource();s.buffer=b;const g=ac.createGain(),hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;
    const tt=t+i*.03+Math.random()*.02;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.05+Math.random()*.05,tt+.002);g.gain.exponentialRampToValueAtTime(.0005,tt+.04);s.connect(hp);hp.connect(g);g.connect(out);s.start(tt,Math.random()*3,.06)}
    ct=setTimeout(crack,1800+Math.random()*4200)};ct=setTimeout(crack,1500);
  return {vol(v,s){const t=ac.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(v,t+(s==null?1.5:s))},stop(){on=false;clearTimeout(tm);clearTimeout(ct);try{src.stop()}catch(e){}}}}

window.CandleRoom={mount,ambient};
})();
