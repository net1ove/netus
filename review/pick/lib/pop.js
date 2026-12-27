/* รูปเด้งออกมา + เอฟเฟกต์เบาๆ ใช้ร่วมกันทุกเทมเพลต: popPhoto(veil, 'petal'|'button'|'spark', เสียง) */
(()=>{
const H='M12 21C4 15 1 11 1 7a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 23 7c0 4-3 8-11 14z';
const btn=c=>`<circle cx="12" cy="12" r="10" fill="${c}"/><circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/><g fill="#fffaf0"><circle cx="9.500" cy="12" r="1.600"/><circle cx="14.500" cy="12" r="1.600"/></g>`;
const star=c=>`<path fill="${c}" d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z"/>`;
const pet=c=>`<path fill="${c}" d="M12 2c8 5 9 13 0 20C3 15 4 7 12 2z"/>`;
const T={
  petal:{ring:'#e9a3ab',it:[pet('#e9a3ab'),pet('#f6c3c0'),`<path fill="#d9737f" d="${H}"/>`]},
  button:{ring:'#c2524a',it:[btn('#c2524a'),btn('#6f8cb3'),btn('#e3b34c'),`<path fill="#b23a35" d="${H}"/>`]},
  spark:{ring:'#ffd58a',it:[star('#ffd98f'),star('#fff3cf'),star('#ffb45c')]}
};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
window.popPhoto=async(veil,kind,sound)=>{
  const card=veil.querySelector('.card'),img=veil.querySelector('img'),ph=veil.querySelector('.ph')||img;
  if(still||!img||!card.animate)return;
  const id=veil._pop=(veil._pop||0)+1;
  /* หยุดแอนิเมชันเดิมของการ์ดก่อน (ไม่งั้นพอเด้งจบ การ์ดกระโดดไปอยู่กลางทางของแอนิเมชันเดิม) แล้วเด้งทั้งใบพร้อมรูป */
  card.style.transition='none';card.style.transformOrigin='50% 50%';const cs=getComputedStyle(card),base=cs.transform==='none'?'':cs.transform;void card.offsetWidth;
  const hide=card.animate([{opacity:0},{opacity:0}],{duration:5000});card.style.transition='';
  /* รอรูปโหลดก่อนค่อยเด้ง (เน็ตช้ารอไม่เกิน 1.2 วิ) */
  await Promise.all([wait(120),Promise.race([img.decode?img.decode().catch(()=>{}):0,wait(1200)])]);
  if(id!==veil._pop||!veil.classList.contains('on')){hide.cancel();return}
  if(sound)sound();
  const kf=(m,o,at)=>({transform:(m+' '+base).trim(),opacity:o,...(at==null?{}:{offset:at})});
  card.animate([kf('translateY(26px) scale(.82)',0),kf('translateY(8px) scale(.94)',1,.3),kf('translateY(-3px) scale(1.025)',1,.62),kf('translateY(1px) scale(.996)',1,.82),kf('translateY(0px) scale(1)',1)],{duration:620,easing:'ease-out'});
  hide.cancel();
  /* ตำแหน่งตาม layout ไม่ใช่ตามภาพที่กำลังขยับ */
  const t=T[kind],w=ph.offsetWidth,h=ph.offsetHeight,inCard=ph.offsetParent===card;
  const cx=ph.offsetLeft+(inCard?card.offsetLeft:0)+w/2,cy=ph.offsetTop+(inCard?card.offsetTop:0)+h/2;
  const add=(css,html,kf,o)=>{const e=document.createElement('div');e.className='popfx';e.style.cssText='position:absolute;pointer-events:none;'+css;e.innerHTML=html;veil.append(e);e.animate(kf,{fill:'both',...o}).finished.catch(()=>{}).then(()=>e.remove())};
  add(`left:${cx-w/2}px;top:${cy-h/2}px;width:${w}px;height:${h}px;border-radius:22px;border:4px solid ${t.ring};box-sizing:border-box`,'',[{transform:'scale(.7)',opacity:0},{opacity:.9,offset:.25},{transform:'scale(1.32)',opacity:0}],{duration:720,delay:120,easing:'ease-out'});
  const n=16;
  for(let i=0;i<n;i++){
    const g=(i+Math.random()*.7)/n*6.283,s=13+Math.random()*13,x=Math.cos(g),y=Math.sin(g),q=Math.min(w/2/Math.max(.01,Math.abs(x)),h/2/Math.max(.01,Math.abs(y)))*.9,d=q+30+Math.random()*50,r=Math.random()*360;
    add(`left:${cx-s/2}px;top:${cy-s/2}px;width:${s}px;height:${s}px`,`<svg viewBox="0 0 24 24" style="display:block;width:100%;height:100%">${t.it[i%t.it.length]}</svg>`,
      [{transform:`translate(${x*q*.6}px,${y*q*.6}px) scale(.2) rotate(${r}deg)`,opacity:0},{opacity:1,offset:.15},{transform:`translate(${x*d}px,${y*d}px) scale(1) rotate(${r+90}deg)`,opacity:1,offset:.55},{transform:`translate(${x*d*1.06}px,${y*d+46}px) scale(.6) rotate(${r+190}deg)`,opacity:0}],
      {duration:1150+Math.random()*350,delay:150,easing:'cubic-bezier(.2,.8,.4,1)'});
  }
};
})();
