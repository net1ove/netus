import shutil,os,re,subprocess
L='/tmp/claude-0/s/508558513708/scratchpad/livewt/';W='/home/user/netus/';O=W+'review/music/'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'lib');os.makedirs(O+'media')
T={'gacha':'song','ocean':'dream','crumple':'mom-song','fireworks':'shadow-song','plush':'plush-song'}
shutil.copy(L+'config.js',O)
for f in os.listdir(L+'lib'):
  if f not in('mp','ceramic.js','qrcode.js'):shutil.copy(L+'lib/'+f,O+'lib/')
shutil.copy('/tmp/claude-0/s/508558513708/scratchpad/mus/song.js',O+'lib/song.js')
def sub(s,a,b,n=1,k=None):
  assert s.count(a)==n,(k,s.count(a),a);return s.replace(a,b)
PUB="const pub=p=>";PN=PUB+"/^shop:/.test(p)?'../media/'+String(p).slice(5).replace(/[^a-z-]/g,'')+'.mp3':"
DEMO="  if(window.DEMO){toast('ตัวอย่างผ่านแล้ว ของจริงจะส่งให้ร้านตรงนี้');return}\n"
def form(s,k):
  s=sub(s,"music:files.music||null","music:window.SONG?SONG.value(files.music):files.music||null",k=k)
  s=re.sub(r"musicStart:(F\.nomusic\?0:)?secs\(V\('trackAt'\)\)",lambda m:"musicStart:"+(m.group(1) or '')+"(window.SONG?SONG.start(secs(V('trackAt'))):secs(V('trackAt'))),musicOk:window.SONG?SONG.rights():null",s,1)
  assert 'musicOk' in s,k
  s=sub(s,"  if(miss.length){toast('ยังไม่ได้กรอก: '","  if(window.SONG){const e=SONG.check(files.music);if(e)miss.push(e)}\n  if(miss.length){toast('ยังไม่ได้กรอก: '",k=k)
  i=s.index("  if(miss.length){toast('ยังไม่ได้กรอก: '");j=s.index('\n',i)+1;s=s[:j]+DEMO+s[j:]
  s=re.sub(r"if\(d\.music\)jobs\.push","if(d.music&&typeof d.music!=='string')jobs.push",s);assert "typeof d.music!=='string')jobs" in s or 'jobs' not in s,k
  s=s.replace("save();toast('ล้างแล้ว')","window.SONG&&SONG.reset();save();toast('ล้างแล้ว')").replace("}catch(e){}toast('ล้างแล้ว')","}catch(e){}window.SONG&&SONG.reset();toast('ล้างแล้ว')");assert 'SONG.reset()' in s,k
  return s
for t,song in T.items():
  shutil.copytree(L+t,O+t)
  p=O+t+'/form.html';s=open(p).read()
  if t!='plush':s=form(s,t)
  s=sub(s,'</body>','<script>window.DEMO=1</script>\n<script src="../lib/song.js" data-song="%s"></script>\n</body>'%song,k=t);open(p,'w').write(s)
  p=O+t+'/index.html';s=open(p).read()
  if t!='plush':
    s=sub(s,PUB,PN,k=t);ov="DATA.music='shop:%s';DATA.musicStart=0;"%song
    a={'gacha':"if(Array.isArray(j)&&j[0])applyDraft(j[0].data)}catch(e){}}",'ocean':"const d=await getOrder(SAMPLE_CODE);if(d)applyDraft(d)}catch(e){}}",'crumple':"const d=await getOrder(SAMPLE_CODE);if(d)applyDraft(d)}catch(e){}}",'fireworks':"try{applyDraft(await getOrder(SAMPLE_CODE))}catch(e){}}"}[t]
    s=sub(s,a,a[:-1]+ov+'}',k=t)
  else:s=sub(s,"code:'4a06c06dcea9052a'","code:'4a06c06dcea9052a',shopSong:'%s'"%song,k=t)
  open(p,'w').write(s)
p=O+'lib/hand.js';s=open(p).read();s=sub(s,PUB,PN);s=sub(s,"try{apply(await getO(cfg.code))}catch(e){}","try{apply(await getO(cfg.code))}catch(e){}if(cfg.shopSong){D.music='shop:'+cfg.shopSong;D.musicStart=0}");open(p,'w').write(s)
p=O+'lib/handform.js';s=form(open(p).read(),'handform');open(p,'w').write(s)
need=set(re.findall(r'\.\./media/([\w.-]+)',''.join(open(os.path.join(r,f)).read() for r,_,fs in os.walk(O) for f in fs if f.endswith(('.html','.js')))))|{x+'.mp3' for x in('song','plush-song','seed-song','papercut-song','dream','shadow-song','mom-song','cozy-night')}
for m in sorted(need):
  b=next((d+'media/'+m for d in(L,W) if os.path.exists(d+'media/'+m)),None)
  if b:shutil.copy(b,O+'media/')
  elif m=='shadow-song.mp3':
    c=subprocess.check_output(['git','-C',W,'log','--all','--diff-filter=A','--format=%h','--','media/'+m],text=True).split()[0];open(O+'media/'+m,'wb').write(subprocess.check_output(['git','-C',W,'show',c+':media/'+m]))
  else:print('missing',m)
S='/tmp/claude-0/s/508558513708/scratchpad/mus/';css=open(S+'base.css').read().strip()
F='''<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">'''
L8=re.search(r'const LIST=(\[\[.*?\]\]);',open(S+'song.js').read()).group(1)
for n in('terms.html','index.html'):open(O+n,'w').write(open(S+n).read().replace('@@F@@',F).replace('@@CSS@@',css).replace('@@LIST@@',L8).replace('@@HOME@@','index.html'))
for t in T:
  p=O+t+'/form.html';s=open(p).read()
  if t!='plush':s=re.sub(r'<section class="sec">(?=(?:(?!</section>).)*id="mfile")','<section class="sec" id="music">',s,count=1,flags=re.S) if False else s
  open(p,'w').write(s)
