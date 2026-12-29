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
 crumple:{glaze:[110,58,30],glaze2:[60,28,12],paper:[250,240,224]},
 degree:{glaze:[96,30,24],glaze2:[42,14,8],paper:[250,240,220]},
 medal:{glaze:[24,38,96],glaze2:[10,16,48],paper:[252,244,222]},hbpost:{glaze:[28,40,86],glaze2:[12,18,46],paper:[250,242,226]},
 openwhen:{glaze:[70,48,32],glaze2:[24,18,40],paper:[250,240,226]}};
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

/* (เลิกใช้ 24 ธ.ค. เหลือไว้อ้างอิง) การ์ด QR (ซินสั่ง 22 ธ.ค.): พื้นโทนมืด ไม่มีกรอบ · A GIFT FOR YOU · ชื่อเทมเพลตตัวเขียน (Great Vibes) · QR · "Scan the QR code" ตัวเขียนเล็กกว่า · Net1ove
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
 crumple:{bg:'#3a2418',bg2:'#1a1006',ink:'#fbf3e4',ac:'#ffe27a'},
 degree:{bg:'#2a120c',bg2:'#120604',ink:'#f6ead6',ac:'#e6c27a'},
 medal:{bg:'#14204e',bg2:'#060a1c',ink:'#fbeecf',ac:'#f0c766'},hbpost:{bg:'#17224a',bg2:'#0a1029',ink:'#f6ecd8',ac:'#d9b06a'},
 openwhen:{bg:'#2e2016',bg2:'#0b1330',ink:'#f5ead9',ac:'#e8b4a8'}};
/* การ์ด QR แบบกระดาษ (ซินสั่ง 24 ธ.ค. แทนพื้นมืด+เซรามิก): พื้นครีมน้ำตาล เกรนจางๆ · ตัวพิมพ์ใหญ่มีเชิง (Cormorant Garamond, เลขใช้ Cinzel)
   · QR จุดมนไล่สีตามเทมเพลต (PQ: a=สีเข้มมุมบนซ้าย b=สีปลายล่างขวา name=สีชื่อ) · โน้ตลายมือ Caveat "scan the qr to see page" + ลูกศร
   · ใต้ QR: เส้นลายดอก + OPEN WITH LOVE / KEEP FOREVER · ล่างสุด NET1OVE */
const PQ={'':{a:[90,12,22],b:[196,70,84],name:[150,28,40]},
 gacha:{a:[120,18,36],b:[214,92,112],name:[150,30,50]},
 cinema:{a:[14,26,62],b:[146,120,72],name:[26,44,96]},
 ocean:{a:[6,40,78],b:[60,150,196],name:[10,70,110]},
 wish:{a:[106,24,52],b:[214,110,124],name:[176,52,90]},
 vip:{a:[22,18,14],b:[172,132,52],name:[120,88,30]},
 orbit:{a:[26,18,70],b:[196,96,150],name:[62,46,134]},
 cozy:{a:[66,32,14],b:[198,126,62],name:[124,66,30]},
 passport:{a:[94,26,50],b:[208,110,140],name:[160,56,88]},
 keepsake:{a:[14,24,70],b:[96,124,196],name:[28,40,96]},
 lantern:{a:[22,34,80],b:[196,128,50],name:[40,50,100]},
 crumple:{a:[92,46,20],b:[200,130,78],name:[110,58,30]},
 scent:{a:[96, 34, 54],b:[206, 118, 132],name:[138, 62, 82]},
 momtin:{a:[24, 46, 92],b:[178, 70, 62],name:[36, 66, 116]},
 papercut:{a:[22, 28, 72],b:[204, 128, 96],name:[40, 48, 104]},
 seed:{a:[34, 70, 48],b:[206, 110, 128],name:[52, 96, 66]},
 fireworks:{a:[24, 20, 40],b:[196, 128, 48],name:[70, 48, 88]},
 plush:{a:[110, 54, 40],b:[222, 130, 130],name:[150, 80, 66]},
 degree:{a:[90,26,20],b:[214,170,96],name:[110,36,26]},
 medal:{a:[20,32,78],b:[214,166,70],name:[30,44,100]},hbpost:{a:[22,34,80],b:[200,60,52],name:[30,42,96]},
 openwhen:{a:[60,40,26],b:[214,150,140],name:[80,54,36]}};
