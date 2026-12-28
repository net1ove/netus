/* บ้านของเรา: ข้อมูลกลางของห้อง ใช้ร่วมกันสดๆ 2 คน (Supabase Realtime broadcast + presence)
   ทุกอย่างเป็น key → {v,t} อันที่ใหม่กว่าชนะ · เก็บสำเนาในเครื่อง (IndexedDB) + ในฐานข้อมูลร้าน (backend/house.sql) · ต่อใหม่แล้วเทียบกัน ส่งเฉพาะที่ขาด */
(()=>{const N=window.Net={S:new Map(),peers:{},code:'',pid:'',off:0,up:false},subs=[],fxs={},cid=Math.random().toString(36).slice(2,9);
let ch=null,cl=null,clock=0,q={},qt=0,db=null,sv=0,born=Date.now(),alive={};
const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789';N.rid=(n=9)=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>AB[b%31]).join('');
N.newCode=()=>N.rid(8);N.clean=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);N.pretty=c=>c.slice(0,4)+'-'+c.slice(4);
const now=()=>clock=Math.max(clock+1,Date.now()),hs=(s,h=5381)=>{for(let i=0;i<s.length;i++)h=h*33^s.charCodeAt(i);return h>>>0};
/* เก็บในเครื่อง */
const idb=()=>new Promise(r=>{try{const o=indexedDB.open('net1ove-house',1);o.onupgradeneeded=()=>o.result.createObjectStore('r');o.onsuccess=()=>r(o.result);o.onerror=()=>r(null)}catch(e){r(null)}});
const load=c=>new Promise(r=>{if(!db)return r(null);const g=db.transaction('r').objectStore('r').get(c);g.onsuccess=()=>r(g.result);g.onerror=()=>r(null)});
const save=()=>{clearTimeout(sv);sv=setTimeout(N.flush,500)};N.flush=()=>{if(db&&N.code)try{db.transaction('r','readwrite').objectStore('r').put([...N.S],N.code)}catch(e){}};
/* ใช้ค่าที่ได้มา คืน true ถ้าใหม่กว่า */
const wipes=['a'];/* กระดานวาด: ล้างทีเดียวด้วย "a!" */
const ok=(k,t)=>{const o=N.S.get(k);if(o&&o.t>=t)return false;const w=k.split('/')[0];if(k.includes('/')&&wipes.includes(w)){const c=N.S.get(w+'!');if(c&&c.t>=t)return false}return true};
const put=(k,v,t,mine)=>{if(typeof k!=='string'||k.length>80||!(t>0)||t>Date.now()+864e5||!ok(k,t))return false;clock=Math.max(clock,t);N.S.set(k,{v,t});if(k.endsWith('!'))for(const[j,o]of N.S)if(j.startsWith(k.slice(0,-1)+'/')&&o.t<=t)N.S.delete(j);save();for(const s of subs)if(k.startsWith(s.p))try{s.f(k,v,!!mine)}catch(e){console.error(e)}return true};
N.get=(k,d=null)=>{const o=N.S.get(k);return o&&o.v!=null?o.v:d};N.time=k=>(N.S.get(k)||{t:0}).t;
N.list=p=>{const r=[];for(const[k,o]of N.S)if(k.startsWith(p)&&o.v!=null)r.push({id:k.slice(p.length),t:o.t,v:o.v});return r.sort((a,b)=>a.t-b.t)};
N.on=(p,f)=>{const s={p,f};subs.push(s);return()=>{const i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}};
const send=(e,p)=>{if(ch&&N.up)ch.send({type:'broadcast',event:e,payload:{c:cid,p:N.pid,...p}}).catch(()=>{})};
const flushQ=()=>{qt=0;const L=Object.entries(q);q={};let b=[],n=0;const out=()=>{if(b.length)send('set',{d:b});b=[];n=0};for(const[k,o]of L){const z=k.length+(o.v==null?4:JSON.stringify(o.v).length)+30;if(n+z>9e4)out();b.push([k,o.v,o.t]);n+=z}out()};
const queue=(k,o)=>{q[k]=o;if(!qt)qt=setTimeout(flushQ,40)};
N.set=(k,v)=>{const t=now();if(put(k,v,t,1)){queue(k,{v,t});dirty(k)}};N.del=k=>N.set(k,null);
N.fx=(e,d)=>send('fx',{e,d});N.onfx=(e,f)=>{(fxs[e]=fxs[e]||[]).push(f)};N._local=(e,d)=>(fxs[e]||[]).forEach(f=>f(d,N.pid));
/* เทียบของสองเครื่อง */
const dig=()=>{let h=0,n=0;for(const[k,o]of N.S){h=(h+hs(k+o.t))>>>0;n++}return h+'.'+n};
const table=()=>{const o={};for(const[k,x]of N.S)o[k]=x.t;return o};
const hi=()=>{const T=Object.entries(table());for(let i=0;i<T.length||!i;i+=2500)send('hi',{t:T.slice(i,i+2500),i,n:T.length,z:Date.now()})};
const partner=()=>Object.values(N.peers).find(p=>p.pid!==N.pid);N.partner=partner;
const alone=()=>!partner();
let seen={},emit=()=>{};
/* ที่เก็บกลาง: ใครแก้คนนั้นส่งขึ้น · เข้าบ้าน/ต่อเน็ตใหม่ เทียบเวลาทีละชิ้น */
const rpc=async(f,b,keep)=>{const r=await fetch(NETUS.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:NETUS.key,'Content-Type':'application/json'},body:b,keepalive:!!keep});if(!r.ok){const e=await r.json().catch(()=>({}));throw Error(e.message||r.status)}return r.json()};
let D=new Set,dt=0,fail=0,synced=0,sat=0;const dirty=k=>{D.add(k);if(!dt)dt=setTimeout(push,2500)};
const push=async bye=>{clearTimeout(dt);dt=0;const c=N.code;if(!c||!D.size||!N.get('room'))return!D.size;const G=[];let b=[],n=0;for(const k of D){const o=N.S.get(k);if(!o)continue;const s=JSON.stringify([k,o.v,o.t]);if(b.length&&(n+s.length>5e5||b.length>=300)){G.push(b);b=[];n=0}b.push([k,s]);n+=s.length}if(b.length)G.push(b);D.clear();
/* ข้อมูลบ้านต้องไปถึงก่อนเสมอ */const ri=G.findIndex(g=>g.some(x=>x[0]==='room'));if(ri>0)G.unshift(G.splice(ri,1)[0]);let good=true;
for(const g of G){if(!good){if(N.code===c)g.forEach(x=>D.add(x[0]));continue}const body='{"p_code":"'+c+'","p_d":['+g.map(x=>x[1]).join()+']}';try{const r=await rpc('house_put',body,bye===1&&body.length<2e4);if(r.skip)emit('cloud','full');fail=0}catch(e){good=false;if(N.code===c)g.forEach(x=>D.add(x[0]))}}
if(!good&&N.code===c&&!dt){fail++;dt=setTimeout(push,Math.min(6e4,4000*2**Math.min(fail,5)))}return good};
const pull=async()=>{const c=N.code;if(!c)return'err';sat=Date.now();try{const ix=await rpc('house_index',JSON.stringify({p_code:c}));if(N.code!==c)return'err';const K=Object.keys(ix),W=K.filter(k=>ok(k,ix[k][0])),G=[];let b=[],n=0;for(const k of W){if(b.length&&(n+ix[k][1]>7e5||b.length>=800)){G.push(b);b=[];n=0}b.push(k);n+=ix[k][1]}if(b.length)G.push(b);
const one=async()=>{for(let g;g=G.shift();){const r=await rpc('house_get',JSON.stringify({p_code:c,p_k:g}));if(N.code!==c)return;r.forEach(([k,v,t])=>put(k,v,t))}};await Promise.all([one(),one(),one()]);if(N.code!==c)return'err';synced=1;for(const[k,o]of N.S)if(!ix[k]||ix[k][0]<o.t)dirty(k);return K.length?'has':'none'}catch(e){return'err'}};
const resync=()=>{if(N.code&&Date.now()-sat>8000)pull()};
/* เก็บให้เสร็จเดี๋ยวนี้ (ก่อนโชว์ QR) */N.saveNow=async()=>{if(!synced&&await pull()==='err')return false;for(let i=0;i<4&&D.size;i++)if(!await push())return false;return!D.size};
const onHi=m=>{const have=seen[m.c]=m.i?seen[m.c]||{}:{};m.t.forEach(([k,t])=>have[k]=t);if(m.i+2500<m.n)return;const want=[];for(const k in have)if(ok(k,have[k]))want.push(k);for(const[k,o]of N.S)if(!(have[k]>=o.t))queue(k,o);for(let i=0;i<want.length;i+=2000)send('want',{to:m.c,k:want.slice(i,i+2000)});delete seen[m.c]};
const join=async()=>{cl=cl||supabase.createClient(NETUS.url,NETUS.key,{auth:{persistSession:false,autoRefreshToken:false},realtime:{params:{eventsPerSecond:25}}});
ch=cl.channel('house:'+N.code,{config:{broadcast:{self:false,ack:false},presence:{key:cid}}});
ch.on('broadcast',{event:'set'},({payload:m})=>{if(Array.isArray(m.d))m.d.forEach(([k,v,t])=>put(k,v,t))}).on('broadcast',{event:'hi'},({payload:m})=>onHi(m)).on('broadcast',{event:'want'},({payload:m})=>{if(m.to===cid)m.k.forEach(k=>N.S.has(k)&&queue(k,N.S.get(k)))})
.on('broadcast',{event:'dg'},({payload:m})=>{if(m.h!==dig()&&!qt)hi()})
.on('broadcast',{event:'tm'},({payload:m})=>{if(m.a==null)send('tm',{to:m.c,z:m.z,a:Date.now()});else if(m.to===cid){const r=Date.now()-m.z;if(r<2500)N.off=m.a+r/2-Date.now()}})
.on('broadcast',{event:'who'},({payload:m})=>{if(m.a){alive[m.p]=1}else if(m.q===N.pid&&m.c!==cid)send('who',{a:1})})
.on('broadcast',{event:'fx'},({payload:m})=>(fxs[m.e]||[]).forEach(f=>{try{f(m.d,m.p)}catch(e){console.error(e)}}))
.on('presence',{event:'sync'},()=>{const st=ch.presenceState(),P={};for(const k in st){const x=st[k][st[k].length-1];if(!P[x.pid]||P[x.pid].at>x.at)P[x.pid]={pid:x.pid,at:x.at,cid:k}}
const L=Object.values(P).sort((a,b)=>a.at-b.at||(a.pid<b.pid?-1:1));if(L.length>2&&L.findIndex(x=>x.pid===N.pid)>1){N.leave();emit('full');return}
const had=!!partner();N.peers={};L.slice(0,2).forEach(x=>N.peers[x.pid]=x);const has=!!partner();if(has&&!had){hi();send('tm',{z:Date.now()})}if(had&&!has)setTimeout(resync,1500);emit('peers',had!==has?(has?'in':'out'):'')});
ch.subscribe(async s=>{const was=N.up;N.up=s==='SUBSCRIBED';if(N.up){await ch.track({pid:N.pid,at:born});setTimeout(hi,250);if(!was&&synced)resync()}if(was!==N.up)emit('link');if((s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')&&N.code)again()})};
let rt=0;const again=()=>{clearTimeout(rt);const c=ch;rt=setTimeout(async()=>{if(!N.code||N.up||c!==ch)return;try{await cl.removeChannel(c)}catch(e){}if(N.code)join()},2500)};
N.leave=()=>{N.flush();push();D.clear();synced=0;N.code='';N.up=false;if(ch)cl.removeChannel(ch);ch=null;N.peers={}};
N.open=async(code,cb)=>{emit=cb||emit;db=db||await idb();N.S.clear();const old=await load(code);if(Array.isArray(old))old.forEach(([k,o])=>{N.S.set(k,o);clock=Math.max(clock,o.t)});N.code=code;D.clear();synced=0;born=Date.now();const has=!!(old&&old.length),cp=pull();
const K='hw-'+code;let p=null,ses=null;try{ses=sessionStorage.getItem(K);p=ses||localStorage.getItem(K)}catch(e){}N.pid=p||N.rid(8);const keep=l=>{try{sessionStorage.setItem(K,N.pid);if(l)localStorage.setItem(K,N.pid)}catch(e){}};
await join();const cloud=has?'':await Promise.race([cp,new Promise(r=>setTimeout(r,12000,'err'))]);for(let i=0;i<60&&!N.up;i++)await new Promise(r=>setTimeout(r,100));
/* เปิดซ้ำอีกแท็บในเครื่องเดียวกัน = เป็นคนละคน จะได้ลองเล่นเองได้ */
if(p&&!ses&&N.up){alive={};send('who',{q:p});await new Promise(r=>setTimeout(r,900));if(alive[p]){N.pid=N.rid(8);await ch.track({pid:N.pid,at:born})}else keep(1)}else keep(!p||!!ses&&0);
return{old:has,up:N.up,cloud}};
setInterval(()=>{if(N.up&&partner()){send('dg',{h:dig()});send('tm',{z:Date.now()})}},12000);
addEventListener('online',()=>N.code&&again());document.addEventListener('visibilitychange',()=>{if(document.hidden){N.flush();push(1)}else if(N.code){resync();if(N.up)hi();else again()}});addEventListener('pagehide',()=>{N.flush();push(1)});
})();
