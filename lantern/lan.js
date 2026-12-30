/* โคมกระดาษสา วาดด้วย canvas 2D — ใช้ร่วมกันระหว่าง index.html (คนรับ) และ form.html (คนทำ)
   ตัวโคมวาดเป็นแถบแนวนอนทีละแถว ทำให้โคมพับ/คลี่/พลิ้ว/พองลมได้จากพื้นผิวเดียวกัน */
(function(){
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const off=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
let seed=1;const R=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const TW=360,TH=480;
/* ตำแหน่งตะเข็บกาวระหว่างแผ่นกระดาษ (มองเป็นทรงกระบอก) */
const SEAMS=[-64,-23,17,56].map(d=>.5+.5*Math.sin(d*Math.PI/180));
const INK=[TW*.17,TH*.29,TW*.66,TH*.5];/* ช่องคำอธิษฐานบนผิวโคม */
const PHO=[TW*.21,TH*.2,TW*.58,TH*.44];/* ช่องรูป (เห็นตอนไฟติด) */

/* แผนที่ความหนาของกระดาษสา: เส้นใย + ปื้นหนาบาง (ไฟส่องจากข้างในจะเห็นชัด) */
let FIB=null;function fib(){if(FIB)return FIB;seed=7;const c=off(TW,TH),x=c.getContext('2d');
  x.fillStyle='#c4c4c4';x.fillRect(0,0,TW,TH);
  for(let i=0;i<320;i++){const px=R()*TW,py=R()*TH,r=8+R()*38,v=R()<.55?255:110,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(${v},${v},${v},${.05+R()*.08})`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=gr;x.fillRect(px-r,py-r,r*2,r*2)}
  x.lineCap='round';
  for(let i=0;i<1100;i++){const px=R()*TW,py=R()*TH,l=5+R()*R()*70,a=R()*Math.PI*2,k=R()<.62?80:240;x.strokeStyle=`rgba(${k},${k},${k},${.07+R()*.2})`;x.lineWidth=.35+R()*1.15;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.7)*l*.5,py+Math.sin(a+.7)*l*.5,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  return FIB=c}
/* ริ้วยับแนวตั้ง ตอนโคมยังไม่พองลม */
let WRK=null;function wrk(){if(WRK)return WRK;seed=19;const c=off(TW,TH),x=c.getContext('2d');
  for(let i=0;i<26;i++){const px=R()*TW,w=4+R()*14,y0=R()*TH*.3,y1=TH*(.55+R()*.45),dark=R()<.55;
    const gr=x.createLinearGradient(px-w,0,px+w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,dark?'rgba(30,20,10,.35)':'rgba(255,250,235,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gr;x.beginPath();x.moveTo(px-w,y0);x.quadraticCurveTo(px+(R()-.5)*20,(y0+y1)/2,px-w*.3,y1);x.lineTo(px+w*.3,y1);x.quadraticCurveTo(px+(R()-.5)*20,(y0+y1)/2,px+w,y0);x.fill()}
  return WRK=c}

function seams(x,col,w){SEAMS.forEach(s=>{const sx=s*TW,k=Math.cos(Math.asin(clamp(s*2-1,-1,1)))*.8+.2;x.fillStyle=col;x.fillRect(sx-w*k/2,TH*.06,w*k,TH);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(sx+w*k/2,TH*.06,1,TH)});
  x.fillStyle=col;x.fillRect(0,TH*.06,TW,w*.7)}
/* ผิวโคมตอนไม่มีไฟ (แสงจันทร์) */
/* สีกระดาษโคม (ลูกค้าเลือกในฟอร์ม) · d = ตอนไม่มีไฟ (ก่อนย้อมแสงจันทร์) · s = กระดาษในฟอร์ม/การ์ด · l = ไฟติด ไล่จากแกนกลางออกขอบ · e/m/v/sm = สีเงาขอบ/กลาง/บน/รอยต่อ */
const PAPER={
  cream:{n:'ครีม',en:'Cream',d:'#ece3cf',s:'#f2e4c8',l:['#fffbe6','#ffe7a4','#ffbd63','#f08a3a','#b84d1c'],e:'150,50,15',m:'230,140,70',v:'140,50,20',sm:'150,60,20'},
  white:{n:'ขาว',en:'White',d:'#f5f2ec',s:'#f8f5ee',l:['#fffef8','#fff3d2','#ffdca0','#f5b46a','#c98244'],e:'160,90,40',m:'240,190,120'},
  red:{n:'แดง',en:'Red',d:'#c95a4c',s:'#d4604e',l:['#ffe9cf','#ffab7c','#f0583e','#c42626','#741018'],e:'105,12,18',m:'230,80,60'},
  gold:{n:'ทอง',en:'Gold',d:'#e2bf6e',s:'#ecc97a',l:['#fffbe2','#ffe38c','#f8c040','#dc921c','#8c520e'],e:'130,72,8',m:'240,170,60'},
  pink:{n:'ชมพู',en:'Pink',d:'#efbcc3',s:'#f4c6cc',l:['#fff4ef','#ffd0cc','#fa9fa8','#e0637c','#922e48'],e:'140,36,66',m:'240,140,160'},
  sky:{n:'ฟ้า',en:'Sky',d:'#bfd3e6',s:'#c9dcee',l:['#fffcef','#e2f0ff','#a9cdf2','#6c9ad2','#34548c'],e:'36,56,104',m:'140,180,230'}};
/* สีหมึก + ฟอนต์ลายมือฟีลจดหมาย (ลูกค้าเลือก 1 ฟอนต์ ใช้ทั้งงาน · ค่าเริ่มต้น sriracha) */
const INKC={white:{n:'ขาว',en:'White',c:'255,250,240',lt:1},brown:{n:'น้ำตาลเข้ม',en:'Dark brown',c:'52,30,18'},black:{n:'ดำ',en:'Black',c:'26,24,30'},red:{n:'แดงชาด',en:'Vermilion',c:'168,34,26'},gold:{n:'ทอง',en:'Gold',c:'146,100,26'},indigo:{n:'คราม',en:'Indigo',c:'34,48,116'}};
const FONTS={sriracha:{f:'Sriracha',w:400},itim:{f:'Itim',w:400},mali:{f:'Mali',w:500}};
const pk=k=>PAPER[k]?k:'cream';
const BDm={},BLm={};function baseD(k){k=pk(k);if(BDm[k])return BDm[k];const P=PAPER[k],c=off(TW,TH),x=c.getContext('2d');
  x.fillStyle=P.d;x.fillRect(0,0,TW,TH);
  x.globalCompositeOperation='multiply';x.globalAlpha=.42;x.drawImage(fib(),0,0);x.globalAlpha=1;
  let gr=x.createLinearGradient(0,0,TW,0);gr.addColorStop(0,'rgba(40,46,86,.62)');gr.addColorStop(.18,'rgba(90,96,130,.2)');gr.addColorStop(.55,'rgba(255,255,255,0)');gr.addColorStop(.86,'rgba(110,116,150,.18)');gr.addColorStop(1,'rgba(40,46,86,.6)');x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  gr=x.createLinearGradient(0,0,0,TH);gr.addColorStop(0,'rgba(60,60,90,.3)');gr.addColorStop(.25,'rgba(255,255,255,0)');gr.addColorStop(.85,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(50,46,70,.35)');x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  x.globalCompositeOperation='source-over';seams(x,'rgba(110,96,74,.22)',7);
  /* แสงจันทร์จากขวาบน */
  x.globalCompositeOperation='screen';gr=x.createLinearGradient(0,0,TW,0);gr.addColorStop(.6,'rgba(170,185,235,0)');gr.addColorStop(.78,'rgba(170,185,235,.22)');gr.addColorStop(.9,'rgba(170,185,235,0)');x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  /* กลางคืน: กระดาษหม่นลงโทนเย็น */
  x.globalCompositeOperation='multiply';x.fillStyle='#8f98bd';x.fillRect(0,0,TW,TH);
  x.globalCompositeOperation='source-over';return BDm[k]=c}
/* ผิวโคมตอนไฟติด (ไฟส่องจากข้างใน: ตรงไหนกระดาษหนาจะเข้มกว่า) */
function baseL(k){k=pk(k);if(BLm[k])return BLm[k];const P=PAPER[k],E=P.e,M=P.m,Vv=P.v||E,SM=P.sm||E,c=off(TW,TH),x=c.getContext('2d');
  let gr=x.createRadialGradient(TW*.5,TH*1.02,0,TW*.5,TH*.75,TH*.95);[0,.2,.45,.72,1].forEach((o,i)=>gr.addColorStop(o,P.l[i]));x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  x.globalCompositeOperation='multiply';x.globalAlpha=.9;x.drawImage(fib(),0,0);x.globalAlpha=1;
  gr=x.createLinearGradient(0,0,TW,0);gr.addColorStop(0,`rgba(${E},.75)`);gr.addColorStop(.2,`rgba(${M},.15)`);gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(.8,`rgba(${M},.15)`);gr.addColorStop(1,`rgba(${E},.75)`);x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  gr=x.createLinearGradient(0,0,0,TH);gr.addColorStop(0,`rgba(${Vv},.6)`);gr.addColorStop(.3,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  seams(x,`rgba(${SM},.38)`,8);
  x.globalCompositeOperation='screen';gr=x.createRadialGradient(TW*.5,TH*.98,0,TW*.5,TH*.98,TH*.42);gr.addColorStop(0,'rgba(255,240,200,.55)');gr.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=gr;x.fillRect(0,0,TW,TH);
  x.globalCompositeOperation='source-over';return BLm[k]=c}

/* รูปบนโคม: ทำเป็นสีโทนเดียวกับกระดาษ ขอบจางกลืนกับเยื่อกระดาษ */
function photoTone(img){const w=PHO[2]|0,h=PHO[3]|0,c=off(w,h),x=c.getContext('2d');const iw=img.width||img.naturalWidth||1,ih=img.height||img.naturalHeight||1,k=Math.max(w/iw,h/ih);
  x.drawImage(img,(w-iw*k)/2,(h-ih*k)/2,iw*k,ih*k);
  try{const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255,j=i/4,px=j%w,py=(j/w)|0,ex=Math.min(px,w-px)/(w*.18),ey=Math.min(py,h-py)/(h*.18),e=sm(0,1,Math.min(1,ex))*sm(0,1,Math.min(1,ey)),v=lerp(1,l,e*.92);
      p[i]=lerp(70,255,v);p[i+1]=lerp(28,246,v);p[i+2]=lerp(10,228,v);p[i+3]=255}x.putImageData(d,0,0)}catch(e){x.globalCompositeOperation='screen';x.fillStyle='rgba(255,230,190,.35)';x.fillRect(0,0,w,h)}
  return c}

/* ประกอบผิวโคม: d = ไม่มีไฟ, l = ไฟติด · ink = canvas คำอธิษฐาน (พื้นใส) · photo = รูปที่ทำโทนแล้ว */
function compose(T,o){T=T||{d:off(TW,TH),l:off(TW,TH)};o=o||{};
  for(const k of ['d','l']){if(k==='d'&&o.noD)continue;const x=T[k].getContext('2d');x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,TW,TH);x.drawImage(k==='d'?baseD(o.pc):baseL(o.pc),0,0);
    if(o.photo&&k==='l'){x.globalCompositeOperation='multiply';x.globalAlpha=.85;x.drawImage(o.photo,PHO[0],PHO[1],PHO[2],PHO[3]);x.globalAlpha=1}
    if(o.ink){const iw=o.ink.width,ih=o.ink.height,by=o.photo?PHO[1]+PHO[3]+6:INK[1],bh=o.photo?TH*.9-by:INK[3],bw=o.photo?TW*.7:INK[2],k2=Math.min(bw/iw,bh/ih),w=iw*k2,h=ih*k2,dx=(TW-w)/2,dy=by+(bh-h)/2;
      if(o.inkLight){x.globalCompositeOperation='source-over';x.globalAlpha=k==='l'?.96:.88}else{x.globalCompositeOperation='multiply';x.globalAlpha=k==='l'?.92:.95}x.drawImage(o.ink,dx,dy,w,h);x.globalAlpha=1}
    x.globalCompositeOperation='source-over'}
  return T}

/* ทรงโคม: v = 0 บน → 1 ล่าง · คืนค่าครึ่งความกว้างเทียบขนาดโคม */
function prof(v,fold,inf){const top=.13;
  let full=v<top?Math.sqrt(Math.max(0,1-Math.pow((top-v)/top,2)))*.95:.95+.05*Math.sin(Math.min(1,(v-top)/.3)*Math.PI/2);
  full*=(1-.32*sm(.42,1,v))*.33;
  let limp=.23*(.5+.5*sm(0,.6,v));limp=lerp(limp,.2244,sm(.82,1,v));
  return lerp(lerp(.27,limp,fold),full,inf)}
function height(fold,inf){return lerp(lerp(.16,.93,fold),1,inf)}

/* เปลวไฟ (ไส้ตะเกียง/ไม้ขีด) */
function flame(x,cx,cy,h,f,a){if(a<=.01)return;const w=h*.32,sway=Math.sin(f*2.3)*w*.35+Math.sin(f*5.1)*w*.15,hh=h*(1+Math.sin(f*3.1)*.1+Math.sin(f*7.7)*.05);
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;
  let gr=x.createRadialGradient(cx,cy-hh*.35,0,cx,cy-hh*.35,hh*1.9);gr.addColorStop(0,'rgba(255,200,120,.55)');gr.addColorStop(1,'rgba(255,140,60,0)');x.fillStyle=gr;x.fillRect(cx-hh*2,cy-hh*2.3,hh*4,hh*4);
  const body=(sc,c0,c1,c2)=>{x.beginPath();x.moveTo(cx-w*sc,cy);x.bezierCurveTo(cx-w*sc*1.2,cy-hh*sc*.45,cx+sway*.6-w*sc*.3,cy-hh*sc*.75,cx+sway,cy-hh*sc);x.bezierCurveTo(cx+sway*.6+w*sc*.3,cy-hh*sc*.75,cx+w*sc*1.2,cy-hh*sc*.45,cx+w*sc,cy);x.closePath();
    const g2=x.createLinearGradient(cx,cy,cx,cy-hh*sc);g2.addColorStop(0,c0);g2.addColorStop(.35,c1);g2.addColorStop(1,c2);x.fillStyle=g2;x.fill()};
  body(1,'rgba(90,120,255,.75)','rgba(255,150,50,.85)','rgba(255,90,20,0)');
  body(.62,'rgba(140,170,255,.6)','rgba(255,236,170,1)','rgba(255,200,90,0)');
  body(.32,'rgba(255,255,255,.2)','rgba(255,255,240,.95)','rgba(255,250,220,0)');
  x.restore()}

/* วาดโคม: (cx,by) = กลางขอบล่างของโคม · sz = ความสูงโคม
   o: fold 0 พับ → 1 คลี่ · inf 0 ห้อย → 1 พองเต็ม · glow ไฟ · tex {d,l} · t เวลา · flut แรงพลิ้ว · rot · under 0..1 มองจากด้านล่าง · rows */
function draw(x,cx,by,sz,o){o=o||{};const fold=o.fold==null?1:o.fold,inf=o.inf==null?1:o.inf,glow=o.glow||0,t=o.t||0,T=o.tex||std(),N=o.rows||Math.max(16,Math.min(120,Math.round(sz/2)));
  const Hh=sz*height(fold,inf),fl=(o.flut||0)*(1-inf*.85)*sz,rh=Hh/N,fk=o.flick||0;
  x.save();x.translate(cx,by);if(o.rot)x.rotate(o.rot);
  if(glow>.01&&o.halo!==false){x.globalCompositeOperation='lighter';const r=sz*1.3,gr=x.createRadialGradient(0,-Hh*.42,0,0,-Hh*.42,r);gr.addColorStop(0,`rgba(255,184,96,${.36*glow})`);gr.addColorStop(.35,`rgba(255,142,62,${.14*glow})`);gr.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=gr;x.fillRect(-r,-Hh*.42-r,r*2,r*2);x.globalCompositeOperation='source-over'}
  const offX=v=>fl*(.07*Math.sin(v*7.5-t*6.5)+.035*Math.sin(v*17+t*10.3));
  const rows=(img,a)=>{if(a<=.003)return;x.globalAlpha=a;for(let i=0;i<N;i++){const v=(i+.5)/N,hw=prof(v,fold,inf)*sz;x.drawImage(img,0,i/N*TH,TW,TH/N+.5,offX(v)-hw,-Hh+i*rh,hw*2,rh+.8)}x.globalAlpha=1};
  const lit=glow*(.92+.08*Math.sin(fk*1.7)+.04*Math.sin(fk*4.3));
  if(o.shade!==false&&lit<.985)rows(T.d,1);
  rows(T.l,lit);
  /* ริ้วยับตอนยังไม่พอง */
  const wa=(1-inf)*fold*.3;if(wa>.02)rows(wrk(),wa);
  /* รอยพับแนวนอน (จีบ) */
  const ca=(1-inf)*lerp(1,.4,fold);if(ca>.02){for(let k=1;k<11;k++){const v=k/11,hw=prof(v,fold,inf)*sz,y=-Hh+v*Hh,ox=offX(v);
      if(fold<.7){x.globalAlpha=ca*(1-fold/.7)*.55;x.fillStyle=k%2?'rgba(255,250,235,.5)':'rgba(30,25,40,.55)';x.fillRect(ox-hw,y-Hh/11,hw*2,Hh/11)}
      x.globalAlpha=ca*.6;x.fillStyle='rgba(40,26,14,.55)';x.fillRect(ox-hw,y-.6,hw*2,1.1);x.fillStyle='rgba(255,248,230,.45)';x.fillRect(ox-hw,y+.6,hw*2,1)}x.globalAlpha=1}
  /* ห่วงไม้ไผ่ ลวด ไส้ */
  const ra=sm(.55,.9,fold);if(ra>0){const rw=prof(1,fold,inf)*sz*1.03,ry=rw*lerp(.2,.62,o.under||0);x.globalAlpha=ra;
    if(o.under&&glow>.05){const gr=x.createRadialGradient(0,0,0,0,0,rw);gr.addColorStop(0,`rgba(255,250,220,${.95*glow*o.under})`);gr.addColorStop(.5,`rgba(255,190,90,${.7*glow*o.under})`);gr.addColorStop(1,`rgba(220,110,40,${.45*glow*o.under})`);x.fillStyle=gr;x.beginPath();x.ellipse(0,0,rw,ry,0,0,7);x.fill()}
    const bam=`rgb(${lerp(70,190,glow)|0},${lerp(56,120,glow)|0},${lerp(42,60,glow)|0})`;x.strokeStyle=bam;x.lineWidth=Math.max(1,sz*.014);x.beginPath();x.ellipse(0,0,rw,ry,0,0,Math.PI);x.stroke();
    x.globalAlpha=ra*.6;x.beginPath();x.ellipse(0,0,rw,ry,0,Math.PI,Math.PI*2);x.stroke();x.globalAlpha=ra;
    x.strokeStyle=`rgba(${lerp(60,120,glow)|0},${lerp(56,80,glow)|0},${lerp(60,50,glow)|0},.85)`;x.lineWidth=Math.max(.6,sz*.0045);x.beginPath();x.moveTo(-rw,0);x.lineTo(rw,0);x.moveTo(0,-ry);x.lineTo(0,ry);x.stroke();
    const fw=sz*.075,fh=sz*.032;x.fillStyle=glow>.05?`rgb(255,${lerp(220,236,glow)|0},${lerp(180,190,glow)|0})`:'#d8cfb8';x.fillRect(-fw/2,-fh*.55,fw,fh);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(-fw/2,fh*.25,fw,fh*.2);
    x.globalAlpha=1;if(glow>.02)flame(x,0,-fh*.5,sz*.085*(.55+.45*glow),fk,clamp(glow*1.4,0,1))}
  x.restore();return Hh}

let STD=null;function std(){return STD||(STD=compose(null,{}))}
/* โคมเล็กสำเร็จรูป (โคมไกลๆ / โคมเรียงตัวอักษร) */
const SPR={};function sprite(s){s=Math.round(s);if(SPR[s])return SPR[s];const c=off(s*2,s*2.4),x=c.getContext('2d');
  x.globalCompositeOperation='lighter';const gr=x.createRadialGradient(s,s*1.25,0,s,s*1.25,s);gr.addColorStop(0,'rgba(255,170,80,.55)');gr.addColorStop(.4,'rgba(255,140,60,.18)');gr.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=gr;x.fillRect(0,0,s*2,s*2.4);x.globalCompositeOperation='source-over';
  draw(x,s,s*1.85,s*1.1,{glow:1,halo:false,rows:Math.max(10,s>>1),flick:1.3,under:.15});return SPR[s]=c}

/* กระดาษสาขอบหยักแบบทำมือ (การ์ดในเว็บ + แผ่นในฟอร์ม) */
function saPaper(w,h,o){o=o||{};seed=o.seed||5;const c=off(w,h),x=c.getContext('2d'),m=o.margin==null?Math.round(Math.min(w,h)*.025):o.margin;
  const pts=[],st=5,ph=R()*9;let k=0;const jit=()=>{k++;return m*(.42+.22*Math.sin(k*.37+ph)+.14*Math.sin(k*1.9)+.16*R())};
  for(let px=m;px<=w-m;px+=st)pts.push([px,m-jit()+m*.5]);for(let py=m;py<=h-m;py+=st)pts.push([w-m+jit()-m*.5,py]);
  for(let px=w-m;px>=m;px-=st)pts.push([px,h-m+jit()-m*.5]);for(let py=h-m;py>=m;py-=st)pts.push([m-jit()+m*.5,py]);
  x.save();x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.clip();
  x.fillStyle=o.tone||'#f2e4c8';x.fillRect(0,0,w,h);
  x.globalCompositeOperation='multiply';x.globalAlpha=o.fiber==null?.3:o.fiber;const f=fib();for(let yy=0;yy<h;yy+=TH)for(let xx=0;xx<w;xx+=TW)x.drawImage(f,xx,yy);x.globalAlpha=1;
  if(o.glow){const gr=x.createRadialGradient(w*.5,h*1.05,0,w*.5,h*.9,h*.95);gr.addColorStop(0,'rgba(255,170,90,.35)');gr.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)}
  x.globalCompositeOperation='source-over';const gr=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);gr.addColorStop(0,'rgba(120,80,40,0)');gr.addColorStop(1,'rgba(120,80,40,.18)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.restore();
  /* เส้นใยหลุดออกนอกขอบ */
  x.strokeStyle=o.tone||'#f2e4c8';x.lineCap='round';for(let i=0;i<pts.length;i+=2){const p=pts[i],cx=w/2,cy=h/2,a=Math.atan2(p[1]-cy,p[0]-cx)+(R()-.5)*1.2,l=2+R()*m*.8;x.globalAlpha=.25+R()*.4;x.lineWidth=.5+R()*.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+Math.cos(a)*l,p[1]+Math.sin(a)*l);x.stroke()}x.globalAlpha=1;
  return c}

/* หิมะโปรยเบาๆ (ใช้ทั้งฟอร์มและหน้าแฟน) */
function snow(cv,o){o=o||{};const x=cv.getContext('2d');let W=0,H=0,dp=1,P=[],run=true,last=0;
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,col=o.color||'255,255,255';
  const sp=document.createElement('canvas');sp.width=sp.height=32;{const g=sp.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);
    gr.addColorStop(0,`rgba(${col},1)`);gr.addColorStop(.3,`rgba(${col},.85)`);gr.addColorStop(.6,`rgba(${col},.25)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,32,32)}
  const mk=any=>{const z=Math.random();return{x:Math.random()*W,y:any?Math.random()*H:-10,r:.8+z*z*2.8,v:12+z*30,a:.3+z*.6,ph:Math.random()*6.28,sw:5+Math.random()*14,f:.35+Math.random()*.7}};
  function size(){dp=o.dpr||Math.min(2,devicePixelRatio||1);const r=cv.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);
    const n=Math.round(Math.min(o.max||120,W*H/(o.per||9000))*(rm?.4:1));while(P.length<n)P.push(mk(true));P.length=n}
  function fr(t){if(!run)return;requestAnimationFrame(fr);const dt=Math.min(.05,(t-(last||t))/1000);last=t;if(document.hidden||o.paused)return;
    x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);const tt=t/1000,k=rm?.5:1,dr=o.drift||6;
    for(const p of P){p.y+=p.v*dt*k;p.x+=dr*dt*k;if(p.y>H+10)Object.assign(p,mk(false));if(p.x>W+20)p.x-=W+40;
      const sx=p.x+Math.sin(tt*p.f+p.ph)*p.sw,s=p.r*4;x.globalAlpha=p.a*(o.alpha||1);x.drawImage(sp,sx-s/2,p.y-s/2,s,s)}
    x.globalAlpha=1}
  addEventListener('resize',size);size();requestAnimationFrame(fr);return{size,stop(){run=false},pause(v){o.paused=!!v;if(!v)last=0}}}
window.LANR={PAPER,INKC,FONTS,snow,saPaper,TW,TH,INK,PHO,compose,photoTone,draw,flame,prof,height,sprite,off,std};
})();
