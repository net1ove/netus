/* ฟอร์มของเทมเพลตแฮนด์เมด 3 แบบ (plush seed papercut) · แต่ละแบบตั้งค่าใน window.FORM */
const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let no=0;
const PH=['ทะเลที่ไม่ได้วางแผนมาก่อน','โต๊ะริมหน้าต่าง ที่ประจำของเรา','ร่มคันเดียว เปียกทั้งคู่','ซ้อนท้ายกันจนถึงบ้าน','ไข่เจียวไหม้ แต่กินหมดจาน','ดูพลุแล้วหันมามองหน้ากัน'],DD=[['cafe','นั่งคาเฟ่จนร้านปิด','สั่งกันคนละแก้ว แต่คุยกันสี่ชั่วโมง'],['eat','กินข้าวด้วยกันมื้อแรก','แย่งไข่ดาวกันตั้งแต่มื้อแรก'],['rain','เดินตากฝนกลับบ้าน','มีร่มคันเดียว สุดท้ายเปียกทั้งคู่']];
const see=k=>{const g=window.FORM.guide[k];return g?`<div class="see"><span class="seeT">ในเว็บจะขึ้นตรงนี้ · แตะดูรูปใหญ่</span><div class="seeR">${g.map(([f,t])=>`<button type="button" class="seeI" data-src="guide/${f}.jpg"><img src="guide/${f}.jpg" alt="${E(t)}" loading="lazy"><span>${E(t)}</span></button>`).join('')}</div></div>`:''};
const sec=(h,p,k,b)=>`<section class="sec"><h2><span class="n">${++no}</span>${E(h)}</h2><p class="hint">${E(p)}</p>${see(k)}${b}</section>`;
const area=(n,l,ph,m,h)=>`<label><span>${E(l)}</span><textarea name="${n}" maxlength="${m}" placeholder="${E(ph)}"${h?` style="min-height:${h}px"`:''}></textarea></label>`,inp=(n,l,ph,m,s,t='text')=>`<label><span>${E(l)} ${s?`<small>(${E(s)})</small>`:''}</span><input type="${t}" name="${n}" maxlength="${m}" placeholder="${E(ph)}"></label>`;
(()=>{const F=window.FORM;document.body.innerHTML=`<div class="wrap"><header><div class="eyebrow">${E(F.eyebrow)}</div><h1>${E(F.title)}</h1><p class="lead">ทำชิ้นงานเองให้เสร็จ แล้วกรอกเท่าที่อยากกรอก ช่องที่เว้นว่างจะใช้ตัวอย่าง กด "ดูก่อน" เพื่อลองเล่นแบบที่แฟนเห็น</p></header><form id="f" onsubmit="return false">`+
sec('ชื่อ','ขึ้นตั้งแต่หน้าแรกและในรูปที่เซฟได้','name',inp('to','ชื่อคนรับ','มายด์',16)+inp('from','ชื่อคุณ','ต้น',16)+inp('contact','เบอร์โทรของคุณ','08x-xxx-xxxx',15,'ใช้ติดต่อกลับ และค้นออเดอร์ถ้าลิงก์หาย','tel'))+
sec(F.mkH,F.mkP2,'make',`<div class="mk" id="mk"><div class="th" id="mkT">ยังไม่ได้ทำ</div><div><p id="mkP"></p><button class="btn pri" id="mkB" type="button"></button></div></div>`)+
sec('รูปที่ระลึกของเรา','ใส่ได้ 6 รูป อย่างน้อย 1 รูป '+F.mem[0],'photos','<div class="phs">'+PH.map((p,i)=>`<div class="pc"><label class="file"><input type="file" accept="image/*" name="p${i}"><span class="lb"><span><svg viewBox="0 0 24 24"><path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="4"/></svg>รูปที่ ${i+1}</span></span></label>${inp('c'+i,'ข้อความใต้รูป',p,60)}</div>`).join('')+'</div>'+(F.frame?`<div class="frs"><h3 class="frh">เลือกกรอบรูป</h3><p class="hint">เลือก 1 แบบ ใช้กับรูปทุกใบ ลองลากนิ้วผ่านกรอบ แสงจะวิ่งตามนิ้ว</p><div id="frk" style="--frk:var(--rose)"></div></div>`:''))+
(F.novideo?'':sec('วิดีโอของเรา','คลิปอะไรก็ได้ที่มีเราสองคน ใส่ไฟล์ขนาดไหนก็ได้ '+F.mem[1],'video',`<label class="mfile" id="vfile"><input type="file" accept="video/*" name="video"><span class="ic"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 11l6-4v10l-6-4z"/></svg></span><span><b>เลือกคลิปวิดีโอ</b><small>MP4, MOV มีเสียงได้ ไม่ใส่ก็ได้ จะเอารูปมาฉายเป็นหนังให้แทน</small></span></label><video id="vprev" controls playsinline hidden></video>`))+
sec('สิ่งที่เราเคยทำด้วยกัน','เลือกได้ 3 เรื่อง อย่างน้อย 1 เรื่อง '+F.mem[2],'did',DD.map(([k,h,p],i)=>`<fieldset class="dd"><legend>เรื่องที่ ${i+1}</legend><div class="ics" role="radiogroup" aria-label="เลือกรูปของเรื่องที่ ${i+1}">${Object.keys(KICON).map(q=>`<label class="ick"><input type="radio" name="di${i}" value="${q}"${q===k?' checked':''}><canvas width="136" height="136" data-k="${q}"></canvas><span>${KICON[q][0]}</span></label>`).join('')}</div>${inp('dh'+i,'เราเคย...',h,40)}${inp('dp'+i,'เล่าสั้นๆ',p,90,'ไม่บังคับ')}</fieldset>`).join(''))+
sec(F.linesH,F.linesP,'lines',F.lines.map(([l,p],i)=>area('l'+i,l,p,80,62)).join(''))+
sec('จดหมาย',F.letP,'letter',area('letter','ข้อความ',F.letter,900,190)+`<label style="cursor:default"><span>ลายมือลงท้าย <small>(เขียนด้วยนิ้ว ไม่เขียนจะใช้ชื่อคุณ)</small></span></label><div class="sign"><canvas id="sg" aria-label="ช่องเขียนลายมือ"></canvas><button type="button" id="sgX">เขียนใหม่</button></div>`)+
sec('ข้อความลับ',F.secP,'secret',area('secret','ข้อความลับ',F.secret,160))+
sec('หน้าจบ',F.endP,'end',inp('end','ข้อความหน้าจบ',F.end,60))+
(F.nomusic?'':sec('เพลง','ไม่ใส่ก็ได้ เว็บมีเพลงให้แล้ว ถ้าอยากใช้เพลงของคุณสองคน อัปคลิปหรือไฟล์เพลงได้เลย','music',`<label class="mfile" id="mfile"><input type="file" accept="video/*,audio/*" name="music"><span class="ic"><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span><span><b>เลือกคลิป หรือไฟล์เพลง</b><small>MP4, MOV, MP3, M4A</small></span></label>
    <audio id="mprev" controls playsinline hidden></audio>
    <label><span>เริ่มเล่นที่ <small>(นาที:วินาที เช่น 1:05 ให้เริ่มตรงท่อนฮุก)</small></span><input type="text" name="trackAt" placeholder="0:00" inputmode="numeric"></label>`))+`</form></div><div class="bar"><div class="wrap"><button class="btn ghost" id="clear" type="button">ล้าง</button><button class="btn ghost" id="go" type="button">ดูก่อน</button><button class="btn pri" id="send" type="button">ส่งให้ร้าน</button></div></div>
<div class="sheet" id="sheet"><div class="card">
  <div class="eyebrow" id="shE">กำลังส่ง</div><h2 id="shT">เตรียมไฟล์</h2><p class="mute" id="shP">อย่าปิดหน้านี้ระหว่างส่ง</p>
  <div class="pbar"><i id="shB"></i></div>
  <div id="shDone" hidden><div class="code" id="shCode"></div><p class="mute">ร้านจะตรวจ แล้วส่งลิงก์ให้คุณทางแชต</p><button class="btn pri" id="shOk" type="button">เรียบร้อย</button></div>
  <div id="shErr" hidden><p class="err" id="shErrT"></p><button class="btn pri" id="shRetry" type="button">ลองส่งอีกครั้ง</button><button class="btn ghost" id="shClose" type="button">ปิด</button></div>
</div></div>
<div class="toast" id="toast"></div>`})();
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.querySelectorAll('.ick canvas').forEach(c=>KDRAW(c.getContext('2d'),c.dataset.k,68,68,112));
/* ลายมือ */
const sg=$('#sg'),sx=sg.getContext('2d');let inked=false,sBlob=null,sl=null;
const sgSize=()=>{const w=sg.clientWidth;if(!w)return;sg.width=w*2;sg.height=300;sx.scale(2,2);sx.lineCap=sx.lineJoin='round';sx.strokeStyle='#43291f';sx.lineWidth=3;inked=false;sBlob=null};sgSize();
const sp=e=>{const r=sg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
sg.addEventListener('pointerdown',e=>{e.preventDefault();sg.setPointerCapture(e.pointerId);sl=sp(e);sx.beginPath();sx.moveTo(...sl);sx.lineTo(sl[0]+.1,sl[1]);sx.stroke();inked=true});
sg.addEventListener('pointermove',e=>{if(!sl)return;const p=sp(e);sx.beginPath();sx.moveTo(...sl);sx.lineTo(...p);sx.stroke();sl=p});
const sgEnd=()=>{if(!sl)return;sl=null;sBlob=signBlob()};sg.addEventListener('pointerup',sgEnd);sg.addEventListener('pointercancel',sgEnd);$('#sgX').addEventListener('click',sgSize);
/* ตัดขอบว่างรอบลายมือออก */
function signBlob(){const w=sg.width,h=sg.height,D=sx.getImageData(0,0,w,h).data;let a=w,b=h,c=0,d=0;for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)if(D[(y*w+x)*4+3]>20){a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}
  if(c-a<12)return null;a=Math.max(0,a-10);b=Math.max(0,b-10);c=Math.min(w,c+12);d=Math.min(h,d+12);const o=document.createElement('canvas');o.width=c-a;o.height=d-b;o.getContext('2d').drawImage(sg,-a,-b);const s=atob(o.toDataURL('image/png').split(',')[1]);return new Blob([Uint8Array.from(s,q=>q.charCodeAt(0))],{type:'image/png'})}
