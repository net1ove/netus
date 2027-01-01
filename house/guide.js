/* สอนเล่น + รายการเตรียมบ้าน (คนสร้าง) + พาไปเจอของที่เตรียมไว้ (แฟน) */
const goDo=(id,f)=>{const t=World.hits.find(x=>x.id===id);closeSheet();goTo(t.stand[0],t.stand[1],()=>{World.face('me',t.p.x,t.p.z);SND.pop();f()})};
const nameUI=()=>sheet('ตั้งชื่อบ้านของเรา','แฟนจะเห็นตอนเปิดประตูเข้ามาครั้งแรก',b=>{const r=Net.get('room')||{},n=h('input',{type:'text',maxlength:'24',placeholder:'บ้านของเรา'}),w=h('textarea',{rows:3,maxlength:'120',placeholder:'ดีใจที่ได้อยู่ด้วยกันนะ'});if(r.s){n.value=r.n||'';w.value=r.w||''}
b.append(h('label',{cls:'f'},'ชื่อบ้าน',n),h('div',{cls:'rowx'},['บ้านของเรา','บ้านหลังเล็กของเรา','รังรัก'].map(t=>h('button',{type:'button',cls:'chip',onclick:()=>{SND.tap();n.value=t}},t))),h('label',{cls:'f'},'คำต้อนรับ',w),btn('เรียบร้อย',()=>{const q=Net.get('room')||r;Net.set('room',{...q,n:n.value.trim()||'บ้านของเรา',w:w.value.trim()||q.w||'ดีใจที่ได้อยู่ด้วยกันนะ',s:1});closeSheet()},'p w'))});
const toneUI=()=>sheet('โทนบ้านของเรา','แตะแล้วเห็นบ้านเปลี่ยนเลย',b=>{const d=G('d/',D0),i=h('input',{type:'text',maxlength:'24',value:d.neon,'aria-label':'ข้อความหัวเตียง'});
b.append(opt('โทนบ้าน',chips(Object.entries(TH).map(([k,t])=>[k,t[0]]),(Object.entries(TH).find(([,t])=>t[1].wall===d.wall)||[])[0],k=>{for(const j in TH[k][1])DS(j,TH[k][1][j])})),opt('ข้อความไฟนีออนหัวเตียง',i,h('div',{cls:'rowx'},['You & Me','Good Night','ฝันดีนะที่รัก'].map(t=>h('button',{type:'button',cls:'chip',onclick:()=>{SND.tap();i.value=t}},t)))),btn('เรียบร้อย',()=>{DS('neon',i.value.trim());closeSheet();SND.bell()},'p w'),h('p',{cls:'muted'},'สีผ้าห่ม ตุ๊กตา ย้ายของ แต่งต่อได้ที่รูปโคมไฟมุมบน'))});
const Guide=(()=>{let bar,st=null,n0=-1,tut=0,hid=0,fd=+LS.g('hw-gf',0),tm=0,rt=0;
const pics=()=>Net.list('mem/').length,SK=()=>'hw-g-'+Net.code,seen=k=>!!LS.g(SK(),{})[k],mark=k=>{if(!HOUSE.on||building()||seen(k))return;LS.s(SK(),{...LS.g(SK(),{}),[k]:1});soon()},ownR=()=>(Net.get('room')||{by:Net.pid}).by===Net.pid;
const mail=()=>Net.list('le/').filter(l=>l.v.by!==Net.pid);
const MK=[{i:'home',t:()=>'ตั้งชื่อบ้านกับคำต้อนรับ',ok:()=>!!(Net.get('room')||{}).s,go:()=>nameUI()},
{i:'lamp',t:()=>'โทนบ้านกับไฟหัวเตียง',ok:()=>Net.time('d/neon')>0,go:()=>goDo('neon',toneUI)},
{i:'cal',t:()=>'ใส่วันเริ่มคบกับวันเกิด',ok:()=>!!Net.get('cal/s'),go:()=>goDo('cal',()=>Days.ui())},
{i:'photo',t:()=>'แปะรูปคู่ของเรา '+Math.min(3,pics())+'/3',ok:()=>pics()>=3,go:()=>goDo('memory',memory)},
{i:'mail',t:()=>'เขียนจดหมายถึงแฟน 1 ฉบับ',ok:()=>Net.list('le/').some(l=>l.v.by===Net.pid),go:()=>goDo('letter',writeLetter),re:()=>goAct('letter')},
{i:'box',t:()=>'ซ่อนเซอร์ไพรส์ในกล่อง',ok:()=>!!Net.get('sur'),go:()=>goDo('box',()=>surEdit())},
{i:'lock',t:()=>'เขียนข้อความในห้องลับ',ok:()=>!!Net.get('sec'),go:()=>goDo('case',()=>surEdit('sec','ในห้องลับมีอะไร'))}];
const VS=[{i:'cal',on:()=>!Days.bd(Net.pid),t:()=>'บอกวันเกิดของเธอไว้ในปฏิทิน',ok:()=>!!Days.bd(Net.pid),go:()=>goAct('cal')},{i:'photo',on:()=>pics()>0,t:()=>'ไปดูรูปของเราบนผนัง',ok:()=>seen('mem'),go:()=>goAct('memory')},
{i:'mail',on:()=>mail().length>0,t:()=>'มีจดหมายรอให้เปิดอยู่',ok:()=>mail().every(l=>l.v.o),go:()=>goDo('letter',()=>{const l=mail().find(l=>!l.v.o);l?openLetter('le/'+l.id):letters()})},
{i:'box',on:()=>!!Net.get('sur'),t:()=>'เปิดกล่องเซอร์ไพรส์',ok:()=>seen('box'),go:()=>goAct('box')},
{i:'game',on:()=>online()||seen('play'),t:()=>'ชวน'+mname()+'เล่นอะไรด้วยกัน',ok:()=>seen('play'),go:()=>goAct('tv')},
{i:'lock',on:()=>1,t:()=>'ตามหากุญแจห้องลับ '+Math.min(3,keysN())+'/3',ok:()=>!!Net.get('k/open'),go:()=>goAct('case')}];
const fold=()=>!!fd,setF=v=>{fd=v;LS.s('hw-gf',v);SND.tap();draw()};
const list=()=>building()?MK:VS.filter(s=>s.on());
const all=()=>sheet(building()?'เตรียมบ้านไว้เซอร์ไพรส์':'ในบ้านหลังนี้',building()?'ทำข้อไหนก่อนก็ได้ ข้ามได้ทุกข้อ':'ค่อยๆ เจอไปทีละอย่าง',b=>{b.append(...list().map(s=>{const k=s.ok();return h('div',{cls:'li'},ico(k?'check':s.i),h('div',null,s.t()),btn(k?building()?'แก้':'ดูอีกที':'พาไป',()=>{closeSheet();(k&&s.re||s.go)()},'s '+(k?'':'p')))}),btn('สอนเดินกับหมุนกล้องอีกครั้ง',()=>{closeSheet();teach(1)},'w'),btn(fold()?'กางแถบนี้ออก':'พับแถบนี้เก็บ',()=>{setF(fd?0:1);closeSheet()},'w'),btn(hid?'เอาแถบนี้กลับมา':'ซ่อนแถบนี้ไปเลย',()=>{hid=hid?0:1;closeSheet();draw();if(hid)toast('ซ่อนแล้ว เปิดกลับได้ที่ปุ่มตั้งค่ามุมบน')},'w'))});
const draw=()=>{rt=0;const H=$('#hud');if(!HOUSE.on||!st){if(bar)bar.remove();bar=null;return}const L=list(),n=L.filter(s=>s.ok()).length,s=L.find(s=>!s.ok()),mk=building();
const rd=mk&&!s;if(DONE)DONE.classList.toggle('rdy',rd);
if(n0>=0&&n>n0&&st===(mk?'m':'v')){SND.win();if(!mk&&!s)toast('เจอครบแล้ว จากนี้บ้านนี้เป็นของเราสองคน',null,'heart')}n0=n;st=mk?'m':'v';
if(bar)bar.remove();bar=null;if(tut||hid||(!s&&!mk)||(!mk&&ownR()))return;
if(fd){bar=h('button',{type:'button',cls:'gd-pill','aria-label':(mk?'เตรียมบ้าน ':'เจอแล้ว ')+n+' จาก '+L.length+' แตะเพื่อกางออก',onclick:()=>setF(0)},ico(s?s.i:'check'),n+'/'+L.length);H.append(bar);return}
bar=h('div',{cls:'gd-bar'},h('button',{type:'button',cls:'gd-t','aria-label':'ดูรายการทั้งหมด',onclick:()=>{SND.tap();all()}},ico(s?s.i:'check'),h('span',null,h('small',null,mk?`เตรียมบ้าน ${n} จาก ${L.length}`:`เจอแล้ว ${n} จาก ${L.length}`),h('b',null,s?s.t():'พร้อมแล้ว กดปุ่มสีชมพูได้เลย'))),s&&btn('พาไป',()=>{setF(1);s.go()},'p s'),h('button',{type:'button',cls:'gd-x','aria-label':'พับแถบนี้เก็บ',onclick:()=>setF(1)},ico('x')));H.append(bar)};
const soon=()=>{if(!rt)rt=setTimeout(draw,120)};Net.on('',()=>HOUSE.on&&soon());
/* สอน 3 จังหวะ ให้ลองทำจริง */
let tapd=0,card=null;const end=()=>{clearInterval(tm);tut=0;if(card)card.remove();card=null;document.body.classList.remove('gd-1','gd-2','gd-3')};
const teach=f=>{if(!f&&LS.g('hw-tut',0)){draw();return}end();tut=1;draw();const fine=matchMedia('(pointer:fine)').matches,T=[fine?'ลากปุ่มกลมซ้ายล่าง หรือกด W A S D เพื่อเดิน':'ลากปุ่มกลมซ้ายล่าง เพื่อเดิน','ลากนิ้วบนจอ หมุนดูรอบห้องได้เลย','แตะพื้นหรือป้ายชื่อของ แล้วตัวเราจะเดินไปเอง'];let i=0,d=0,p=null,y=null;
const show=()=>{document.body.classList.remove('gd-1','gd-2','gd-3');document.body.classList.add('gd-'+(i+1));if(card)card.remove();card=h('div',{cls:'gd-card',role:'status'},h('div',null,h('small',null,`ลองเล่นดู ${i+1} จาก 3`),h('b',null,T[i])),btn('ข้าม',stop,'s'));$('#hud').append(card);tapd=0;y=null;p=World.pos('me')},stop=()=>{end();LS.s('hw-tut',1);draw()};
show();tm=setInterval(()=>{if(!HOUSE.on){end();return}if(CUR)return;const q=World.pos('me');let ok=0;if(i===0){if(World.moving())d+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q;ok=d>1.2&&!World.moving()}else if(i===1){if(World.moving()||y==null)y=World.yaw();ok=Math.abs(World.yaw()-y)>.5}else ok=tapd;if(!ok)return;SND.bell();if(++i<3)show();else stop()},180)};
const start=fresh=>{end();st='-';n0=-1;hid=0;if(building()||ownR()||seen('w')){teach();return}
const r=Net.get('room')||{};HOUSE.gr=1;const c=sheet(String(r.n||'บ้านของเรา').slice(0,24),who(r.by)+' ทำบ้านหลังนี้ไว้ให้',b=>b.append(h('p',{cls:'big',style:'white-space:pre-wrap;padding:14px 0'},String(r.w||'ดีใจที่ได้อยู่ด้วยกันนะ').slice(0,120)),btn('เข้าไปในบ้าน',()=>closeSheet(),'p w','heart')));SND.win();c.off.push(()=>{mark('w');World.fx(-.5,1.4,'heart',14);setTimeout(()=>HOUSE.on&&teach(),450)})};
return{start,all,teach:()=>teach(1),tap:()=>tapd=1,soon,left:()=>MK.filter(s=>!s.ok()).length,hit:id=>{if(id==='memory')mark('mem');else if(id==='box')mark('box');else if(online()&&['screen','cake','art','gift','paper','game','player'].includes(id))mark('play')}}})();
