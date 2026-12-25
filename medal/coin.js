/* วาดหน้าเหรียญ (ใช้ทั้งเทมเพลตและฟอร์ม) MEDAL.draw(canvas, ขนาดพิกเซล, ตัวเลือก) */
(function(){
const METALS={
  gold:{n:'ทอง',g:['#fff6cf','#f6d77c','#d6a23c','#9c6b1c','#7a5013'],i:['#e3b350','#f2cf72','#fbe39b'],ink:'#7a4e0e',ink2:'#6a420a',dk:'#8a5a12',lf:'rgba(122,78,14,.75)',ln:'rgba(110,70,15,',hi:'rgba(255,246,210,.75)',rim:['#5e3d0c','#b07e2a','#f2d27a']},
  silver:{n:'เงิน',g:['#ffffff','#eceff3','#bcc3cc','#808995','#5a616b'],i:['#a9b0ba','#d0d5dc','#eff1f4'],ink:'#3f4651',ink2:'#363c46',dk:'#4b525d',lf:'rgba(64,72,84,.72)',ln:'rgba(64,72,84,',hi:'rgba(255,255,255,.8)',rim:['#3e444d','#9aa2ad','#f1f3f6']},
  rose:{n:'โรสโกลด์',g:['#fff1ea','#f4c6b3','#d6927b','#a3624e','#7d4637'],i:['#d39581','#ecbcaa','#f8dace'],ink:'#743a29',ink2:'#663222',dk:'#7e402e',lf:'rgba(118,60,42,.72)',ln:'rgba(118,60,42,',hi:'rgba(255,240,232,.8)',rim:['#5c3024','#b9775f','#f6cdbd']}};
const RIBBONS={navy:['น้ำเงิน','#0f1b46','#2a4596','#f0c766'],red:['แดง','#55091a','#b5203a','#f0c766'],green:['เขียว','#0b3324','#1f7a52','#f0c766'],pink:['ชมพู','#9a3a62','#ee8fb4','#ffffff'],black:['ดำ','#09090c','#2c2c36','#f0c766'],white:['ขาว','#a9adb8','#f4f5f8','#d6a23c']};
const GEMS={none:'ไม่มี',diamond:'เพชร',star:'ดาว',heart:'หัวใจ',pearl:'มุก'};
const EMBLEMS={star:'ดาว',heart:'หัวใจ',cap:'หมวกบัณฑิต',trophy:'ถ้วยรางวัล',crown:'มงกุฎ'};
function laurel(x,r,side){const n=9;for(let i=0;i<n;i++){const t=i/(n-1);const ang=side<0?Math.PI*(.58+t*.72):Math.PI*(.42-t*.72);
  const px=Math.cos(ang)*r,py=Math.sin(ang)*r;x.save();x.translate(px,py);x.rotate(ang+(side<0?-Math.PI*.5:Math.PI*.5)+(side<0?.5:-.5));x.beginPath();x.ellipse(0,0,r*.05,r*.13,0,0,7);x.fill();x.restore()}}
function metalGrad(x,R,M){const g=x.createRadialGradient(-R*.35,-R*.4,R*.05,0,0,R*1.05);[0,.25,.6,.9,1].forEach((o,i)=>g.addColorStop(o,M.g[i]));return g}
function engrave(x,txt,px,py,font,col,M){x.font=font;x.fillStyle=M.hi;x.fillText(txt,px+1,py+1.4);x.fillStyle='rgba(40,22,5,.5)';x.fillText(txt,px-.7,py-.9);x.fillStyle=col;x.fillText(txt,px,py)}
function fitTxt(x,t,w,max,min,weight,fam){let s=max;while(s>min){x.font=`${weight} ${s}px ${fam}`;if(x.measureText(t).width<=w)break;s-=1}return s}
function arcText(x,t,r,size,fam,M){x.save();const f=`500 ${size}px ${fam}`;x.font=f;const chars=[...t];const total=chars.reduce((a,c)=>a+x.measureText(c).width,0);
  let b=total/r/2;for(const c of chars){const w=x.measureText(c).width;b-=w/2/r;x.save();x.rotate(b);x.translate(0,r);engrave(x,c,0,0,f,M.ink,M);x.restore();b-=w/2/r}x.restore()}
function lines(x,t,w,font){x.font=font;const out=[];let cur='';for(const ch of [...t]){if(ch==='\n'){out.push(cur);cur='';continue}if(x.measureText(cur+ch).width>w&&cur){const sp=cur.lastIndexOf(' ');if(sp>0){out.push(cur.slice(0,sp));cur=cur.slice(sp+1)+ch}else{out.push(cur);cur=ch}}else cur+=ch}if(cur)out.push(cur);return out}
function starPath(x,r1,r2,n=5){x.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,rr=i%2?r2:r1;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath()}
function heartPath(x,s){x.beginPath();x.moveTo(0,s*.75);x.bezierCurveTo(-s*1.25,-s*.05,-s*.7,-s*.95,0,-s*.35);x.bezierCurveTo(s*.7,-s*.95,s*1.25,-s*.05,0,s*.75);x.closePath()}
function emblem(x,R,M,k){const s=R*.12;x.save();x.translate(0,-R*.5);x.fillStyle=M.dk;x.strokeStyle=M.dk;x.lineJoin='round';
  if(k==='heart'){heartPath(x,s*1.05);x.fill()}
  else if(k==='cap'){x.beginPath();x.moveTo(0,-s*.75);x.lineTo(s*1.25,-s*.2);x.lineTo(0,s*.35);x.lineTo(-s*1.25,-s*.2);x.closePath();x.fill();
    x.beginPath();x.moveTo(-s*.72,s*.05);x.lineTo(-s*.72,s*.6);x.quadraticCurveTo(0,s*.95,s*.72,s*.6);x.lineTo(s*.72,s*.05);x.lineTo(0,s*.4);x.closePath();x.fill();
    x.lineWidth=s*.12;x.beginPath();x.moveTo(s*1.05,-s*.12);x.lineTo(s*1.05,s*.55);x.stroke();x.beginPath();x.arc(s*1.05,s*.62,s*.13,0,7);x.fill()}
  else if(k==='trophy'){x.beginPath();x.moveTo(-s*.7,-s*.8);x.lineTo(s*.7,-s*.8);x.quadraticCurveTo(s*.7,s*.15,0,s*.25);x.quadraticCurveTo(-s*.7,s*.15,-s*.7,-s*.8);x.fill();
    x.lineWidth=s*.16;x.beginPath();x.arc(-s*.72,-s*.45,s*.3,Math.PI*.5,Math.PI*1.5);x.stroke();x.beginPath();x.arc(s*.72,-s*.45,s*.3,-Math.PI*.5,Math.PI*.5);x.stroke();
    x.fillRect(-s*.12,s*.2,s*.24,s*.35);x.fillRect(-s*.5,s*.55,s,s*.22)}
  else if(k==='crown'){x.beginPath();x.moveTo(-s*1.05,s*.55);x.lineTo(-s*1.15,-s*.55);x.lineTo(-s*.5,-s*.05);x.lineTo(0,-s*.8);x.lineTo(s*.5,-s*.05);x.lineTo(s*1.15,-s*.55);x.lineTo(s*1.05,s*.55);x.closePath();x.fill();
    [-1.15,0,1.15].forEach((px,i)=>{x.beginPath();x.arc(px*s,(i===1?-.8:-.55)*s-s*.12,s*.14,0,7);x.fill()})}
  else{starPath(x,s,s*.42);x.fill()}
  x.restore()}
function gem(x,k,px,py,s,M){x.save();x.translate(px,py);
  x.fillStyle='rgba(30,15,0,.35)';x.beginPath();x.arc(s*.12,s*.18,s*1.05,0,7);x.fill();
  if(k==='diamond'){x.fillStyle=M.rim[1];x.beginPath();x.arc(0,0,s*1.08,0,7);x.fill();
    const g=x.createRadialGradient(-s*.3,-s*.35,s*.05,0,0,s);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#dff3ff');g.addColorStop(.8,'#8fb8d8');g.addColorStop(1,'#5f7f9e');x.fillStyle=g;x.beginPath();x.arc(0,0,s*.86,0,7);x.fill();
    x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=s*.08;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.moveTo(Math.cos(a)*s*.38,Math.sin(a)*s*.38);x.lineTo(Math.cos(a)*s*.86,Math.sin(a)*s*.86)}x.stroke();
    x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;x.lineTo(Math.cos(a)*s*.42,Math.sin(a)*s*.42)}x.closePath();x.stroke()}
  else if(k==='pearl'){const g=x.createRadialGradient(-s*.35,-s*.4,s*.05,0,0,s);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#f4ece4');g.addColorStop(.85,'#d8c8c0');g.addColorStop(1,'#b7a59e');x.fillStyle=g;x.beginPath();x.arc(0,0,s*.92,0,7);x.fill();
    x.fillStyle='rgba(255,230,240,.5)';x.beginPath();x.ellipse(s*.25,s*.3,s*.35,s*.2,.6,0,7);x.fill()}
  else if(k==='heart'){x.fillStyle=M.rim[1];heartPath(x,s*1.02);x.fill();const g=x.createLinearGradient(0,-s,0,s);g.addColorStop(0,'#ff8a9a');g.addColorStop(.5,'#e0284a');g.addColorStop(1,'#8e0f28');x.fillStyle=g;heartPath(x,s*.8);x.fill()}
  else if(k==='star'){x.fillStyle=M.rim[0];starPath(x,s*1.2,s*.55);x.fill();const g=x.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#cfe3ff');g.addColorStop(1,'#6f8fcc');x.fillStyle=g;starPath(x,s*.95,s*.43);x.fill()}
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(-s*.3,-s*.32,s*.16,0,7);x.fill();x.restore()}
/* o: {back, feat, to, date, backText, from, metal, gem, emblem, font} */
function draw(c,D,o){c.width=c.height=D;const x=c.getContext('2d'),R=D/2,M=METALS[o.metal]||METALS.gold;x.setTransform(1,0,0,1,R,R);x.clearRect(-R,-R,D,D);
  const F=o.font||null,fF=F||'Kanit',fT=F||'Mali',fB=F||'Mali',fS=F||'Kanit';
  x.fillStyle=metalGrad(x,R,M);x.beginPath();x.arc(0,0,R*.99,0,7);x.fill();
  x.lineWidth=R*.018;for(let i=0;i<120;i++){const a=i/120*Math.PI*2;x.strokeStyle=i%2?M.ln+'.5)':M.hi;x.beginPath();x.moveTo(Math.cos(a)*R*.94,Math.sin(a)*R*.94);x.lineTo(Math.cos(a)*R*.99,Math.sin(a)*R*.99);x.stroke()}
  x.strokeStyle=M.ln+'.7)';x.lineWidth=R*.02;x.beginPath();x.arc(0,0,R*.9,0,7);x.stroke();
  const g2=x.createRadialGradient(R*.25,R*.3,R*.1,0,0,R*.86);g2.addColorStop(0,M.i[0]);g2.addColorStop(.7,M.i[1]);g2.addColorStop(1,M.i[2]);x.fillStyle=g2;x.beginPath();x.arc(0,0,R*.86,0,7);x.fill();
  /* ขอบในยกนูน */
  x.strokeStyle=M.hi;x.lineWidth=R*.012;x.beginPath();x.arc(0,0,R*.86,Math.PI*.9,Math.PI*1.7);x.stroke();
  x.strokeStyle=M.ln+'.45)';x.beginPath();x.arc(0,0,R*.86,Math.PI*-.1,Math.PI*.7);x.stroke();
  x.textAlign='center';x.textBaseline='middle';
  if(!o.back){x.fillStyle=M.lf;laurel(x,R*.68,-1);laurel(x,R*.68,1);emblem(x,R,M,o.emblem);
    const fs=fitTxt(x,o.feat,R*1.12,R*.21,R*.09,600,fF);engrave(x,o.feat,0,-R*.06,`600 ${fs}px ${fF}`,M.ink,M);
    const ns=fitTxt(x,o.to,R*.9,R*.15,R*.08,600,fT);engrave(x,o.to,0,R*.2,`600 ${ns}px ${fT}`,M.ink2,M);
    x.strokeStyle=M.ln+'.55)';x.lineWidth=R*.01;x.beginPath();x.moveTo(-R*.3,R*.06+fs*.5);x.lineTo(R*.3,R*.06+fs*.5);x.stroke();
    arcText(x,o.date,R*.76,R*.075,fS,M)}
  else{const fnt=`600 ${R*.115}px ${fB}`;const L=lines(x,o.backText,R*1.2,fnt).slice(0,4);const lh=R*.17,y0=-((L.length-1)*lh)/2-R*.06;L.forEach((l,i)=>engrave(x,l,0,y0+i*lh,fnt,M.ink,M));
    engrave(x,'จาก '+o.from,0,y0+L.length*lh+R*.06,`500 ${R*.085}px ${fS}`,M.ink2,M);
    x.fillStyle=M.lf;for(let i=0;i<3;i++){x.beginPath();x.arc((i-1)*R*.12,-R*.6,R*.025,0,7);x.fill()}}
  /* อัญมณีรอบขอบ */
  if(o.gem&&o.gem!=='none'&&GEMS[o.gem]){const n=12;for(let i=0;i<n;i++){const a=-Math.PI/2+i*Math.PI*2/n;gem(x,o.gem,Math.cos(a)*R*.945,Math.sin(a)*R*.945,R*.052,M)}}
  /* แสงเงาโค้ง */
  const hl=x.createLinearGradient(-R,-R,R,R);hl.addColorStop(0,'rgba(255,255,255,.28)');hl.addColorStop(.45,'rgba(255,255,255,0)');hl.addColorStop(.8,'rgba(40,20,0,.2)');x.fillStyle=hl;x.beginPath();x.arc(0,0,R*.99,0,7);x.fill()}
window.MEDAL={METALS,RIBBONS,GEMS,EMBLEMS,draw,starPath,heartPath};
})();