function gradQR(url,P,S){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),m=S/n;
 const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const d=(r,k)=>r>=0&&k>=0&&r<n&&k<n&&q.isDark(r,k);
 const fin=(r,k)=>(r<7&&k<7)||(r<7&&k>=n-7)||(r>=n-7&&k<7);g.fillStyle='#000';
 for(let r=0;r<n;r++)for(let k=0;k<n;k++){if(!d(r,k)||fin(r,k))continue;const x=k*m,y=r*m;
  rr6(g,x,y,m,m,m*.42);g.fill();if(d(r,k+1)&&!fin(r,k+1))g.fillRect(x+m/2,y,m,m);if(d(r+1,k)&&!fin(r+1,k))g.fillRect(x,y+m/2,m,m)}
 for(const [r0,k0] of [[0,0],[0,n-7],[n-7,0]]){const x=k0*m,y=r0*m;g.save();rr6(g,x,y,7*m,7*m,m*2.1);g.fill();g.globalCompositeOperation='destination-out';rr6(g,x+m,y+m,5*m,5*m,m*1.4);g.fill();g.restore();
  g.beginPath();g.arc(x+3.5*m,y+3.5*m,1.55*m,0,7);g.fill()}
 g.globalCompositeOperation='source-in';const gr=g.createLinearGradient(0,0,S,S);gr.addColorStop(0,`rgb(${P.a})`);gr.addColorStop(.35,`rgb(${P.a})`);gr.addColorStop(1,`rgb(${P.b})`);g.fillStyle=gr;g.fillRect(0,0,S,S);return c}
function capsText(g,t,cx,y,px,ls){const SR='"Cormorant Garamond",Georgia,serif';const parts=t.match(/\d+|\D+/g)||[];const ft=x=>/\d/.test(x)?`500 ${Math.round(px*.9)}px "Cinzel",Georgia,serif`:`500 ${px}px ${SR}`;
 if(g.letterSpacing!==undefined)g.letterSpacing=ls+'px';g.textAlign='left';let w=0;for(const x of parts){g.font=ft(x);w+=g.measureText(x).width}
 let x0=cx-w/2+ls/2;for(const x of parts){g.font=ft(x);g.fillText(x,x0,y);x0+=g.measureText(x).width}if(g.letterSpacing!==undefined)g.letterSpacing='0px';g.textAlign='center';return w}
function ornament(g,x,y,w,col){g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-26,y);g.moveTo(x+26,y);g.lineTo(x+w/2,y);g.stroke();
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(6,-7,0,-17);g.quadraticCurveTo(-6,-7,0,0);g.fill();g.restore()}
 for(const d of [-1,1]){g.beginPath();g.arc(x+d*34,y,3,0,7);g.fill()}g.restore()}
/* การ์ด QR แบบป้ายห้อยของขวัญ (ซินเลือก 25 ธ.ค. 2026): QR จุดกลม · มุมหัวใจ · โลโก้ Net1ove ในวงกลมกลาง · สีไล่ตามแบบ (PQ) */
const LOGO_SRC=((document.currentScript&&document.currentScript.src)||'').replace(/lib\/ceramic\.js[^/]*$/,'media/net1ove-mark.png')||'media/net1ove-mark.png';
let LOGO_P=null;function logoImg(){return LOGO_P||(LOGO_P=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=LOGO_SRC}))}
function lite(c,L,S){let [r,g,b]=c.map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0;const d=mx-mn;
 if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}
 const C=(1-Math.abs(2*L-1))*S,X=C*(1-Math.abs((h/60)%2-1)),m=L-C/2;
 const [R,G,B]=h<60?[C,X,0]:h<120?[X,C,0]:h<180?[0,C,X]:h<240?[0,X,C]:h<300?[X,0,C]:[C,0,X];return [R,G,B].map(v=>Math.round((v+m)*255))}
