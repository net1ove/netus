/* ตัวละครของบ้านอุ่น: คู่รักกับน้องแมว วาดด้วย canvas เส้นโค้งทั้งหมด (ไม่มีเหลี่ยม)
   FOLK.person(c,o)  จุดยืน = ปลายเท้า (0,0) สูงราว 225 หน่วย · o.sit='chair' จุดอ้างอิง = เบาะที่นั่ง · 'ground' = พื้น
   o: x y s f(1ขวา/-1ซ้าย) a view(front|side|back) walk ph lean tilt look bend spin ex L R(มุมแขน องศาจากห้อยลง ยกออกนอกตัว) phone rock face(หิมะติดหน้า) cape
   FOLK.cat(c,o)     o: x y s f a pose(run|sit|curl|back) ph w(0หลับ-1ตื่น) t */
window.FOLK=(()=>{
const TAU=Math.PI*2,ink='#3b2520';
const lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const rg=(c,x,y,r0,r1,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill()};
const COL={
  man:{coat:['#4a68a8','#2f4680','#23356a'],pant:['#5b5f78','#3e4258'],boot:['#7a4a30','#52301f'],skin:'#ffdcc0',skin2:'#f4b896',hair:['#6b4634','#3d251b'],scarf:['#f0606a','#c23645'],hat:['#f0606a','#c23645'],fur:'#fff6ea',iris:'#4a2c20'},
  wom:{coat:['#ffd3d8','#f59aa8','#dd7488'],pant:['#7a5a6a','#5a3f4e'],boot:['#c08a62','#8f5f40'],skin:'#ffe4d0',skin2:'#f8c0a6',hair:['#a86a42','#6d3f26'],scarf:['#fff4e2','#e6cfae'],hat:['#fff4e2','#ecd6b6'],fur:'#fffaf2',iris:'#5a3424',long:1}};
/* สีหน้า: eye 0ปกติ 1ยิ้มตาหยี 2ตาปิด(หลับพริ้ม) 3 ><  · open อ้าปาก · smile มุมปาก · bY คิ้วยก · bT คิ้วเอียง · lid เปลือกตา */
const EX={'':{eye:0,open:0,smile:.5,bY:0,bT:0,lid:.05,lx:0,ly:0,bl:.5,big:1},happy:{eye:1,open:.55,smile:1,bY:3,bT:-1,lid:0,lx:0,ly:0,bl:.9,big:1},bored:{eye:0,open:0,smile:-.35,bY:-2,bT:2,lid:.5,lx:.3,ly:.5,bl:.3,big:.95},
  wow:{eye:0,open:.9,smile:0,bY:7,bT:0,lid:-.1,lx:0,ly:-.1,bl:.6,big:1.18},idea:{eye:0,open:.25,smile:1,bY:5,bT:-1,lid:0,lx:.4,ly:-.7,bl:.7,big:1.1},grin:{eye:0,open:.1,smile:1.2,bY:-1,bT:-3,lid:.18,lx:.4,ly:0,bl:.6,big:1},
  laugh:{eye:3,open:1,smile:1,bY:4,bT:-2,lid:0,lx:0,ly:0,bl:1,big:1},love:{eye:2,open:0,smile:1,bY:2,bT:-1,lid:0,lx:0,ly:0,bl:1,big:1},oops:{eye:3,open:.35,smile:-.4,bY:3,bT:3,lid:0,lx:0,ly:0,bl:.8,big:1}};
function face(C,o){const g=EX[o.ex||'']||EX[''],n=performance.now();if(!C._f||n-C._t>600)C._f={...g};C._t=n;const f=C._f;for(const k in g)if(k==='eye')f.eye=g.eye;else f[k]+=(g[k]-f[k])*.16;
  if(!C._b||n>C._b+130)C._b=n+1700+Math.random()*2800;return n>C._b&&n<C._b+130&&!f.eye?{...f,lid:1}:f}
/* หัว: จุด (0,0) = กลางหัว */
function hat(c,C,back){c.fillStyle=rg(c,-12,-34,4,62,C.hat[0],C.hat[1]);c.beginPath();c.moveTo(-41,-8);c.bezierCurveTo(-44,-52,-22,-66,0,-66);c.bezierCurveTo(22,-66,44,-52,41,-8);c.closePath();c.fill();
  c.strokeStyle='rgba(120,40,40,.13)';c.lineWidth=2;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(k*15,-12);c.quadraticCurveTo(k*15.5,-42,k*5,-63);c.stroke()}
  c.fillStyle=C.fur;c.beginPath();for(let i=0;i<=8;i++){const x=-42+i*10.5;c.moveTo(x+8,-10);c.arc(x,-10+(Math.abs(i-4)<3?0:1),8.6,0,TAU)}c.fill();c.fillStyle='rgba(190,150,130,.18)';c.fillRect(-42,-5,84,3);
  c.fillStyle=rg(c,-4,-74,2,15,'#fff','#f0dfd0');c.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU;c.moveTo(Math.cos(a)*7+6,-70+Math.sin(a)*7);c.arc(Math.cos(a)*7,-70+Math.sin(a)*7,6.4,0,TAU)}c.arc(0,-70,9,0,TAU);c.fill()}
