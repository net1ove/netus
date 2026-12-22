/* เงาของเรา: ภาพเงาและของในกอง (วาดเอง) พื้นที่วาดของเงา = ±190 หน่วย */
window.SHADOW=(()=>{
const TAU=6.2832,sin=Math.sin,cos=Math.cos,lerp=(a,b,t)=>a+(b-a)*t;
/* แขนขา: เรียวจากต้นไปปลาย ผ่านข้อต่อ */
function limb(c,pts,w0,w1){const n=pts.length-1;for(let i=0;i<n;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],a=lerp(w0,w1,i/n)/2,b=lerp(w0,w1,(i+1)/n)/2,L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L;
  c.beginPath();c.moveTo(x1+nx*a,y1+ny*a);c.lineTo(x2+nx*b,y2+ny*b);c.lineTo(x2-nx*b,y2-ny*b);c.lineTo(x1-nx*a,y1-ny*a);c.fill();c.beginPath();c.arc(x1,y1,a,0,TAU);c.arc(x2,y2,b,0,TAU);c.fill()}}
const dot=(c,x,y,r,r2=r,a=0)=>{c.beginPath();c.ellipse(x,y,r,r2,a,0,TAU);c.fill()};
const line=(c,w,...p)=>{c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const FACE=new Path2D('M-.1-1C.45-1.02.78-.74.8-.38C.8-.28.82-.2.86-.08C.92.04 1.04.16 1.05.22C1.05.29.95.31.9.33C.93.4.99.45.95.51C.92.54.9.55.89.56C.95.6.95.68.88.72C.92.84.86 1 .68 1.02C.46 1.04.3.94.2.82L.24 2.3L-.56 2.3L-.48.66C-.92.42-1.04-.06-.94-.4C-.8-.84-.48-1-.1-1Z');
const HAIR={short:new Path2D('M.7-.42C.86-.7.74-1.12.3-1.18C-.3-1.32-.98-1-1.06-.42C-1.1-.02-.98.34-.72.56L-.5.6C-.42.4-.4.2-.34.06C-.26-.16.0-.3.2-.42C.4-.5.6-.44.7-.42Z'),
 long:new Path2D('M.76-.3C.9-.72.62-1.18.1-1.18C-.6-1.24-1.12-.8-1.16-.14C-1.2.6-1.28 1.4-1.52 2.3C-1.1 2.56-.62 2.5-.3 2.2C-.36 1.6-.3 1.06-.22.7C-.1.2.1-.2.4-.34Z'),
 bun:new Path2D('M.74-.36C.84-.78.56-1.14.1-1.14C-.56-1.2-1.04-.86-1.06-.3C-1.06.1-.9.44-.62.6C-.44.3-.3-.1.1-.32C.36-.44.6-.4.74-.36ZM-1.52-.92a.44.44 0 1 0 .88 0a.44.44 0 1 0-.88 0Z')};
/* หัวด้านข้าง หันตาม dir */
function head(c,x,y,r,dir,hair,rot=0,wind=0){c.save();c.translate(x,y);c.scale(dir*r,r);c.rotate(rot);c.fill(FACE);if(wind&&hair==='long'){c.fill(HAIR.bun);c.beginPath();c.moveTo(-.7,-.7);c.bezierCurveTo(-1.5,-.6,-2.1,-.3+sin(wind)*.2,-2.9,.1+sin(wind+1)*.3);c.bezierCurveTo(-2.2,.4,-1.4,.6,-.6,.7);c.fill()}else c.fill(HAIR[hair]||HAIR.short);c.restore()}
/* หัวด้านหลัง */
function back(c,x,y,r,hair,rot=0){c.save();c.translate(x,y);c.rotate(rot);dot(c,0,0,r*.92,r*1.06);if(hair==='long'){c.beginPath();c.moveTo(-r,-r*.2);c.bezierCurveTo(-r*1.25,r,-r*1.2,r*2,-r*.95,r*2.7);c.lineTo(r*.95,r*2.7);c.bezierCurveTo(r*1.2,r*2,r*1.25,r,r,-r*.2);c.fill()}if(hair==='bun')dot(c,0,-r*1.12,r*.46);if(hair==='short'){c.beginPath();c.moveTo(-r*.98,r*.1);c.bezierCurveTo(-r*1.2,-r*1.1,-r*.5,-r*1.36,r*.1,-r*1.26);c.bezierCurveTo(r*.9,-r*1.3,r*1.16,-r*.6,r*.98,r*.1);c.fill();dot(c,-r*.95,r*.1,r*.18,r*.26);dot(c,r*.95,r*.1,r*.18,r*.26)}limb(c,[[0,r*.6],[0,r*1.7]],r*.8,r*.9);c.restore()}
/* คนยืนด้านข้าง */
function stand(c,x,g,H,dir,hair,o={}){const r=H*.084,le=o.lean||0,hy=g-H+r,hip=g-H*.47,sh=hy+r*2.05,X=v=>x+v*dir,L=y=>le*(g-y)/H;
  const hx=X(L(hy)+3),sx=X(L(sh)-2),px=X(L(hip)-1);
  limb(c,[[px-dir*3,hip],[X(-7+(o.st||0)*-10),g-H*.24],[X(-12-(o.st||0)*16),g-6]],H*.082,H*.04);limb(c,[[px+dir*3,hip],[X(8+(o.st||0)*6),g-H*.24],[X(6+(o.st||0)*8),g-6]],H*.082,H*.04);
  dot(c,X(-6-(o.st||0)*16),g-4,H*.045,H*.017);dot(c,X(13+(o.st||0)*8),g-4,H*.045,H*.017);
  c.beginPath();c.moveTo(sx-dir*H*.062,sh);c.bezierCurveTo(sx-dir*H*.088,sh+H*.12,px-dir*H*.07,hip-H*.1,px-dir*H*(o.skirt?.1:.066),hip+H*(o.skirt?.13:.03));c.lineTo(px+dir*H*(o.skirt?.11:.06),hip+H*(o.skirt?.13:.03));c.bezierCurveTo(px+dir*H*.05,hip-H*.1,sx+dir*H*.085,sh+H*.12,sx+dir*H*.05,sh);c.bezierCurveTo(sx+dir*H*.03,sh-H*.03,sx-dir*H*.05,sh-H*.035,sx-dir*H*.062,sh);c.fill();
  head(c,hx,hy,r,dir,hair,o.tilt||0);(o.arms||[]).forEach(a=>limb(c,[[sx,sh+H*.035],[X(a[0]),a[1]],[X(a[2]),a[3]]],H*.05,H*.03));return{sx,sh,hx,hy,r}}
/* คนนั่งด้านข้าง */
function sit(c,x,y,dir,hair,o={}){const X=v=>x+v*dir,r=22,le=o.lean||6,b=o.b||0;y+=b;
  c.beginPath();c.moveTo(X(-20),y+8);c.bezierCurveTo(X(-26),y-40,X(-22+le),y-78,X(-6+le),y-86);c.bezierCurveTo(X(12+le),y-84,X(16+le*.5),y-40,X(16),y+8);c.fill();
  (o.legs||[[[0,0],[58,-2],[52,64]]]).forEach(l=>{limb(c,l.map(p=>[X(p[0]),y+p[1]]),25,12);const e=l[l.length-1];dot(c,X(e[0]+7),y+e[1]+2,13,5)});
  head(c,X(4+le+(o.hx||0)),y-86-r*1.32+(o.hy||0),r,dir,hair,o.tilt||0,o.wind||0);(o.arms||[]).forEach(a=>limb(c,[[X(le),y-70],[X(a[0]),y+a[1]],[X(a[2]),y+a[3]]],14,9))}
const heart=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,.92);c.bezierCurveTo(-1.35,.02,-1.02,-.92,-.46,-.84);c.bezierCurveTo(-.16,-.82,-.02,-.6,0,-.4);c.bezierCurveTo(.02,-.6,.16,-.82,.46,-.84);c.bezierCurveTo(1.02,-.92,1.35,.02,0,.92);c.fill();c.restore()};
const G=172;
/* a = ผมคนส่ง, b = ผมคนรับ, t = วินาทีที่เงามีชีวิต (0 = ภาพนิ่ง) */
const S={
meet(c,t,a,b){const q=sin(t*1.5)*3,w=t?sin(t*5)*9*Math.exp(-(((t%5)-1.5)**2)):0;
  stand(c,-72,G,300,1,a,{lean:7+q,arms:[[20,-22,48,-34+q]]});stand(c,74,G,284,-1,b,{lean:5+q*.6,tilt:-.05+q*.012,arms:[[20,-4,36,-30-q],[-16,-6,-10+w*.4,28]]});
  /* ดอกไม้ในมือ */line(c,4,-26,-30+q,-12,-74+q);[0,1,2,3,4].forEach(i=>dot(c,-11+cos(i*1.257+t*.3)*9,-86+q+sin(i*1.257+t*.3)*9,7.5));limb(c,[[-18,-48+q],[-34,-60+q]],7,2);line(c,5,-150,G,150,G)},
bike(c,t,a,b){const y=t?sin(t*13)*1.3:0,w=t*7||1;c.save();c.translate(6,0);
  [[-98,126],[98,126]].forEach(([x,Y])=>{c.lineWidth=11;c.beginPath();c.arc(x,Y,35,0,TAU);c.stroke();dot(c,x,Y,8);for(let i=0;i<5;i++){const n=i*1.257+w;line(c,2.6,x,Y,x+cos(n)*33,Y+sin(n)*33)}});
  c.translate(0,y);c.beginPath();c.moveTo(-142,78);c.bezierCurveTo(-138,50,-96,46,-40,48);c.lineTo(22,50);c.bezierCurveTo(24,84,34,104,52,106);c.bezierCurveTo(64,96,62,40,58,6);c.lineTo(76,2);c.bezierCurveTo(84,40,94,72,110,86);c.bezierCurveTo(96,84,78,96,66,124);c.lineTo(-36,126);c.bezierCurveTo(-52,84,-108,70,-142,78);c.fill();
  line(c,8,66,8,58,-14);line(c,8,52,-14,74,-20);dot(c,82,8,11,9);line(c,4,64,-12,50,-36);dot(c,48,-40,9,6);
  sit(c,-64,46,1,b,{lean:16,hx:4,hy:4,tilt:.1,wind:t*6+1,legs:[[[0,0],[42,8],[26,60]]],arms:[[34,-46,58,-34]]});sit(c,4,46,1,a,{lean:10,wind:t*6+2,legs:[[[0,0],[46,2],[36,56]]],arms:[[34,-46,56,-62]]});
  c.restore();line(c,5,-184,164,184,164);for(let i=0;i<4;i++){const x=190-((t*150+i*100)%400);if(Math.abs(x)<180)line(c,4,x,176,Math.min(184,x+30),176)}
  if(t)for(let i=0;i<3;i++){const x=-110-((t*190+i*60)%90);line(c,2.5,x,-70+i*46,x+34,-70+i*46)}},
rain(c,t,a,b){const q=sin(t*1.3)*2;stand(c,-36,G,256,1,a,{lean:4,arms:[[16,2,34,-22]]});stand(c,38,G,244,-1,b,{lean:8+q,tilt:-.08,arms:[[16,8,36,-6]]});
  c.save();c.translate(0,-70);c.rotate(sin(t*1.1)*.03-.04);line(c,5,0,62,0,-88);c.beginPath();c.moveTo(-132,-18);c.bezierCurveTo(-118,-86,-56,-112,0,-112);c.bezierCurveTo(56,-112,118,-86,132,-18);for(let i=0;i<4;i++){const x=132-i*66;c.quadraticCurveTo(x-33,-40,x-66,-18)}c.fill();line(c,5,0,-110,0,-124);c.restore();
  for(let i=0;i<50;i++){const x=-186+i*7.6,k=(i*73%97)/97,y=-190+((k*340+t*300)%345),un=Math.abs(x)<128&&y>-150;if(!un)line(c,2.6,x,y,x-4,Math.min(G,y+17))}
  line(c,5,-184,G,184,G);if(t)for(let i=0;i<5;i++){const f=(t*1.7+i*.37)%1,x=[-168,-150,150,166,178][i];c.lineWidth=2.5;c.beginPath();c.ellipse(x,G-3,3+f*11,1+f*4,0,Math.PI,TAU);c.stroke()}},
eat(c,t,a,b){const q=t?Math.max(0,sin(t*1.6)):0;c.beginPath();c.roundRect(-84,50,168,11,5);c.fill();line(c,9,0,56,0,166);line(c,8,-34,168,34,168);
  sit(c,-116,86,1,a,{lean:12,tilt:.06,legs:[[[0,0],[54,-2],[50,76]]],arms:[[36,-44,lerp(62,48,q),lerp(-50,-92,q)]]});sit(c,116,86,-1,b,{lean:12,tilt:.04+q*.05,legs:[[[0,0],[54,-2],[50,76]]],arms:[[34,-36,62,-44]]});
  [-116,116].forEach(x=>{c.beginPath();c.roundRect(x-28,92,52,9,4);c.fill();line(c,6,x-18,98,x-22,168);line(c,6,x+16,98,x+20,168)});
  [-34,36].forEach((x,i)=>{c.beginPath();c.moveTo(x-25,26);c.bezierCurveTo(x-22,46,x-12,50,x,50);c.bezierCurveTo(x+12,50,x+22,46,x+25,26);c.fill();for(let k=0;k<2;k++){c.lineWidth=4;c.beginPath();for(let y=0;y<=62;y+=6){const X=x-8+k*15+sin(y*.12-t*3+k*2+i)*(3+y*.07);y?c.lineTo(X,14-y):c.moveTo(X,14)}c.stroke()}});
  const hx=lerp(-54,-68,q),hy=lerp(36,-6,q);line(c,3,hx,hy,hx+30,hy+lerp(4,-6,q));line(c,3,hx,hy-4,hx+30,hy-1);
  /* โคมเหนือโต๊ะ */line(c,3,0,-190,0,-142);c.beginPath();c.moveTo(-38,-112);c.quadraticCurveTo(-30,-146,0,-146);c.quadraticCurveTo(30,-146,38,-112);c.fill();dot(c,0,-110,9)},
bench(c,t,a,b){const q=sin(t*1.2)*1.5;back(c,-52,-54+q*.4,30,a,.05);back(c,18,-40+q,29,b,-.3);
  c.beginPath();c.moveTo(-108,92);c.bezierCurveTo(-112,26,-104,-2,-74,-10);c.lineTo(-32,-10);c.bezierCurveTo(-14,-4,-10,6,-8,20);c.bezierCurveTo(-4,6,4,2,16,2);c.lineTo(48,4);c.bezierCurveTo(76,10,82,40,82,92);c.fill();
  [56,80].forEach(y=>{c.beginPath();c.roundRect(-152,y,304,16,6);c.fill()});c.beginPath();c.roundRect(-156,106,312,13,5);c.fill();[-128,128].forEach(x=>{line(c,10,x,52,x,170);line(c,8,x,114,x+(x<0?-16:16),170)});
  /* แมว หางส่าย */dot(c,116,84,20,26);dot(c,116,50,15,13);[[104,0],[128,0]].forEach(([x])=>{c.beginPath();c.moveTo(x-7,48);c.lineTo(x,28);c.lineTo(x+8,46);c.fill()});const w=sin(t*2.6)*16;c.lineWidth=7;c.beginPath();c.moveTo(130,104);c.bezierCurveTo(150,112,152+w*.4,136,136+w,150);c.stroke();
  /* กิ่งไม้ */c.lineWidth=6;c.beginPath();c.moveTo(-190,-150);c.bezierCurveTo(-120,-172,-60,-150,-6,-162);c.stroke();for(let i=0;i<9;i++){const x=-176+i*20,s=sin(t*1.6+i)*.16;dot(c,x,-158+(i%2?14:-12)+sin(i)*4,13,6,(i%2?.8:-.7)+s)}
  if(t)for(let i=0;i<3;i++){const f=(t*.16+i*.33)%1;dot(c,-110+i*90+sin(f*9+i)*16,-140+f*270,7,3.5,f*7+i)}line(c,5,-184,G,184,G)},
dance(c,t,a,b){c.save();c.translate(0,G);c.rotate(sin(t*1.5)*.06);c.translate(sin(t*1.5)*8,-G);stand(c,-44,G,292,1,a,{lean:5,st:.7,arms:[[26,-66,40,-112],[24,-22,62,-14]]});stand(c,50,G,276,-1,b,{lean:-3,st:.9+sin(t*1.5)*.25,skirt:b!=='short',tilt:.1,arms:[[22,-70,52,-114],[22,-44,58,-58]]});c.restore();line(c,5,-150,G+2,150,G+2);
  [[-140,-90],[136,-120],[150,-20]].forEach(([x,y],i)=>{const Y=y+sin(t*2+i*2)*8;dot(c,x,Y,8,6,-.4);line(c,3.5,x+7,Y-2,x+7,Y-30);line(c,5,x+7,Y-30,x+17,Y-22)})},
/* ใบหน้าใกล้กัน k: 0 ห่าง → 1 จูบ */
kiss(c,t,a,b,k=0){c.translate(0,190);c.scale(.84,.84);c.translate(0,-190);const q=sin(t*1.1)*1.6*(1-k),d=lerp(96,75,k)+q,y=-56,r=74,tl=lerp(.02,.1,k);
  c.beginPath();c.moveTo(-198,190);c.lineTo(-196,132);c.bezierCurveTo(-186,80,-146,64,-118,58);c.lineTo(-72,56);c.bezierCurveTo(-46,78,-26,96,-16,190);c.fill();c.beginPath();c.moveTo(198,190);c.lineTo(196,134);c.bezierCurveTo(186,82,148,66,120,60);c.lineTo(74,58);c.bezierCurveTo(48,80,30,98,14,190);c.fill();
  head(c,-d,y-3,r,1,a,tl);head(c,d,y+4,r*.97,-1,b,-tl*.5);if(k>.6)heart(c,0,-120-sin(t*2.4)*4,13*(k-.6)*2.5)},
heart(c,t){const s=1+(t?Math.max(0,sin(t*5.2))**3*.09:0);heart(c,0,4,128*s)}};
const NAMES={meet:'ครั้งแรกที่เจอ',bike:'ซ้อนมอเตอร์ไซค์',rain:'ร่มคันเดียวกัน',eat:'กินข้าวด้วยกัน',bench:'นั่งเล่นข้างๆ กัน',dance:'เต้นรำ'};
function draw(c,n,size,t,a,b,k){c.save();c.setTransform(size/380,0,0,size/380,size/2,size/2);c.fillStyle=c.strokeStyle='#000';c.lineCap=c.lineJoin='round';S[n](c,t,a,b,k);c.restore()}

