# ใส่เพลงที่บังเลือก (27 ธ.ค.) ลงเทมเพลต: python3 pick.py <โฟลเดอร์เว็บ>
import sys,re,shutil,os
R=sys.argv[1].rstrip('/')+'/';A='/home/user/netus/review/songs/audio/'
P=dict(gacha='b',ocean='a',plush='c',wish='a',scent='c',keepsake='a',papercut='a',seed='c',fireworks='c',crumple='c',passport='a',degree='a',cozy='c',lantern='c',momtin='c')
OLD=dict(plush='plush-song',papercut='papercut-song',seed='seed-song',cozy='cozy-night',momtin='mom-song')
C='/* หน้าตัวอย่าง: เพลงแต่งเองที่บังเลือก 27 ธ.ค. (ไม่ใช้เพลงที่แนบมากับออเดอร์ตัวอย่าง) */'
def sub(s,a,b):
  assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
os.makedirs(R+'media',exist_ok=True)
for t,v in P.items():
  shutil.copy(A+t+'-'+v+'.mp3',R+'media/s-'+t+'.mp3')
  p=R+t+'/index.html';s=open(p).read()
  s=sub(s,'../media/'+OLD.get(t,'song')+'.mp3','../media/s-'+t+'.mp3')
  if t in('plush','papercut','seed'):s=sub(s,'lib/hand.js?v=7','lib/hand.js?v=8')
  elif t=='cozy':
    s=sub(s,'getOrder(SAMPLE_CODE).then(applyDraft).catch(()=>{})',"getOrder(SAMPLE_CODE).then(applyDraft).catch(()=>{}).then(()=>{DATA.music='';DATA.musicStart=0})"+C)
  else:
    i=s.index("const SAMPLE_CODE=");i=s.index('SAMPLE_CODE)' if t!='gacha' else 'p_code:SAMPLE_CODE',i);j=s.index('\n',i)
    assert s[:j].endswith('catch(e){}}'),(t,s[j-40:j])
    s=s[:j-1]+'DATA.music=null;DATA.musicStart=0}'+C+s[j:]
  open(p,'w').write(s)
p=R+'lib/hand.js';s=open(p).read();s=sub(s,"try{apply(await getO(cfg.code))}catch(e){}","try{apply(await getO(cfg.code))}catch(e){}D.music=null;D.musicStart=0;"+C);open(p,'w').write(s)
p=R+'momtin/form.html';s=open(p).read();s=sub(s,'เว็บมีเพลงเปียโนซึ้งๆ ให้แล้ว','เว็บมีเพลงกล่อมนุ่มๆ ให้แล้ว');open(p,'w').write(s)