function hairBack(c,C,sway,back){c.fillStyle=lg(c,0,-40,0,60,C.hair[0],C.hair[1]);if(C.long){c.beginPath();c.moveTo(-38,-14);c.bezierCurveTo(-52,20,-46+sway,48,-34+sway,60);c.bezierCurveTo(-20+sway,70,20+sway,70,34+sway,60);c.bezierCurveTo(46+sway,48,52,20,38,-14);c.closePath();c.fill();
    c.strokeStyle='rgba(255,220,180,.2)';c.lineWidth=2.2;c.lineCap='round';for(const k of back?[-22,-8,8,22]:[-38,38]){c.beginPath();c.moveTo(k,-4);c.quadraticCurveTo(k*1.12+sway*.5,30,k*.92+sway,54);c.stroke()}}
  else{c.beginPath();c.ellipse(0,-4,40,back?39:38,0,0,TAU);c.fill()}}
function head(c,C,o){const look=Math.max(-1,Math.min(1,o.look||0)),lx=look*9,sw=o.sway||0;c.save();c.rotate(o.tilt||0);
  if(o.view==='back'){/* หันหลัง: เห็นแก้มนิดเดียวเมื่อหันหากัน */
    if(look){c.fillStyle=rg(c,look*16,2,6,40,C.skin,C.skin2);el(c,look*8,2,36,33);c.fillStyle='rgba(255,110,120,.5)';el(c,look*37,10,5,4);c.strokeStyle=ink;c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(look*33,-1);c.quadraticCurveTo(look*37,-5,look*41,-1);c.stroke()}
    c.save();c.translate(-look*4.5,0);hairBack(c,C,sw,1);c.restore();hat(c,C,1);c.restore();return}
  const f=face(C,o);if(!C.long)hairBack(c,C,sw,0);
  if(!C.long){c.fillStyle=C.skin2;el(c,-38+lx*.4,6,6,8);el(c,38+lx*.4,6,6,8)}
  c.fillStyle=rg(c,-8+lx,-4,6,46,C.skin,C.skin,C.skin2);c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(26,-34,38,-18,38,3);c.bezierCurveTo(38,24,20,34,0,34);c.bezierCurveTo(-20,34,-38,24,-38,3);c.bezierCurveTo(-38,-18,-26,-34,0,-34);c.fill();
  /* หน้าม้า */
  c.fillStyle=lg(c,0,-34,0,0,C.hair[0],C.hair[1]);c.beginPath();c.moveTo(-39,4);c.bezierCurveTo(-44,-30,-20,-42,0,-42);c.bezierCurveTo(20,-42,44,-30,39,4);
  if(C.long){c.bezierCurveTo(36,-8,30,-12,24+lx,-14);c.bezierCurveTo(16+lx,-6,6+lx,-8,0+lx,-13);c.bezierCurveTo(-8+lx,-5,-18+lx,-6,-25+lx,-14);c.bezierCurveTo(-31,-10,-36,-6,-39,4)}
  else{c.bezierCurveTo(37,-6,32,-10,26+lx,-12);c.bezierCurveTo(18+lx,-16,8+lx,-6,-4+lx,-8);c.bezierCurveTo(-14+lx,-10,-22+lx,-16,-28+lx,-9);c.bezierCurveTo(-33,-6,-37,-4,-39,4)}c.fill();
  if(C.long)for(const d of[-1,1]){c.fillStyle=C.hair[1];c.beginPath();c.moveTo(d*39,-6);c.bezierCurveTo(d*45,14,d*42+sw*.4,36,d*36+sw*.6,48);c.bezierCurveTo(d*30+sw*.5,34,d*32,14,d*33,-4);c.closePath();c.fill()}
  const E=[[-14+lx,5],[14+lx,5]];
  c.fillStyle=`rgba(255,105,120,${.2+f.bl*.28})`;for(const[x,y]of E)el(c,x+(x>lx?8:-8),y+11,7,4.4);
  c.lineCap='round';c.lineJoin='round';
  for(const[x,y]of E){const d=x>lx?1:-1;if(f.eye){c.strokeStyle=ink;c.lineWidth=2.8;c.beginPath();if(f.eye===1){c.moveTo(x-6.5,y+2);c.quadraticCurveTo(x,y-7,x+6.5,y+2)}else if(f.eye===2){c.moveTo(x-6.5,y);c.quadraticCurveTo(x,y+6,x+6.5,y)}else{c.moveTo(x-d*5.5,y-4);c.lineTo(x+d*0-d*-4.5,y+.5);c.moveTo(x+d*4.5,y+.5);c.lineTo(x-d*5.5,y+4.5)}c.stroke();continue}
    const r=f.big;c.save();c.beginPath();c.ellipse(x,y,6*r,7.6*r,0,0,TAU);c.clip();c.fillStyle='#2a1812';c.fillRect(x-9,y-11,18,22);c.fillStyle=C.iris;c.globalAlpha=.75;el(c,x+f.lx*1.5,y+3.6+f.ly,5,4.2);c.globalAlpha=1;c.fillStyle='#fff';el(c,x-1.8+f.lx*2,y-3+f.ly*2,2.3,2.6);el(c,x+2.4+f.lx*2,y+2.4+f.ly*2,1.2,1.3);
    if(f.lid>0){c.fillStyle=C.skin2;c.fillRect(x-10,y-11,20,2.4+16*f.lid)}c.restore();
    if(f.lid>.15){const yy=y-8.6+16*f.lid;c.strokeStyle=ink;c.lineWidth=2.6;c.beginPath();c.moveTo(x-6.6,yy+(f.lid>.9?-3:.6));c.quadraticCurveTo(x,yy+(f.lid>.9?2:-1),x+6.6,yy+(f.lid>.9?-3:.6));c.stroke()}
    if(C.long&&f.lid<.9){c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(x+d*5,y-5);c.lineTo(x+d*8.6,y-7.6);c.stroke()}}
  c.strokeStyle=C.hair[1];c.lineWidth=2.6;for(const[x]of E){const d=x>lx?1:-1;c.beginPath();c.moveTo(x-d*6,-7-f.bY*.6-f.bT*.6);c.quadraticCurveTo(x,-10-f.bY*.7,x+d*6,-7-f.bY*.6+f.bT*.5);c.stroke()}
  c.fillStyle='rgba(225,120,100,.55)';el(c,lx*1.25,12,2.6,1.8);
  const mx=lx*1.12,my=19.5,mw=6.5;
  if(f.open>.16){c.fillStyle='#8c2f3a';c.beginPath();c.moveTo(mx-mw,my-f.smile*1.2);c.quadraticCurveTo(mx,my+1.2*f.smile,mx+mw,my-f.smile*1.2);c.bezierCurveTo(mx+mw-.5,my+f.open*11,mx-mw+.5,my+f.open*11,mx-mw,my-f.smile*1.2);c.fill();c.save();c.clip();c.fillStyle='#ff8f96';el(c,mx,my+f.open*8.5,4.6,3.6);c.restore()}
  else{c.strokeStyle='#a8404a';c.lineWidth=2.4;c.beginPath();c.moveTo(mx-mw*.85,my-f.smile*1.6);c.quadraticCurveTo(mx,my+f.smile*4.6,mx+mw*.85,my-f.smile*1.6);c.stroke()}
  if(o.face>0){c.globalAlpha=Math.min(1,o.face);c.fillStyle='#fff';c.beginPath();[[0,0,13],[-12,6,8],[12,5,9],[-4,-10,8],[8,-9,7],[2,12,8]].forEach(q=>{c.moveTo(mx+q[0]+q[2],6+q[1]);c.arc(mx+q[0],6+q[1],q[2],0,TAU)});c.fill();c.globalAlpha=1}
  if(!o.bare)hat(c,C);c.restore()}