/* ===== ของในกอง: x,y = จุดกลางบนโต๊ะ, r = ครึ่งความกว้าง, k = ระยะห่างจากกำแพง ===== */
const DEF=`<defs><linearGradient id="oM"><stop stop-color="#f7efe2"/><stop offset=".5" stop-color="#e6d6c0"/><stop offset="1" stop-color="#a98f78"/></linearGradient><linearGradient id="oB"><stop stop-color="#56666f"/><stop offset=".4" stop-color="#3d4b54"/><stop offset="1" stop-color="#242d34"/></linearGradient><linearGradient id="oR"><stop stop-color="#c4574a"/><stop offset=".45" stop-color="#a03c34"/><stop offset="1" stop-color="#5f211f"/></linearGradient><radialGradient id="oT" cx=".38" cy=".3" r=".85"><stop stop-color="#d9a877"/><stop offset=".6" stop-color="#b17f52"/><stop offset="1" stop-color="#764d2e"/></radialGradient><linearGradient id="oP"><stop stop-color="#d58a63"/><stop offset=".5" stop-color="#bb6c48"/><stop offset="1" stop-color="#77402b"/></linearGradient><linearGradient id="oL" x2="0" y2="1"><stop stop-color="#7f9a70"/><stop offset="1" stop-color="#435c42"/></linearGradient><linearGradient id="oU"><stop stop-color="#40567c"/><stop offset=".45" stop-color="#2c3f60"/><stop offset="1" stop-color="#172339"/></linearGradient><radialGradient id="oC" cx=".4" cy=".35"><stop stop-color="#8fa6bd"/><stop offset=".45" stop-color="#2d3c50"/><stop offset="1" stop-color="#10151d"/></radialGradient></defs>`;
const OBJ=[
{x:-136,y:148,r:36,k:1.05,s:`<path d="M-24-22c0 34 2 44 8 48h30c6-4 8-14 8-48z" fill="url(#oM)"/><path d="M22-14c18-4 18 28-3 27" fill="none" stroke="#cbb79d" stroke-width="6.500"/><ellipse cy="-22" rx="23" ry="6" fill="#fbf5ea"/><ellipse cy="-21" rx="19" ry="4.300" fill="#4a2a1c"/><path d="M-8 3c-4-7-13-1-7 6l7 7 7-7c6-7-3-13-7-6z" fill="#b5483f"/>`},
{x:-62,y:160,r:56,k:.72,s:`<g stroke-linejoin="round"><path d="M-52 8h98v16h-98z" fill="url(#oR)"/><path d="M-46 12h92v8h-92z" fill="#efe2c8"/><path d="M-52 8q-6 8 0 16" fill="none" stroke="#5f211f" stroke-width="3"/><path d="M-44-9h84v16h-84z" fill="url(#oB)"/><path d="M-40-5h80v8h-80z" fill="#e9dcc3"/><path d="M-50-25h86v16h-86z" fill="#c7a15a"/><path d="M-46-21h82v8h-82z" fill="#f3e8d2"/><path d="M12-25v34l5-6 5 6v-34" fill="#b5483f"/></g>`},
{x:-68,y:112,r:35,k:1.3,s:`<path d="M-30-13q0-5 5-5h9l5-7h20l5 7h11q5 0 5 5v32q0 5-5 5h-50q-5 0-5-5z" fill="#26292f"/><path d="M-30-6h60v18h-60z" fill="#7a4a33"/><path d="M-30-14q0-4 5-4h50q5 0 5 4v7h-60z" fill="#c9ced6"/><circle cy="4" r="16.500" fill="#dfe3e8"/><circle cy="4" r="14" fill="#1b1e24"/><circle cy="4" r="10" fill="url(#oC)"/><circle cx="-4" cy="0" r="3" fill="#fff" opacity=".7"/><path d="M-6-22h12v5h-12z" fill="#8fa6bd"/><circle cx="21" cy="-20" r="3.500" fill="#b5483f"/>`},
{x:18,y:154,r:44,k:1.5,s:`<path d="M-32 16C-40-46 40-46 32 16" fill="none" stroke="#efe6d8" stroke-width="7"/><path d="M-30 6C-34-36 34-36 30 6" fill="none" stroke="#a06a45" stroke-width="3"/><rect x="-41" y="-3" width="18" height="36" rx="9" fill="#d9c7ae"/><rect x="-31" y="-1" width="13" height="32" rx="6" fill="#4b352a"/><rect x="23" y="-3" width="18" height="36" rx="9" fill="#b7a087"/><rect x="18" y="-1" width="13" height="32" rx="6" fill="#3a2820"/>`},
{x:134,y:140,r:48,k:.9,s:`<circle cx="-19" cy="-34" r="10" fill="#b17f52"/><circle cx="19" cy="-34" r="10" fill="#8f633e"/><circle cx="-19" cy="-34" r="5" fill="#e9c6a4"/><circle cx="19" cy="-34" r="5" fill="#cfa683"/><ellipse cy="20" rx="25" ry="24" fill="url(#oT)"/><ellipse cy="22" rx="14" ry="15" fill="#e7c7a3"/><circle cy="-19" r="24" fill="url(#oT)"/><ellipse cy="-11" rx="10" ry="8" fill="#f0d7b8"/><ellipse cy="-15" rx="4" ry="3" fill="#33211a"/><circle cx="-9" cy="-22" r="2.800" fill="#221510"/><circle cx="9" cy="-22" r="2.800" fill="#221510"/><path d="M-5-9q5 5 10 0" fill="none" stroke="#33211a" stroke-width="1.600" stroke-linecap="round"/><ellipse cx="-27" cy="13" rx="8" ry="15" transform="rotate(28 -27 13)" fill="#b17f52"/><ellipse cx="27" cy="13" rx="8" ry="15" transform="rotate(-28 27 13)" fill="#8a5f3b"/><ellipse cx="-18" cy="39" rx="12" ry="8" fill="#c08c5c"/><ellipse cx="18" cy="39" rx="12" ry="8" fill="#94683f"/><path d="M-13 3q13 9 26 0l-2 8q-11 6-22 0z" fill="#b5483f"/>`},
{x:72,y:118,r:74,k:1.75,s:`<g transform="rotate(17)"><path d="M0-68v-6" stroke="#c9ced6" stroke-width="4"/><path d="M0-68C-12-34-13 6-9 30h18c4-24 3-64-9-98z" fill="url(#oU)"/><path d="M-3-50C-6-18-5 10-3 30M4-46C6-18 5 10 4 30" stroke="#6d86b0" stroke-width="1.300" fill="none"/><path d="M-10 6h20v5h-20z" fill="#c7a15a"/><path d="M0 30v24q0 11 11 11t11-10" fill="none" stroke="#8a5432" stroke-width="6" stroke-linecap="round"/></g>`},
{x:176,y:156,r:34,k:1.2,s:`<path d="M-18 2h36l-5 26h-26z" fill="url(#oP)"/><path d="M-21-3h42v9h-42z" fill="#c97b56"/><path d="M0 0C-3-14-20-16-24-28-10-30 0-20 1-8 2-24 12-32 25-30 24-16 10-12 3 0z" fill="url(#oL)"/><path d="M0-2C-6-20-4-28 0-33 7-26 6-14 2-2z" fill="#8fae7e"/>`}];
const SEED=[[-104,-86],[-96,66],[-6,-128],[2,-22],[104,60],[98,-92],[10,112]];
const svgOf=(o,z)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-o.r} ${-o.r} ${o.r*2} ${o.r*2}" width="${z}" height="${z}">${DEF}${o.s}</svg>`;
const pile=()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-215 30 430 200" width="1290" height="600">${DEF}<g fill="#0c0604">${OBJ.map(o=>`<ellipse cx="${o.x}" cy="188" rx="${o.r*.8}" ry="6" opacity=".5"/>`).join('')}</g>${[5,1,2,6,4,3,0].map(i=>`<g transform="translate(${OBJ[i].x} ${OBJ[i].y})">${OBJ[i].s}</g>`).join('')}</svg>`;
/* ระยะถึงขอบ (Felzenszwalb) */
function edt(f,n){const g=new Float64Array(n*n),v=new Int32Array(n),z=new Float64Array(n+1),q=new Float64Array(n);const one=(get,set)=>{let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let i=0;i<n;i++)q[i]=get(i);for(let i=1;i<n;i++){let s;do{const r=v[k];s=(q[i]+i*i-q[r]-r*r)/(2*i-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=i;z[k]=s;z[k+1]=1e20}k=0;for(let i=0;i<n;i++){while(z[k+1]<i)k++;const d=i-v[k];set(i,d*d+q[v[k]])}};
  for(let x=0;x<n;x++)one(i=>f[i*n+x],(i,d)=>{g[i*n+x]=d});for(let y=0;y<n;y++)one(i=>g[y*n+i],(i,d)=>{f[y*n+i]=d});return f}
/* alpha → SDF 8 บิต, ช่วง ±.35 ของครึ่งช่อง */
function sdf(ctx,n){const D=ctx.getImageData(0,0,n,n).data,a=new Float64Array(n*n),b=new Float64Array(n*n),o=new Uint8Array(n*n);for(let i=0;i<n*n;i++){const A=D[i*4+3]/255;a[i]=A>=1?0:A<=0?1e9:Math.max(0,.5-A)**2;b[i]=A>=1?1e9:A<=0?0:Math.max(0,A-.5)**2}edt(a,n);edt(b,n);for(let i=0;i<n*n;i++){const d=(Math.sqrt(a[i])-Math.sqrt(b[i]))/(n/2);o[i]=Math.max(0,Math.min(255,Math.round((.5+d/.7)*255)))}return o}
return{draw,S,NAMES,OBJ,SEED,svgOf,pile,sdf,heart}})();
