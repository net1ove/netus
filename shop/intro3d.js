/* หน้าแรกหน้าร้าน: ตู้ไปรษณีย์ 3 มิติ — จดหมายออกจากในตู้ กระดาษเลื่อนออกจากในซอง "ยินดีต้อนรับ Net1ove" */
import * as T from '../lib/three.min.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},
  out3=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

export async function start(host,{play,buzz,mobile}){
  const qp=new URLSearchParams(location.search),testQ=+qp.get('q3')||0;
  const canvas=document.createElement('canvas');canvas.id='i3c';
  const rn=new T.WebGLRenderer({canvas,antialias:!testQ,alpha:false,powerPreference:'high-performance'});
  let pr=testQ||Math.min(devicePixelRatio||1,mobile?2:1.75);rn.setPixelRatio(pr);
  rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.0;rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFShadowMap;
  const sc=new T.Scene();sc.background=new T.Color('#0a1130');sc.fog=new T.Fog('#141d49',20,52);
  const cam=new T.PerspectiveCamera(30,1,.5,90);

  /* แสงสะท้อนบนของมันวาว: ห้องไฟจำลอง (แผงไฟอุ่น/เย็น + หลอดไฟเล็กๆ) */
  {const e=new T.Scene();e.background=new T.Color(.012,.018,.05);const P=(w,h,x,y,z,c,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,1,0);e.add(m)};
    P(2.2,9,-7,3,5,'#ffd9a0',9);P(.5,9,-4.2,3,8,'#fff2dc',16);P(1.4,8,8,3,3,'#8fb2ff',7);P(.35,8,5.2,3,8,'#e8f0ff',12);P(9,3,0,9,2,'#a9bcff',2.6);P(12,1.6,0,-2.2,7,'#ffb86a',1.1);P(8,5,0,2,-9,'#ffb45e',1.4);
    const L=['#ffcf7a','#ff6a6a','#7affc0','#8fc4ff','#ffe9b8'];for(let i=0;i<70;i++){const a=rr(0,2*PI),y=rr(-1,6),m=new T.Mesh(new T.SphereGeometry(rr(.05,.13),8,6),new T.MeshBasicMaterial({color:new T.Color(L[i%5]).multiplyScalar(26)}));m.position.set(Math.cos(a)*7.5,y,Math.sin(a)*7.5);e.add(m)}
    const g=new T.PMREMGenerator(rn);sc.environment=g.fromScene(e,.015).texture;g.dispose()}

  /* ===== วัสดุ ===== */
  const nz=cv(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=118+R()*20;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);g.globalAlpha=.6;g.filter='blur(1.6px)';g.drawImage(g.canvas,0,0)});
  const peel=tex(nz,false);peel.wrapS=peel.wrapT=T.RepeatWrapping;peel.repeat.set(5,4);
  const M={
    red:new T.MeshPhysicalMaterial({color:'#b20d1c',metalness:.32,roughness:.34,clearcoat:1,clearcoatRoughness:.045,bumpMap:peel,bumpScale:.35,envMapIntensity:1.05}),
    dark:new T.MeshPhysicalMaterial({color:'#3c0610',metalness:.3,roughness:.4,clearcoat:.8,clearcoatRoughness:.12}),
    gold:new T.MeshStandardMaterial({color:'#e9b04a',metalness:1,roughness:.17,envMapIntensity:1.25}),
    goldR:new T.MeshStandardMaterial({color:'#d79a3c',metalness:1,roughness:.34}),
    inn:new T.MeshStandardMaterial({color:'#5a1a18',roughness:.62,metalness:.15,side:T.BackSide}),
    snow:new T.MeshStandardMaterial({color:'#dbe4ff',roughness:.8,metalness:0,envMapIntensity:.42}),
    leaf:new T.MeshPhysicalMaterial({color:'#17613a',roughness:.38,clearcoat:.6,clearcoatRoughness:.2}),
    berry:new T.MeshPhysicalMaterial({color:'#e01526',roughness:.12,clearcoat:1,clearcoatRoughness:.03}),
    bow:new T.MeshPhysicalMaterial({color:'#e0ab48',metalness:.75,roughness:.28,sheen:1,sheenColor:new T.Color('#fff0c4'),side:2}),
    stone:new T.MeshPhysicalMaterial({color:'#39415f',roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.09})};
  const add=(p,g,m,x=0,y=0,z=0,sh=3)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!(sh&1);o.receiveShadow=!!(sh&2);p.add(o);return o};
  const lathe=(a,n=72)=>new T.LatheGeometry(a.map(p=>new T.Vector2(p[0],p[1])),n);
  const rbox=(w,h,d,r=.03)=>{const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-r),bevelEnabled:true,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-r)/2);return g};
  const tw=[];/* ของที่กะพริบ */
  const glowT=tex(cv(64,64,(g)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.13)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
  const glow=(p,x,y,z,c,s,o=.8)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));q.position.set(x,y,z);q.scale.setScalar(s);p.add(q);return q};
  /* จุดระยิบ: หลอดไฟเล็ก + เกล็ดหิมะสะท้อนแสง */
  const pts=(p,arr,{size,spark=0})=>{const n=arr.length,pos=new Float32Array(n*3),col=new Float32Array(n*3),ph=new Float32Array(n),c=new T.Color();arr.forEach((a,i)=>{pos.set([a[0],a[1],a[2]],i*3);c.set(a[3]||'#ffffff');col.set([c.r,c.g,c.b],i*3);ph[i]=R()*50});
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('col',new T.BufferAttribute(col,3));g.setAttribute('ph',new T.BufferAttribute(ph,1));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},s:{value:size},h:{value:800},map:{value:glowT},sp:{value:spark}},
      vertexShader:'attribute vec3 col;attribute float ph;uniform float t,s,h,sp;varying vec3 c;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);vec3 d=normalize(cameraPosition-position);float k=sp>.5?pow(abs(sin(ph*7.+d.x*38.+d.y*31.+t*.55)),26.):.62+.38*sin(t*2.2+ph*3.);a=k;c=col;gl_Position=projectionMatrix*v;gl_PointSize=clamp(s*h/-v.z*(sp>.5?.5+.7*fract(ph):1.),1.5,90.);}',
      fragmentShader:'uniform sampler2D map;varying vec3 c;varying float a;void main(){float g=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4(c*1.5+vec3(g*g*g*1.1),g*a);}'});
    const o=new T.Points(g,m);o.frustumCulled=false;p.add(o);tw.push(m);return o};

  /* ===== ท้องฟ้า ===== */
  {const c=cv(2048,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h*.56);q.addColorStop(0,'#050a22');q.addColorStop(.55,'#0e1743');q.addColorStop(1,'#2a2c66');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const a=R();g.fillStyle=`rgba(255,${240+R()*15|0},${220+R()*35|0},${.15+a*a*.85})`;const z=a>.97?3.4:a>.8?2.2:1.4;g.fillRect(R()*w,R()*h*.5,z,z)}});
    const m=new T.Mesh(new T.SphereGeometry(70,32,20),new T.MeshBasicMaterial({map:tex(c),side:T.BackSide,fog:false,toneMapped:false}));m.rotation.y=1;sc.add(m);
    const mo=new T.Mesh(new T.SphereGeometry(1.25,32,24),new T.MeshBasicMaterial({color:'#fff3d2',fog:false}));mo.position.set(9,19.5,-42);sc.add(mo);glow(sc,9,19.5,-41,'#ffe9bd',11,.5)}

  /* ===== แสง ===== */
  sc.add(new T.HemisphereLight('#6f8cff','#3a2f52',.42));
  const key=new T.DirectionalLight('#ffdcae',1.75);key.position.set(-6,9,10);key.target.position.set(0,2,0);key.castShadow=true;key.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-4,near:1,far:32});key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.03;sc.add(key,key.target);
  const rim=new T.DirectionalLight('#7ea0ff',1.9);rim.position.set(7,8,-7);sc.add(rim);
  const inL=new T.PointLight('#ffb35c',0,5,1.6);inL.position.set(0,2.2,.25);sc.add(inL);

  /* ===== พื้นหิมะ + ทางหินเปียกมันวาว ===== */
  const gy=(x,z)=>{const d=Math.hypot(x,z),path=Math.exp(-Math.pow(x/2.3,4))*ss(.5,2,z);return .16*Math.sin(x*.7+1)*Math.cos(z*.5)+.1*Math.sin(x*1.9+z*1.3)+.34*Math.exp(-Math.pow((d-1.5)/.6,2))*(1-path)-.12*path+ss(3,8,Math.abs(x))*.5};
  {const g=new T.PlaneGeometry(60,46,150,120);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,gy(x,z)+(R()-.5)*.03)}g.computeVertexNormals();add(sc,g,M.snow,0,0,0,2);
    const G=[];for(let i=0;i<(mobile?900:1500);i++){const x=rr(-7,7),z=rr(-2,9);G.push([x,gy(x,z)+.04,z,i%4?'#ffffff':'#ffe2ae'])}pts(sc,G,{size:.085,spark:1});
    const ng=new T.SphereGeometry(.24,14,10);ng.scale(1,.34,.8);const L=[];for(let z=1.35;z<10;z+=.4)for(let x=-2;x<=2;x+=.5){const X=x+(Math.round(z/.4)%2)*.25+rr(-.05,.05);if(Math.abs(X)>1.9+rr(-.3,.2))continue;L.push([X,z+rr(-.05,.05)])}
    const I=new T.InstancedMesh(ng,M.stone,L.length),o=new T.Object3D(),c=new T.Color();L.forEach(([x,z],i)=>{o.position.set(x,gy(x,z)+.005,z);o.rotation.set(rr(-.12,.12),rr(-.4,.4),rr(-.12,.12));o.scale.set(rr(.9,1.12),rr(.8,1.2),rr(.9,1.1));o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,c.setHSL(.62,.18,rr(.42,.75)))});I.receiveShadow=true;sc.add(I)}

  /* ===== ตู้ไปรษณีย์ ===== */
  const box=new T.Group();sc.add(box);const RA=1,DA=.68,Y0=.86,Y1=2.72;/* DA = ครึ่งมุมประตู */
  const cyl=(r,y0,y1,a0=0,a=2*PI,seg=80)=>{const g=new T.CylinderGeometry(r,r,y1-y0,seg,1,true,a0,a);g.translate(0,(y0+y1)/2,0);return g};
  add(box,lathe([[0,0],[1.22,0],[1.24,.05],[1.24,.2],[1.2,.26],[1.12,.29],[1.1,.44],[1,.5]]),M.dark);
  add(box,new T.TorusGeometry(1.14,.055,16,90),M.gold,0,.3,0).rotation.x=PI/2;
  add(box,cyl(RA,.42,Y0),M.red);add(box,cyl(RA,Y1,3.5),M.red);add(box,cyl(RA,Y0,Y1,DA,2*PI-2*DA),M.red);
  add(box,new T.TorusGeometry(1.015,.03,12,90),M.gold,0,.56,0).rotation.x=PI/2;
  add(box,cyl(.93,Y0-.02,Y1+.02),M.inn,0,0,0,2);
  for(const y of[Y0,Y1]){const s=add(box,new T.CylinderGeometry(.99,.99,.03,64),M.dark,0,y,0);s.castShadow=false}
  add(box,new T.CylinderGeometry(.92,.92,.025,48),new T.MeshStandardMaterial({color:'#7a3a24',roughness:.5}),0,1.42,-.18,2);
  /* ขอบช่องประตู */
  for(const s of[-1,1]){add(box,rbox(.05,Y1-Y0,.09,.02),M.gold,Math.sin(DA)*s*1.0,(Y0+Y1)/2,Math.cos(DA)*.985)}
  const arcC=(r,a0,a1,y)=>new T.CatmullRomCurve3(Array.from({length:24},(_,i)=>{const a=mix(a0,a1,i/23);return new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r)}));
  for(const y of[Y0,Y1])add(box,new T.TubeGeometry(arcC(1.0,-DA,DA,y),40,.032,10),M.gold);
  /* คอ + ขอบทองหลายชั้น + หมุดทอง */
  add(box,lathe([[1,3.42],[1.05,3.46],[1.07,3.52],[1.16,3.56],[1.2,3.62],[1.2,3.7],[1.16,3.76],[1.08,3.79],[1.02,3.8]]),M.gold);
  {const g=new T.SphereGeometry(.026,12,8),n=44,I=new T.InstancedMesh(g,M.gold,n*2),o=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*2*PI;o.position.set(Math.sin(a)*1.205,3.66,Math.cos(a)*1.205);o.updateMatrix();I.setMatrixAt(i,o.matrix);o.position.set(Math.sin(a)*1.235,.125,Math.cos(a)*1.235);o.updateMatrix();I.setMatrixAt(n+i,o.matrix)}box.add(I)}
  add(box,lathe([[1.07,3.78],[1.06,3.86],[1.0,4.02],[.86,4.2],[.62,4.36],[.32,4.46],[.12,4.49],[0,4.5]]),M.red);
  /* หิมะบนหลังคา: หนาไม่เท่ากัน ย้อยลงขอบ */
  {const g=new T.SphereGeometry(1,110,34,0,2*PI,0,1),p=g.attributes.position,rim=a=>1.16+.13*Math.sin(a*5+.6)+.09*Math.sin(a*9+2)+.05*Math.sin(a*17);
    for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i),a=Math.atan2(x,z),k=Math.acos(cl(y,-1,1)),th=k*rim(a),e=k,th2=.17*Math.pow(Math.max(0,1-e),.38),lump=1+.025*Math.sin(x*9+z*7)+.02*Math.sin(z*13-x*5),r=(1.075+th2)*lump;p.setXYZ(i,Math.sin(a)*Math.sin(th)*r,3.8+Math.cos(th)*(.72+th2)*lump,Math.cos(a)*Math.sin(th)*r)}
    g.computeVertexNormals();add(box,g,M.snow);
    const S=[];for(let i=0;i<260;i++){const a=rr(0,2*PI),th=rr(0,1.1),r=1.25;S.push([Math.sin(a)*Math.sin(th)*r,3.82+Math.cos(th)*.9,Math.cos(a)*Math.sin(th)*r,i%3?'#ffffff':'#bcd4ff'])}pts(box,S,{size:.075,spark:1})}
  add(box,lathe([[0,4.62],[.13,4.64],[.15,4.69],[.08,4.75],[.075,4.8],[.17,4.88],[.2,4.98],[.17,5.09],[.07,5.17],[.03,5.24],[0,5.32]],40),M.gold);
  add(box,new T.SphereGeometry(.15,24,14,0,2*PI,0,1.15),M.snow,0,5.04,0);
  /* น้ำแข็งย้อย */
  {const m=new T.MeshPhysicalMaterial({color:'#d8e8ff',roughness:.05,metalness:.1,transparent:true,opacity:.72,clearcoat:1});for(let i=0;i<20;i++){const a=i/20*2*PI+rr(-.1,.1),h=rr(.1,.3);const o=add(box,new T.ConeGeometry(rr(.018,.034),h,8),m,Math.sin(a)*1.17,3.55-h/2+.02,Math.cos(a)*1.17,1);o.rotation.x=PI}}
  /* ช่องหยอดจดหมาย */
  {const s=new T.Group();s.position.set(0,3.06,1.0);box.add(s);add(s,rbox(.98,.27,.1,.08),M.gold);add(s,rbox(.8,.12,.06,.05),new T.MeshStandardMaterial({color:'#12040a',roughness:.8}),0,0,.045);const h=add(s,rbox(.86,.07,.05,.03),M.goldR,0,.1,.075);h.rotation.x=-.5}
  /* พวงใบฮอลลี่รอบคอ + ลูกเบอร์รี + หลอดไฟ */
  {const lf=new T.Shape();lf.moveTo(0,0);lf.quadraticCurveTo(.05,.03,.045,.07);lf.quadraticCurveTo(.09,.1,.055,.14);lf.quadraticCurveTo(.07,.19,0,.25);lf.quadraticCurveTo(-.07,.19,-.055,.14);lf.quadraticCurveTo(-.09,.1,-.045,.07);lf.quadraticCurveTo(-.05,.03,0,0);
    var leafG=new T.ExtrudeGeometry(lf,{depth:.008,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:2});
    const n=150,I=new T.InstancedMesh(leafG,M.leaf,n),o=new T.Object3D(),c=new T.Color(),B=[];for(let i=0;i<n;i++){const a=i/n*2*PI,dr=.07*Math.sin(a*6);o.position.set(Math.sin(a)*1.1,3.4+dr+rr(-.05,.05),Math.cos(a)*1.1);o.rotation.set(rr(-.5,.5),a+rr(-.4,.4),rr(0,2*PI),'YXZ');o.scale.setScalar(rr(.75,1.15));o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,c.setHSL(.4,.6,rr(.45,.85)));if(i%6===0)B.push([Math.sin(a+.03)*1.19,3.4+dr,Math.cos(a+.03)*1.19,['#ffd27a','#ff7a6a','#8fe8b8','#ffe6b0'][i/6%4]])}I.castShadow=true;box.add(I);pts(box,B,{size:.2});
    const bg=new T.SphereGeometry(.042,16,12),b=new T.InstancedMesh(bg,M.berry,60);for(let i=0;i<60;i++){const a=(i/3|0)/20*2*PI+(i%3-1)*.04;o.position.set(Math.sin(a)*1.17,3.4+.07*Math.sin(a*6)+(i%3===1?.05:0),Math.cos(a)*1.17);o.rotation.set(0,0,0);o.scale.setScalar(1);o.updateMatrix();b.setMatrixAt(i,o.matrix)}box.add(b)}
  const bow=(p,x,y,z,s,mat=M.bow)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);for(const k of[-1,1]){const c=new T.CatmullRomCurve3([[0,0,0],[.12,.13,.05],[.3,.17,.07],[.36,.02,.05],[.24,-.07,.03],[.08,-.02,.01],[0,0,0]].map(a=>new T.Vector3(a[0]*k,a[1],a[2])));const t=new T.TubeGeometry(c,40,.04,8);t.scale(1,1,1);const o=add(g,t,mat);o.scale.z=1.7;const q=new T.CatmullRomCurve3([[0,0,.02],[.08,-.14,.05],[.17,-.26,.02],[.2,-.42,.05]].map(a=>new T.Vector3(a[0]*k,a[1],a[2])));add(g,new T.TubeGeometry(q,20,.032,8),mat).scale.z=1.3}add(g,new T.SphereGeometry(.07,18,14),mat,0,0,.05);return g};

  /* ประตู (บานโค้ง หมุนรอบบานพับซ้าย) */
  const door=new T.Group(),hx=Math.sin(-DA),hz=Math.cos(DA);door.position.set(hx,0,hz);box.add(door);const din=new T.Group();din.position.set(-hx,0,-hz);door.add(din);
  {const a0=-DA+.025,a=2*DA-.05,yA=Y0+.04,yB=Y1-.04,A=(x,o)=>[Math.sin(x)*o,Math.cos(x)*o];
    add(din,cyl(1.03,yA,yB,a0,a,48),M.red);const bk=add(din,cyl(.965,yA,yB,a0,a,48),new T.MeshStandardMaterial({color:'#8e1a22',roughness:.35,metalness:.3,side:T.BackSide}));bk.castShadow=false;
    const ring=(rad,m,r0,i)=>{const P=[],a1=a0+i,a2=a0+a-i,y1=yA+i,y2=yB-i,n=16;for(let k=0;k<=n;k++){const [x,z]=A(mix(a1,a2,k/n),r0);P.push(new T.Vector3(x,y1,z))}for(let k=1;k<=n;k++){const [x,z]=A(a2,r0);P.push(new T.Vector3(x,mix(y1,y2,k/n),z))}for(let k=1;k<=n;k++){const [x,z]=A(mix(a2,a1,k/n),r0);P.push(new T.Vector3(x,y2,z))}for(let k=1;k<n;k++){const [x,z]=A(a1,r0);P.push(new T.Vector3(x,mix(y2,y1,k/n),z))}const o=add(din,new T.TubeGeometry(new T.CatmullRomCurve3(P,true,'catmullrom',.02),200,rad,8,true),m);return o};
    ring(.034,M.red,.998,.0);ring(.02,M.gold,1.035,.1);ring(.009,M.gold,1.035,.15);
    const pl=cv(512,300,(g,w,h)=>{g.fillStyle='#fff6e2';g.fillRect(0,0,w,h);g.strokeStyle='#b7812f';g.lineWidth=7;g.strokeRect(14,14,w-28,h-28);g.lineWidth=2;g.strokeRect(26,26,w-52,h-52);g.fillStyle='#8e1420';g.textAlign='center';g.font='700 104px "IBM Plex Sans Thai",sans-serif';g.fillText('Net1ove',w/2,150);g.fillStyle='#a8752a';g.font='600 44px "IBM Plex Sans Thai",sans-serif';try{g.letterSpacing='14px'}catch(e){}g.fillText('POST',w/2+7,220)});
    const pg=cyl(1.052,2.12,2.5,-.32,.64,24);add(din,pg,new T.MeshPhysicalMaterial({map:tex(pl),roughness:.25,clearcoat:1,clearcoatRoughness:.05}));add(din,cyl(1.044,2.09,2.53,-.345,.69,24),M.gold);
    for(const [k,y] of[[-.3,2.47],[.3,2.47],[-.3,2.15],[.3,2.15]]){const [x,z]=A(k,1.058);add(din,new T.SphereGeometry(.015,10,8),M.gold,x,y,z)}
    /* พวงหรีด */
    const w=new T.Group();w.position.set(0,1.5,1.06);din.add(w);const n=130,I=new T.InstancedMesh(leafG,M.leaf,n),o=new T.Object3D(),c=new T.Color();for(let i=0;i<n;i++){const t=i/n*2*PI,r=.31+rr(-.05,.05);o.position.set(Math.cos(t)*r,Math.sin(t)*r,rr(0,.07)-Math.pow(Math.cos(t)*r,2)*.5);o.rotation.set(rr(-.4,.6),rr(-.4,.4),t+rr(-1.2,.4)-PI/2);o.scale.setScalar(rr(.5,.8));o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,c.setHSL(.39,.6,rr(.4,.9)))}I.castShadow=true;w.add(I);
    const wl=[];for(let i=0;i<15;i++){const t=i/15*2*PI+.2,x=Math.cos(t)*.31,y=Math.sin(t)*.31;add(w,new T.SphereGeometry(i%3?.034:.048,16,12),i%3?M.berry:M.gold,x,y,.1-x*x*.5);if(i%2)wl.push([Math.cos(t+.2)*.33,Math.sin(t+.2)*.33,.13,'#ffdc8c'])}pts(w,wl,{size:.13});bow(w,0,-.3,.12,.52);
    /* บานพับ + มือจับ + รูกุญแจ */
    for(const y of[yA+.3,yB-.3]){const [x,z]=A(-DA+.01,1.03);add(din,new T.CylinderGeometry(.04,.04,.24,16),M.gold,x,y,z);for(const s of[-1,1])add(din,new T.SphereGeometry(.042,12,10),M.gold,x,y+s*.13,z)}
    const [kx,kz]=A(DA-.13,1.04),kn=new T.Group();kn.position.set(kx,1.86,kz);kn.rotation.y=DA-.13;din.add(kn);const e=add(kn,new T.CylinderGeometry(.075,.085,.03,24),M.gold);e.rotation.x=PI/2;add(kn,new T.SphereGeometry(.058,20,16),M.gold,0,0,.08)}

  /* ===== จดหมาย ===== */
  const EW=1.1,EH=.76;
  const heart=(s)=>{const h=new T.Shape();h.moveTo(0,-.9*s);h.bezierCurveTo(-1.5*s,.1*s,-.95*s,1.05*s,0,.42*s);h.bezierCurveTo(.95*s,1.05*s,1.5*s,.1*s,0,-.9*s);return h};
  const small=[];{const mk=(c1,c2)=>tex(cv(330,228,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,70,50,.28)';g.lineWidth=2.5;g.beginPath();g.moveTo(0,h);g.lineTo(w*.4,h*.45);g.moveTo(w,h);g.lineTo(w*.6,h*.45);g.stroke();g.fillStyle=c2;g.shadowColor='rgba(80,40,30,.45)';g.shadowBlur=9;g.shadowOffsetY=3;g.beginPath();g.moveTo(0,0);g.lineTo(w/2,h*.6);g.lineTo(w,0);g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='#dcae55';g.lineWidth=5;g.beginPath();g.moveTo(0,1);g.lineTo(w/2,h*.6);g.lineTo(w,1);g.stroke()}));
    const C=[['#ffd9e0','#f7b9c6'],['#d9f0e3','#b9dfca'],['#fff0c6','#f1dc9c'],['#e2e7ff','#c4cdf6'],['#ffe3d2','#f6c3a4'],['#f0dcfa','#d9b8ee'],['#fff6e6','#f3e0c2']],G=rbox(.72,.5,.022,.012),hg=new T.ExtrudeGeometry(heart(.055),{depth:.018,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:3});
    for(let i=0;i<(mobile?10:12);i++){const c=C[i%C.length],g=new T.Group(),t=mk(c[0],c[1]);t.repeat.set(1/.72,1/.5);t.offset.set(.5,.5);add(g,G,new T.MeshPhysicalMaterial({map:t,roughness:.42,clearcoat:.55,clearcoatRoughness:.18}));add(g,hg,M.berry,0,-.03,.014);
      const a=mix(-2.75,-.4,(i+.5)/(mobile?10:12))*-1;g.userData={i,d:i*.085+rr(0,.04),a,p0:new T.Vector3(rr(-.16,.16),mix(1.05,2.1,(i%5)/4)+.1,rr(-.35,.1)),rx:rr(-.4,.4),ry:rr(-.6,.6),rz:rr(-.5,.5)};
      /* ตอนยังไม่เปิด = กองอยู่ในตู้ */const u=g.userData;g.position.copy(u.p0);g.rotation.set(-.15,0,rr(-.15,.15));box.add(g);small.push(g)}}
  const env=new T.Group();box.add(env);let flap,paper,paperM,seal;
  {const pearl=new T.MeshPhysicalMaterial({color:'#fff1da',roughness:.4,clearcoat:.6,clearcoatRoughness:.16,sheen:.6,sheenColor:new T.Color('#ffd9a8'),bumpMap:peel,bumpScale:.12}),pearl2=pearl.clone();pearl2.color.set('#fbe6c6');
    const lin=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#a81424';g.fillRect(0,0,w,h);g.strokeStyle='#e9b85c';g.lineWidth=3;for(let i=-w;i<w*2;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.moveTo(i+h,0);g.lineTo(i,h);g.stroke()}g.fillStyle='#f6d28a';for(let y=0;y<=h;y+=32)for(let x=(y/32%2)*0;x<=w;x+=32){g.beginPath();g.arc(x,y,4,0,7);g.fill()}}));lin.wrapS=lin.wrapT=T.RepeatWrapping;lin.repeat.set(1.7,1.7);
    const liner=new T.MeshPhysicalMaterial({map:lin,roughness:.24,metalness:.45,clearcoat:.8,side:2});
    add(env,rbox(EW,EH,.012,.01),pearl,0,0,-.012);const li=add(env,new T.PlaneGeometry(EW-.05,EH-.05),liner,0,0,-.0015,2);
    const sh=(P,z,m)=>{const s=new T.Shape();P.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const o=add(env,new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),m,0,0,z);return o};
    const w=EW/2-.003,h=EH/2-.003;sh([[-w,h],[-.03,.0],[-.03,-.06],[-w,-h]],.016,pearl2);sh([[w,h],[.03,.0],[.03,-.06],[w,-h]],.016,pearl2);sh([[-w,-h],[w,-h],[.05,.035],[0,.06],[-.05,.035]],.026,pearl);
    const line=(a,b,z,p=env,r=.0045)=>{const v=new T.Vector3(a[0],a[1],z),u=new T.Vector3(b[0],b[1],z),d=u.clone().sub(v),o=add(p,new T.CylinderGeometry(r,r,d.length(),6),M.gold);o.position.copy(v).add(u).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o};
    line([-w,-h],[-.05,.035],.036);line([w,-h],[.05,.035],.036);line([-.05,.035],[.05,.035],.036);
    flap=new T.Group();flap.position.set(0,h,-.006);env.add(flap);const fs=new T.Shape();fs.moveTo(-w,0);fs.lineTo(-.07,-.45);fs.quadraticCurveTo(0,-.5,.07,-.45);fs.lineTo(w,0);fs.closePath();const fo=add(flap,new T.ExtrudeGeometry(fs,{depth:.004,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),pearl2,0,0,.044);
    const fl=add(flap,new T.ShapeGeometry(fs),liner,0,-.012,.0385,2);fl.scale.set(.94,.95,1);line([-w,0],[-.07,-.45],.052,flap);line([w,0],[.07,-.45],.052,flap);line([-.07,-.45],[.07,-.45],.052,flap,.004);
    seal=new T.Group();seal.position.set(0,-.44,.052);flap.add(seal);const wx=new T.SphereGeometry(.125,48,24),p=wx.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=Math.atan2(y,x),k=1+.06*Math.sin(a*5+1)+.04*Math.sin(a*8),r=Math.hypot(x,y)/.125;p.setXYZ(i,x*k,y*k,p.getZ(i)*.24*(r<.72?.82:1.15))}wx.computeVertexNormals();const wax=new T.MeshPhysicalMaterial({color:'#b30f20',roughness:.2,clearcoat:1,clearcoatRoughness:.06});add(seal,wx,wax);
    const ho=add(seal,new T.ExtrudeGeometry(heart(.052),{depth:.012,bevelEnabled:true,bevelSize:.009,bevelThickness:.009,bevelSegments:4}),wax,0,.005,.016);
    /* กระดาษในซอง */
    const PW=1.0,PH=.69,D=(g,w2,h2,foil)=>{const t='"IBM Plex Sans Thai",sans-serif';if(foil){g.fillStyle='#000';g.fillRect(0,0,w2,h2)}else{const q=g.createLinearGradient(0,0,w2,h2);q.addColorStop(0,'#fffdf6');q.addColorStop(1,'#fdf1dc');g.fillStyle=q;g.fillRect(0,0,w2,h2)}
      const F=foil?'#fff':'#b27a22';g.strokeStyle=F;g.lineWidth=7;g.strokeRect(38,38,w2-76,h2-76);g.lineWidth=2.5;g.strokeRect(54,54,w2-108,h2-108);
      for(const [x,y] of[[54,54],[w2-54,54],[54,h2-54],[w2-54,h2-54]]){g.fillStyle=foil?'#000':'#fff8ea';g.fillRect(x-24,y-24,48,48);g.save();g.translate(x,y);g.fillStyle=F;for(let i=0;i<8;i++){g.rotate(PI/4);g.beginPath();g.ellipse(0,-13,4.5,12,0,0,7);g.fill()}g.restore()}
      g.textAlign='center';if(!foil){g.fillStyle='#8e1420';g.font='600 112px '+t;g.fillText('ยินดีต้อนรับ',w2/2,h2*.44)}g.fillStyle=F;g.font='700 184px '+t;g.fillText('Net1ove',w2/2,h2*.73);
      g.fillStyle=foil?'#000':'#c21c2c';const y=h2*.83;if(!foil){g.save();g.translate(w2/2,y);g.scale(1.5,1.5);g.beginPath();g.moveTo(0,12);g.bezierCurveTo(-22,-3,-12,-17,0,-7);g.bezierCurveTo(12,-17,22,-3,0,12);g.fill();g.restore()}g.strokeStyle=F;g.lineWidth=3;for(const k of[-1,1]){g.beginPath();g.moveTo(w2/2+k*46,y);g.lineTo(w2/2+k*220,y);g.stroke()}};
    const c1=cv(1200,828,(g,a,b)=>D(g,a,b,0)),c2=cv(1200,828,(g,a,b)=>D(g,a,b,1)),map=tex(c1),met=tex(c2,false);
    const redraw=()=>{D(c1.getContext('2d'),1200,828,0);D(c2.getContext('2d'),1200,828,1);map.needsUpdate=met.needsUpdate=true};if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('600 60px "IBM Plex Sans Thai"','ยินดี'),document.fonts.load('700 60px "IBM Plex Sans Thai"','Net1ove')]).then(redraw).catch(()=>{});
    paperM=new T.MeshPhysicalMaterial({map,metalnessMap:met,metalness:.6,roughness:.36,clearcoat:.25,clearcoatRoughness:.3});
    paper=new T.Group();env.add(paper);add(paper,new T.PlaneGeometry(PW,PH),paperM,0,0,.0062);const bk=add(paper,new T.PlaneGeometry(PW,PH),new T.MeshStandardMaterial({color:'#fbeed8',roughness:.6}),0,0,.0055);bk.rotation.y=PI;paper.position.y=-.012;
    env.position.set(0,1.8,.1);env.scale.setScalar(.96)}
  /* จดหมายโผล่จากช่องหยอด (ก่อนแตะ) */
  const peek=small[0].clone();peek.scale.setScalar(.9);box.add(peek);

  /* ===== กล่องของขวัญ + โคมไฟข้างตู้ ===== */
  const gift=(x,z,w,h,d,c,rc,ry)=>{const g=new T.Group();g.position.set(x,gy(x,z)+h/2-.02,z);g.rotation.y=ry;sc.add(g);const m=new T.MeshPhysicalMaterial({color:c,roughness:.22,metalness:.25,clearcoat:1,clearcoatRoughness:.06}),r=new T.MeshPhysicalMaterial({color:rc,roughness:.22,metalness:.6,clearcoat:.8});add(g,rbox(w,h,d,.04),m);add(g,rbox(w+.05,h*.2,d+.05,.03),m,0,h*.42,0);add(g,rbox(w*.17,h+.02,d+.035,.01),r);add(g,rbox(w+.035,h+.02,d*.17,.01),r);add(g,rbox(w*.18,h*.2+.01,d+.09,.01),r,0,h*.42,0);bow(g,0,h*.62,0,.62*w/.8,r).rotation.x=-.5;return g};
  gift(-1.62,.75,.8,.62,.7,'#0f6a4a','#f0c164',.35);gift(-1.5,1.5,.5,.4,.5,'#f3e6cf','#c21828',-.3);gift(1.6,.8,.72,.86,.66,'#27408f','#f3cf86',-.4);
  {const l=new T.Group();l.position.set(1.45,gy(1.45,1.65),1.65);sc.add(l);add(l,new T.CylinderGeometry(.2,.23,.07,6),M.goldR,0,.05,0);add(l,new T.CylinderGeometry(.17,.17,.4,6,1,true),new T.MeshPhysicalMaterial({color:'#ffdf9e',emissive:'#ff9d32',emissiveIntensity:.8,transparent:true,opacity:.42,roughness:.05,side:2}),0,.29,0,0);for(let i=0;i<6;i++){const a=i/6*2*PI+PI/6;add(l,new T.CylinderGeometry(.012,.012,.4,6),M.gold,Math.sin(a)*.175,.29,Math.cos(a)*.175)}add(l,new T.ConeGeometry(.26,.2,6),M.goldR,0,.58,0);add(l,new T.TorusGeometry(.07,.012,8,24),M.gold,0,.74,0);add(l,new T.ConeGeometry(.2,.1,12),M.snow,0,.65,0);
    var lf1=glow(l,0,.3,0,'#ffb04a',1.7,.75);var lamp1=new T.PointLight('#ffa040',5,5,1.8);lamp1.position.set(1.5,.7,1.9);sc.add(lamp1)}

  /* ===== บ้านแถว ===== */
  const facade=(c,trim,nw,nf,shop)=>{const W=512,H=768,em=cv(W,H,(g)=>{g.fillStyle='#000';g.fillRect(0,0,W,H)}),eg=em.getContext('2d'),co=cv(W,H,(g)=>{g.fillStyle=c;g.fillRect(0,0,W,H);for(let y=0;y<H;y+=12)for(let x=(y/12%2)*14-14;x<W;x+=28){g.fillStyle=`rgba(${R()<.5?'0,0,20':'255,240,220'},${R()*.13})`;g.fillRect(x,y,26,10.5)}
      const top=shop?H-210:H,fh=top/nf;for(let f=0;f<nf;f++)for(let i=0;i<nw;i++){const w=W/nw*.52,h=fh*.62,x=W/nw*(i+.5)-w/2,y=fh*f+fh*.2,on=R()<.85;g.fillStyle=trim;g.fillRect(x-10,y-10,w+20,h+20);g.fillRect(x-16,y+h+8,w+32,10);
        for(const q of[g,eg]){const l=q.createLinearGradient(0,y,0,y+h);if(on){l.addColorStop(0,'#ffe9a8');l.addColorStop(1,'#ff9e3d')}else{l.addColorStop(0,'#2a3560');l.addColorStop(1,'#141c3c')}q.fillStyle=l;q.fillRect(x,y,w,h);if(on){q.fillStyle='rgba(160,50,30,.45)';q.beginPath();q.moveTo(x,y);q.lineTo(x+w*.34,y);q.quadraticCurveTo(x+w*.3,y+h*.6,x,y+h*.9);q.fill();q.beginPath();q.moveTo(x+w,y);q.lineTo(x+w*.66,y);q.quadraticCurveTo(x+w*.7,y+h*.6,x+w,y+h*.9);q.fill()}q.fillStyle=q===g?trim:'#000';q.fillRect(x+w/2-3,y,6,h);q.fillRect(x,y+h*.42,w,6)}
        g.fillStyle='#f4f7ff';g.beginPath();g.ellipse(x+w/2,y+h+8,w/2+16,8,0,PI,0);g.fill();g.strokeStyle='#1d6b40';g.lineWidth=8;g.beginPath();g.arc(x+w/2,y+h*.42,13,0,7);g.stroke();g.fillStyle='#d6202e';g.fillRect(x+w/2-6,y+h*.42+10,12,8)}
      if(shop){for(const q of[g,eg]){const l=q.createLinearGradient(0,H-150,0,H);l.addColorStop(0,'#ffeeb6');l.addColorStop(1,'#ffa648');q.fillStyle=l;q.fillRect(40,H-150,270,120);q.fillRect(360,H-160,100,160);q.fillStyle=q===g?trim:'#000';q.fillRect(170,H-150,8,120);q.fillRect(360,H-90,100,8)}g.fillStyle='rgba(110,40,20,.8)';for(let i=0;i<9;i++){const h=20+R()*40;g.fillRect(52+i*28,H-30-h,18,h)}}});return[tex(co),tex(em)]};
  const roofC=['#5b2233','#2c3b5e','#2f4a44'];const strands=[];
  const house=(x,z,w,h,c,trim,ry,shop,k)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);const [m,e]=facade(c,trim,w>2.6?3:2,Math.max(2,Math.round(h/1.5)),shop),fm=new T.MeshStandardMaterial({map:m,emissiveMap:e,emissive:'#ffffff',emissiveIntensity:.85,roughness:.85,envMapIntensity:.2}),pm=new T.MeshStandardMaterial({color:c,roughness:.85,envMapIntensity:.2}),tm=new T.MeshStandardMaterial({color:trim,roughness:.5});const d=2.4,b=new T.Mesh(new T.BoxGeometry(w,h,d),[pm,pm,pm,pm,fm,pm]);b.position.y=h/2;b.receiveShadow=true;g.add(b);
    const rh=w*.62,s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,rh);const ga=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),pm);ga.position.set(0,h,-d/2);g.add(ga);const L=Math.hypot(w/2,rh)+.22,an=Math.atan2(rh,w/2);for(const q of[-1,1]){const r=add(g,rbox(L,.12,d+.4,.04),new T.MeshStandardMaterial({color:roofC[k%3],roughness:.7}),q*w/4,h+rh/2+.05,0,0);r.rotation.z=-q*an;const n=add(g,rbox(L+.06,.2,d+.52,.09),M.snow,q*(w/4+.03),h+rh/2+.18,0,0);n.rotation.z=-q*an}
    add(g,rbox(w+.2,.12,.18,.03),tm,0,h-.02,d/2+.05,0);add(g,rbox(w+.24,.09,.24,.04),M.snow,0,h+.07,d/2+.06,0);add(g,new T.CircleGeometry(w*.12,24),new T.MeshBasicMaterial({color:'#ffc765'}),0,h+rh*.36,d/2+.01,0);add(g,new T.TorusGeometry(w*.125,.035,8,28),tm,0,h+rh*.36,d/2+.02,0);
    add(g,new T.BoxGeometry(.4,1,.4),new T.MeshStandardMaterial({color:'#7c3a38',roughness:.9}),w*.28,h+rh*.85,-.3,0);add(g,rbox(.52,.16,.52,.06),M.snow,w*.28,h+rh*.85+.55,-.3,0);
    if(shop){const n=8;for(let i=0;i<n;i++){const a=add(g,new T.BoxGeometry(w*.96/n,.06,.8),new T.MeshStandardMaterial({color:i%2?'#fff3e2':'#c4202e',roughness:.5}),-w*.48+w*.96/n*(i+.5),h/ (Math.max(2,Math.round(h/1.5)))*.0+1.65,d/2+.33,0);a.rotation.x=.55}glow(g,-w*.12,.85,d/2+.5,'#ffb557',3.4,.4)}
    const N=16;for(let i=0;i<=N;i++){const t=i/N,yy=h-.18-.3*Math.abs(Math.sin(t*PI*3));const v=new T.Vector3(mix(-w/2,w/2,t),yy,d/2+.2).applyAxisAngle(new T.Vector3(0,1,0),ry);strands.push([v.x+x,v.y,v.z+z,['#ffd27a','#ffb0a0','#a8ffd0','#fff0c4'][i%4]])}};
  [[-3.1,-5.2,2.7,4.6,'#c98a92','#fff1e4',.16,1],[-6,-4.4,2.8,5.5,'#8e2433','#f6dfc2',.34,0],[3.1,-5.2,2.6,5.0,'#4f9484','#fff1e0',-.16,0],[5.95,-4.4,2.8,4.3,'#b0392f','#ffe9cf',-.34,1],[0,-9,3.1,3.1,'#d6c08e','#7a4b2c',0,0],[-9.2,-3,3,4.6,'#35684f','#ffeecf',.5,1],[9.2,-3,3,5.7,'#5673a8','#fff0dc',-.5,0],[-12.6,-1.6,3,5.3,'#b37f4e','#fff0d8',.62,0],[12.6,-1.6,3,4.7,'#93475c','#fff0dc',-.62,1]].forEach((a,i)=>house(...a,i));
  /* สายไฟข้ามถนน + เสาไฟ */
  {const str=(a,b,sag,n)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n;P.push(new T.Vector3(mix(a[0],b[0],t),mix(a[1],b[1],t)-sag*4*t*(1-t),mix(a[2],b[2],t)))}add(sc,new T.TubeGeometry(new T.CatmullRomCurve3(P),n*2,.012,5),new T.MeshStandardMaterial({color:'#101a18',roughness:.6}),0,0,0,0);P.forEach((p,i)=>strands.push([p.x,p.y-.07,p.z,['#ffcf70','#ff8f80','#9dffc9','#a9c8ff','#fff0c0'][i%5]]))};
    str([-6.4,6.4,-3],[6.4,6.2,-3],1.3,34);str([-4.8,5.2,-1.2],[4.8,5.9,-3.4],.9,28);
    const pm=new T.MeshPhysicalMaterial({color:'#12251f',roughness:.28,metalness:.6,clearcoat:.8});for(const x of[-2.75,2.75]){const l=new T.Group();l.position.set(x,gy(x,-1.4),-1.4);sc.add(l);add(l,lathe([[0,0],[.22,0],[.2,.12],[.1,.2],[.07,.5],[.055,2.7],[.1,2.76],[.05,2.84],[0,2.9]],20),pm);add(l,new T.CylinderGeometry(.2,.13,.42,8,1,true),new T.MeshStandardMaterial({color:'#ffe9b8',emissive:'#ffc466',emissiveIntensity:2.2,side:2}),0,3.06,0,0);add(l,new T.ConeGeometry(.28,.22,8),pm,0,3.38,0);add(l,new T.SphereGeometry(.24,16,8,0,2*PI,0,PI/2),M.snow,0,3.4,0).scale.y=.7;glow(l,0,3.06,0,'#ffc065',3.2,.7);bow(l,0,2.5,.1,.7,M.berry);const p=new T.PointLight('#ffb55c',4,7,1.7);p.position.set(x,3.1,-1);sc.add(p)}
    pts(sc,strands,{size:.26})}
  /* ต้นสนหิมะ */
  const pine=(x,z,s,n=6)=>{const g=new T.Group();g.position.set(x,gy(x,z)-.05,z);g.scale.setScalar(s);g.rotation.y=R()*6;sc.add(g);const gm=new T.MeshStandardMaterial({color:'#123f34',roughness:.75}),L=[];add(g,new T.CylinderGeometry(.09,.13,.6,8),new T.MeshStandardMaterial({color:'#3a241c'}),0,.25,0);
    for(let i=0;i<n;i++){const k=i/(n-1),r=mix(1.05,.28,k),h=mix(.95,.62,k),y=.55+i*.46,ph=R()*6;for(const w of[0,1]){const c=new T.ConeGeometry(r*(w?.93:1),h,40,4,true),p=c.attributes.position;for(let j=0;j<p.count;j++){const X=p.getX(j),Y=p.getY(j),Z=p.getZ(j),a=Math.atan2(Z,X),q=(h/2-Y)/h,e=1+.13*q*Math.sin(a*9+ph)+.06*q*Math.sin(a*17+ph);let yy=Y-q*q*.12*Math.sin(a*9+ph)-(w?-.055:0);const cut=w?mix(1,.72+.16*Math.sin(a*9+ph+1),q):1;p.setXYZ(j,X*e*cut,yy+(w?(1-cut)*q*h*.75:0),Z*e*cut)}c.computeVertexNormals();const m=w?M.snow.clone():gm;if(w)m.side=2;add(g,c,m,0,y+h/2-.1,0,w?2:3)}for(let j=0;j<11;j++){const a=j/11*2*PI+i;L.push([Math.cos(a)*r*1.02,y+.02,Math.sin(a)*r*1.02,['#ffd27a','#ff8f80','#ffe9b8','#9dd0ff'][j%4]])}}pts(g,L,{size:.17*s});return g};
  const trees=[pine(-3.5,1.6,1.25,7),pine(3.6,1.2,1.2,7),pine(-4.6,-1.4,1.1),pine(4.7,-1.6,1.15),pine(-1.9,-3,.62,5),pine(1.95,-3.1,.6,5)];
  /* หิมะตก */
  const sn=mobile?220:380,sp=Array.from({length:sn},()=>[rr(-8,8),rr(0,9),rr(-4,9),'#ffffff']);const fall=pts(sc,sp,{size:.075});

  /* ===== กล้อง + ขนาดจอ ===== */
  let W=1,H=1,D=17,TY=2.5,near=6;const size=()=>{W=host.clientWidth||innerWidth;H=host.clientHeight||innerHeight;rn.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();const t=Math.tan(15*PI/180);D=Math.max(4.35/(2*t*cam.aspect),8.6/(2*t));D=Math.min(D,27);const vis=2*t*D;TY=vis*.5-1.25-Math.max(0,(vis-8.6)*.12);near=Math.max(1.42/(2*t*cam.aspect),2.75/(2*t));tw.forEach(m=>m.uniforms.h.value=H*pr/(2*t))};
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1;opacity:0;transition:opacity .7s ease';host.prepend(canvas);size();
  const px={x:0,y:0,tx:0,ty:0};host.addEventListener('pointermove',e=>{px.tx=(e.clientX/innerWidth-.5)*2;px.ty=(e.clientY/innerHeight-.5)*2});addEventListener('resize',size);

  let t0=null,clock=0,last=0,dead=false,cb=null,acc=0,cnt=0,fired={};const once=(k,f)=>{if(!fired[k]){fired[k]=1;f()}};
  const V=new T.Vector3(),target=new T.Vector3(),P1=new T.Vector3(),P2=new T.Vector3(),tmp=new T.Vector3();
  function pose(dt){clock+=dt;const s=t0===null?-1:clock-t0;tw.forEach(m=>m.uniforms.t.value=clock);
    px.x+=(px.tx-px.x)*Math.min(1,dt*3);px.y+=(px.ty-px.y)*Math.min(1,dt*3);
    const a=(Math.sin(clock*.42)*.13+px.x*.2)*(s<0?1:1-.85*ss(.4,2,s)),dl=s<0?0:ss(.2,1.8,s),d=mix(D,D*.93,dl);
    target.set(0,TY+(s<0?0:.12*dl),0);cam.position.set(Math.sin(a)*d,TY+.75-px.y*.5+Math.sin(clock*.3)*.1,Math.cos(a)*d);cam.lookAt(target);cam.updateMatrixWorld();
    {const p=fall.geometry.attributes.position;for(let i=0;i<sn;i++){let y=p.getY(i)-dt*(.5+(i%7)*.09);if(y<0)y=9;p.setY(i,y);p.setX(i,sp[i][0]+Math.sin(clock*.7+i)*.3)}p.needsUpdate=true}
    const fk=.85+.15*Math.sin(clock*9)*Math.sin(clock*5.3);lf1.material.opacity=.7*fk;lamp1.intensity=5*fk;trees.forEach((g,i)=>g.rotation.z=Math.sin(clock*.8+i)*.008);
    /* จดหมายที่ช่องหยอด: ก่อนแตะโผล่ๆ → แตะแล้วเลื่อนเข้าตู้ */
    const inn=s<0?0:ss(0,.35,s);peek.visible=inn<1;peek.position.set(0,3.08,1.12-.62*inn+(s<0?.05*Math.sin(clock*2.2):0));peek.rotation.set(-PI/2+.12,0,.04);
    if(s<0){door.rotation.y=0;return s}
    box.rotation.z=Math.sin(s*46)*.012*(1-ss(.05,.5,s));once('t',()=>play('tick'));
    const dk=back((s-.35)/1.0);door.rotation.y=-2.05*dk+Math.sin(s*7)*.03*ss(1.2,1.4,s)*(1-ss(1.4,3,s));inL.intensity=16*ss(.35,.9,s)*(1-.35*ss(2.6,3.4,s));if(s>1)once('c',()=>play('chime'));
    /* ซองเล็ก: ออกตรงๆ ทางช่องประตูก่อน แล้วค่อยกระจาย */
    const vw=2*Math.tan(15*PI/180)*D*cam.aspect;small.forEach(g=>{const u=g.userData,q=(s-.95-u.d)/1.5;if(q<=0)return;const A=out3(q/.42),B=io((q-.3)/.7);P1.set(u.p0.x*.6,mix(1.25,2.3,(u.i%5)/4),1.75);const rad=Math.min(vw*.43,3.4);P2.set(Math.cos(u.a)*rad*(.86+.14*Math.sin(u.i*5)),3.55+Math.sin(u.a)*rad*1.12+.12*Math.sin(clock*1.3+u.i),2.3+.7*Math.sin(u.i*2.1));
      g.position.lerpVectors(u.p0,P1,A).lerp(P2,B);const r=ss(.3,.9,q);g.rotation.set(-.15*(1-A)+u.rx*r+.12*Math.sin(clock+u.i)*r,u.ry*r+PI*2*B*(u.i%2?1:-1),u.rz*r)});
    /* ซองใหญ่: เริ่มในตู้ → ออกทางประตู → มากลางจอ */
    const e=s-1.55;V.copy(cam.position);const dir=cam.getWorldDirection(tmp.clone()),C0=env.userData.c||(env.userData.c=new T.Vector3()),f=near;C0.copy(V).addScaledVector(dir,f);C0.y-=.1+.0*f;
    const k1=io(e/.75),k2=io((e-.55)/1.05);env.position.set(0,1.8,.1).lerp(P1.set(0,1.95,2.1),k1).lerp(C0,k2);env.scale.setScalar(mix(.96,1,k1));env.rotation.set(Math.sin(k2*PI)*-.25,Math.sin(k2*PI)*.5+Math.sin(clock*1.2)*.05*k2,Math.sin(k2*PI)*-.12);
    const o=s-3.2,fo=io(o/.6);if(o>0)once('s',()=>{play('soft');buzz(12)});flap.rotation.x=-PI*fo;flap.position.y=EH/2-.003-.022*fo;const pop=ss(0,.12,o)*(1-ss(.12,.3,o));seal.scale.setScalar(1+.18*pop);
    /* กระดาษเลื่อนขึ้นจากในซอง พ้นปากซองแล้วค่อยมาด้านหน้า */
    const u=io((o-.5)/.95),fr=io((o-1.35)/.75);if(o>.5)once('p',()=>play('pluck',3));paper.position.set(0,mix(-.012,.74,u)-fr*.62,fr*.75);paper.rotation.y=.04*Math.sin(clock*1.6)*fr;env.position.y-=.28*u*(1-fr*.6);
    if(o>1.4)once('b',()=>play('chime'));
    const z=ss(3.45,4.15,o);if(z>0){once('z',()=>cb&&cb.flash());const w=paper.getWorldPosition(tmp);env.position.add(V.clone().sub(w).multiplyScalar(z*.72))}
    if(o>4.25)once('e',()=>cb&&cb.end());return s}
  function frame(t){if(dead)return;requestAnimationFrame(frame);const r=(t-(last||t))/1000;last=t;pose(Math.min(t0!==null?.45:.09,r));if(t0!==null)rn.shadowMap.needsUpdate=true;rn.render(sc,cam);
    /* เครื่องช้า → ลดความละเอียดเอง */
    if(!testQ){acc+=r;cnt++;if(acc>1.2){const f=cnt/acc;if(f<40&&pr>1){pr=Math.max(1,pr*.8);rn.setPixelRatio(pr);size()}else if(f<24&&rn.shadowMap.enabled&&pr<=1){key.castShadow=false}acc=0;cnt=0}}}
  rn.shadowMap.autoUpdate=false;rn.shadowMap.needsUpdate=true;rn.compile(sc,cam);pose(0);rn.render(sc,cam);if(!qp.has('step'))requestAnimationFrame(frame);canvas.style.opacity='1';
  const api={open(c){if(t0!==null)return;cb=c;t0=clock},skip(){if(t0!==null&&clock-t0<6.6&&clock-t0>1)t0=clock-6.65},dispose(){dead=true;removeEventListener('resize',size);sc.traverse(o=>{o.geometry&&o.geometry.dispose();[].concat(o.material||[]).forEach(m=>{for(const k in m)m[k]&&m[k].isTexture&&m[k].dispose();m.dispose()})});rn.dispose();rn.forceContextLoss&&rn.forceContextLoss();canvas.remove()},
    info:()=>({calls:rn.info.render.calls,tri:rn.info.render.triangles,pr}),step(dt){pose(dt);rn.shadowMap.needsUpdate=true;rn.render(sc,cam)}};
  return api}