const boot=(c,C,x,y,r)=>{c.save();c.translate(x,y);c.rotate(r||0);c.fillStyle=lg(c,0,-20,0,2,C.boot[0],C.boot[1]);c.beginPath();c.moveTo(-10,-20);c.lineTo(9,-20);c.bezierCurveTo(9,-10,20,-12,20,-3);c.quadraticCurveTo(20,1,15,1);c.lineTo(-8,1);c.quadraticCurveTo(-12,1,-11.5,-4);c.closePath();c.fill();c.fillStyle=C.fur;c.beginPath();for(let i=0;i<4;i++){c.moveTo(-9+i*6+5,-21);c.arc(-9+i*6,-21,5,0,TAU)}c.fill();c.restore()};
const bootF=(c,C,x,y,s=1)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=lg(c,0,-20,0,2,C.boot[0],C.boot[1]);c.beginPath();c.moveTo(-10,-20);c.lineTo(10,-20);c.bezierCurveTo(11,-10,14,-8,13,-2);c.quadraticCurveTo(12,2,0,2);c.quadraticCurveTo(-12,2,-13,-2);c.bezierCurveTo(-14,-8,-11,-10,-10,-20);c.fill();c.fillStyle=C.fur;c.beginPath();for(let i=0;i<4;i++){c.moveTo(-9+i*6+5,-21);c.arc(-9+i*6,-21,5,0,TAU)}c.fill();c.restore()};
/* แขน: ไหล่ (x,y) มุม a องศา (0 = ห้อยลง, บวก = ยกออกด้านนอก d) */
function arm(c,C,x,y,a,d,extra){const r=a*Math.PI/180,b=r*.55,ex=x+d*Math.sin(b)*24,ey=y+Math.cos(b)*24,hx=ex+d*Math.sin(r*1.15)*26,hy=ey+Math.cos(r*1.15)*26;
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=C.coat[1];c.lineWidth=21;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(ex,ey,hx,hy);c.stroke();c.strokeStyle=C.coat[0];c.globalAlpha*=.55;c.lineWidth=10;c.beginPath();c.moveTo(x-3,y-3);c.quadraticCurveTo(ex-3,ey-3,hx-3,hy-3);c.stroke();c.globalAlpha/=.55;
  c.fillStyle=C.fur;el(c,hx,hy,11.5,9.5,-d*r);const mx=hx+d*Math.sin(r*1.15)*10,my=hy+Math.cos(r*1.15)*10;c.fillStyle=rg(c,mx-2,my-3,1,11,C.scarf[0],C.scarf[1]);el(c,mx,my,9.5,9.5);el(c,mx+d*7*Math.cos(r),my-5,4,4.6);if(extra)extra(mx,my);return[mx,my]}
