from eng import *
def low(pc,lo=36):return lo+(pc-lo)%12
# ---------- ส่วนประกอบดนตรี: แต่ละตัวรับ (เพลง,ช่องเสียง,คอร์ด,ความดัง) ----------
def bass(s,c,pr,v=78,pat='long',lo=28):
    lo=lo-(s.key if s.key>5 else 0)*0
    for t,d,h in pr:
        r=low(h['bass'],lo+ (0 if h['bass']+0>=0 else 0));r=r if r+s.key>=28 else r+12
        f=r+7
        if pat=='long':s.add(c,t,d*.95,r,v)
        elif pat=='pop':
            k=0
            while k<d-.01:
                s.add(c,t+k,.9 if k+1.5<=d else min(1,d-k)*.9,r,v)
                if k+1.5<d:s.add(c,t+k+1.5,.45,r if s.rng.random()<.6 else f,v-10)
                k+=2
        elif pat=='eight':
            k=0
            while k<d-.01:s.add(c,t+k,.42,r+(12 if int(k*2)%4==3 else 0),v-(0 if k%1==0 else 9));k+=.5
        elif pat=='walk':
            seq=[r]+[low(x,r) for x in h['pcs'][1:3]]+[f]
            for k in range(int(d)):
                p=seq[k%len(seq)]
                if k==int(d)-1:
                    n=at(pr,t+d+.01) if t+d<pr[-1][0]+pr[-1][1] else h
                    p=low(n['bass'],lo);p=(p if p+s.key>=28 else p+12)+s.rng.choice([-1,1,2])
                s.add(c,t+k,.9,p,v-(0 if k%2==0 else 6))
        elif pat=='lofi':
            s.add(c,t,min(1.4,d*.9),r,v)
            if d>=2:s.add(c,t+1.5,.45,r,v-14)
            if d>=4:s.add(c,t+2.5,1.2,f if s.rng.random()<.5 else r,v-6)
        elif pat=='bossa':
            k=0
            while k<d-.01:s.add(c,t+k,1.3,r,v);s.add(c,t+k+1.5,.45,f if k%4==0 else r,v-12);k+=2
def arp(s,c,pr,v=62,step=.5,shape='up',lo=48,hi=76,ped=True,root=True):
    pv=None
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo+7,hi);pv=vv
        r=low(h['bass'],lo-12);r=r if r+s.key>=33 else r+12
        seq={'up':[r,r+7]+vv,'wave':[r]+vv+vv[-2:0:-1],'alb':[vv[0],vv[2%len(vv)],vv[1],vv[2%len(vv)]],'roll':[r,vv[0],vv[1],vv[2%len(vv)],vv[-1],vv[2%len(vv)],vv[1],vv[0]],'harp':[r,r+7,r+12]+vv+[x+12 for x in vv]}[shape]
        n=int(round(d/step))
        if ped:s.ped+=[(c,t+.02,1),(c,t+d-.03,0)]
        for k in range(n):s.add(c,t+k*step,step*1.6,seq[k%len(seq)],v-(0 if k==0 else 8)+(3 if k%4==0 else 0))
def pads(s,c,pr,v=52,lo=55,hi=76,nv=4):
    pv=None
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo,hi,nv);pv=vv
        for p in vv:s.add(c,t,d*1.02,p,v)
def comp(s,c,pr,v=62,rh=((0,1.4),(1.5,.4),(2.5,1.2)),lo=52,hi=74,roll=.0,nv=4,ped=False):
    pv=None;bpb=s.bpb
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo,hi,nv);pv=vv
        if ped:s.ped+=[(c,t+.02,1),(c,t+d-.03,0)]
        for a,l in rh:
            if a>=d-.01:continue
            sh=s.rng.gauss(0,3)
            for i,p in enumerate(vv):s.add(c,t+a+i*roll,min(l,d-a),p,v+sh-(0 if a==0 else 6))
def strum(s,c,pr,v=66,lo=55,hi=76,pat=((0,'d'),(1,'d'),(1.5,'u'),(2.5,'u'),(3,'d'),(3.5,'u'))):
    pv=None
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo,hi,4);pv=vv
        if len(vv)<4:vv=vv+[vv[0]+12]
        off=t%s.bpb
        for a,w in pat:
            if not(off<=a<off+d-.01):continue
            q=vv if w=='d' else vv[::-1][:3]
            for i,p in enumerate(q):s.add(c,t+a-off+i*.022,.55 if w=='u' else .85,p,v-(9 if w=='u' else 0)-(i*2))
def pick(s,c,pr,v=66,lo=50,hi=72,ped=False):
    pv=None
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo+4,hi,4);pv=vv;vv=vv if len(vv)>3 else vv+[vv[0]+12]
        r=low(h['bass'],40);r=r if r+s.key>=40 else r+12
        if s.bpb==4:seq=[(0,r),(.5,vv[1]),(1,vv[2]),(1.5,vv[3]),(2,r+7 if d>2 else r),(2.5,vv[2]),(3,vv[3]),(3.5,vv[1])]
        else:seq=[(0,r),(.5,vv[1]),(1,vv[2]),(1.5,vv[3]),(2,vv[2]),(2.5,vv[1])]
        for a,p in seq:
            if a<d-.01:s.add(c,t+a,min(1.8,d-a+.2),p,v+(6 if a==0 else 0)-(5 if a%1 else 0))
