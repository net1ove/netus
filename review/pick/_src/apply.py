# ใส่ธีมคริสต์มาส + เพลง 2 แบบ ในฟอร์มทุกเทมเพลต: python3 apply.py <โฟลเดอร์เว็บ> <ที่อยู่ snow.js ต้นฉบับ>  (รันหลัง pick.py)
import sys,re,shutil,json,os
R=sys.argv[1].rstrip('/')+'/';H=os.path.dirname(os.path.abspath(__file__))+'/'
L=open('/home/user/netus/review/songs/list.js').read();S={x['id']:x for x in json.loads(L[L.index('['):L.rindex(']')+1])}
P=dict(gacha='b',ocean='a',plush='c',wish='a',scent='c',keepsake='a',papercut='a',seed='c',fireworks='c',crumple='c',passport='a',degree='a',cozy='c',lantern='c',momtin='c')
W=dict(gacha='ตอนหยอดเหรียญ',ocean='หลังใส่รหัสถูก',plush='ตอนแตะกล่อง',wish='ตอนแตะประตูร้าน',scent='ตอนเริ่มแกะโบว์',keepsake='หลังใส่รหัสถูก',papercut='ตอนแตะครั้งแรก',seed='ตอนแตะครั้งแรก',fireworks='ตอนสแกนนิ้ว',crumple='ตอนแตะก้อนกระดาษ',passport='ตอนกดกริ่งหน้าบ้าน',degree='ตอนแตะม้วนปริญญาบัตร',cozy='ตอนจุดเตาผิงติด',lantern='ตอนแตะโคม',momtin='ตอนแตะกล่องคุกกี้')
def sub(s,a,b,k=''):
  assert s.count(a)==1,(k,s.count(a),a);return s.replace(a,b)
def logic(s,k):
  s=sub(s,'music:files.music||null','music:window.XSONG?XSONG.file(files.music):files.music||null',k)
  s=sub(s,"if(miss.length){toast('ยังไม่ได้กรอก: '","if(window.XSONG&&XSONG.miss(files.music))miss.push(XSONG.miss(files.music));if(miss.length){toast('ยังไม่ได้กรอก: '",k)
  return sub(s,"toast('ล้างแล้ว')","window.XSONG&&XSONG.reset();toast('ล้างแล้ว')",k)
for t,v in P.items():
  p=R+t+'/form.html';s=open(p).read();x=S[t]['s']['abc'.index(v)];h3=t in('plush','papercut','seed')
  s=sub(s,'<html lang="th">','<html lang="th" class="xf">',t)
  s=re.sub(r'(<meta name="theme-color" content=")[^"]*','\\1#f3f4f5',s)
  s=sub(s,'</head>','<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media=\'all\'">\n<link rel="stylesheet" href="../lib/formx.css?v=1">\n</head>',t)
  s=sub(s,'</body>','<script src="../lib/formx.js?v=1" data-song="s-%s" data-name="%s" data-when="%s"></script>\n</body>'%(t,x[0],W[t]),t)
  if h3:s=sub(s,'handform.js?v=3','handform.js?v=4',t)
  else:s=logic(s,t)
  open(p,'w').write(s)
p=R+'lib/handform.js';s=logic(open(p).read(),'hf');open(p,'w').write(s)
shutil.copy(H+'formx.css',R+'lib/');shutil.copy(H+'formx.js',R+'lib/')
os.makedirs(R+'shop',exist_ok=True)
s=open(sys.argv[2]).read()
if 'SNOWCFG' not in s:
  s=sub(s,"const T = [[","const CFG = window.SNOWCFG || {}; /* ฟอร์มตั้งเองได้: T ของที่หิมะเกาะ · n จำนวนเกล็ด */\n  const T = CFG.T || [[")
  s=sub(s,"const n = Math.round(clamp(W * H / 6800, 34, 120));","const n = CFG.n ? CFG.n() : Math.round(clamp(W * H / 6800, 34, 120));")
  s=sub(s,"if (document.hidden) { last = t; return }","if (document.hidden || SNOW.off) { last = t; return }")
open(R+'shop/snow.js','w').write(s)
