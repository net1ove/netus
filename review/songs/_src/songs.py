from styles import *
# คอร์ดเขียนในคีย์ C แล้วเลื่อนคีย์ทีหลัง
P=dict(
 royal='Fmaj7|G|Em7|Am7|Dm7|G|C|C7', royal2='Fmaj7|G|E7|Am7|Dm7|G7sus4 G7|C|Gm7 C7',
 canon='C|G/B|Am|Em/G|F|C/E|Dm7|G', canon2='C|G/B|Am7|Em7|Fmaj7|C/E|Dm7 G|C',
 pop1='C|G|Am|F|C|G|F G|C', pop2='Am|F|C|G|Am|F|Dm7 G|C', doo='C|Am7|F|G|C|Am7|Dm7 G|C',
 minorv='F|Fm6|C/E|A7|Dm7|G7|C|C', warm='C|Em7|F|Fm6|C/E|Am7|Dm7 G7|C', add='Cadd9|Am7|Fmaj7|Gsus4 G|Cadd9|Em7|Fmaj7 G|C',
 lo1='Dm9|G7|Cmaj9|Am9|Dm9|G7|Cmaj9|A7', lo2='Fmaj9|Em7|Dm9|Cmaj9|Fmaj9|Em7 A7|Dm9 G7|Cmaj9', lo3='Fmaj7|Fm6|Em7|A7|Dm9|G7sus4 G7|Cmaj9|Cmaj9',
 lo4='Cmaj7|Am9|Dm9|G7|Em7|A7|Dm9 G7|Cmaj7', sad1='Am|Em/G|F|C/E|Dm7|Am/C|Bm7b5|E7', sad2='Am9|Fmaj7|C/E|G|Am9|Fmaj7|Dm7 G|C',
 sad3='Fmaj7|G6|Em7|Am9|Fmaj7|G|C|C', jz1='Cmaj7 A7|Dm7 G7|Em7 A7|Dm7 G7|Cmaj7 C7|Fmaj7 Fm6|Em7 A7|Dm7 G7', jz2='C6|A7|Dm7|G7|C6|A7|Dm7 G7|C6',
 bos='Cmaj9|Cmaj9|Dm9|G7|Em7|A7|Dm9|G7', bos2='Fmaj7|Fm6|Em7|A7|Dm9|G7|Cmaj9|Cmaj9', bri='F|C/E|Dm7|C|F|C/E|D7|G', bri2='Am7|Em7|F|C|Am7|D7|F|G',
 bri3='F|G|Am|Em7|F|G|C|C', bri4='Em7|Am7|Dm7|G7|Em7|A7|Dm7 G7|C', pent='C|Am|C/G|G|Am|C|Dm7 G|C', pent2='Am|G|F|C|Am|G|Am G|C',
 dream='Cmaj7|Gadd9/B|Am9|Fmaj7|Cmaj7|Gadd9/B|Fmaj9|G', dream2='Fmaj9|Cmaj7/E|Dm9|Am9|Fmaj9|Cmaj7/E|G7sus4|C',
 epic='Am|F|C|G|Am|F|Dm7|G', epic2='F|G|Am|C/E|F|G|C|C', proud='C|F/C|G/B|C|Am|D7|G7sus4|G7', proud2='F|G/F|Em7|Am|Dm7|G7|C|C',
 xm='C|Am7|Dm7|G7|C|E7|Am7 D7|G7', xm2='F|Fm6|C/E|A7|D7|D7|G7sus4|C', mum='C|G/B|F/A|C/G|F|C/E|Dm7 G7|C', mum2='F|Em7|Dm7|C|F|Em7 A7|Dm7 G7|C',
)
BB=-2;Eb=3;D=2;G=-5;A=-3;F=5;C=0;E=4;Ab=-4
T={}
def add(t,*l):
    for i,(n,m,st,key,bpm,a,b,o) in enumerate(l):
        T[f'{t}-{"abc"[i]}']=dict(tpl=t,name=n,mood=m,style=st,key=key,bpm=bpm,A=P[a],B=P[b],seed=abs(hash_(t+n))%99991,**o)
def hash_(s):
    h=7
    for c in s:h=(h*31+ord(c))%1000003
    return h
