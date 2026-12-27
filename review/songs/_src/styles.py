from arr import *
def lv(k):return {'i':0,'o':0,'A':1,'a':2,'B':2}[k[0]]+(1 if k in('A2','A3','B2') else 0)
def ballad(s,S,sp):     # เปียโนนำ + เครื่องสาย
    L=sp.get('lead',0);bp3=s.bpb==3
    s.inst(0,0,88,60);s.inst(1,L,sp.get('lv',96),68);s.inst(2,48,70,50);s.inst(3,42,72,80);s.inst(4,sp.get('lead2',L),80,58);s.inst(5,48,62,78)
    for x in S:
        k,pr,v=x['k'],x['pr'],lv(x['k'])
        arp(s,0,pr,50+v*5,.5,sp.get('shape','wave' if v<2 else 'roll') if s.bpb==4 else 'up')
        if v>=1 and x['k']!='A':pads(s,2,pr,34+v*8,55,76)
        if v>=2:
            for t,d,h in pr:s.add(3,t,d,low(h['bass'],36)+(0 if low(h['bass'],36)+s.key>=36 else 12),50+v*6)
        lead(s,1,x['mel'],80+v*4,x['T'],sp.get('oct',0),harm=5 if k in('A3','a','B2') else None,pr=pr)
        if k=='A3' and L==0:lead(s,4,x['mel'],62,x['T'],12)
        if k[0]=='i':
            for t,d,h in pr[-2:]:s.add(1,t+d-1,.9,72+sp.get('oct',0)//2*2*(sp.get('oct',0)<0)+(h['pcs'][1]-72)%12,60)
def box(s,S,sp):        # กล่องดนตรี
    s.inst(0,sp.get('lead',10),100,64);s.inst(1,sp.get('acc',46),78,50);s.inst(2,sp.get('pad',89),58,70);s.inst(3,sp.get('l2',8),72,84);s.inst(4,32,72,64,True);s.inst(5,48,50,60)
    for x in S:
        k,pr,v=x['k'],x['pr'],lv(x['k'])
        arp(s,1,pr,54+v*4,.5,'up' if s.bpb==3 else 'wave',52,79,ped=False)
        if v>=1:pads(s,2,pr,40+v*6,60,79,3)
        if v>=2:pads(s,5,pr,34+v*6,55,74);bass(s,4,pr,58,'long')
        lead(s,0,x['mel'],84,x['T'],sp.get('oct',12))
        if k in('A2','A3','a','B2'):
            for t,d,h in pr:
                for i in range(3):s.add(3,t+d-1.5+i*.5,.6,84+(h['pcs'][i%len(h['pcs'])]-84)%12,46)
def lofi(s,S,sp):       # โลไฟ
    s.sw=sp.get('sw',.1)
    s.inst(0,sp.get('ep',4),88,58);s.inst(1,sp.get('lead',11),92,72);s.inst(2,sp.get('bs',33),92,64,True);s.inst(3,89,44,64);s.inst(4,sp.get('l2',26),66,44);s.inst(9,sp.get('kit',8),82,64,True)
    pt=[{'k':'x.....x...x.....','s':'....x.......x...','h':'x-x-x-x-x-x-x-x-'.replace('-','.')},{'k':'x.......x.x.....','r':'....x.......x..-','h':'x.o.x.o.x.o.x.oo'}][sp['seed']%2]
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        comp(s,0,pr,58+v*3,[((0,1.4),(1.5,.4),(2.5,1.3)),((0,2.4),(2.5,1.4)),((.0,.9),(1.5,1.6),(3.5,.4))][sp['seed']%3],55,77,.015,5)
        if k[0]!='i':bass(s,2,pr,76 if v else 62,'lofi' if v else 'long')
        elif x['bars']>2:bass(s,2,[p for p in pr if p[0]>=T+2*s.bpb],68,'long')
        if v>=1:
            drum(s,T,x['bars'],pt,62+v*3)
            fill(s,T+(x['bars']-1)*s.bpb,40) if k in('A2','B') else None
        pads(s,3,pr,36+v*5,60,79,3)
        lead(s,1,x['mel'],78+v*3,T,sp.get('oct',0),.9)
        if v>=2:
            for t,d,h in pr:
                p=72+(h['pcs'][-1]-72)%12;s.add(4,t+d-1,.4,p,44);s.add(4,t+d-.5,.6,72+(h['pcs'][1]-72)%12,40)
def pop(s,S,sp):        # ป๊อปน่ารัก
    s.inst(0,sp.get('gt',24),84,48);s.inst(1,sp.get('lead',78),88,68);s.inst(2,33,90,64,True);s.inst(3,sp.get('l2',9),66,86);s.inst(4,0,72,78);s.inst(5,48,50,60);s.inst(9,sp.get('kit',0),84,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        strum(s,0,pr,58+v*4,60,80)
        if v>=1:
            bass(s,2,pr,74+v*3,'pop');drum(s,T,x['bars'],{'k':'x.....x.x.......' if v<2 else 'x.....x.x..x....','c':'....x.......x...','m':'x-x-x-x-x-x-x-x-','t':'................' if v<2 else '..o...o...o...o.'},56+v*5)
        else:drum(s,T,x['bars'],{'m':'x-x-x-x-x-x-x-x-','c':'....x.......x...' if k[0]=='o' or x['bars']>2 else '................'},50)
        if v>=2:comp(s,4,pr,52+v*3,((0,.9),(1.5,.4),(2,.9),(3.5,.4)),60,80);pads(s,5,pr,36+v*4)
        if v>=2:s.add(9,T,.3,49,54)
        lead(s,1,x['mel'],82+v*3,T,sp.get('oct',12),.88)
        if k in('A2','A3','B2','a'):lead(s,3,x['mel'],54,T,24 if sp.get('oct',12)==12 else 12,.6)
        if k[0]=='i' and x['bars']>2:
            for t,d,h in pr:
                for i,o in enumerate((0,.5,1.5,2)):s.add(3,t+o,.4,84+(h['pcs'][i%3]-84)%12,58)
def acoustic(s,S,sp):   # กีตาร์โปร่ง
    s.inst(0,sp.get('gt',25),92,52);s.inst(1,sp.get('lead',73),88,72);s.inst(2,32,78,64,True);s.inst(3,48,56,60);s.inst(4,sp.get('gt2',24),62,88);s.inst(9,0,70,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        pick(s,0,pr,62+v*3)
        if v>=1 and k!='A':bass(s,2,pr,62+v*3,'long')
        if v>=2:
            pads(s,3,pr,34+v*7)
            if s.bpb==4:drum(s,T,x['bars'],{'k':'x.......x.......','r':'....x.......x...','m':'x-x-x-x-x-x-x-x-'},44+v*3)
            if s.bpb==4:strum(s,4,pr,40+v*3,60,79,((0,'d'),(1.5,'u'),(2.5,'u'),(3,'d')))
        lead(s,1,x['mel'],78+v*4,T,sp.get('oct',12),harm=3 if False else None)
        if k[0]=='i':
            for t,d,h in pr:s.add(1,t+d-1,.95,72+(h['pcs'][2]-72)%12,40) if x['bars']>2 else None
def synth(s,S,sp):      # ซินธ์ป๊อป
    s.inst(0,sp.get('pad',90),66,64);s.inst(1,sp.get('lead',81),68,66);s.inst(2,38,84,64,True);s.inst(3,sp.get('arpi',88),70,84);s.inst(4,0,80,48);s.inst(5,48,60,60);s.inst(9,24,86,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        pads(s,0,pr,44+v*6,55,77)
        arp(s,3,pr,46+v*5,.25 if v>=2 else .5,'wave',60,88,ped=False)
        if v>=1:
            bass(s,2,pr,68+v*4,'eight')
            drum(s,T,x['bars'],{'k':'x...x...x...x...','c':'....x.......x...','h':'..x...x...x...x.' if v<3 else '..x-..x-..x-..x-','o':'................' if v<3 else '..............x.'},58+v*6)
            comp(s,4,pr,54+v*4,((0,.9),(1.5,.5),(2.5,.9)),60,79)
        if v>=2:pads(s,5,pr,36+v*7,60,82);s.add(9,T,.5,49,66)
        lead(s,1,x['mel'],78+v*4,T,sp.get('oct',12),.92)
        if v>=2:lead(s,4,x['mel'],66,T,12,.8,arc=0)
def orch(s,S,sp):       # ออร์เคสตรา ค่อยๆ ยิ่งใหญ่
    s.inst(0,0,88,56);s.inst(1,sp.get('lead',40),82,60);s.inst(2,48,82,64);s.inst(3,60,70,46);s.inst(4,43,76,78);s.inst(5,45,66,80);s.inst(6,47,80,64);s.inst(7,sp.get('l2',73),66,74);s.inst(8,52,44,64);s.inst(10,9,48,84);s.inst(9,48,70,64)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        arp(s,0,pr,50+v*5,.5,'wave' if v<2 else 'roll')
        if v>=1:pads(s,2,pr,38+v*11,55,79)
        if v>=2:
            for t,d,h in pr:
                s.add(4,t,d,low(h['bass'],36)+(0 if low(h['bass'],36)+s.key>=34 else 12),52+v*9);s.add(3,t,d,60+(h['pcs'][0]-60)%12,40+v*7);s.add(3,t,d,60+(h['pcs'][-1]-60)%12,38+v*7)
            pads(s,8,pr,40+v*6,60,79,3)
            s.add(6,T,1.5,low(pr[0][2]['bass'],36),62+v*8);s.add(9,T,2,49,40+v*4)
            for i in range(8):s.add(6,T-1+i*.125,.12,low(pr[0][2]['bass'],36),28+i*5)
        if v==1:
            for t,d,h in pr:
                for i in range(int(d)):s.add(5,t+i,.3,60+(h['pcs'][i%len(h['pcs'])]-60)%12,54)
        lead(s,1,x['mel'],76+v*6,T,0,harm=2 if v>=3 else None,pr=pr)
        if v>=2:lead(s,7,x['mel'],60+v*4,T,12)
def waltzy(s,S,sp):     # วอลทซ์
    s.inst(0,0,84,56);s.inst(1,sp.get('lead',40),88,70);s.inst(2,45,78,46);s.inst(3,48,60,64);s.inst(4,32,76,64,True);s.inst(5,sp.get('l2',9),58,86)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        waltz(s,0,pr,52+v*4,b=True)
        if v>=1:waltz(s,2,pr,50+v*5,b=False)
        if v>=2:pads(s,3,pr,36+v*7);bass(s,4,pr,62,'long')
        lead(s,1,x['mel'],78+v*4,T,sp.get('oct',12),harm=3 if v>=3 else None,pr=pr)
        if v>=2:lead(s,5,x['mel'],50,T,12,.6)
def ambient(s,S,sp):    # ล่องลอย
    s.inst(0,sp.get('pad',89),84,64);s.inst(1,sp.get('lead',11),90,66);s.inst(2,46,76,44);s.inst(3,sp.get('p2',52),52,80);s.inst(4,0,70,58);s.inst(5,sp.get('l2',9),50,88);s.inst(6,32,64,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        pads(s,0,pr,50+v*5,55,77);arp(s,2,pr,44+v*4,.5,'harp' if v>=1 else 'up',50,76,ped=False)
        if v>=1:bass(s,6,pr,56,'long')
        if v>=2:pads(s,3,pr,36+v*6,60,79,3)
        lead(s,1,x['mel'],76+v*4,T,sp.get('oct',0),1.0)
        if v>=2:
            for t,d,p in x['mel']:
                if d>=1:s.add(5,T+t+.75,.8,p+24,34);s.add(5,T+t+1.5,.8,p+24,22)
def bossa(s,S,sp):      # บอสซา
    s.inst(0,24,90,50);s.inst(1,sp.get('lead',73),86,70);s.inst(2,32,86,64,True);s.inst(3,4,60,84);s.inst(4,48,48,60);s.inst(9,40,70,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        comp(s,0,pr,58+v*3,((0,.8),(1.5,.4),(2.5,.8),(3.5,.45)),55,76,.012,4);bass(s,2,pr,70,'bossa')
        drum(s,T,x['bars'],{'m':'x-o-x-o-x-o-x-o-','r':'................' if v<1 else '..x...x...x..x..','k':'x.....x.x.....x.' if v>=1 else '................'},42+v*3)
        if v>=2:pads(s,4,pr,34+v*6);comp(s,3,pr,46,((2,1.6),),62,82)
        lead(s,1,x['mel'],78+v*3,T,sp.get('oct',12),.92)
def swing(s,S,sp):      # แจ๊สสวิง
    s.sw=.16
    s.inst(0,0,86,50);s.inst(1,sp.get('lead',71),88,70);s.inst(2,32,92,64,True);s.inst(3,sp.get('l2',11),66,84);s.inst(4,48,46,60);s.inst(9,40,76,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        comp(s,0,pr,56+v*3,((0,.5),(1.5,.4),(3,.4)) if sp['seed']%2 else ((.5,.4),(2,.6),(3.5,.4)),57,77,0,4)
        bass(s,2,pr,72,'walk' if v>=1 else 'long')
        R={'d':'x...x.x.x...x.x.','r':'....x.......x...'} if not sp.get('jingle') else {'d':'x...x.x.x...x.x.','j':'x...x...x...x...','r':'....x.......x...'}
        drum(s,T,x['bars'],R if v>=1 else {'j' if sp.get('jingle') else 'h':'x...x...x...x...'},48+v*4)
        if v>=2:pads(s,4,pr,32+v*5)
        lead(s,1,x['mel'],80+v*3,T,sp.get('oct',12),.85)
        if v>=2:lead(s,3,x['mel'],58,T,12,.7)
def toy(s,S,sp):        # ของเล่น/เกม
    s.inst(0,sp.get('lead',80),54,64);s.inst(1,sp.get('acc',12),88,48);s.inst(2,sp.get('bs',87) if False else 33,84,64,True);s.inst(3,10,76,86);s.inst(4,45,78,76);s.inst(9,sp.get('kit',25),84,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        arp(s,1,pr,58+v*4,.5,'alb',60,79,ped=False)
        if v>=1:bass(s,2,pr,76,'pop');drum(s,T,x['bars'],{'k':'x.......x.x.....','c':'....x.......x...','h':'x.x.x.x.x.x.x.x.'},54+v*4)
        if v>=2:comp(s,4,pr,64,((0,.3),(.5,.3),(1.5,.3),(2,.3),(3,.3)),60,79,0,3)
        lead(s,0,x['mel'],76+v*4,T,sp.get('oct',12),.75)
        lead(s,3,x['mel'],66,T,12 if sp.get('oct',12)==12 else 12,.7)
        if v>=2:
            for t,d,h in pr:
                for i in range(4):s.add(3,t+d-1+i*.25,.25,84+(h['pcs'][i%len(h['pcs'])]-84)%12+(12 if i==3 else 0),48)
def rnb(s,S,sp):        # อาร์แอนด์บีช้า บีตนุ่ม
    s.inst(0,sp.get('ep',5),86,56);s.inst(1,sp.get('lead',52),84,66);s.inst(2,38,84,64,True);s.inst(3,89,52,64);s.inst(4,sp.get('l2',9),58,86);s.inst(5,48,52,60);s.inst(9,25,84,64,True)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        comp(s,0,pr,56+v*3,((0,1.8),(2.25,.5),(3,.9)),55,77,.02,5);pads(s,3,pr,40+v*5,60,80,3)
        if v>=1:
            bass(s,2,pr,76,'lofi');drum(s,T,x['bars'],{'k':['x......x..x.....','x.....x...x..x..'],'c':'........x.......' if sp.get('half') else '....x.......x...','h':['x.x.x.x.x.x.xxxx','x.x.x.xxx.x.x.x.']},52+v*4)
        if v>=2:pads(s,5,pr,34+v*7)
        lead(s,1,x['mel'],78+v*4,T,sp.get('oct',12),.95)
        if v>=2:lead(s,0,x['mel'],62,T,12,.8,arc=0)
        for t,d,h in pr:
            if v!=1:s.add(4,t+d-.75,.5,84+(h['pcs'][1]-84)%12,40);s.add(4,t+d-.25,.5,84+(h['pcs'][2]-84)%12,36)
def march(s,S,sp):      # มาร์ชวันรับปริญญา
    s.inst(0,61,74,64);s.inst(1,sp.get('lead',56),76,60);s.inst(2,58,80,72,True);s.inst(3,48,74,56);s.inst(4,60,68,46);s.inst(5,9,58,84);s.inst(6,47,78,64);s.inst(9,48,80,64)
    for x in S:
        k,pr,v,T=x['k'],x['pr'],lv(x['k']),x['T']
        for t,d,h in pr:
            r=low(h['bass'],36)
            for i in range(int(d)):s.add(2,t+i,.8,r if i%2==0 else (r+7 if r+s.key<42 else r-5),62+v*5)
        drum(s,T,x['bars'],{'s':['x...x.xxx...x...','x...x.xxx.x.x.x.'],'k':'x.......x.......'},38+v*5)
        pads(s,3,pr,44+v*9,55,79)
        if v>=2:pads(s,0,pr,42+v*7,55,74,3);pads(s,4,pr,44+v*6,53,70,2);s.add(9,T,2,49,50+v*7);s.add(6,T,1,low(pr[0][2]['bass'],36),70)
        if k=='A':lead(s,3,x['mel'],88,T,12);lead(s,1,x['mel'],62,T,0)
        else:lead(s,1,x['mel'],74+v*5,T,0,harm=4,pr=pr);lead(s,3,x['mel'],80,T,12)
        if v>=2:lead(s,5,x['mel'],56,T,24,.6)
