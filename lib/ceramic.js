/* การ์ด QR ลายเซรามิกเคลือบ (ซินสั่ง 22 ธ.ค. 2026) วาดด้วยโค้ดล้วน ใช้ lib/qrcode.js
   gloss .6 = แสงเงาพอดีที่ยังสแกนติด (แสงขาวมากไปสแกนพลาด) · สีตามเทมเพลตใน CERAMIC */
const CERAMIC={'':{glaze:[150,28,40],glaze2:[90,12,22],paper:[242,234,232]},
 gacha:{glaze:[190,38,60],glaze2:[116,16,32],paper:[255,240,238]},
 cinema:{glaze:[26,44,96],glaze2:[10,20,56],paper:[244,238,224]},
 ocean:{glaze:[10,92,130],glaze2:[4,42,76],paper:[226,240,247]},
 wish:{glaze:[176,52,90],glaze2:[106,24,52],paper:[255,241,236]},
 vip:{glaze:[44,36,26],glaze2:[14,12,10],paper:[246,238,218]},
 orbit:{glaze:[62,46,134],glaze2:[26,18,70],paper:[236,234,248]},
 cozy:{glaze:[124,66,30],glaze2:[66,32,14],paper:[250,240,224]},
 passport:{glaze:[160,56,88],glaze2:[94,26,50],paper:[252,242,236]},
 keepsake:{glaze:[24,38,92],glaze2:[10,20,58],paper:[226,233,240]},
 lantern:{glaze:[30,44,96],glaze2:[12,20,58],paper:[250,240,220]},
 crumple:{glaze:[110,58,30],glaze2:[60,28,12],paper:[250,240,224]}};