const SANS='"Outfit","IBM Plex Sans Thai",system-ui,sans-serif',HWF='"Caveat",cursive';
function heartAt(g,x,y,s){g.beginPath();g.moveTo(x,y+s*.35);g.bezierCurveTo(x-s*.9,y-s*.25,x-s*.45,y-s*.95,x,y-s*.45);g.bezierCurveTo(x+s*.45,y-s*.95,x+s*.9,y-s*.25,x,y+s*.35);g.fill()}
function heartEye(g,cx,cy,s){g.beginPath();g.moveTo(cx,cy+s*.42);g.bezierCurveTo(cx-s*.62,cy,cx-s*.55,cy-s*.5,cx,cy-s*.22);g.bezierCurveTo(cx+s*.55,cy-s*.5,cx+s*.62,cy,cx,cy+s*.42);g.closePath();g.fill()}
function sText(g,t,x,y,font,ls){g.font=font;g.textAlign='center';const has=g.letterSpacing!==undefined;if(has)g.letterSpacing=(ls||0)+'px';g.fillText(t,x+(has?(ls||0)/2:0),y);if(has)g.letterSpacing='0px'}
function fitSans(g,t,max,min,w,weight,lsF){let s=max;const has=g.letterSpacing!==undefined;while(s>min){g.font=`${weight} ${s}px ${SANS}`;if(has)g.letterSpacing=Math.round(s*lsF)+'px';const ww=g.measureText(t).width;if(has)g.letterSpacing='0px';if(ww<=w)break;s-=2}return s}
/* QR ลง g ที่ (bx,by) ขนาด box · ca→cb สีไล่จากบนซ้ายไปล่างขวา */
async function logoQR(g,url,ca,cb,box,bx,by){const L=await logoImg(),W=g.canvas.width,H=g.canvas.height,f=box/560,BR=box*.15,GAP=9*f;
 const lh=BR*1.45,lw=lh*L.width/L.height,lx=bx+box/2-lw/2,lt=by+box/2-lh/2,cx0=bx+box/2,cy0=by+box/2;
 let q=null,best=1e9,v0=8;{const t=qrcode(0,'H');t.addData(url);t.make();v0=Math.max(8,Math.round((t.getModuleCount()-17)/4))}
 const inC=(x,y,R)=>(x-cx0)**2+(y-cy0)**2<=R*R;
 for(let mk=0;mk<8;mk++){const t=qrcode(v0,'H');t.addData(url);t.make(mk);const n=t.getModuleCount(),m=box/n;let e=0;
  for(let r=0;r<n;r++)for(let k=0;k<n;k++){const x=bx+(k+.5)*m,y=by+(r+.5)*m;if(t.isDark(r,k)&&inC(x,y,BR+GAP))e++}
  if(e<best){best=e;q=t}}
 const n=q.getModuleCount(),m=box/n,h=m*.12;
 const fin=(r,k)=>(r<7&&k<7)||(r<7&&k>=n-7)||(r>=n-7&&k<7);
 const cov=(r,k)=>{const x=bx+(k+.5)*m,y=by+(r+.5)*m,R=BR+GAP+h*1.42;return inC(x,y,R)};
 const ly=document.createElement('canvas');ly.width=W;ly.height=H;const lg=ly.getContext('2d');lg.fillStyle='#000';lg.save();lg.translate(bx,by);
 for(let r=0;r<n;r++)for(let k=0;k<n;k++){if(!q.isDark(r,k)||fin(r,k)||cov(r,k))continue;lg.beginPath();lg.arc(k*m+m/2,r*m+m/2,m*.5,0,7);lg.fill()}
 for(const [r0,k0] of [[0,0],[0,n-7],[n-7,0]]){const x=k0*m,y=r0*m;lg.save();rr6(lg,x,y,7*m,7*m,m*2.2);lg.fill();lg.globalCompositeOperation='destination-out';rr6(lg,x+m,y+m,5*m,5*m,m*1.5);lg.fill();lg.restore();
  heartEye(lg,x+3.5*m,y+3.65*m,4*m)}
 lg.restore();lg.beginPath();lg.arc(cx0,cy0,BR-4*f,0,7);lg.fill();lg.globalCompositeOperation='destination-out';lg.drawImage(L,lx,lt+lh*.02,lw,lh*.96);
 lg.globalCompositeOperation='source-in';const gr=lg.createLinearGradient(bx,by,bx+box,by+box);gr.addColorStop(0,`rgb(${ca})`);gr.addColorStop(.35,`rgb(${ca})`);gr.addColorStop(1,`rgb(${cb})`);lg.fillStyle=gr;lg.fillRect(0,0,W,H);
 g.drawImage(ly,0,0)}