function scarf(c,C,back,sw){c.fillStyle=lg(c,0,-14,0,8,C.scarf[0],C.scarf[1]);if(!back){c.save();c.translate(12,2);c.rotate(-.12+sw*.02);c.beginPath();c.moveTo(-8,-4);c.lineTo(9,-4);c.quadraticCurveTo(12,20,10,38);c.quadraticCurveTo(1,42,-8,38);c.quadraticCurveTo(-10,18,-8,-4);c.fill();c.strokeStyle='rgba(120,40,50,.18)';c.lineWidth=2;for(let k=10;k<36;k+=8){c.beginPath();c.moveTo(-8,k);c.lineTo(10,k);c.stroke()}c.restore()}
  c.beginPath();c.ellipse(0,-3,30,12,0,0,TAU);c.fill();c.strokeStyle='rgba(120,40,50,.16)';c.lineWidth=2;c.beginPath();c.moveTo(-24,-4);c.quadraticCurveTo(0,6,24,-4);c.stroke()}
/* ลำตัว: (0,0) = เอวล่าง สูง 74 */
function torso(c,C,w,back,hem=1){c.fillStyle=rg(c,-w*.4,-60,6,96,C.coat[0],C.coat[1],C.coat[2]);c.beginPath();c.moveTo(-w*.62,-74);c.bezierCurveTo(-w*.95,-66,-w*1.02,-20,-w*1.12*hem,12);c.quadraticCurveTo(0,22,w*1.12*hem,12);c.bezierCurveTo(w*1.02,-20,w*.95,-66,w*.62,-74);c.quadraticCurveTo(0,-84,-w*.62,-74);c.fill();
  c.fillStyle=C.fur;const n=Math.round(w*hem/3.6);c.beginPath();for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*w*1.1*hem,y=13+(1-u*u)*5;c.moveTo(x+6.5,y);c.arc(x,y,6.5,0,TAU)}c.fill();
  if(back){c.strokeStyle='rgba(60,20,40,.14)';c.lineWidth=2.4;c.beginPath();c.moveTo(0,-62);c.lineTo(0,10);c.stroke()}
  else{c.fillStyle=C.fur;c.globalAlpha*=.92;for(const y of[-40,-20,0])el(c,-6,y,4,4);c.globalAlpha/=.92}}
