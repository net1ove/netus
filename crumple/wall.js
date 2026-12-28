/* ผนังกระดาษตกแต่ง + แสงหน้าต่างจริง (จดหมายยับ รอบ 5 · ซินสั่ง 29 ธ.ค.)
   paintWall(canvas,W,H,dpr) วาดผนังครั้งเดียวตอนปรับขนาดจอ · paintLeaf(canvas,W,H,dpr) เงาใบไม้ (ไว้ขยับด้วย CSS)
   คืนรายการของตกแต่ง [{k,x,y,r}] ไว้แตะเล่น · ใช้ทั้งหน้าเล่น (index.html) และหน้ากรอก (form.html)
   ไม่ใช้ ctx.filter (Safari ไม่รองรับ) → เบลอด้วยเงา (shadowBlur) แทน */
(function(){
let rs=1;const R=()=>{rs=(rs*16807)%2147483647;return(rs-1)/2147483646};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
/* เติมเฉพาะ "เงา" ของรูปทรง (เบลอนุ่ม) · path วาดในพิกัดปัจจุบัน */
function soft(x,d,path,col,blur,dx,dy,op){x.save();const m=x.getTransform(),O=30000;x.setTransform(m.a,m.b,m.c,m.d,m.e-O,m.f);
  x.shadowColor=col;x.shadowBlur=blur*d;x.shadowOffsetX=O+(dx||0)*d;x.shadowOffsetY=(dy||0)*d;if(op)x.globalCompositeOperation=op;x.fillStyle='#000';x.beginPath();path(x);x.fill();x.restore()}
function grain(n,a){const c=mk(n,n),x=c.getContext('2d'),im=x.createImageData(n,n);for(let i=0;i<n*n;i++){const v=128+(R()-.5)*255*a;im.data[i*4]=v;im.data[i*4+1]=v;im.data[i*4+2]=v;im.data[i*4+3]=255}x.putImageData(im,0,0);return c}
function hex(c,k){const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)));return`rgb(${f(r)},${f(g)},${f(b)})`}
/* ค่ากลางที่หน้าเล่นใช้ต่อ (ตำแหน่งแสง) */
const LIGHT={};

