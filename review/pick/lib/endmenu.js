(()=>{
/* ปุ่มตอนจบไม่ให้รก: เหลือปุ่มหลัก 1 ปุ่ม + จุดสามจุด แตะแล้วเมนูที่เหลือค่อยขึ้น
   endMenu(กล่องปุ่ม) ใช้ปุ่มเดิมในกล่อง (ตัวแรก = ปุ่มหลัก) ย้ายที่เหลือเข้าเมนู */
{const st=document.createElement('style');st.textContent=`
.emb{pointer-events:auto;flex:none;width:48px;min-height:46px;padding:0;border-radius:99px;display:grid;place-items:center;border:1px solid var(--eml);background:var(--emg);color:var(--emi);touch-action:manipulation}
.emb svg{width:22px;height:22px;fill:currentColor;transition:transform .35s cubic-bezier(.22,1,.36,1)}.emb[aria-expanded=true] svg{transform:rotate(90deg)}
.emp{position:absolute;z-index:3;left:50%;bottom:calc(100% + 10px);width:236px;margin-left:-118px;padding:5px 0;border-radius:20px;background:var(--emg);border:1px solid var(--eml);box-shadow:0 22px 44px -20px rgba(0,0,0,.6);visibility:hidden;opacity:0;transform:translateY(10px) scale(.97);transform-origin:50% 100%;transition:opacity .22s,transform .32s cubic-bezier(.22,1,.36,1),visibility 0s .3s;pointer-events:none!important}
.emp.on{visibility:visible;opacity:1;transform:none;pointer-events:auto!important;transition-delay:0s}
.emp>*{all:unset;box-sizing:border-box;display:block!important;width:100%;min-height:48px;padding:0 20px!important;font:500 16px/48px var(--th,var(--sa,system-ui))!important;color:var(--emi)!important;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.emp>[hidden]{display:none!important}.emp>*+*{border-top:1px solid var(--eml)}.emp>*:active{opacity:.55}.emp>*:focus-visible{outline:2px solid currentColor;outline-offset:-5px;border-radius:14px}
@media (prefers-reduced-motion:reduce){.emp,.emb svg{transition:none}}`;document.head.append(st)}
const endMenu=box=>{const A=[...box.children].filter(e=>!e.hidden);if(A.length<3||box.querySelector('.emp'))return;const rest=A.slice(1),c=getComputedStyle(rest[0]),col=(c.backgroundColor.match(/[\d.]+/g)||[30,30,40]).slice(0,3).join(',');
if(getComputedStyle(box).position==='static')box.style.position='relative';box.style.setProperty('--emg',`rgba(${col},.97)`);box.style.setProperty('--emi',c.color);box.style.setProperty('--eml',c.borderTopColor);
const b=document.createElement('button'),p=document.createElement('div');b.type='button';b.className='emb';b.setAttribute('aria-label','เมนูเพิ่มเติม');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';p.className='emp';rest.forEach(e=>e.className='');p.append(...rest);box.append(b,p);
const set=v=>{p.classList.toggle('on',v);b.setAttribute('aria-expanded',v)};set(false);b.addEventListener('click',()=>set(!p.classList.contains('on')));p.addEventListener('click',()=>set(false));
const out=e=>{if(!box.contains(p)||!p.isConnected){removeEventListener('pointerdown',out,true);removeEventListener('keydown',key);return}if(!p.contains(e.target)&&!b.contains(e.target))set(false)},key=e=>{if(e.key==='Escape')set(false)};addEventListener('pointerdown',out,true);addEventListener('keydown',key)};
window.endMenu=endMenu;
})();
