/* ชั้นแสงมีชีวิต ใช้ร่วมทุกเทมเพลต: แดด/แสงจันทร์ลอดหน้าต่าง เงาใบไม้ไหว ฝุ่นประกาย ดวงไฟวูบไหว แสงหักเหบนโต๊ะ แสงตามนิ้ว
   วาดด้วย WebGL ผืนเดียวความละเอียดต่ำ (ของนุ่มทั้งหมด) ไม่ใช้ mix-blend-mode เพราะ Safari ค้างวิดีโอ
   L=Light(กล่อง,{before:ชิ้นที่จะแทรกก่อนหน้า, z, map:(x,y)=>[px,py,ขนาด]}) · L.set({...},วินาที) · ไม่มี WebGL = คืนตัวเปล่า ไม่พัง */
window.Light=(host,opt={})=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,lo=/[?&]q3=/.test(location.search);
const cv=document.createElement('canvas');cv.className='lightfx';cv.setAttribute('aria-hidden','true');cv.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:${opt.z==null?3:opt.z}`;
const API={cv,on:false,set(){return API},put(){return API},kick(){},stop(){},map:opt.map||((x,y)=>[x,y,1])};
let g;try{g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'})}catch(e){}
if(!g||/[?&]nolight/.test(location.search))return API;
const NL=6,FS=`precision highp float;uniform vec2 R;uniform float t,leaf,pane,dust,wid,cone,end;uniform vec4 shd,beam,src,ca,cc;uniform vec4 l[${NL}];uniform vec3 lc[${NL}];uniform vec4 tp;uniform vec3 tc;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float caus(vec2 u,float q){vec2 p=mod(u*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float s=q*(1.-(3.5/float(k+1)));i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));c+=1./length(vec2(p.x/(sin(i.x+s)/.005),p.y/(cos(i.y+s)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),7.);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float m=max(R.x,R.y);
/* ลำแสง: src = จุดเริ่ม (px) + มุม + ระยะ */
vec2 d=vec2(cos(src.z),sin(src.z)),q=p-src.xy;float v=dot(q,d),u=dot(q,vec2(-d.y,d.x));float W=wid*(1.+max(v,0.)/m*cone);float x=u/W;float ed=end>0.?1.-smoothstep(end*.86,end*1.04,v/m):1.;
float so=.05+.09*clamp(v/m,0.,1.);float edge=smoothstep(-1.-so,-1.+so,x)*smoothstep(1.+so,1.-so,x);
float bar=1.-pane*(1.-smoothstep(so*.35,so*.35+.05,abs(x))*smoothstep(.02,.09,abs(fract(v/W*.62+.13)-.5)*1.0+.0));
float wind=sin(t*.55)*.12+sin(t*1.27+1.7)*.05;vec2 lf=vec2(x*2.6+wind,v/W*2.4-wind*.6);
float lv=smoothstep(.34,.66,n(lf*1.5+3.)*.62+n(lf*3.7+vec2(wind*2.,t*.05))*.38);float ray=.62+.38*n(vec2(x*7.+t*.05,t*.09));
float cloud=.80+.20*sin(t*.23)+.06*sin(t*.61+2.);
float B=ed*edge*bar*mix(1.,lv,leaf)*ray*cloud*smoothstep(-.05*m,.12*m,v)*exp(-max(v,0.)/(src.w));
vec3 add=beam.rgb*B*beam.a;float lit=B*min(1.,beam.a*4.);
/* ดวงไฟ */
for(int k=0;k<${NL};k++){vec4 L=l[k];if(L.w<=0.)continue;float r=length(p-L.xy)/L.z;float f=exp(-r*r*2.6)*.75+exp(-r*5.)*.45;add+=lc[k]*f*L.w*.62;lit+=f*L.w;}
/* แสงตามนิ้ว */
float tr=length(p-tp.xy)/tp.z,tf=exp(-tr*tr*3.)*tp.w;add+=tc*tf*.34;lit+=tf*.8;
/* แสงหักเห */
if(cc.a>0.){vec2 e=(p-ca.xy)/ca.zw;float k=smoothstep(1.,.15,length(e));if(k>0.){vec2 z=e*.42+vec2(t*.012,0.);vec3 c=vec3(caus(z,t*.55),caus(z+.006,t*.55),caus(z+.012,t*.55));add+=(c*.9+.10)*cc.rgb*k*cc.a;lit+=k*cc.a*(.25+c.g*.5);}}
/* ฝุ่นประกาย เห็นเฉพาะตรงที่มีแสง */
float D=0.;for(int k=0;k<3;k++){float s=34.+float(k)*21.;vec2 w=p/s+vec2(sin(t*.11+float(k))*1.4,-t*(.05+.03*float(k)));vec2 c=floor(w),f=fract(w)-.5;float a=h(c+float(k)*17.);vec2 o=(vec2(h(c+7.1),h(c+3.7))-.5)*.62+vec2(sin(t*.7+a*40.),cos(t*.6+a*30.))*.1;float r=length(f-o)*s;D+=step(.52,a)*smoothstep(1.1+a*1.5,0.,r)*(.35+.65*pow(.5+.5*sin(t*(1.+a*2.4)+a*60.),3.));}
add+=(beam.rgb*.5+.5)*D*dust*clamp(lit,0.,1.2);
lit=clamp(lit,0.,1.);float a=shd.a*(1.-lit*.96);float no=(h(p+fract(t))-.5)/170.;add=max(add+no,0.);
gl_FragColor=vec4(min(shd.rgb*a+add,vec3(1.)),clamp(a,0.,1.));}`;
const sh=(ty,s)=>{const o=g.createShader(ty);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
let U={};try{const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error('link');g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const al=g.getAttribLocation(P,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);['R','t','leaf','pane','dust','wid','cone','end','shd','beam','src','ca','cc','tp','tc'].forEach(k=>U[k]=g.getUniformLocation(P,k));U.l=g.getUniformLocation(P,'l[0]');U.lc=g.getUniformLocation(P,'lc[0]')}catch(e){console.warn('light off',e);return API}
opt.before?opt.before.before(cv):host.appendChild(cv);API.on=true;
const hex=s=>{if(Array.isArray(s))return s;const v=parseInt(s.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
/* ค่าปัจจุบัน/ปลายทาง: sx sy = จุดเริ่มลำแสงเป็นสัดส่วนจอ · ang องศา · w ความกว้างครึ่งลำเป็นสัดส่วนด้านกว้าง · far ระยะไกล */
const C={shade:0,sc:[.3,.15,.2],beam:0,bc:[1,.86,.6],sx:-.05,sy:-.05,ang:58,w:.42,far:1.1,leaf:.7,pane:0,dust:.9,touch:.6,cone:.35,end:0,tc:[1,.9,.75],tr:150},G=JSON.parse(JSON.stringify(C));let rate=2,W=1,H=1,q=1,scale=lo?.18:.5,slow=0,skip=0,run=true;
API.set=(o,sec=1.4)=>{for(const k in o)if(k in G)G[k]=/^(sc|bc|tc)$/.test(k)?hex(o[k]):o[k];rate=3/Math.max(.01,sec);if(sec===0)for(const k in G)C[k]=Array.isArray(G[k])?[...G[k]]:G[k];return API};
/* ดวงไฟ/แสงหักเห: พิกัดเป็นหน่วยของฉาก (ผ่าน map) k = ความแรง fl = วูบไหว */
const LL=[...Array(NL)].map(()=>({x:0,y:0,r:100,k:0,to:0,c:[1,.7,.4],fl:0,px:0}));let CA={x:0,y:0,rx:100,ry:40,k:0,to:0,c:[1,.7,.7],px:0};
API.put=(i,o)=>{const a=i==='c'?CA:LL[i];if(!a)return API;for(const k in o){if(k==='c')a.c=hex(o.c);else if(k==='k')a.to=o.k;else a[k]=o[k]}return API};
/* วาบหนึ่งที (ตอนเปิดของ/พลุ) */let fk=0,fc=[1,.9,.7],fp=[.5,.5],fr=.7;API.kick=(c,k=1,x=.5,y=.5,r=.7)=>{fk=k;fc=hex(c||'#ffe6b0');fp=[x,y];fr=r};
let TP=[0,0],tw=0,tg=0;const pt=e=>{const b=host.getBoundingClientRect();TP=[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height];tg=1;API._t=performance.now()};
host.addEventListener('pointerdown',pt,{capture:true,passive:true});host.addEventListener('pointermove',pt,{capture:true,passive:true});['pointerup','pointercancel'].forEach(k=>host.addEventListener(k,()=>{tg=.25},{capture:true,passive:true}));
const size=()=>{W=host.clientWidth||1;H=host.clientHeight||1;q=scale*Math.min(1.5,devicePixelRatio||1)*.86;cv.width=Math.max(2,W*q|0);cv.height=Math.max(2,H*q|0);g.viewport(0,0,cv.width,cv.height)};size();addEventListener('resize',size);API.size=size;
API.stop=()=>{run=false;cv.remove()};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();API.stop()});
let last=performance.now(),tm=Math.random()*40;
const frame=now=>{if(!run)return;requestAnimationFrame(frame);if(document.hidden)return;const raw=(now-last)/1000;if(skip&&(API._f=!API._f))return;last=now;const dt=Math.min(.06,raw);tm+=dt*(RM?.12:1);
if(W!==host.clientWidth||H!==host.clientHeight)size();
if(raw>.042&&raw<.4)slow++;else slow=Math.max(0,slow-.4);if(slow>70&&!lo){slow=0;if(scale>.3){scale=.28;size()}else skip=1}
const e=1-Math.exp(-dt*rate);for(const k in G)if(Array.isArray(G[k]))G[k].forEach((v,i)=>C[k][i]+=(v-C[k][i])*e);else C[k]+=(G[k]-C[k])*e;
if(now-(API._t||0)>1600)tg=0;tw+=(tg-tw)*(1-Math.exp(-dt*5));fk*=Math.exp(-dt*2.2);
paint(dt)};
function paint(dt){const a=new Float32Array(NL*4),b=new Float32Array(NL*3);LL.forEach((o,i)=>{o.k+=(o.to-o.k)*(1-Math.exp(-dt*3));const z=API.map(o.x,o.y),s=z[2]*q;const f=1+(RM?0:o.fl*(Math.sin(tm*9+i)*.05+Math.sin(tm*23+i*3)*.035+Math.sin(tm*3.1+i)*.06));a.set([z[0]*q,z[1]*q,Math.max(1,o.r*s*f),o.k<.004?0:o.k*f],i*4);b.set(o.c,i*3)});
if(fk>.01){a.set([fp[0]*cv.width,fp[1]*cv.height,Math.max(cv.width,cv.height)*fr,fk],(NL-1)*4);b.set(fc,(NL-1)*3)}
CA.k+=(CA.to-CA.k)*(1-Math.exp(-dt*3));const z=API.map(CA.x,CA.y);
g.uniform2f(U.R,cv.width,cv.height);g.uniform1f(U.t,tm);g.uniform1f(U.leaf,C.leaf);g.uniform1f(U.cone,C.cone);g.uniform1f(U.end,C.end);g.uniform1f(U.pane,C.pane);g.uniform1f(U.dust,C.dust);g.uniform1f(U.wid,C.w*Math.min(cv.width,cv.height*.75));g.uniform4f(U.shd,...C.sc,C.shade);g.uniform4f(U.beam,...C.bc,C.beam);g.uniform4f(U.src,C.sx*cv.width,C.sy*cv.height,C.ang*Math.PI/180,C.far*Math.max(cv.width,cv.height));g.uniform4f(U.ca,z[0]*q,z[1]*q,Math.max(1,CA.rx*z[2]*q),Math.max(1,CA.ry*z[2]*q));g.uniform4f(U.cc,...CA.c,CA.k<.004?0:CA.k);g.uniform4f(U.tp,TP[0]*cv.width,TP[1]*cv.height,C.tr*q,tw*C.touch);g.uniform3f(U.tc,...C.tc);g.uniform4fv(U.l,a);g.uniform3fv(U.lc,b);
g.drawArrays(g.TRIANGLES,0,3);API.frames=(API.frames||0)+1}
/* ถ่ายแสงตอนนี้ลงรูปขนาด w×h · map = จุดฉาก → จุดบนรูป · o = ค่าที่อยากเปลี่ยนเฉพาะรูปนี้ */
API.snap=(w,h,map,o={})=>{if(!run)return null;const sv=[W,H,q,cv.width,cv.height,API.map,tw],k=.5,old={};let out=null;for(const n in o)if(n in C){old[n]=C[n];C[n]=o[n]}try{W=w;H=h;q=k;cv.width=w*k;cv.height=h*k;g.viewport(0,0,cv.width,cv.height);if(map)API.map=map;tw=0;paint(0);out=document.createElement('canvas');out.width=cv.width;out.height=cv.height;out.getContext('2d').drawImage(cv,0,0)}catch(e){out=null}
Object.assign(C,old);[W,H,q]=sv;API.map=sv[5];tw=sv[6];cv.width=sv[3];cv.height=sv[4];g.viewport(0,0,cv.width,cv.height);paint(0);return out};
requestAnimationFrame(frame);return API};