add('gacha',('หยอดเหรียญหัวใจ','เกมน่ารัก กระโดดโลดเต้น',toy,C,126,'pop1','royal',dict(dens='busy',wet=.18)),
 ('ลูกสุดท้ายของเธอ','โลไฟนุ่มๆ น่ารัก',lofi,Eb,82,'lo1','lo2',dict(lead=10,oct=12,fx='tape vinyl')),
 ('ลุ้นว่าได้ใคร','ป๊อปสดใส กีตาร์กับมาริมบา',pop,D,112,'doo','bri',dict(lead=12,oct=12,l2=10)))
add('ocean',('แสงใต้น้ำ','ล่องลอย มีเสียงคลื่น',ambient,D,74,'dream','dream2',dict(fx='sea',rev=3.4,wet=.5)),
 ('คลื่นเบาๆ','โลไฟริมทะเล',lofi,BB,78,'lo3','lo1',dict(lead=26,l2=11,fx='tape sea')),
 ('ลึกเท่าใจเธอ','เปียโนกับเชลโล ซึ้ง',ballad,D,68,'sad3','canon2',dict(lead=42,oct=-12,lv=104,rev=2.8,wet=.4)))
add('plush',('กอดก่อนนอน','เพลงกล่อม กล่องดนตรี',box,F,92,'canon2','warm',dict(bpb=3,rev=2.2)),
 ('ผ้านุ่มๆ','กีตาร์โปร่ง อบอุ่น',acoustic,D,86,'add','bri2',dict(lead=11,oct=12)),
 ('หมีตัวนี้แทนฉัน','ป๊อปน่ารัก ผิวปาก',pop,C,106,'pop1','royal',dict(lead=78,oct=12)))
add('wish',('เค้กชิ้นแรก','แจ๊สสวิง ร้านเบเกอรี่',swing,F,132,'jz2','bri4',dict(lead=71,dens='busy',oct=0)),
 ('เป่าเทียนพร้อมกัน','ป๊อปปาร์ตี้ ปรบมือ',pop,D,120,'doo','royal',dict(lead=8,l2=9,oct=0,dens='busy')),
 ('คำอธิษฐานในใจ','กล่องดนตรี หวานซึ้ง',box,C,78,'warm','royal2',dict(lead=10,acc=0,rev=2.4)))
add('scent',('กลิ่นของเธอ','บอสซา หรูสบาย',bossa,Eb,122,'bos','bos2',dict(lead=73,oct=12)),
 ('หลังคอเสื้อ','อาร์แอนด์บีช้า นุ่มลึก',rnb,A,74,'lo2','lo3',dict(lead=52,oct=0,half=1)),
 ('หยดสุดท้าย','เปียโนวอลทซ์ ไวโอลิน',waltzy,D,104,'minorv','royal2',dict(bpb=3,lead=40)))
add('keepsake',('กล่องใบเก่า','เปียโนช้า คิดถึง',ballad,Eb,66,'canon2','royal',dict(lead=0,oct=12,rev=2.4)),
 ('เทปม้วนแรก','โลไฟเทปเก่า',lofi,D,76,'lo2','lo4',dict(lead=0,oct=12,ep=5,fx='tape vinyl')),
 ('แปดภาพของเรา','กีตาร์ กับเครื่องสาย',acoustic,G+12-5,82,'canon','bri3',dict(lead=40,oct=0,gt=25)))
add('papercut',('แสงลอดกระดาษ','ฮาร์ปกับขลุ่ย วอลทซ์',box,D,96,'dream','warm',dict(bpb=3,lead=73,oct=12,l2=9)),
 ('เงาบนผนัง','เปียโนกับเครื่องสาย',ballad,BB,70,'sad2','epic2',dict(lead=40,lead2=40,oct=12,rev=2.6)),
 ('โคมดวงเดียวกัน','โลไฟอุ่นๆ',lofi,F,80,'lo4','lo3',dict(lead=11,oct=0,fx='tape vinyl')))
add('seed',('ปลูกไว้ให้เธอ','กีตาร์กับขลุ่ย สดชื่น',acoustic,D,96,'pop1','bri',dict(lead=73,oct=12,gt=24)),
 ('กลีบที่หนึ่ง','วอลทซ์น่ารัก ดีดสาย',waltzy,F,116,'doo','royal',dict(bpb=3,lead=71,oct=0,rev=1.6)),
 ('ทุ่งของเรา','เปียโน อ่อนโยน',ballad,C,74,'add','royal',dict(lead=0,oct=12)))