def waltz(s,c,pr,v=60,lo=55,hi=76,b=True):
    pv=None
    for t,d,h in pr:
        vv=voicing(h['pcs'],pv,lo,hi,3);pv=vv;r=low(h['bass'],36);r=r if r+s.key>=33 else r+12
        for k in range(int(d)):
            if int(t+k)%3==0:
                if b:s.add(c,t+k,1.1,r,v+8)
            else:
                for p in vv:s.add(c,t+k,.6,p,v-6)
def lead(s,c,mel,v=88,T=0,oct=0,leg=.96,harm=None,pr=None,arc=1):
    if not mel:return
    pk=max(p for _,_,p in mel)
    for t,d,p in mel:
        while p+oct+s.key>103:p-=12
        s.add(c,T+t,d*leg,p+oct,v+(-(pk-p)*.9 if arc else 0)+(4 if t%s.bpb==0 else 0))
        if harm is not None and d>=.5:
            hc=at(pr,T+t+.01)['pcs'];q=p-3
            while q%12 not in hc:q-=1
            if p-q<=9:s.add(harm,T+t,d*leg,q+oct,v-20)
KIT={'k':36,'s':38,'r':37,'h':42,'o':46,'c':39,'t':54,'m':82,'j':83,'x':49,'d':51,'b':38,'T':41,'M':45}
def drum(s,T,bars,rows,v=80):
    """rows: {'k':'x...x...', ...} 16 ช่อง/ห้อง (3/4 = 12 ช่อง)"""
    for b in range(bars):
        for k,row in rows.items():
            row=row if isinstance(row,str) else row[b%len(row)]
            for i,x in enumerate(row):
                if x=='.':continue
                f={'x':1,'o':.72,'-':.5}[x]
                s.add(9,T+b*s.bpb+i*.25,.2,KIT[k],v*f)
def fill(s,T,v=70):
    for i,k in enumerate(['s','s','M','T']):s.add(9,T+s.bpb-1+i*.25,.2,KIT[k],v+i*5)
def swell(s,c,T0,T1,a,b):
    pass
# ---------- โครงเพลง ----------
def structure(sp,sec=66):
    bar=sp['bpb']*60/sp['bpm'];need=sec/bar
    if need<21:return ['i2','A','B','o2']
    if need<29:return ['i2','A','B','a','o2']
    if need<37:return ['i4','A','A2','B','A3','o2']
    return ['i4','A','A2','B','A3','B2','o4'] if need>43 else ['i4','A','A2','B','A3','o4']
def build(sp):
    bpb=sp.get('bpb',4);sp['bpb']=bpb;s=Song(sp['key'],sp['bpm'],bpb,sp['seed']);s.sw=sp.get('sw',0)
    st=structure(sp,sp.get('sec',66));rng=random.Random(sp['seed']*7+1)
    A=prog(sp['A'],bpb);B=prog(sp['B'],bpb)
    mc=lambda h:h
    ma=melody(rng,A,8,bpb,sp.get('dens','slow'),sp.get('lo',60),sp.get('cen',4))
    mb=melody(rng,B,8,bpb,sp.get('densB','busy' if sp.get('dens','slow')=='slow' else 'slow'),sp.get('lo',60),sp.get('cen',4)+3,final=st[-2] in('B','B2'))
    T=0;secs=[]
    for x in st:
        n=int(x[1]) if x[0] in'io' else(4 if x=='a' else 8)
        if x[0]=='i':base,m=[e for e in A if e[0]<n*bpb],None
        elif x[0]=='A':base,m=A,ma
        elif x=='a':base=[(t-4*bpb,d,c) for t,d,c in A if t>=4*bpb];m=[(t-4*bpb,d,p) for t,d,p in ma if t>=4*bpb]
        elif x[0]=='B':base,m=B,mb
        else:
            base=prog(sp.get('out','F|C' if n==2 else 'F|C/E|Dm7 G|C'),bpb);hb=bpb/2 if bpb==4 else 2;u=0 if sum(p for _,_,p in (ma+mb))/len(ma+mb)<71 else 12
            m=[(0,hb,69+u),(hb,bpb-hb,67+u),(bpb,bpb,64+u)] if n==2 else [(0,hb,69+u),(hb,bpb-hb,67+u),(bpb,bpb,64+u),(2*bpb,hb,65+u),(2*bpb+hb,bpb-hb,62+u),(3*bpb,bpb,60+u)]
        secs.append(dict(k=x,T=T,bars=n,pr=[(T+t,d,c) for t,d,c in base],mel=m));T+=n*bpb
    s.total=T;sp['style'](s,secs,sp);return s,T
