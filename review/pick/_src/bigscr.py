# โคมไฟกระดาษ: จอโปรเจกเตอร์ใหญ่ขึ้น ได้สัดส่วนตามคลิปจริง เห็นครบไม่โดนตัด · python3 bigscr.py <เว็บ>
import sys,re
R=sys.argv[1];p=R+'/papercut/index.html';t=open(p,encoding='utf8').read()
if 'const FS=' in t:print('already');sys.exit()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:70]);t=t.replace(a,b)
r("K.scenes.film={slow:7,","""/* ขนาดจอ: ใหญ่สุดเท่าที่จอเครื่องให้ได้ สัดส่วนเดียวกับคลิป (ตั้ง/นอนเห็นครบ) */
const FS=()=>{const a=clamp(K.vid.ar(),.42,2.6),W=Math.min(K.hw*2-72,860),H=430,w=Math.min(W,H*a),h=w/a;return{w,h,T:-252+(H-h)*.32}};
K.scenes.film={slow:7,""")
r("this.g=p[1]-this.s*230}","this.g=p[1]-this.s*(FS().h+4)}")
r("yb(){return-204+this.s*226}","yb(){const q=FS();return q.T+this.s*q.h}")
r("clamp((p[1]-this.g)/230,0,1)","clamp((p[1]-this.g)/(FS().h+4),0,1)")
r("const[w,h]=K.vid.fit(300,226),b=clamp(Math.abs(this.f-this.k)*2.600,0,1),x=this.lx(),T=-204,","const{w,h,T}=FS(),b=clamp(Math.abs(this.f-this.k)*2.600,0,1),x=this.lx(),")
i=t.index("const[fw,fh]=K.vid.fit(300,226),FT=-204,");j=t.index("const bmG=",i)
t=t[:i]+"""let fw=0,fh=0,FT=0,scr,clo,roll,bar;const SC=V.add(V.grp()),kn=15,wd=V.mat('#c98a4a',{r:.4,cc:.6}),pp=V.mat('#fff8e8',{r:.85});
const mkS=()=>{const q=FS();if(Math.abs(q.w-fw)<1&&Math.abs(q.h-fh)<1)return;fw=q.w;fh=q.h;FT=q.T;SC.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&m.material.map)m.material.map.dispose()});SC.clear();
scr=V.screen(fw,fh,1280);clo=V.mesh(V.slab(fw+20,100,7,10),pp,0,0,0);roll=V.grp(V.mesh(V.cap(11,fw+16),wd,0,FT-10,0,{r:[0,0,PI/2]}),V.mesh(V.ball(kn),gold,-fw/2-16,FT-10,0),V.mesh(V.ball(kn),gold,fw/2+16,FT-10,0));bar=V.grp(V.mesh(V.cap(6.500,fw+14),wd,0,0,0,{r:[0,0,PI/2]}),V.mesh(V.cap(1.8,12,8),gold,0,14,2),V.mesh(V.ring(12,3.4,40),gold,0,34,2));SC.add(clo,scr,roll,bar);sg3.scale.setScalar(Math.max(560,fw*1.3))};
"""+t[j:]
r("S.film.d3=function(t,dt,c){","S.film.d3=function(t,dt,c){mkS();")
r("if(!bmG.done){bmG.done=1;const p=bmG.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=p.getY(i)>0?1:0;p.setXYZ(i,p.getX(i)*(k?fw*.46:7),p.getY(i),p.getZ(i)*(k?60:9))}}","")
r("B=new T.Vector3(0,-(FT+fh*.6),-56),d=B.clone().sub(A);bmG.position.copy(A).addScaledVector(d,.5);bmG.scale.set(1,d.length(),1);bmG.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());","P=bmG.geometry.attributes.position,Z=SC.scale.x;for(let i=0;i<P.count;i++){const a=(i%41)/40*PI*2,s=Math.sin(a);if(i<41)P.setXYZ(i,s*fw/2*Z,-(FT+fh+6)*Z,-56);else P.setXYZ(i,A.x+s*7,A.y,A.z+Math.cos(a)*7)}P.needsUpdate=true;bmG.frustumCulled=false;")
r('src="../lib/hand3.js"','src="../lib/hand3.js?v=2"')
m=re.search(r'hand3\.js\?v=(\d+)',t);print('hand3 v',m and m[1])
open(p,'w',encoding='utf8').write(t)
q=R+'/lib/hand3.js';h=open(q,encoding='utf8').read()
if 'G.screen=(w,h,mx=760)' not in h:
    a="G.screen=(w,h)=>{const z=Math.min(2.4,760/w)";assert h.count(a)==1
    open(q,'w',encoding='utf8').write(h.replace(a,"G.screen=(w,h,mx=760)=>{const z=Math.min(2.4,mx/w)"))