function person(c,o){const C=o.C,v=o.view||(o.front?'front':'side'),t=performance.now()/1000,sway=Math.sin(t*1.7+(C.long?1:0))*1.6+(o.wind||0);c.save();c.translate(o.x,o.y);c.scale(o.s*(o.f||1),o.s);c.globalAlpha=o.a??1;if(o.spin)c.rotate(o.spin);
  const br=Math.sin(t*2.1+(C.long?1.3:0))*.8;
  const H=(hy,vv)=>{c.save();c.translate(vv==='side'?5:0,hy-74-br);c.save();c.translate(0,-32);head(c,C,{...o,view:vv==='side'?'front':vv,look:vv==='side'?(o.look??.9):(o.look||0),sway});c.restore();c.restore()};
  /* ผมยาวอยู่หลังตัว */const HB=(hy,vv)=>{if(!C.long||vv==='back')return;c.save();c.translate(vv==='side'?5:0,hy-106-br);c.rotate(o.tilt||0);hairBack(c,C,sway,0);c.restore()};
  if(o.sit==='ground'){/* นั่งบนพื้น */
    if(v==='back'){c.save();c.rotate(o.lean||0);torso(c,C,33,1,1.18);if(!o.cape){arm(c,C,-27,-60,o.L??18,-1);arm(c,C,27,-60,o.R??18,1)}scarf2(c,C,1,sway);H(0,'back');c.restore()}
    else{/* ขาเหยียดมาข้างหน้า เห็นพื้นรองเท้า */c.save();c.rotate(o.lean||0);HB(0,'front');arm(c,C,-26,-58,o.L??34,-1);arm(c,C,26,-58,o.R??34,1,o.rock?(x,y)=>rock(c,x,y-7,.55):0);torso(c,C,31,0,1.12);scarf2(c,C,0,sway);H(0,'front');c.restore();
      const k=Math.sin(t*9)*(o.kick||0)*4;c.strokeStyle=C.pant[0];c.lineCap='round';c.lineWidth=20;for(const d of[-1,1]){c.beginPath();c.moveTo(d*13,8);c.lineTo(d*21,16);c.stroke();bootF(c,C,d*24,27+d*k,1.02)}}}
  else if(o.sit){/* นั่งเก้าอี้: (0,0)=เบาะ ขาห้อย */const sw=Math.sin(t*2.2+(C.long?1:0))*.16;c.lineCap='round';
    for(const d of[-1,1]){c.strokeStyle=C.pant[1];c.lineWidth=20;const fx=d*15+Math.sin(sw*d+.02)*46,fy=6+Math.cos(sw)*42;c.beginPath();c.moveTo(d*14,2);c.lineTo(fx,fy);c.stroke();bootF(c,C,fx,fy+14)}
    c.save();c.translate(0,-2);c.rotate(o.lean||0);HB(0,'front');torso(c,C,30,0,1.05);
    if(o.phone){arm(c,C,-25,-58,-8,-1);arm(c,C,25,-58,-8,1);c.fillStyle='#2a2630';rrp(c,-11,-24,22,15,4);c.fillStyle='rgba(180,220,255,.95)';rrp(c,-9,-22,18,11,3)}else{arm(c,C,-25,-58,o.L??14,-1);arm(c,C,25,-58,o.R??14,1)}
    scarf2(c,C,0,sway);H(0,'front');c.restore()}
  else{const ph=o.ph||0,wk=o.walk?1:0,up=wk*Math.abs(Math.cos(ph))*6,hy=-46-up;
    if(v==='side'){const leg=(a,x,shade)=>{const kx=x+Math.sin(a)*20,ky=hy+20,fx=x+Math.sin(a)*34,fy=Math.min(-14,hy+Math.cos(a)*34)-(wk?Math.max(0,Math.cos(ph+(shade?Math.PI:0)))*7:0);c.strokeStyle=C.pant[shade];c.lineWidth=20;c.lineCap='round';c.beginPath();c.moveTo(x,hy);c.quadraticCurveTo(kx,ky,fx,fy);c.stroke();boot(c,C,fx-2,fy+15,wk?-Math.sin(a)*.45:0)};
      const a=Math.sin(ph)*.95*wk;leg(-a,3,1);c.save();c.translate(0,hy);c.rotate((o.bend||0)+wk*.08);HB(0,'side');arm(c,C,6,-58,o.armB??(wk?Math.sin(ph)*48:-6),1);c.restore();leg(a,-3,0);
      c.save();c.translate(0,hy);c.rotate((o.bend||0)+wk*.08);torso(c,C,27,0,1.05);scarf2(c,C,0,sway);H(0,'side');arm(c,C,-4,-58,o.armF??(wk?-Math.sin(ph)*48:8),1,o.rock?(x,y)=>rock(c,x+3,y-9,.62):0);c.restore()}
    else{const a=Math.sin(ph)*wk;for(const d of[-1,1]){const l=Math.max(0,a*d)*9;c.strokeStyle=C.pant[0];c.lineWidth=20;c.lineCap='round';c.beginPath();c.moveTo(d*13,hy);c.lineTo(d*14,-16-l);c.stroke();bootF(c,C,d*14.5,-l)}
      c.save();c.translate(0,hy);c.rotate(o.lean||0);HB(0,v);arm(c,C,-26,-58,o.L??14,-1);arm(c,C,26,-58,o.R??14,1);torso(c,C,30,v==='back',1.05);scarf2(c,C,v==='back',sway);H(0,v);c.restore()}}
  c.restore()}