def mix(s,T,sp,out):
    name=os.path.basename(out);end=T+3*s.bpm/60
    chs=sorted(s.prg);dry=[c for c in chs if c in s.dry];wet=[c for c in chs if c not in s.dry]
    LC=0 if sp['style'].__name__ in('box','toy') else 1;wet.remove(LC);G={}
    gs=[(t,g) for t,g in(('w',wet),('l',[LC]),('d',dry)) if g and any(z[0] in g for z in s.n)]
    seg=end+6;keep=(s.n,s.ped);N=[];Pd=[]          # ต่อทุกกลุ่มเสียงเป็นไฟล์เดียว จะได้โหลดชุดเสียงครั้งเดียว
    for q,(t,g) in enumerate(gs):N+=[(c,a+q*seg,d,p,v) for c,a,d,p,v in s.n if c in g];Pd+=[(c,a+q*seg,o) for c,a,o in s.ped if c in g]
    s.n,s.ped=N,Pd;s.write(f'out/{name}.mid',chs,seg*len(gs));s.n,s.ped=keep
    Z=render(f'out/{name}.mid',f'out/{name}.tmp.wav');os.remove(f'out/{name}.mid');sl=int(seg*bpm2tempo(s.bpm)/1e6*SR)
    for q,(t,g) in enumerate(gs):G[t]=Z[q*sl:(q+1)*sl]
    def act(x,lo,hi):   # ความดังเฉพาะช่วงที่มีเสียง
        y=bp(x,lo,hi).mean(1);k=len(y)//4410;f=np.sqrt((y[:k*4410].reshape(k,4410)**2).mean(1));return np.sqrt((f[f>f.max()*.06]**2).mean())
    w=act(G['w'],250,4500);G['l']*=min(4,max(.2,w*10**(sp.get('ldb',2.5)/20)/act(G['l'],250,9000)))
    if 'd' in G:G['d']*=min(3,max(.2,act(G['w'],40,9000)*10**(sp.get('ddb',-1)/20)/act(G['d'],40,9000)))
    X=None
    for tag,x in G.items():
        x=bp(x,28 if tag=='d' else 60);wt=sp.get('wet',.30)
        x=verb(x,.5,.05,sp['seed']) if tag=='d' else verb(x,sp.get('rev',1.8),wt if tag=='w' else wt*.85,sp['seed'],sp.get('rhi',6500))
        if X is None:X=x
        else:
            n=max(len(X),len(x));X=np.pad(X,((0,n-len(X)),(0,0)))+np.pad(x,((0,n-len(x)),(0,0)))
    n=int((T*60/s.bpm+3.2)*SR);X=X[:n] if len(X)>=n else np.pad(X,((0,n-len(X)),(0,0)))
    pk=np.sqrt((X**2).mean())+1e-9;X=X*(.13/pk);r=np.random.default_rng(sp['seed'])
    fx=sp.get('fx','')
    if 'tape' in fx:   # เทป: ตัดแหลม + เสียงแกว่งนิดๆ
        X=bp(X,50,4800,1);t=np.arange(n)/SR;w=(np.sin(2*np.pi*.55*t)*.0011+np.sin(2*np.pi*4.7*t)*.00006)*SR
        ix=np.clip(np.arange(n)+w,0,n-1);X=np.stack([np.interp(ix,np.arange(n),X[:,i]) for i in(0,1)],1)
    env=np.minimum(1,np.arange(n)/SR/1.5)[:,None]
    if 'vinyl' in fx:
        c=np.zeros(n);k=r.integers(0,n,int(n/SR*9));c[k]=r.uniform(-1,1,len(k))*r.random(len(k))**3
        c=bp(c,900,6000,1);c/=abs(c).max()+1e-9
        X=X+(c*.05)[:,None]*env+bp(r.standard_normal((n,2)),400,5000,1)*.0022*env
    if 'sea' in fx:
        t=np.arange(n)/SR;w=(.5+.5*np.sin(2*np.pi*t/8.5-1.5))**2*.8+.2
        X=X+bp(r.standard_normal((n,2)),120,1100,1)*.045*w[:,None]*env
    if 'rain' in fx:X=X+bp(r.standard_normal((n,2)),1500,7000,1)*.008*env
    g=1.25;X=np.tanh(X*g)/g
    f=int(3*SR);X[-f:]*=(np.cos(np.linspace(0,np.pi,f))*.5+.5)[:,None]
    X/=max(1e-9,abs(X).max())/.89
    wavfile.write(out+'.wav',SR,(X*32767).astype(np.int16))
    eq='equalizer=f=280:t=q:w=1:g=-1.5'+('' if 'tape' in fx else ',treble=g=3.5:f=4500')
    m=subprocess.run(['ffmpeg','-hide_banner','-i',out+'.wav','-af',eq+',ebur128','-f','null','-'],capture_output=True,text=True).stderr
    I=float(m[m.rindex('I:')+2:].split()[0])
    subprocess.run(['ffmpeg','-y','-v','error','-i',out+'.wav','-af',eq+f',volume={-17-I:.2f}dB,alimiter=limit=0.8:level=0:attack=4:release=80','-ar','44100','-b:a','96k','-joint_stereo','1',out+'.mp3'],check=True)
    os.remove(out+'.wav')
