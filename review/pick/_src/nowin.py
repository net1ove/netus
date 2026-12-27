"""โคมไฟกระดาษ: เอาหน้าต่างออกจากห้อง (3 มิติ + ภาพสำรอง) · python3 nowin.py <โฟลเดอร์เว็บ>"""
import sys
p=sys.argv[1]+'/papercut/index.html';s=open(p).read()
if 'w.position.set(-225,128,-420);rm.add(w)' in s:
    a=s.index("{const w=V.grp(),L=[];for(let i=0;i<40;i++)");e='w.position.set(-225,128,-420);rm.add(w)}\n';b=s.index(e,a)+len(e)
    assert s[a:b].count('\n')==1;s=s[:a]+s[b:]
    a=s.index("const X=-Math.min(w-14,250);");e="x.fillRect(X,-158,88,6)";b=s.index(e,a)+len(e)
    assert '\n' not in s[a:b];s=s[:a]+s[b:]
    open(p,'w').write(s);print('เอาหน้าต่างออกแล้ว')
else: print('ไม่มีหน้าต่างอยู่แล้ว')
# แถบเส้นตั้งๆ คล้ายม่านที่วนมาตอนหมุนห้อง = รอยต่อหน้า/หลังของทรงกลมกลับลาย (ลายพับ 8 สมมาตรอยู่แล้ว ไม่ต้องกลับ)
s=open(p).read();o="u.setXY(i,.5+x/h*th*UK*(z<0?-1:1),"
if o in s: open(p,'w').write(s.replace(o,"u.setXY(i,.5+x/h*th*UK,",1));print('แก้รอยต่อแล้ว')
# แถบแสงเป็นลอนคล้ายม่าน = ลายที่ตัดเล็มขอบกระดาษออกทั้งวง → ไม่ฉายส่วนเล็มขอบขึ้นผนัง (ตัวโคมยังเป็นลายเดิม)
s=open(p).read();o="y.fillStyle='#fff';each(y,L,q=>q.fill());"
if o in s:
    n="y.fillStyle='#fff';const rim=l=>{let a=1,b=0,m=0;for(const q of l){a=Math.min(a,q[0]);b=Math.max(b,q[0]);m=Math.max(m,q[1])}return m>.93&&b-a>.6},LL=L.filter(l=>!rim(l));each(y,LL.length?LL:L,q=>q.fill());"
    open(p,'w').write(s.replace(o,n,1));print('ไม่ฉายแถบขอบแล้ว')