const scarf2=(c,C,b,sw)=>{c.save();c.translate(0,-71);scarf(c,C,b,sw);c.restore()};
function rrp(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fill()}
function heart(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.75,y-s*1.25,x,y-s*.42);c.bezierCurveTo(x+s*.75,y-s*1.25,x+s*1.5,y-s*.1,x,y+s*.9);c.fill()}
function rock(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=rg(c,-6,-10,2,30,'#d9d3cc','#8d867e');heart(c,0,-4,18);c.fillStyle='rgba(255,255,255,.4)';el(c,-8,-10,5,3,-.6);c.restore()}
/* ===== แมว ===== */
const CA=['#b9b2ad','#8f8782','#6e6662'];
function catHead(c,x,y,o,w){c.save();c.translate(x,y);c.rotate(o.tilt||0);const t=o.t||performance.now()/1000,tw=Math.sin(t*1.3)>.96?-.2:0;
  for(const d of[-1,1]){c.save();c.translate(d*13,-13);c.rotate(d*(.28+(d>0?tw:0)));c.fillStyle=CA[1];c.beginPath();c.moveTo(-9,5);c.quadraticCurveTo(-6,-16,1,-18);c.quadraticCurveTo(8,-14,9,6);c.closePath();c.fill();c.fillStyle='#f4b8b4';c.beginPath();c.moveTo(-4.5,3);c.quadraticCurveTo(-3,-9,1,-11);c.quadraticCurveTo(5,-8,5,4);c.closePath();c.fill();c.restore()}
  c.fillStyle=rg(c,-6,-8,3,30,'#cbc4bf',CA[0],CA[1]);c.beginPath();c.ellipse(0,0,25,21,0,0,TAU);c.fill();c.strokeStyle=CA[2];c.lineWidth=2.6;c.lineCap='round';for(const k of[-6,0,6]){c.beginPath();c.moveTo(k,-19);c.lineTo(k*.7,-12);c.stroke()}
  c.fillStyle='#fffaf4';el(c,-5,8,8,6.4);el(c,5,8,8,6.4);
  if(w>.5){for(const d of[-1,1]){c.fillStyle='#ffd76a';el(c,d*10,-1,5.6,6.2);c.fillStyle='#221614';el(c,d*10+(o.lx||0),-1,3,5);c.fillStyle='#fff';el(c,d*10-1.4,-3.4,1.6,1.8)}}
  else{c.strokeStyle='#4a3e3a';c.lineWidth=2.4;for(const d of[-1,1]){c.beginPath();c.moveTo(d*10-5,-1);c.quadraticCurveTo(d*10,4,d*10+5,-1);c.stroke()}}
  c.fillStyle='#ef8f94';heart(c,0,4.6,3);c.strokeStyle='#7a5a54';c.lineWidth=1.5;c.beginPath();c.moveTo(0,7.5);c.quadraticCurveTo(-2,11,-5,10);c.moveTo(0,7.5);c.quadraticCurveTo(2,11,5,10);c.stroke();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.1;for(const d of[-1,1])for(const k of[0,1]){c.beginPath();c.moveTo(d*12,6+k*3);c.quadraticCurveTo(d*22,4+k*4,d*31,5+k*6);c.stroke()}
  c.fillStyle='rgba(255,120,130,.28)';el(c,-15,6,4.4,2.8);el(c,15,6,4.4,2.8);c.restore()}