/* ป้ายห้อย + โบว์ + ริบบิ้น (ใช้ทั้งการ์ดลูกค้าและการ์ดหน้าร้าน) · คืน bg ไว้ระบายรูป */
function tagBase(g,W,H,P){const rgb=(c,a)=>a==null?`rgb(${c})`:`rgba(${c},${a})`;
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,rgb(lite(P.b,.94,.45)));bg.addColorStop(1,rgb(lite(P.b,.975,.4)));g.fillStyle=bg;g.fillRect(0,0,W,H);
 const rb=g.createLinearGradient(0,0,W,0);rb.addColorStop(0,rgb(P.a));rb.addColorStop(1,rgb(P.b));
 g.fillStyle=rb;g.fillRect(0,70,W,40);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,74,W,6);
 g.strokeStyle=rgb(P.a,.55);g.lineWidth=4;g.beginPath();g.moveTo(540,96);g.bezierCurveTo(520,170,560,230,540,318);g.stroke();
 g.save();g.translate(540,90);g.fillStyle=rb;for(const d of [-1,1]){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(d*40,-70,d*120,-40,d*96,10);g.bezierCurveTo(d*80,40,d*30,20,0,0);g.fill();
   g.beginPath();g.moveTo(0,4);g.lineTo(d*44,92);g.lineTo(d*30,96);g.lineTo(d*18,80);g.lineTo(d*8,98);g.closePath();g.fill()}
   g.beginPath();g.ellipse(0,2,18,16,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(-4,-3,7,5,0,0,7);g.fill();g.restore();
 const L=170,R=910,TT=270,B=1330,ch=110;
 g.save();g.shadowColor=rgb(P.a,.22);g.shadowBlur=60;g.shadowOffsetY=24;g.fillStyle='#fff';g.beginPath();g.moveTo(L+ch,TT);g.lineTo(R-ch,TT);g.lineTo(R,TT+ch);g.lineTo(R,B-30);g.quadraticCurveTo(R,B,R-30,B);g.lineTo(L+30,B);g.quadraticCurveTo(L,B,L,B-30);g.lineTo(L,TT+ch);g.closePath();g.fill();g.restore();
 g.fillStyle=rgb(lite(P.b,.9,.45));g.beginPath();g.arc(540,340,34,0,7);g.fill();
 g.save();g.beginPath();g.arc(540,340,18,0,7);g.clip();g.fillStyle=bg;g.fillRect(0,0,W,H);g.restore();
 g.strokeStyle=rgb(P.a,.55);g.lineWidth=4;g.beginPath();g.arc(540,340,18,Math.PI*1.1,Math.PI*1.9);g.stroke();g.textBaseline='alphabetic'}