window.paintWall=function(cv,W,H,dpr){rs=11;const x=cv.getContext('2d');cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);
  const WIDE=W>H*1.05,U=Math.min(W,H*.62)/390,items=[];const SX=-7*U,SY=11*U;/* แสงมาจากขวาบน → เงาตกซ้ายล่าง */
  /* 1) ผนังปูนสีครีมอมชมพู + ลายปูนด่างนุ่มๆ + เกรนละเอียด */
  let gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ecdccb');gr.addColorStop(.6,'#e6d2bf');gr.addColorStop(1,'#dcc4ae');x.fillStyle=gr;x.fillRect(0,0,W,H);
  {const mw=28,mh=Math.max(10,Math.round(28*H/W)),m=mk(mw,mh),mx=m.getContext('2d'),im=mx.createImageData(mw,mh);for(let i=0;i<mw*mh;i++){const v=128+(R()-.5)*70;im.data[i*4]=v;im.data[i*4+1]=v*.98;im.data[i*4+2]=v*.95;im.data[i*4+3]=255}mx.putImageData(im,0,0);
    x.save();x.imageSmoothingEnabled=true;x.globalAlpha=.32;x.globalCompositeOperation='soft-light';x.drawImage(m,0,0,W,H);x.restore()}
  {const p=x.createPattern(grain(160,.55),'repeat');x.save();x.globalAlpha=.07;x.globalCompositeOperation='overlay';x.fillStyle=p;x.fillRect(0,0,W,H);x.restore()}
  /* 2) บัวผนัง + แผงไม้ทาสีชมพูหม่นด้านล่าง */
  const py=H*(WIDE?.8:.865);
  gr=x.createLinearGradient(0,py,0,H);gr.addColorStop(0,'#d6ada0');gr.addColorStop(1,'#c99a8c');x.fillStyle=gr;x.fillRect(0,py,W,H-py);
  {const n=Math.max(2,Math.round(W/(WIDE?260:180))),gw=W/n,mt=14*U,mb=12*U;for(let i=0;i<n;i++){const rx=i*gw+gw*.12,rw=gw*.76,ry=py+mt+8*U,rh=H-py-mt-mb-8*U;if(rh<16)break;
    x.strokeStyle='rgba(255,236,228,.55)';x.lineWidth=1.6*U;x.strokeRect(rx+1.2*U,ry+1.2*U,rw,rh);x.strokeStyle='rgba(110,60,50,.28)';x.strokeRect(rx,ry,rw,rh)}}
  soft(x,dpr,c=>c.rect(-20,py,W+40,10*U),'rgba(90,50,40,.35)',10*U,0,8*U);
  gr=x.createLinearGradient(0,py-7*U,0,py+9*U);gr.addColorStop(0,'#f7ece2');gr.addColorStop(.45,'#efe0d2');gr.addColorStop(1,'#d9c0ae');x.fillStyle=gr;x.fillRect(0,py-7*U,W,16*U);
  x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,py-7*U,W,1.2*U);
  /* 3) แสงแดดลอดหน้าต่าง (เป็นช่องกระจก 2×3 เอียงตามมุมแดด) */
  const lx=WIDE?W*.5:W*.34,ly=H*(WIDE?.12:.1),pw=WIDE?W*.36:W*.78,ph=H*(WIDE?.62:.5),sk=.42;Object.assign(LIGHT,{x:lx+pw*.5-ph*sk*.5,y:ly+ph*.5,w:pw,h:ph});
  x.save();x.globalCompositeOperation='screen';
  gr=x.createRadialGradient(W*1.05,-H*.05,0,W*1.05,-H*.05,Math.max(W,H)*1.15);gr.addColorStop(0,'rgba(255,214,160,.42)');gr.addColorStop(.55,'rgba(255,200,150,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();
  const P=(u,v)=>[lx+u*pw-v*ph*sk,ly+v*ph],gap=.045;
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){const u0=i/2+gap/2,u1=(i+1)/2-gap/2,v0=j/3+gap/2,v1=(j+1)/3-gap/2;
    soft(x,dpr,c=>{const a=P(u0,v0),b=P(u1,v0),cc=P(u1,v1),d=P(u0,v1);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(cc[0],cc[1]);c.lineTo(d[0],d[1]);c.closePath()},'rgba(255,238,205,.72)',(WIDE?26:20)*U,0,0,'screen')}
  /* 4) ขอบมืดรอบจอ */
  gr=x.createRadialGradient(W*.55,H*.42,Math.min(W,H)*.2,W*.5,H*.5,Math.hypot(W,H)*.62);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(70,40,28,.34)');x.fillStyle=gr;x.fillRect(0,0,W,H);

  /* ===== ของตกแต่งกระดาษ (มีเงาตกบนผนัง) ===== */
  /* พัดกระดาษจีบ */
  function fan(cx,cy,r,c0,c1){const N=36;soft(x,dpr,c=>c.arc(cx,cy,r*.99,0,7),'rgba(80,45,30,.36)',16*U,SX*1.2,SY*1.2);
    for(let i=0;i<N;i++){const a0=i/N*Math.PI*2,a1=(i+1)/N*Math.PI*2,am=(a0+a1)/2,lit=.86+.18*Math.cos(am-(-Math.PI/4));
      const g2=x.createRadialGradient(cx,cy,r*.12,cx,cy,r);g2.addColorStop(0,hex(i%2?c1:c0,lit*.82));g2.addColorStop(1,hex(i%2?c1:c0,lit));x.fillStyle=g2;
      x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a0)*r*.955,cy+Math.sin(a0)*r*.955);x.lineTo(cx+Math.cos(am)*r,cy+Math.sin(am)*r);x.lineTo(cx+Math.cos(a1)*r*.955,cy+Math.sin(a1)*r*.955);x.closePath();x.fill()}
    x.strokeStyle='rgba(120,70,50,.12)';x.lineWidth=.6*U;for(let i=0;i<N;i++){const a=i/N*Math.PI*2;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r*.955,cy+Math.sin(a)*r*.955);x.stroke()}
    soft(x,dpr,c=>c.arc(cx,cy,r*.2,0,7),'rgba(80,45,30,.4)',6*U,SX*.4,SY*.4);
    const g3=x.createRadialGradient(cx+r*.05,cy-r*.06,0,cx,cy,r*.2);g3.addColorStop(0,'#fbf2e6');g3.addColorStop(1,'#e8d3bd');x.fillStyle=g3;x.beginPath();x.arc(cx,cy,r*.2,0,7);x.fill();
    items.push({k:'fan',x:cx,y:cy,r})}
  /* ดาวกระดาษพับ 3D */
  function star(cx,cy,r,col,rot){const pts=[];for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,rr=i%2?r*.43:r;pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}
    soft(x,dpr,c=>{pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()},'rgba(80,45,30,.38)',7*U,SX*.7,SY*.7);
    for(let i=0;i<10;i++){const a=pts[i],b=pts[(i+1)%10],mxa=(a[0]+b[0])/2-cx,mya=(a[1]+b[1])/2-cy,ang=Math.atan2(mya,mxa),lit=.8+.26*Math.cos(ang-(-Math.PI/4))+(i%2?-.05:.05);
      x.fillStyle=hex(col,lit);x.beginPath();x.moveTo(cx,cy);x.lineTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.closePath();x.fill()}
    items.push({k:'star',x:cx,y:cy,r})}
  /* หัวใจกระดาษพับ */
  function heart(cx,cy,s,col,a){const hp=c=>{c.moveTo(0,s*.42);c.bezierCurveTo(-s*1.15,-s*.3,-s*.48,-s*1.05,0,-s*.46);c.bezierCurveTo(s*.48,-s*1.05,s*1.15,-s*.3,0,s*.42)};
    x.save();x.translate(cx,cy);x.rotate(a);soft(x,dpr,hp,'rgba(80,40,30,.38)',7*U,SX*.75,SY*.75);
    x.fillStyle=hex(col,1.06);x.beginPath();hp(x);x.fill();x.save();x.beginPath();x.rect(0,-s*1.2,s*1.3,s*2);x.clip();x.fillStyle=hex(col,.84);x.beginPath();hp(x);x.fill();x.restore();
    x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=.8*U;x.beginPath();x.moveTo(0,-s*.44);x.lineTo(0,s*.4);x.stroke();x.restore();items.push({k:'heart',x:cx,y:cy,r:s})}
  /* เส้นด้ายห้อยหัวใจ */
  function heartLine(hx,y1,n){const cols=['#d9645f','#efb1a8','#f4e6d4','#c8504e'];soft(x,dpr,c=>c.rect(hx-.6*U,-10,1.2*U,y1),'rgba(70,40,30,.4)',3*U,SX*.5,SY*.4);
    x.strokeStyle='rgba(255,250,240,.9)';x.lineWidth=1.1*U;x.beginPath();x.moveTo(hx,-10);x.lineTo(hx,y1);x.stroke();
    for(let i=0;i<n;i++){const y=y1*(.22+i*.78/n),s=(13+R()*5)*U;heart(hx+(R()-.5)*2*U,y,s,cols[i%cols.length],(R()-.5)*.3)}}
  /* ธงราวกระดาษ */
  function bunting(y0,sag,fw,fh){const cols=['#e7b3b0','#c9a27a','#f6ecdc','#a9b8a0','#d48a6a','#efd2a4'],x0=-W*.04,x1=W*1.04;
    const pt=t=>[x0+(x1-x0)*t,y0+4*sag*t*(1-t)],tan=t=>Math.atan2(4*sag*(1-2*t),x1-x0);
    soft(x,dpr,c=>{for(let i=0;i<=40;i++){const p=pt(i/40);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let i=40;i>=0;i--){const p=pt(i/40);c.lineTo(p[0],p[1]+1.4*U)}c.closePath()},'rgba(70,40,30,.42)',3*U,SX*.9,SY*1.1);
    x.strokeStyle='#b08a64';x.lineWidth=1.5*U;x.beginPath();for(let i=0;i<=40;i++){const p=pt(i/40);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.stroke();
    const n=Math.max(5,Math.round((x1-x0)/(fw*1.22)));for(let i=0;i<n;i++){const t=(i+.5)/n,p=pt(t),a=tan(t)+(R()-.5)*.14,col=cols[i%cols.length],pat=i%3;
      x.save();x.translate(p[0],p[1]);x.rotate(a);const fp=c=>{c.moveTo(-fw/2,0);c.lineTo(fw/2,0);c.lineTo(fw*.06,fh*.97);c.quadraticCurveTo(0,fh*1.02,-fw*.06,fh*.97);c.closePath()};
      soft(x,dpr,fp,'rgba(70,40,30,.3)',10*U,SX*1.4,SY*1.5);
      const g2=x.createLinearGradient(0,0,0,fh);g2.addColorStop(0,hex(col,.92));g2.addColorStop(.25,hex(col,1.04));g2.addColorStop(1,hex(col,.96));x.fillStyle=g2;x.beginPath();fp(x);x.fill();
      x.save();x.beginPath();fp(x);x.clip();
      if(pat===1){x.fillStyle='rgba(255,252,244,.75)';for(let yy=fh*.18;yy<fh;yy+=fh*.18)for(let xx=-fw/2+((yy/fh*5)%2)*fw*.09;xx<fw/2;xx+=fw*.18){x.beginPath();x.arc(xx,yy,1.5*U,0,7);x.fill()}}
      if(pat===2){x.strokeStyle='rgba(255,252,244,.5)';x.lineWidth=2.2*U;for(let k=-3;k<6;k++){x.beginPath();x.moveTo(-fw,k*fh*.16);x.lineTo(fw,k*fh*.16+fw*.6);x.stroke()}}
      x.fillStyle='rgba(60,30,20,.07)';x.fillRect(0,0,fw,fh);/* ด้านขวาของรอยพับเข้มกว่านิด */
      x.fillStyle='rgba(60,30,20,.13)';x.fillRect(-fw,0,fw*2,3.2*U);x.restore();
      x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.8*U;x.beginPath();x.moveTo(-fw/2+1,1);x.lineTo(fw*.04,fh*.95);x.stroke();
      x.restore();items.push({k:'flag',x:p[0],y:p[1]+fh*.45,r:fw*.5})}}
  /* ป้ายกระดาษคราฟต์ติดเทป (จอกว้าง) */
  function tag(cx,cy,w,h,a){x.save();x.translate(cx,cy);x.rotate(a);const tp=c=>{c.moveTo(-w/2+h*.3,-h/2);c.lineTo(w/2,-h/2);c.lineTo(w/2,h/2);c.lineTo(-w/2+h*.3,h/2);c.lineTo(-w/2,0);c.closePath()};
    soft(x,dpr,tp,'rgba(70,40,30,.34)',8*U,SX,SY);x.fillStyle='#d6b48c';x.beginPath();tp(x);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.fillRect(-w/2,-h/2,w,h*.4);
    x.fillStyle='#ecdccb';x.beginPath();x.arc(-w/2+h*.42,0,h*.12,0,7);x.fill();x.strokeStyle='rgba(120,80,50,.5)';x.lineWidth=.8*U;x.stroke();
    x.strokeStyle='rgba(90,55,35,.55)';x.lineWidth=1.3*U;x.lineCap='round';const hs=h*.24;x.beginPath();x.moveTo(w*.12,hs*.5);x.bezierCurveTo(w*.12-hs*1.1,-hs*.3,w*.12-hs*.5,-hs*1.1,w*.12,-hs*.45);x.bezierCurveTo(w*.12+hs*.5,-hs*1.1,w*.12+hs*1.1,-hs*.3,w*.12,hs*.5);x.stroke();
    x.fillStyle='rgba(255,246,230,.72)';x.save();x.rotate(-.2);x.fillRect(w*.18,-h*.66,w*.34,h*.3);x.restore();x.restore();items.push({k:'tag',x:cx,y:cy,r:w*.5})}

  if(WIDE){fan(W*.09,H*.36,Math.min(W*.085,H*.15),'#efc9c2','#f7e6dc');fan(W*.92,H*.6,Math.min(W*.075,H*.13),'#d9b99a','#efe0cc');
    heartLine(W*.81,H*.46,4);tag(W*.13,H*.66,86*U,38*U,-.12);
    [[.2,.55,20,'#e4c08a',.2],[.24,.73,12,'#f2e6d4',.7],[.73,.27,15,'#e9b7b0',.1],[.86,.82,13,'#e4c08a',.9],[.06,.8,11,'#f2e6d4',.4],[.67,.75,10,'#e4c08a',1.2]].forEach(s=>star(W*s[0],H*s[1],s[2]*U,s[3],s[4]));
    bunting(H*.035,H*.07,40*U,52*U)}
  else{fan(-W*.06,H*.24,W*.22,'#efc9c2','#f7e6dc');fan(W*1.05,H*.74,W*.2,'#d9b99a','#efe0cc');
    heartLine(W*.94,H*.5,4);
    [[.07,.47,14,'#e4c08a',.2],[.12,.63,9,'#f2e6d4',.7],[.89,.6,11,'#e9b7b0',.3],[.06,.8,12,'#e4c08a',.9],[.8,.9,9,'#f2e6d4',.5]].forEach(s=>star(W*s[0],H*s[1],s[2]*U,s[3],s[4]));
    bunting(H*.028,H*.05,34*U,44*U)}
  return items};

