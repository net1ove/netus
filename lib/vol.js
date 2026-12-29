/* คุมความดังเพลงให้ได้ผลจริงทุกเครื่อง (สั่งลดเสียงเพลงครึ่งหนึ่ง 25 ธ.ค. 2026)
   iPhone/iPad ไม่ยอมให้เว็บตั้ง audio.volume (ตั้งแล้วยังดัง 100%) → ให้เพลงผ่าน WebAudio gain แทน
   เทมเพลตยังเขียน aud.volume=.8 ได้เหมือนเดิม ไฟล์นี้คูณ MUSIC_LEVEL ให้เอง · ปรับดัง/เบาทุกแบบ = แก้เลขเดียวตรงนี้ */
(()=>{const MUSIC_LEVEL=.5,P=HTMLMediaElement.prototype,VD=Object.getOwnPropertyDescriptor(P,'volume'),MD=Object.getOwnPropertyDescriptor(P,'muted');
const fixed=(()=>{try{const a=document.createElement('audio');a.volume=.5;return Math.abs(a.volume-.5)>.01||/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1}catch(e){return false}})();
const ses=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
window.softAud=a=>{if(!a||a._soft)return;a._soft=1;let v=1,ctx=null,g=null;
const put=()=>{if(g){VD.set.call(a,1);g.gain.setTargetAtTime(MD.get.call(a)?0:v*MUSIC_LEVEL,ctx.currentTime,.012)}else VD.set.call(a,v*MUSIC_LEVEL)};
Object.defineProperty(a,'volume',{configurable:true,get:()=>v,set:x=>{v=Math.max(0,Math.min(1,+x||0));put()}});
Object.defineProperty(a,'muted',{configurable:true,get:()=>MD.get.call(a),set:x=>{MD.set.call(a,x);put()}});
put();if(!fixed)return;
a.crossOrigin='anonymous';/* ไฟล์เพลงลูกค้าอยู่คนละโดเมน ต้องขอแบบนี้ถึงผ่าน WebAudio ได้ */
/* ต่อสายเมื่อระบบเสียงตื่นแล้วเท่านั้น ไม่งั้นเพลงจะเงียบ */
const link=()=>{if(g||!ctx||ctx.state!=='running')return;try{const s=ctx.createMediaElementSource(a);g=ctx.createGain();g.gain.value=MD.get.call(a)?0:v*MUSIC_LEVEL;s.connect(g);g.connect(ctx.destination);a._g=g;put()}catch(e){g=null}};
const wake=()=>{try{if(!ctx){ses('playback');ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.addEventListener('statechange',()=>{if(ctx.state==='running')link();else if(!document.hidden)ctx.resume().catch(()=>{})})}if(ctx.state!=='running')ctx.resume().then(link).catch(()=>{});else link()}catch(e){}};
['pointerdown','pointerup','touchend','click','keydown'].forEach(k=>addEventListener(k,wake,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ctx)wake()})};
/* ไมค์ (เป่าเทียน/เป่าโคม/อัดเสียง) ใช้ไม่ได้ตอนตั้งโหมดเล่นอย่างเดียว → สลับโหมดระหว่างใช้ไมค์ */
if(fixed&&navigator.audioSession&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){const m=navigator.mediaDevices,o=m.getUserMedia.bind(m);let use=0;const free=()=>{if(--use<=0){use=0;ses('playback')}};m.getUserMedia=async c=>{use++;ses('play-and-record');try{const s=await o(c);const T=setInterval(()=>{if(s.getTracks().every(t=>t.readyState==='ended')){clearInterval(T);free()}},400);return s}catch(e){free();throw e}}}
softAud(document.getElementById('aud'))})();