function ceramicFor(url,tpl){return ceramicQR(url,Object.assign({gloss:.6},CERAMIC[tpl]||CERAMIC['']))}
function ceramicQR(url,o){
  o=Object.assign({fspec:.35,gloss:1,blur:.62,warp:.2,wcell:2.4,sharp:9,thr:.47,dome:.26,spec:22,ec:'M',m:26,qz:3,glaze:[24,38,92],glaze2:[10,20,58],paper:[226,233,240],seed:7},o||{});
  const q=qrcode(0,o.ec);q.addData(url);q.make();const n=q.getModuleCount(),m=o.m,qz=o.qz;
  const N=n+qz*2,W=N*m,H=W,P=W*H;
  let sd=o.seed;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  // noise
  function vnoise(cell){const gw=Math.ceil(W/cell)+2,v=new Float32Array(gw*gw);for(let i=0;i<v.length;i++)v[i]=rnd();
    const out=new Float32Array(P);for(let y=0;y<H;y++){const fy=y/cell,iy=fy|0,ty=fy-iy,sy=ty*ty*(3-2*ty);for(let x=0;x<W;x++){const fx=x/cell,ix=fx|0,tx=fx-ix,sx=tx*tx*(3-2*tx);
      const a=v[iy*gw+ix],b=v[iy*gw+ix+1],c=v[(iy+1)*gw+ix],d=v[(iy+1)*gw+ix+1];out[y*W+x]=a+(b-a)*sx+(c+(d-c)*sx-a-(b-a)*sx)*sy}}return out}
  function blur(src,r){const t=new Float32Array(P),out=new Float32Array(P),k=2*r+1;
    for(let y=0;y<H;y++){let acc=0;const row=y*W;for(let x=-r;x<=r;x++)acc+=src[row+Math.min(W-1,Math.max(0,x))];
      for(let x=0;x<W;x++){t[row+x]=acc/k;acc+=src[row+Math.min(W-1,x+r+1)]-src[row+Math.max(0,x-r)]}}
    for(let x=0;x<W;x++){let acc=0;for(let y=-r;y<=r;y++)acc+=t[Math.min(H-1,Math.max(0,y))*W+x];
      for(let y=0;y<H;y++){out[y*W+x]=acc/k;acc+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x]}}return out}
  const blur3=(s,r)=>blur(blur(blur(s,r),r),r);
  // 1) โมดูลมืด
  const f=new Float32Array(P);
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k)){const x0=(k+qz)*m,y0=(r+qz)*m;for(let y=y0;y<y0+m;y++)f.fill(1,y*W+x0,y*W+x0+m)}
  // 2) บิดนิดๆ ให้เป็นธรรมชาติ แล้วเบลอ
  const nx=vnoise(m*o.wcell),ny=vnoise(m*o.wcell),amp=m*o.warp;
  const fw=new Float32Array(P);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;const sx=Math.round(x+(nx[i]-.5)*2*amp),sy=Math.round(y+(ny[i]-.5)*2*amp);
    fw[i]=(sx<0||sy<0||sx>=W||sy>=H)?0:f[sy*W+sx]}
  const b=blur3(fw,Math.round(m*o.blur/1.7));
  // 3) ขอบ (alpha) + ความสูงสำหรับเงา
  const A=new Float32Array(P);for(let i=0;i<P;i++){const v=(b[i]-o.thr)*o.sharp+.5;A[i]=v<0?0:v>1?1:v}
  const h=blur3(A,Math.round(m*o.dome));
  // 4) รอยแตกลายงา (voronoi ขอบ)
  const pts=[];const cnum=Math.round(N*N*.55);for(let i=0;i<cnum;i++)pts.push([rnd()*W,rnd()*H]);
  const G=m*1.6,gw=Math.ceil(W/G),grid=Array.from({length:gw*gw},()=>[]);pts.forEach((p,i)=>grid[Math.min(gw-1,p[1]/G|0)*gw+Math.min(gw-1,p[0]/G|0)].push(i));
  const crack=new Float32Array(P);
  for(let y=0;y<H;y+=1)for(let x=0;x<W;x+=1){const i=y*W+x;if(A[i]<.05)continue;const gx=x/G|0,gy=y/G|0;let d1=1e9,d2=1e9;
    for(let yy=gy-1;yy<=gy+1;yy++)for(let xx=gx-1;xx<=gx+1;xx++){if(xx<0||yy<0||xx>=gw||yy>=gw)continue;for(const j of grid[yy*gw+xx]){const dx=pts[j][0]-x,dy=pts[j][1]-y,d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}}
    const e=Math.sqrt(d2)-Math.sqrt(d1);crack[i]=e<1.1?(1.1-e)/1.1:0}
  const tex=vnoise(m*.7),tex2=vnoise(m*3.5),pg=vnoise(1.6);
  // 5) ระบายสี
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H),D=im.data;
  const L=[-.55,-.65,.52];  // แสงจากซ้ายบน
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=i*4;
    // กระดาษ + เงานุ่มใต้เคลือบ
    const sh=y>2&&x>2?A[(y-2)*W+(x-2)]:0;
    const pn=o.nopaper?1:.97+.05*pg[i]-.02*tex2[i];
    let R=o.paper[0]*pn,Gc=o.paper[1]*pn,B=o.paper[2]*pn;
    const shadow=o.noshadow?0:.18*sh*(1-A[i]);R*=1-shadow;Gc*=1-shadow;B*=1-shadow;
    const a=A[i];
    if(a>0){
      const hx=(h[Math.min(P-1,i+1)]-h[Math.max(0,i-1)])*m*.55,hy=(h[Math.min(P-1,i+W)]-h[Math.max(0,i-W)])*m*.55;
      let nX=-hx,nY=-hy,nZ=1;const nl=Math.hypot(nX,nY,nZ);nX/=nl;nY/=nl;nZ/=nl;
      const diff=Math.max(0,-(nX*L[0]+nY*L[1])+nZ*L[2]);
      // สะท้อน (blinn)
      let hX=-L[0],hY=-L[1],hZ=L[2]+1;const hl=Math.hypot(hX,hY,hZ);hX/=hl;hY/=hl;hZ/=hl;
      const spec=Math.pow(Math.max(0,nX*hX+nY*hY+nZ*hZ),o.spec);
      const t=.55*tex[i]+.45*tex2[i];
      let gr=o.glaze2[0]+(o.glaze[0]-o.glaze2[0])*t,gg=o.glaze2[1]+(o.glaze[1]-o.glaze2[1])*t,gb=o.glaze2[2]+(o.glaze[2]-o.glaze2[2])*t;
      const edge=1-h[i];const thin=Math.max(0,Math.min(1,(edge-.35)*2.2));  // ขอบเคลือบบางสว่างขึ้น
      const lit=.78+.42*diff;gr*=lit;gg*=lit;gb*=lit;
      gr+=(150-gr)*thin*.35;gg+=(170-gg)*thin*.35;gb+=(210-gb)*thin*.35;
      const ck=o.nocrack?0:crack[i]*(.25+.35*tex2[i]);gr*=1-ck*.5;gg*=1-ck*.5;gb*=1-ck*.45;
      const slope=Math.min(1,Math.hypot(hx,hy)*1.3);
      const face=Math.max(0,(-hx*L[0]-hy*L[1])/(Math.hypot(hx,hy)+1e-6));
      const rim=Math.pow(slope,2.2)*Math.pow(face,3)*(a>.92?1:0);
      const mr=y/m-qz,mk=x/m-qz,inF=(mr<7.6&&mk<7.6)||(mr<7.6&&mk>n-7.6)||(mr>n-7.6&&mk<7.6);
      const sp=o.nospec?0:(spec*.55+rim*.85)*(inF?o.fspec:1)*o.gloss;
      gr+=(255-gr)*sp;gg+=(255-gg)*sp;gb+=(255-gb)*sp;
      R=R*(1-a)+gr*a;Gc=Gc*(1-a)+gg*a;B=B*(1-a)+gb*a}
    D[p]=R;D[p+1]=Gc;D[p+2]=B;D[p+3]=255}
  g.putImageData(im,0,0);return c}