/* เงาใบไม้ในแสงแดด (ผืนแยก ให้ส่ายด้วย CSS) */
window.paintLeaf=function(cv,W,H,dpr){rs=23;const x=cv.getContext('2d');cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  const U=Math.min(W,H*.62)/390,L=LIGHT;if(!L.w)return;const col='rgba(85,58,42,.3)';
  const br=[[L.x+L.w*.55,L.y-L.h*.55,2.3,1],[L.x+L.w*.62,L.y-L.h*.05,2.75,.8],[L.x+L.w*.5,L.y+L.h*.4,2.2,.7]];
  br.forEach(([bx,by,ang,sc])=>{const len=L.w*.55*sc,ex=bx+Math.cos(ang)*len,ey=by+Math.sin(ang)*len;
    soft(x,dpr,c=>{c.moveTo(bx,by);c.quadraticCurveTo((bx+ex)/2,(by+ey)/2+len*.1,ex,ey);c.lineTo(ex+2*U,ey+2*U);c.quadraticCurveTo((bx+ex)/2+2*U,(by+ey)/2+len*.1+2*U,bx+2*U,by+2*U);c.closePath()},col,4*U,0,0);
    const n=9;for(let i=1;i<=n;i++){const t=i/(n+1),px=bx+(ex-bx)*t,py=by+(ey-by)*t+len*.1*4*t*(1-t)*.5,side=i%2?1:-1,la=ang+side*(.9+R()*.4),ll=(16+R()*14)*U*sc,lw=ll*.36;
      soft(x,dpr,c=>{c.ellipse(px+Math.cos(la)*ll*.55,py+Math.sin(la)*ll*.55,ll*.55,lw,la,0,7)},col,(5+R()*5)*U,0,0)}});
  return 1};
})();