const files={};const F=window.FORM,T=F.key,KEY=T+'-draft';
const V=n=>{const e=$(`[name="${n}"]:checked`)||$(`[name="${n}"]`);return e?e.value:''};
/* สั่งซื้อในเว็บ (ซินสั่ง 15 ธ.ค.): เปิดจากหน้าออเดอร์ ?order=<id>&t=<token> → ส่งเข้าออเดอร์ที่จ่ายแล้ว */
const WO=(()=>{const q=new URLSearchParams(location.search),o=q.get('order'),t=q.get('t'),R=/^[0-9a-f-]{36}$/i;return o&&t&&R.test(o)&&R.test(t)?{o,t}:null})();
function secs(t){t=String(t||'').trim();if(!t)return 0;const p=t.split(/[:.]/).map(Number);if(p.some(isNaN))return 0;return p.length>1?p[0]*60+p[1]:p[0]}
let make=null,thumb='',voice=null,FRK=null;const NL=F.lines.length;
function collect(){const d={tpl:T,frame:FRK?FRK.value:0,to:V('to'),from:V('from'),make,lines:F.lines.map((_,i)=>V('l'+i)),letter:V('letter'),sign:inked?sBlob:null,secret:V('secret'),end:V('end'),music:window.SONG?SONG.value(files.music):files.music||null,musicStart:F.nomusic?0:(window.SONG?SONG.start(secs(V('trackAt'))):secs(V('trackAt'))),musicOk:window.SONG?SONG.rights():null};d.photos=PH.map((_,i)=>({photo:files['p'+i]||null,cap:V('c'+i).trim()})).filter(q=>q.photo);d.video=F.novideo?null:files.video||null;d.did=DD.map((_,i)=>({ic:V('di'+i),h:V('dh'+i).trim(),p:V('dp'+i).trim()})).filter(q=>q.h||q.p);if(T==='plush'){d.voice=voice;d.vtext=make&&make.t||''}return d}
/* ชิ้นที่ลูกค้าทำเอง */
const mkUI=()=>{const m=$('#mk');m.classList.toggle('ok',!!make);$('#mkT').style.backgroundImage=make&&thumb?`url(${thumb})`:'';$('#mkP').textContent=make?F.made+(T==='plush'?(voice?' มีเสียงของคุณอยู่ข้างใน':''):''):F.unmade;$('#mkB').textContent=make?'ทำใหม่':F.btn};
const u8=async b=>{const a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
const keep=async()=>{try{localStorage.setItem(KEY+'-make',JSON.stringify({make,thumb,v:voice?await u8(voice):''}))}catch(e){try{localStorage.setItem(KEY+'-make',JSON.stringify({make,thumb,v:''}))}catch(_){}}};
try{const k=JSON.parse(localStorage.getItem(KEY+'-make')||'null');if(k&&k.make){make=k.make;thumb=/^data:image\//.test(k.thumb)?k.thumb:'';if(k.v)voice=new Blob([Uint8Array.from(atob(k.v),c=>c.charCodeAt(0))],{type:'audio/wav'})}}catch(e){}
function live(q,x){const L=document.createElement('div');L.className='live';L.innerHTML=`<iframe src="index.html?${q}=1" allow="autoplay; microphone; web-share; clipboard-write"></iframe><button type="button" class="live-x">${x}</button>`;document.body.appendChild(L);document.documentElement.style.overflow='hidden';const c=()=>{L.remove();document.documentElement.style.overflow=''};L.querySelector('.live-x').addEventListener('click',c);return c}
$('#mkB').addEventListener('click',()=>{const c=live('make','กลับไปฟอร์ม');window['__'+T+'Made']=async(m,t)=>{/* ก๊อปเสียงออกมาก่อนปิดกรอบ ไม่งั้นไฟล์หายไปกับกรอบ */const snd=m.v&&m.v.arrayBuffer,ab=snd?await m.v.arrayBuffer():null;voice=ab?new Blob([ab],{type:'audio/wav'}):null;const k={...m};if(snd)delete k.v;make=JSON.parse(JSON.stringify(k));thumb=t||'';keep();mkUI();c();toast(F.made);$('#mk').scrollIntoView({block:'center'})}});mkUI();
function save(){const d={frame:FRK?FRK.value:0};$$('#f input[type=text],#f input[type=tel],#f textarea').forEach(e=>{d[e.name]=e.value});$$('.ick input:checked').forEach(e=>{d[e.name]=e.value});try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');$$('#f input[type=text],#f input[type=tel],#f textarea').forEach(e=>{if(typeof d[e.name]==='string')e.value=d[e.name]});DD.forEach((_,i)=>{const e=d['di'+i]&&$(`[name="di${i}"][value="${d['di'+i]}"]`);if(e)e.checked=true})}catch(e){}
/* เลื่อนแถวให้เห็นแบบที่เลือกอยู่ */const seeIc=()=>$$('.ics').forEach(r=>{const e=r.querySelector('input:checked');if(e){const b=e.parentNode;r.scrollLeft=b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2}});seeIc();
$('#f').addEventListener('input',save);
document.addEventListener('change',e=>{const i=e.target;if(i.type!=='file')return;const f=i.files[0];if(!f)return;files[i.name]=f;
  if(i.name==='music'){const m=$('#mfile');m.classList.add('ok');m.querySelector('b').textContent=f.name;m.querySelector('small').textContent='แตะเพื่อเลือกใหม่';const a=$('#mprev');a.src=URL.createObjectURL(f);a.hidden=false;return}
  if(i.name==='video'){const m=$('#vfile');m.classList.add('ok');m.querySelector('b').textContent=f.name;m.querySelector('small').textContent='แตะเพื่อเลือกใหม่';const a=$('#vprev');a.src=URL.createObjectURL(f);a.hidden=false;return}
  const l=i.closest('.file');let img=l.querySelector('img');if(!img){img=new Image();l.appendChild(img)}img.src=URL.createObjectURL(f);l.classList.add('ok')});
{let v=0;try{v=JSON.parse(localStorage.getItem(KEY)||'{}').frame|0}catch(e){}if(window.FRAME&&F.frame&&$('#frk')){FRK=FRAME.picker($('#frk'),F.frame,{value:v,photo:()=>{const i=$('.phs .file img');return i&&i.src},onpick:save});document.addEventListener('change',e=>{if(e.target.type==='file')setTimeout(()=>FRK.refresh(),60)})}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}
$('#go').addEventListener('click',()=>{window['__'+T+'Draft']=collect();save();live('preview','กลับไปแก้')});
$('#clear').addEventListener('click',()=>{if(!confirm('ล้างทุกอย่างที่กรอกไว้?'))return;$('#f').reset();FRK&&FRK.set(0);Object.keys(files).forEach(k=>delete files[k]);
  $$('.file').forEach(pf=>{pf.classList.remove('ok');const im=pf.querySelector('img');im&&im.remove()});sgSize();make=voice=null;thumb='';try{localStorage.removeItem(KEY+'-make')}catch(e){}mkUI();
  const m=$('#mfile');if(m){m.classList.remove('ok');m.querySelector('b').textContent='เลือกคลิป หรือไฟล์เพลง';m.querySelector('small').textContent='MP4, MOV, MP3, M4A';$('#mprev').hidden=true}const q=$('#vfile');if(q){q.classList.remove('ok');q.querySelector('b').textContent='เลือกคลิปวิดีโอ';$('#vprev').hidden=true}seeIc();window.SONG&&SONG.reset();save();toast('ล้างแล้ว')});
/* ===== ส่งให้ร้าน ===== */
let MB=null;const mb=async()=>MB||(MB=await import('../lib/mediabunny.min.js'));
async function toAudio(file,start){
  if(!('AudioEncoder' in window))return {blob:file,cut:false};
  try{const M=await mb();
    const input=new M.Input({source:new M.BlobSource(file),formats:M.ALL_FORMATS});
    const at=await input.getPrimaryAudioTrack();if(!at)throw new Error('ไฟล์นี้ไม่มีเสียง');
    const output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
    const opt={input,output,video:{discard:true},audio:{codec:'aac',bitrate:160e3}};if(start>0)opt.trim={start};
    const conv=await M.Conversion.init(opt);if(!conv.isValid)return {blob:file,cut:false};
    await conv.execute();const b=new Blob([output.target.buffer],{type:'audio/mp4'});
    return b.size?{blob:b,cut:true}:{blob:file,cut:false};
  }catch(e){if(/ไม่มีเสียง/.test(e.message))throw e;console.warn('audio',e);return {blob:file,cut:false}}}
/* ย่อวิดีโอในเครื่องลูกค้า เก็บเสียงไว้ (ด้านยาวไม่เกิน 1280 ไม่เกินราว 45MB) */
async function shrinkClip(file,onP){
  if(!('VideoEncoder' in window)||!('AudioEncoder' in window))return file;
  try{const M=await mb(),input=new M.Input({source:new M.BlobSource(file),formats:M.ALL_FORMATS}),vt=await input.getPrimaryVideoTrack();if(!vt)throw new Error('ไฟล์นี้ไม่ใช่คลิปวิดีโอ');
    const dur=await input.computeDuration(),w=vt.displayWidth,h=vt.displayHeight,k=Math.min(1,1280/Math.max(w,h)),W=Math.round(w*k/2)*2,H=Math.round(h*k/2)*2,br=Math.max(8e5,Math.min(4e6,45e6*8/Math.max(dur,1)-160e3));
    if(file.size<8e6&&k===1&&/mp4/.test(file.type)&&vt.codec==='avc')return file;
    const output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()}),conv=await M.Conversion.init({input,output,video:{width:W,height:H,fit:'fill',codec:'avc',bitrate:br,frameRate:30},audio:{codec:'aac'}});
    if(!conv.isValid||(conv.discardedTracks||[]).length)return file;
    conv.onProgress=p=>onP&&onP(p);await conv.execute();const out=new Blob([output.target.buffer],{type:'video/mp4'});return out.size&&(out.size<file.size||vt.codec!=='avc'||!/mp4/.test(file.type))?out:file;
  }catch(e){if(/ไม่ใช่คลิป/.test(e.message))throw e;console.warn('clip',e);return file}}
async function shrinkImage(file){
  try{const bmp=await createImageBitmap(file,{imageOrientation:'from-image'});
    const k=Math.min(1,2048/Math.max(bmp.width,bmp.height));if(k===1&&file.size<1.5e6)return file;
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));return b&&b.size<file.size?b:file}catch(e){return file}}
const sh=(t,p,pct)=>{if(t!=null)$('#shT').textContent=t;if(p!=null)$('#shP').textContent=p;if(pct!=null)$('#shB').style.width=Math.round(pct*100)+'%'};
let sending=false;
async function send(){
  if(sending)return;
  const miss=[];if(!V('to').trim())miss.push('ชื่อคนรับ');if(!V('from').trim())miss.push('ชื่อคุณ');{const ph=V('contact').replace(/\D/g,'');if(!ph)miss.push('เบอร์โทรของคุณ');else if(!/^0\d{8,9}$/.test(ph))miss.push('เบอร์โทรให้ถูก (ตัวเลข 9–10 หลัก ขึ้นต้นด้วย 0)')}if(!make)miss.push(F.need);if(!PH.some((_,i)=>files['p'+i]))miss.push('รูปอย่างน้อย 1 รูป');if(!DD.some((_,i)=>V('dh'+i).trim()))miss.push('สิ่งที่เคยทำด้วยกันอย่างน้อย 1 เรื่อง');
  if(window.SONG){const e=SONG.check(files.music);if(e)miss.push(e)}
  if(miss.length){toast('ยังไม่ได้กรอก: '+miss.join(', '));return}
  if(window.DEMO){toast('ตัวอย่างผ่านแล้ว ของจริงจะส่งให้ร้านตรงนี้');return}
  sending=true;$('#sheet').classList.add('on');$('#shDone').hidden=true;$('#shErr').hidden=true;$('#shE').textContent='กำลังส่ง';
  const d=collect();
  const id=WO?WO.o:(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)}));
  const jobs=[];
  (d.photos||[]).forEach((q,i)=>{if(q.photo)jobs.push({f:q.photo,k:'i',name:'p'+i,set:x=>{q.photo=x}})});
  if(d.video)jobs.push({f:d.video,k:'v',name:'video',set:x=>{d.video=x}});
  if(d.voice)jobs.push({f:d.voice,k:'w',name:'voice',set:x=>{d.voice=x}});
  if(d.sign)jobs.push({f:d.sign,k:'s',name:'sign',set:x=>{d.sign=x}});
  if(d.music&&typeof d.music!=='string')jobs.push({f:d.music,k:'a',name:'song',set:x=>{d.music=x}});
  try{
    const sb=window.supabase.createClient(NETUS.url,NETUS.key,{auth:{persistSession:false}});let n=0;
    for(const j of jobs){n++;let blob=j.f,ext;
      if(j.k==='a'){sh('เตรียมเพลง','กำลังดึงเสียงจากคลิป',(n-1)/jobs.length);const r=await toAudio(j.f,d.musicStart);blob=r.blob;if(r.cut)d.musicStart=0;
        ext=blob.type==='audio/mp4'?'m4a':((j.f.name.split('.').pop()||'mp4').toLowerCase())}
      else if(j.k==='v'){sh('เตรียมวิดีโอ','กำลังเตรียมวิดีโอ อาจใช้เวลาสักครู่',(n-1)/jobs.length);blob=await shrinkClip(j.f,p=>sh(null,`กำลังเตรียมวิดีโอ ${Math.round(p*100)}%`,null));ext=blob.type==='video/mp4'?'mp4':((j.f.name.split('.').pop()||'mp4').toLowerCase())}
      else if(j.k==='s')ext='png';else if(j.k==='w')ext='wav';
      else{blob=await shrinkImage(j.f);ext=blob.type==='image/jpeg'?'jpg':((j.f.name.split('.').pop()||'jpg').toLowerCase())}
      sh(`ส่งไฟล์ ${n}/${jobs.length}`,'อย่าปิดหน้านี้ระหว่างส่ง',(n-.4)/jobs.length);
      const path=`orders/${id}/${j.name}${WO?'-'+Date.now().toString(36):''}.${ext}`;
      const {error}=await sb.storage.from('media').upload(path,blob,{contentType:blob.type||j.f.type,cacheControl:'31536000',upsert:false});
      if(error)throw new Error(/size|large|exceed/i.test(error.message)?`ไฟล์ ${j.f.name} ใหญ่เกินที่ระบบรับได้`:error.message);
      j.set(path)}
    sh('สร้างออเดอร์','เกือบเสร็จแล้ว',1);
    const data=JSON.parse(JSON.stringify(d,(k,v)=>v instanceof Blob?null:v));
    const {data:no,error}=await (WO?sb.rpc('submit_paid',{p_id:id,p_token:WO.t,p_data:data,p_contact:V('contact').replace(/\D/g,'')}):sb.rpc('submit_order',{p_id:id,p_data:data,p_contact:V('contact').replace(/\D/g,'')}));
    if(error)throw new Error(error.message);
    $('#shE').textContent='ส่งแล้ว';sh('ร้านได้รับแล้ว','เลขออเดอร์ของคุณ',1);$('#shCode').textContent=String(no).toUpperCase();if(WO){$('#shDone .mute').textContent='ร้านจะตรวจงาน แล้วลิงก์จะขึ้นในหน้าออเดอร์ของคุณ';$('#shOk').textContent='กลับไปหน้าออเดอร์';$('#shOk').onclick=()=>{location.href='../order.html?o='+WO.o+'&t='+WO.t}}$('#shDone').hidden=false;
  }catch(e){$('#shE').textContent='ส่งไม่สำเร็จ';sh('ลองอีกครั้งได้','',null);$('#shErrT').textContent=String(e.message||e);$('#shErr').hidden=false}
  finally{sending=false}}
$('#send').addEventListener('click',send);$('#shRetry').addEventListener('click',send);
$('#shClose').addEventListener('click',()=>$('#sheet').classList.remove('on'));$('#shOk').addEventListener('click',()=>$('#sheet').classList.remove('on'));
document.addEventListener('click',e=>{const b=e.target.closest('.seeI');if(!b)return;const V=document.createElement('div');V.className='seeV';V.innerHTML='<img alt="" src="'+b.dataset.src+'"><button type="button">ปิด</button>';document.body.appendChild(V);requestAnimationFrame(()=>V.classList.add('on'));V.addEventListener('click',()=>{V.classList.remove('on');setTimeout(()=>V.remove(),300)})});
