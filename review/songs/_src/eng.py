import random,subprocess,os,sys,json,numpy as np
from mido import MidiFile,MidiTrack,Message,MetaMessage,bpm2tempo
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
SF='/usr/share/sounds/sf3/MuseScore_General_Full.sf3'
SR=44100;MAJ=[0,2,4,5,7,9,11]
NOTE={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
Q={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'maj7':[0,4,7,11],'6':[0,4,7,9],'m6':[0,3,7,9],'add9':[0,2,4,7],'sus4':[0,5,7],'sus2':[0,2,7],'9':[0,2,4,7,10],'m9':[0,2,3,7,10],'maj9':[0,2,4,7,11],'dim':[0,3,6],'7sus4':[0,5,7,10],'m7b5':[0,3,6,10]}
def ch(s):
    b=None
    if '/' in s:s,b=s.split('/')
    i=2 if len(s)>1 and s[1] in '#b' else 1
    def pc(x):return (NOTE[x[0]]+(x.count('#')-x[1:].count('b')))%12
    r=pc(s[:i]);q=Q[s[i:]]
    return dict(root=r,bass=pc(b) if b else r,pcs=[(r+x)%12 for x in q],n=s)
def prog(s,bpb):
    """'C G/B | Am7' → [(start,dur,chord)] ต่อห้อง"""
    out=[]
    for i,bar in enumerate(s.split('|')):
        cs=bar.split();d=bpb/len(cs)
        if bpb==3 and len(cs)==2:ds=[2,1]
        else:ds=[d]*len(cs)
        t=i*bpb
        for c,dd in zip(cs,ds):out.append((t,dd,ch(c)));t+=dd
    return out
def at(pr,t):
    for s,d,c in pr:
        if s<=t<s+d:return c
    return pr[-1][2]
R4={'slow':[[1.5,.5,2],[1,1,1.5,.5],[.5,.5,1,2],[-.5,.5,.5,.5,1.5,.5],[-1,.5,.5,1,1],[1.5,.5,1,1],[.5,.5,.5,.5,2],[2,1,1],[-.5,.5,.5,.5,.5,1.5],[1,.5,.5,2]],
 'busy':[[.5,.5,.5,.5,1,1],[1,.5,.5,.5,.5,1],[.5,1,.5,1,1],[-.5,.5,.5,.5,.5,.5,1],[.5,.5,1,.5,.5,1],[1.5,.5,.5,.5,1],[1,1,.5,.5,1],[.5,.5,.5,1.5,1]],
 'cad':[[3,-1],[1,3],[.5,.5,3],[2,2],[1.5,.5,2],[1,1,2]]}
R3={'slow':[[2,1],[1,1,1],[1.5,.5,1],[1,2],[-1,1,1],[1,.5,.5,1]],'busy':[[1,1,1],[.5,.5,1,1],[1.5,.5,1],[1,.5,.5,1],[.5,.5,.5,.5,1]],'cad':[[3],[2,-1],[1,2]]}
def melody(rng,pr,bars,bpb,dens,lo,center,final=True):
    """เขียนทำนองแบบวรรคเพลง: a a' b จบวรรค / a a' b จบเต็ม"""
    R=R4 if bpb==4 else R3
    pit=lambda d:12*(d//7)+MAJ[d%7]
    def fix(p,c):
        pc=p%12
        if pc in c['pcs']:return p
        for q in c['pcs']:
            if q not in MAJ and ((q-pc)%12 in(1,11)):return p+(1 if (q-pc)%12==1 else -1)
        return p
    def score(notes,last):
        s=0;prev=None;ps=[]
        for i,(t,d,deg) in enumerate(notes):
            c=at(pr,t);p=fix(pit(deg),c);pc=p%12;ct=pc in c['pcs']
            strong=(t%bpb in((0,2) if bpb==4 else(0,)))or d>=1.5
            clash=any((pc-q)%12==1 for q in c['pcs'])
            if ct:s+=2.2 if strong else .6
            else:
                if strong:s-=3.2 if d>=1 else 1.6
                if clash and d>=1:s-=4
                stepin=i and abs(notes[i-1][2]-deg)<=1;stepout=i+1<len(notes) and abs(notes[i+1][2]-deg)<=1
                s+=.35 if stepin and stepout else -1.8
            if deg%7 not in(3,6):s+=.12
            if prev is not None:
                iv=abs(deg-prev)
                s+={0:-.25,1:.55,2:.5,3:.2,4:0,5:-.5}.get(iv,-2.4)
                if len(ps)>1 and ps[-1]==ps[-2]==deg:s-=1.6
                if len(ps)>1 and abs(ps[-1]-ps[-2])>=3 and (deg-ps[-1])*(ps[-1]-ps[-2])>0:s-=.8
            if abs(deg-center)>5:s-=1.2*(abs(deg-center)-5)
            prev=deg;ps.append(deg)
        top=max(ps);s+=1.2 if ps.count(top)==1 else 0
        rg=top-min(ps);s+=1.5 if 4<=rg<=8 else -1
        i=ps.index(top)/len(ps);s+=1 if .3<i<.85 else 0
        if last=='full':s+=5 if ps[-1]%7==0 else -4
        if last=='half':s+=2 if ps[-1]%7 in(1,2,4) else -1
        return s
    def lay(rh,degs,t0):
        out=[];t=t0;i=0
        for r in rh:
            if r>0:out.append((t,r,degs[i]));i+=1
            t+=abs(r)
        return out
    n=lambda rh:sum(1 for r in rh if r>0)
    ra=rng.choice(R[dens]);rb=rng.choice([x for x in R[dens]+R['slow'] if x!=ra]);res=[];motif=None
    phr=bars//4
    for ph in range(phr):
        rc=rng.choice(R['cad']);best=None;last=('full' if ph==phr-1 and final else 'half')
        for k in range(1500):
            if motif and k%3:a=list(motif) if rng.random()<.7 else [x+rng.choice([0,0,1,-1]) for x in motif]
            else:
                x=center+rng.randint(-3,3);a=[x]
                for _ in range(n(ra)-1):x+=rng.choice([-2,-1,-1,1,1,2,0,3,-3]);a.append(x)
            sh=rng.choice([-2,-1,1,2,0,-1,1]);a2=[x+sh for x in a]
            if rng.random()<.5:a2[-1]+=rng.choice([-1,1,2])
            x=a2[-1]+rng.choice([-1,1,2,3,-2]);b=[x]
            for _ in range(n(rb)-1):x+=rng.choice([-2,-1,-1,1,1,2,0]);b.append(x)
            x=b[-1]+rng.choice([-1,1,-2,2,0]);c=[x]
            for _ in range(n(rc)-1):x+=rng.choice([-1,1,-2,2,0]);c.append(x)
            T=ph*4*bpb
            nt=lay(ra,a,T)+lay(ra,a2,T+bpb)+lay(rb,b,T+2*bpb)+lay(rc,c,T+3*bpb)
            sc=score(nt,last)
            if best is None or sc>best[0]:best=(sc,nt,a)
        if motif is None:motif=best[2]
        res+=best[1]
    return [(t,d,lo+fix(pit(g),at(pr,t))) for t,d,g in res]
def voicing(pcs,prev,lo,hi,nv=4):
    """เลือกพลิกคอร์ดให้มือขยับน้อยสุด"""
    pcs=pcs[:];best=None
    if len(pcs)>nv:pcs=[pcs[0]]+pcs[-(nv-1):]
    for base in range(lo,hi-6):
        if base%12 not in pcs:continue
        v=[base];p=base
        while len(v)<len(pcs):
            p+=1
            if p%12 in pcs and p%12 not in[x%12 for x in v]:v.append(p)
        if v[-1]>hi:continue
        s=sum(min(abs(x-y) for y in prev) for x in v)+abs(sum(v)/len(v)-sum(prev)/len(prev))*.5 if prev else abs(sum(v)/len(v)-(lo+hi)/2)
        if min(b-a for a,b in zip(v,v[1:]))<=1:s+=3
        if best is None or s<best[0]:best=(s,v)
    return best[1] if best else [lo+(x-lo)%12 for x in pcs]
class Song:
    def __init__(s,key,bpm,bpb,seed):
        s.key=key;s.bpm=bpm;s.bpb=bpb;s.rng=random.Random(seed);s.n=[];s.prg={};s.vol={};s.pan={};s.dry=set();s.ped=[];s.sw=0
    def inst(s,c,p,vol=90,pan=64,dry=False):
        s.prg[c]=p;s.vol[c]=vol;s.pan[c]=pan
        if dry:s.dry.add(c)
    def add(s,c,t,d,p,v,hum=1):
        r=s.rng;t2=t
        if c!=9 and s.prg.get(c)==9:   # กล็อกเคนสปีลเสียงจริงสูงกว่าโน้ตที่เขียน
            while p+s.key>84:p-=12
        if s.sw and abs((t%1)-.5)<.01:t2=t+s.sw
        if hum:t2+=r.gauss(0,.006*s.bpm/60);v+=r.gauss(0,3.5)
        s.n.append((c,max(0,t2),max(.05,d),int(p)+(0 if c==9 else s.key),int(max(8,min(120,v)))))
    def write(s,path,chs,end):
        m=MidiFile(ticks_per_beat=480);ev=[]
        for c in chs:
            ev+=[(0,0,Message('program_change',channel=c,program=s.prg[c])),(0,0,Message('control_change',channel=c,control=7,value=s.vol[c])),(0,0,Message('control_change',channel=c,control=10,value=s.pan[c])),(0,0,Message('control_change',channel=c,control=91,value=0)),(0,0,Message('control_change',channel=c,control=93,value=0))]
        for c,t,d,p,v in s.n:
            if c in chs:
                a=int(t*480);ev+=[(a,2,Message('note_on',channel=c,note=p,velocity=v)),(a+int(d*480),1,Message('note_off',channel=c,note=p))]
        for c,t,on in s.ped:
            if c in chs:ev.append((int(t*480),0 if not on else 3,Message('control_change',channel=c,control=64,value=127 if on else 0)))
        ev.append((int(end*480),9,None));ev.sort(key=lambda e:(e[0],e[1]))
        tr=MidiTrack();m.tracks.append(tr);tr.append(MetaMessage('set_tempo',tempo=bpm2tempo(s.bpm)));last=0
        for a,_,msg in ev:
            if msg is None:msg=MetaMessage('text',text='end')
            msg.time=a-last;last=a;tr.append(msg)
        m.save(path)
def render(mid,wav):
    subprocess.run(['fluidsynth','-ni','-R','0','-C','0','-g','0.55','-r',str(SR),'-F',wav,SF,mid],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    sr,x=wavfile.read(wav);os.remove(wav);return x.astype(np.float32)/32768
def bp(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'highpass',fs=SR,output='sos'),x,axis=0)
    if hi:x=sosfilt(butter(o,hi,'lowpass',fs=SR,output='sos'),x,axis=0)
    return x
def verb(x,sec,wet,seed=1,hi=6500):
    r=np.random.default_rng(seed);n=int(SR*sec*1.3);t=np.arange(n)/SR
    ir=r.standard_normal((n,2))*np.exp(-6.9*t/sec)[:,None];pre=int(.018*SR);ir=np.vstack([np.zeros((pre,2)),ir])
    ir=bp(ir,220,hi,1);ir/=np.sqrt((ir**2).sum(0))
    y=np.stack([fftconvolve(x[:,i],ir[:,i]) for i in(0,1)],1)
    z=np.zeros_like(y);z[:len(x)]=x;return z+wet*y