/* การ์ด QR (ซินสั่ง 22 ธ.ค.): พื้นโทนมืด ไม่มีกรอบ · A GIFT FOR YOU · ชื่อเทมเพลตตัวเขียน (Great Vibes) · QR · "Scan the QR code" ตัวเขียนเล็กกว่า · Net1ove
   CARDBG = สีพื้นมืด/ตัวหนังสือ/สีชื่อ ต่อเทมเพลต */
const CARDBG={'':{bg:'#0b0b0c',bg2:'#1a0c0e',ink:'#f3efe8',ac:'#e04450'},
 gacha:{bg:'#3a0f17',bg2:'#16050a',ink:'#ffeef0',ac:'#ff8a98'},
 cinema:{bg:'#0e1a33',bg2:'#070b16',ink:'#f3efe8',ac:'#e0b54f'},
 ocean:{bg:'#04142a',bg2:'#01060f',ink:'#eaf8ff',ac:'#7fe9ff'},
 wish:{bg:'#3b1f24',bg2:'#170a0d',ink:'#fff1e6',ac:'#ff9fb3'},
 vip:{bg:'#141210',bg2:'#050505',ink:'#f5ecd7',ac:'#d4af37'},
 orbit:{bg:'#10143a',bg2:'#060818',ink:'#f4f1ff',ac:'#ff9cc8'},
 cozy:{bg:'#3a2418',bg2:'#1a1210',ink:'#fbf3e4',ac:'#ffc773'},
 passport:{bg:'#33202c',bg2:'#140b12',ink:'#fbeef0',ac:'#f7a6bb'},
 keepsake:{bg:'#0b1d4a',bg2:'#050b1f',ink:'#eaf6ff',ac:'#ffd6e7'},
 lantern:{bg:'#0f1f3f',bg2:'#050b1a',ink:'#fbf3e4',ac:'#ffc773'},
 crumple:{bg:'#3a2418',bg2:'#1a1006',ink:'#fbf3e4',ac:'#ffe27a'}};
async function giftCard(url,tpl,name){
  const C=CARDBG[tpl]||CARDBG[''],P=CERAMIC[tpl]||CERAMIC[''],SC='"Great Vibes",cursive',TH='"IBM Plex Sans Thai",system-ui,sans-serif';
  try{await Promise.all([document.fonts.load('400 130px "Great Vibes"'),document.fonts.load('600 30px "IBM Plex Sans Thai"')])}catch(e){}
  const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,C.bg);bg.addColorStop(1,C.bg2);g.fillStyle=bg;g.fillRect(0,0,W,H);
  const gl=g.createRadialGradient(W/2,730,60,W/2,730,640);gl.addColorStop(0,C.ac+'2e');gl.addColorStop(1,C.ac+'00');g.fillStyle=gl;g.fillRect(0,0,W,H);
  g.textAlign='center';g.textBaseline='alphabetic';
  g.fillStyle=C.ink;g.globalAlpha=.62;g.font='600 30px '+TH;if(g.letterSpacing!==undefined)g.letterSpacing='8px';g.fillText('A GIFT FOR YOU',W/2,176);if(g.letterSpacing!==undefined)g.letterSpacing='0px';g.globalAlpha=1;
  let s=136;do{g.font=`400 ${s}px ${SC}`;s-=4}while(g.measureText(name).width>W-160&&s>60);
  g.fillStyle=C.ac;g.fillText(name,W/2,322);
  const box=640,bx=(W-box)/2,by=400,cq=ceramicFor(url,tpl);
  g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=48;g.shadowOffsetY=16;g.fillStyle=`rgb(${P.paper})`;rr6(g,bx,by,box,box,44);g.fill();g.restore();
  g.save();rr6(g,bx,by,box,box,44);g.clip();g.imageSmoothingQuality='high';g.drawImage(cq,bx,by,box,box);g.restore();
  g.fillStyle=C.ink;g.globalAlpha=.92;g.font='400 84px '+SC;g.fillText('Scan the QR code',W/2,by+box+138);g.globalAlpha=1;
  g.fillStyle=C.ink;g.globalAlpha=.45;g.font='600 28px '+TH;g.fillText('Net1ove',W/2,H-104);g.globalAlpha=1;
  return c}
function rr6(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