async function tagFonts(extra){try{await Promise.all([document.fonts.load(`700 80px ${SANS}`),document.fonts.load(`500 24px ${SANS}`),document.fonts.load(`600 22px ${SANS}`),document.fonts.load(`600 52px ${HWF}`),logoImg()].concat(extra||[]))}catch(e){}}
async function giftCard(url,tpl,name){await tagFonts();const P=PQ[tpl]||PQ[''],rgb=(c,a)=>a==null?`rgb(${c})`:`rgba(${c},${a})`;
 const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');tagBase(g,W,H,P);
 g.fillStyle=rgb(P.name,.6);sText(g,'A GIFT FOR YOU',W/2,438,`500 24px ${SANS}`,9);
 const N=String(name||'').toUpperCase(),s=fitSans(g,N,80,40,620,700,.04);g.fillStyle=rgb(P.name);sText(g,N,W/2,520,`700 ${s}px ${SANS}`,Math.round(s*.04));
 const box=560;await logoQR(g,url,P.a,P.b,box,(W-box)/2,585);
 g.fillStyle=rgb(P.name,.8);sText(g,'scan to unwrap',W/2-14,1252,`600 52px ${HWF}`,0);g.fillStyle=rgb(P.b);heartAt(g,W/2+150,1236,17);
 g.fillStyle=rgb(P.name,.45);sText(g,'NET1OVE',W/2,1302,`600 22px ${SANS}`,8);
 return c}
function rr6(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* การ์ด QR หน้าร้าน (ซินสั่ง 24 ธ.ค.): พื้นกระดาษแบบการ์ดของขวัญ ไม่มีกรอบ · NET1OVE ไล่สีทอง · QR ไล่ทอง กลางการ์ด · ไทยบรรทัดบน Trirong บรรทัดล่าง Maitree
   (fonts.load ต้องใส่ข้อความไทย ไม่งั้นโหลดแค่ชุดตัวอังกฤษแล้วไทยไปใช้ฟอนต์สำรอง) */
const GOLD={a:[84,58,20],b:[186,140,58]};
function goldFill(g,x0,x1){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#7a5520');gr.addColorStop(.3,'#b8892f');gr.addColorStop(.5,'#d9b25e');gr.addColorStop(.7,'#b8892f');gr.addColorStop(1,'#7a5520');return gr}
async function shopCard(url){const TH='"IBM Plex Sans Thai",sans-serif';await tagFonts([document.fonts.load(`500 30px ${TH}`,'เว็บของขวัญ')]);
 const P={a:GOLD.a,b:GOLD.b,name:[110,78,30]},rgb=(c,a)=>a==null?`rgb(${c})`:`rgba(${c},${a})`;
 const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');tagBase(g,W,H,P);
 g.fillStyle=rgb(P.name,.6);sText(g,'GIFT WEBSITES',W/2,432,`500 24px ${SANS}`,9);
 g.fillStyle=goldFill(g,W/2-240,W/2+240);sText(g,'NET1OVE',W/2,516,`700 80px ${SANS}`,10);
 g.fillStyle=rgb(P.name,.85);sText(g,'เว็บของขวัญ สำหรับคนที่คุณรัก',W/2,568,`500 30px ${TH}`,0);
 const box=520;await logoQR(g,url,P.a,P.b,box,(W-box)/2,612);
 {const t='เลือกแบบที่ชอบ แล้วสั่งในเว็บได้เลย';g.font=`500 28px ${TH}`;const tw=g.measureText(t).width;g.fillStyle=rgb(P.name,.8);sText(g,t,W/2-14,1196,g.font,0);g.fillStyle=rgb(P.b);heartAt(g,W/2-14+tw/2+22,1188,15)}
 g.fillStyle=rgb(P.name,.75);sText(g,'scan to choose a gift',W/2,1252,`600 46px ${HWF}`,0);
 g.fillStyle=rgb(P.name,.45);sText(g,url.replace(/^https?:\/\//,'').replace(/\/$/,'').toUpperCase(),W/2,1302,`600 20px ${SANS}`,4);
 return c}