const bell=(c,x,y,w)=>{c.strokeStyle='#e24a58';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-w,y-2);c.quadraticCurveTo(x,y+5,x+w,y-2);c.stroke();c.fillStyle='#ffd76a';el(c,x,y+5,4.6,4.6);c.fillStyle='#b0822e';el(c,x,y+7,1.2,1.2)};
const tail=(c,pts,w)=>{c.strokeStyle=CA[1];c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(pts[0],pts[1]);c.bezierCurveTo(...pts.slice(2));c.stroke();c.strokeStyle='#fffaf4';c.lineWidth=w*.95;c.beginPath();c.moveTo(pts[6],pts[7]);c.lineTo(pts[6]+.1,pts[7]);c.stroke()};
function cat(c,o){const t=o.t||performance.now()/1000,w=o.w??1;c.save();c.translate(o.x,o.y);c.scale((o.f||1)*o.s,o.s);c.globalAlpha=o.a??1;if(o.spin)c.rotate(o.spin);
  if(o.pose==='curl'){const b=1+Math.sin(t*1.7)*.022;tail(c,[52,6,84,12,70,34,14,27],15);c.fillStyle=rg(c,-6,-16,8,72,'#cbc4bf',CA[0],CA[1]);c.beginPath();c.ellipse(6,0,62*b,31*b,0,0,TAU);c.fill();c.strokeStyle=CA[2];c.globalAlpha*=.6;c.lineWidth=5;c.lineCap='round';for(let k=-1;k<=3;k++){c.beginPath();c.arc(k*15+2,8,30,-Math.PI*.62,-Math.PI*.4);c.stroke()}c.globalAlpha/=.6;c.fillStyle='#fffaf4';el(c,-28,20,12,6.5);el(c,-8,24,12,6);bell(c,-30,8-w*8,13);catHead(c,-34,-2-w*16,{...o,tilt:-.14+w*.12,t},w)}
  else if(o.pose==='sit'||o.pose==='back'){const bk=o.pose==='back',s=Math.sin(t*2.4)*9;tail(c,[-16,-8,-46,2,-50,-18+s*.3,-40+s*.4,-36+s*.5],12);c.fillStyle=rg(c,-6,-34,6,52,'#cbc4bf',CA[0],CA[1]);c.beginPath();c.moveTo(0,-62);c.bezierCurveTo(24,-58,30,-20,27,-4);c.quadraticCurveTo(24,1,0,1);c.quadraticCurveTo(-24,1,-27,-4);c.bezierCurveTo(-30,-20,-22,-58,0,-62);c.fill();
    c.strokeStyle=CA[2];c.globalAlpha*=.55;c.lineWidth=4;for(const k of bk?[-44,-32,-20]:[-34,-22]){for(const d of bk?[0]:[-1,1]){c.beginPath();if(bk){c.moveTo(-11,k);c.quadraticCurveTo(0,k+6,11,k)}else{c.moveTo(d*22,k);c.lineTo(d*15,k+3)}c.stroke()}}c.globalAlpha/=.55;
    if(bk){c.save();c.translate(0,-72);for(const d of[-1,1]){c.fillStyle=CA[1];c.beginPath();c.moveTo(d*22,-6);c.quadraticCurveTo(d*21,-29,d*14,-31);c.quadraticCurveTo(d*5,-25,d*3,-14);c.fill()}c.fillStyle=rg(c,-6,-8,3,30,'#cbc4bf',CA[0],CA[1]);el(c,0,0,25,21);c.strokeStyle=CA[2];c.lineWidth=2.6;for(const k of[-7,0,7]){c.beginPath();c.moveTo(k,-18);c.lineTo(k*.8,-9);c.stroke()}c.restore()}
    else{c.fillStyle='#fffaf4';c.beginPath();c.ellipse(0,-34,13,20,0,0,TAU);c.fill();el(c,-9,-3,9,5.4);el(c,9,-3,9,5.4);bell(c,0,-52,15);catHead(c,o.lookx||0,-72,{...o,t},w)}}
  else{const p=o.ph||0,st=Math.sin(p),b=Math.sin(p*1)*5;tail(c,[-38,-44+b*.4,-66,-56,-60,-84+b,-78+b,-92-b],12);
    const leg=(x,a,col)=>{c.strokeStyle=col;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(x,-32);c.quadraticCurveTo(x+Math.sin(a)*8,-20,x+Math.sin(a)*24,-7-Math.max(0,Math.cos(a+p))*3);c.stroke();c.strokeStyle='#fffaf4';c.lineWidth=11;c.beginPath();c.moveTo(x+Math.sin(a)*23,-6);c.lineTo(x+Math.sin(a)*24+2,-5.6);c.stroke()};
    leg(-26,-st*.95,CA[2]);leg(26,st*.95,CA[2]);c.save();c.translate(0,b*.4);c.fillStyle=rg(c,-8,-56,6,62,'#cbc4bf',CA[0],CA[1]);c.beginPath();c.moveTo(-42,-40);c.bezierCurveTo(-46,-62,-20,-62,0,-59);c.bezierCurveTo(22,-62,44,-60,42,-40);c.bezierCurveTo(40,-22,16,-24,0,-26);c.bezierCurveTo(-20,-22,-40,-22,-42,-40);c.fill();c.strokeStyle=CA[2];c.globalAlpha*=.6;c.lineWidth=4.6;for(const k of[-24,-10,4,18]){c.beginPath();c.moveTo(k,-58);c.quadraticCurveTo(k+4,-50,k,-43);c.stroke()}c.globalAlpha/=.6;c.restore();
    leg(-20,st*.95,CA[1]);leg(32,-st*.95,CA[1]);bell(c,38,-48+b*.5,10);catHead(c,50,-66+b*.6,{...o,t},w)}
  c.restore()}
return{COL,EX,person,cat,heart,rock,el,lg,rg,rrp}})();
