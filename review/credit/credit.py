# ใส่เครดิตเพลงใต้แถวชิป เหนือราคา: python3 credit.py <โฟลเดอร์เว็บจริง>  (รันซ้ำได้)
import sys,re,html
S={
'gacha':('อาการรัก','ญาญ่า อุรัสยา'),
'ocean':('Star','Colde'),
'plush':('กลิ่นดอกไม้','Newery'),
'wish':("Ain't Nobody Else Like You",'nuhm & ataraxia'),
'scent':('รอจะบอกคำนั้น','Karn The Parkinson'),
'keepsake':('ก่อน','Moderndog'),
'papercut':('Sunset In Pattaya','YOUNGOHM'),
'seed':('คงจะดีนะ','Pijika'),
'fireworks':('A Rocket to the Moon','GAVIN:D'),
'crumple':('ข้างกัน (City) feat. ออม TELEx TELEXs','Three Man Down'),
'passport':('เมื่อไหร่จะได้พบเธอ','Tae Purit Bhirombhakdi'),
'degree':('ยินดี','sarah salola'),
'cozy':('ดาวหางฮัลเลย์','fellow fellow'),
'lantern':('เรา','COCKTAIL'),
'momtin':('ขอบคุณ','แว่นใหญ่'),
}

p=sys.argv[1]+'/shop/index.html';t=open(p,encoding='utf8').read()
t=re.sub(r' *<p class="mcr">.*?</p>\n','',t)
if '.mcr{' not in t:
    a='.chips{display:flex;';assert t.count(a)==1
    t=t.replace(a,'.pane p.mcr{display:flex;gap:7px;align-items:flex-start;margin:14px 0 0;max-width:none;font:400 13px/1.55 var(--sa);color:var(--mute)}.mcr svg{flex:none;width:15px;height:15px;margin-top:3px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.mcr b{color:var(--ink);font-weight:500}\n'+a)
I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>'
for k,(s,a) in S.items():
    m=f'        <div class="pkg" data-tpl="{k}">';assert t.count(m)==1,k
    t=t.replace(m,f'        <p class="mcr">{I}<span>เพลงในตัวอย่าง: <b>{html.escape(s,quote=False)}</b> – {html.escape(a,quote=False)}</span></p>\n'+m)
open(p,'w',encoding='utf8').write(t);print('ok',len(S))