add('fireworks',('นับสามสองหนึ่ง','ซินธ์ป๊อป สนุก',synth,A,118,'royal','epic2',dict(oct=12,wet=.25)),
 ('ทั้งฟ้าเป็นของเธอ','ออร์เคสตรา ยิ่งใหญ่',orch,D,84,'epic','epic2',dict(rev=2.6,wet=.38)),
 ('ประกายสุดท้าย','ป๊อปช้า โรแมนติก',rnb,Eb,88,'royal2','bri3',dict(lead=0,oct=12)))
add('crumple',('ขยำแล้วคลี่','เปียโนเศร้า สำนึกผิด',ballad,BB,62,'sad1','sad3',dict(lead=0,oct=12,rev=2.6)),
 ('อย่าเพิ่งงอน','กีตาร์ ง้อเบาๆ',acoustic,C,78,'sad2','warm',dict(lead=11,oct=12,gt=24)),
 ('ฝนตกหน้าบ้านเธอ','โลไฟเศร้า มีเสียงฝน',lofi,C,72,'sad2','lo3',dict(lead=0,oct=12,fx='tape rain')))
add('passport',('เพื่อนซี้หน้าประตู','ผิวปาก สดใส',pop,F-5,118,'pop1','bri',dict(lead=78,oct=12,dens='busy')),
 ('ทางไปบ้านแก','กีตาร์โร้ดทริป',acoustic,G+7,104,'add','bri3',dict(lead=22,oct=0,dens='busy')),
 ('เมาท์ถึงเช้า','โลไฟชิลๆ',lofi,A,86,'lo1','lo4',dict(lead=27,l2=11,oct=0,fx='vinyl')))
add('degree',('วันที่เธอทำได้','มาร์ชรับปริญญา ภูมิใจ',march,C,92,'proud','proud2',dict(rev=2.6,wet=.35)),
 ('ปีที่ผ่านมา','เปียโนสร้างแรงใจ',ballad,D,82,'epic2','bri2',dict(lead=0,oct=12,shape='roll')),
 ('โยนหมวกขึ้นฟ้า','ป๊อปฉลอง',pop,E,116,'pop2','royal',dict(lead=0,l2=9,gt=25,oct=12)))
add('cozy',('กระดิ่งหน้าบ้าน','แจ๊สคริสต์มาส',swing,Eb,126,'xm','xm2',dict(lead=11,l2=9,jingle=1,oct=12)),
 ('หิมะเงียบๆ','กล่องดนตรี ประสานเสียง',box,D,76,'warm','minorv',dict(pad=52,acc=46,rev=3,wet=.42)),
 ('ข้างเตาผิง','เปียโน อบอุ่น',ballad,F-5,72,'xm','xm2',dict(lead=0,oct=12,rev=2.2)))
add('lantern',('ริมน้ำคืนยี่เป็ง','ขิมกับขลุ่ย กลิ่นไทย',box,D,80,'pent','pent2',dict(lead=73,acc=15,l2=15,oct=12,rev=2.6)),
 ('ร้อยดวงบนฟ้า','ออร์เคสตรา อิ่มใจ',orch,C,80,'pent','epic2',dict(lead=73,l2=40,rev=3,wet=.4)),
 ('ปีหน้าก็ยังเป็นเธอ','ป๊อปละมุน เปียโน',rnb,D,92,'royal','pop2',dict(lead=0,oct=12,l2=14 if False else 9)))
add('momtin',('มือของแม่','เปียโนกับเชลโล ซึ้งมาก',ballad,D,64,'mum','mum2',dict(lead=42,oct=-12,lv=104,rev=2.6,wet=.38)),
 ('คุกกี้กระป๋องเดิม','กีตาร์นุ่ม อบอุ่น',acoustic,C,76,'mum','warm',dict(lead=71,oct=0,gt=24)),
 ('กล่อมลูกหลับ','เพลงกล่อม กล่องดนตรี',box,F,84,'mum2','canon2',dict(bpb=3,lead=10,acc=24,rev=2.4)))
if __name__=='__main__':
    for k in sys.argv[1:]:
        sp=T[k];s,t=build(sp);mix(s,t,sp,'out/'+k);print(k,round(t*60/sp['bpm']+3.2,1),sp['bpb'],sp['key'],flush=True)
