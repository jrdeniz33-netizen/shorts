s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')])
# ==== kumul: kalimba + cerceve davul, bas partisi tepenin ugultusu (~95 Hz)
BT=.52;G0=33.04%BT
def kal(m,d=1.1):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*16)+.12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*30))*np.exp(-t*4.2)*np.minimum(1,t/.003)
def frame():t=tt(.5);return np.sin(2*np.pi*(82*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*9)+flt(R.normal(size=len(t)),200,900)*np.exp(-t*40)*.3
def shk(d=.09):t=tt(d);return flt(R.normal(size=len(t)),4500,11000)*np.sin(np.pi*t/d)**2
def hum(a,b,f0,g,wob=1,vow=0,B=L,p=0,fi=.25,fo=.35):
    d=b-a;t=tt(d);f=f0*(1+.012*np.sin(2*np.pi*.7*t+a)*wob+.006*np.sin(2*np.pi*5.1*t)*wob);ph=2*np.pi*np.cumsum(f)/sr
    x=sum(np.sin(ph*k)*v for k,v in((1,1),(2,.75),(3,.55),(4,.38),(5,.25),(6,.16),(8,.08)))
    x=np.tanh(.9*x)*(1+.22*np.sin(2*np.pi*(2.3+.5*np.sin(t))*t)*wob)+.18*flt(noise(d)[:len(t)],60,420)
    if vow:x=x*.6+vow*(flt(x,480,900)*1.3+flt(x,950,1300)*.8)
    put(B,a,x*np.minimum(1,np.minimum(t/fi,(d-t)/fo)),g*.5,p)
AM=[45,45,41,43]
CHD=[(57,60,64,67),(57,60,64,69),(53,57,60,64),(55,59,62,67)]
PT=[[(0,0),(.5,2),(1,3),(1.5,2),(2.5,1),(3,2),(3.5,3)],[(0,3),(.75,2),(1.5,1),(2,2),(2.5,3),(3.5,1)],[(0,0),(.5,1),(1,3),(2,2),(2.5,1),(3,3)],[(0,3),(.5,2),(1,1),(1.5,0),(2,1),(3,2),(3.5,1)]]
def groove2(a,b,g=1,dr=1,lead=1,tr=12,k0=0,bass=1):
    n0=int(np.ceil((a-G0)/BT-1e-6));n=n0
    while G0+n*BT<b-.05:
        t=G0+n*BT;q=(n-n0)%4;br=(n-n0)//4+k0;c=CHD[br%4]
        if dr:
            if q in(0,2):put(M,t,frame(),.52*g*dr)
            if q==1:put(M,t+BT/2,frame(),.30*g*dr)
            for h in(0,.5):put(M,t+h*BT,shk(),(.16 if h else .09)*g*dr,.35)
            if q in(1,3):put(M,t,tk(.8),.14*g*dr,-.25)
        if bass and q in(0,2):put(M,t,bas(AM[br%4]-0,.42),.42*g)
        if lead and q==0:
            for o,i in PT[br%4]:
                u=t+o*BT
                if u<b-.05:put(M,u,kal(c[i]+tr),.20*g*lead,-.2+.4*(i/3));put(M,u+BT*.75,kal(c[i]+tr,.5),.045*g*lead,.4)
        n+=1
def bubble(a,g=.12):t=tt(.08);f=500+2600*t+R.uniform(0,500);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*26),g,R.uniform(-.6,.6))
# 0 kanca: tepe bagira cagira soyluyor, jet geciyor
for f,g in((98,.62),(147,.28),(196,.20)):hum(0,4.95,f,g,1,.9,fi=.03)
groove2(.1,4.8,.9)
t=tt(2.2);e=np.exp(-((t-1.15)/.42)**2);put(L,2.3,(flt(noise(2.2)[:len(t)],120,2200)*1.0+.35*np.sin(2*np.pi*np.cumsum(900-260*np.clip((t-.8)/.8,0,1))/sr))*e,.42)
whoosh(.25,1.2,.25)
# 1 gece cayi 2 uyku
def crick(a,b,g):
    t0=a
    while t0<b:
        for k in range(3):blip(t0+k*.055,4300,g,.03)
        t0+=R.uniform(.55,.9)
def firecr(a,b,g):
    for _ in range(int((b-a)*9)):tock(R.uniform(a,b),g*R.uniform(.3,1),R.uniform(1200,3200))
crick(5.0,8.5,.022);firecr(4.9,10.9,.05);groove2(5.0,8.4,.5,.3,1,12,0,.0)
snore(7.35,.10);snore(8.0,.08)
hum(8.45,11.05,92,.55,1,.4,fi=1.3);
for k in range(16):ding(8.8+k*.13,1500+R.uniform(-150,150),.022,.3)
put(M,9.5,pz(76,.3),.35);pop(9.5,.3,420)
groove2(9.75,10.95,.8,1,0)
# 3 kosu ve cig
hum(10.95,13.95,95,.34,1,.4);groove2(11.0,13.8,1,1.2,1,12,2);runst(12.3,13.85,8,.22)
slide(13.9,.35,900,300,.10);whoosh(13.9,.7,.4)
hum(13.95,19.7,95,.70,1,.7);hum(14.1,19.7,142.5,.26,1,.6,p=.3)
t=tt(5.0);put(L,13.95,flt(noise(5.0)[:len(t)],250,3000)*np.minimum(1,np.minimum(t/.4,(5-t)/1.2))*(.7+.3*np.sin(t*9)),.30)
groove2(14.0,18.7,1.05,1.3,1,12,0)
for k in range(6):thud(17.35+k*.24,.16+.03*k)
slide(17.25,1.4,700,220,.07);put(M,18.78,boom(),.8);thud(18.78,.45);whoosh(18.75,.9,.35)
for q,m in enumerate((64,63,62)):put(M,19.0+q*.17,kal(m,.6),.25)
# 4 on kilometre
hum(19.7,24.65,98,.36,1,.8);hum(19.7,24.65,147,.16,1,.8,p=-.3);wind(19.7,21.6,.28)
groove2(19.75,24.5,1,1.1,1,12,0)
for k in range(22):ding(21.25+k*.105,2350+R.uniform(-120,120),.02,.3)
for k in range(18):tik(22.4+k*.105,.10,1800)
# 5 buyutec
for q,m in enumerate((69,72,76)):put(M,24.75+q*.26,kal(m,.9),.26)
hum(24.6,27.1,92,.14,1,.2);slide(26.0,1.1,320,1150,.07);whoosh(26.2,.95,.3)
# 6 taneler: once dagınik, sonra ritimde
for k in range(62):a=R.uniform(27.15,32.85);tock(a,.16*R.uniform(.5,1),R.uniform(420,1100));
for k in range(12):pop(R.uniform(27.2,32.7),.07,R.uniform(300,700))
groove2(27.2,32.9,.55,.35,1,12,0)
for f in(83,97,112,126):hum(27.1,33.2,f*R.uniform(.97,1.03),.07,3,.2,fo=.6)
hum(32.9,38.3,97,.36,.3,.6,fi=.7);groove2(33.0,41.9,1.05,1.25,1,12,0)
nb=0
while 33.04+nb*BT<34.95:
    tock(33.04+nb*BT,.5,520);thud(33.04+nb*BT,.22);nb+=1
# 7 tribun: alkis tek vurus
while 33.04+nb*BT<38.3:
    a=33.04+nb*BT
    for _ in range(26):
        t=tt(.05);put(L,a+R.uniform(0,.022),flt(noise(.05)[:len(t)],800,4500)*np.exp(-t*110),.16*R.uniform(.4,1),R.uniform(-.8,.8))
    nb+=1
crowd(35.0,38.4,.13)
# 8 hoparlor
hum(38.3,41.95,97,.46,.4,.3,fi=.05)
while 33.04+nb*BT<41.9:put(M,33.04+nb*BT,boom(),.48);nb+=1
# 9 koro: tane irilestikce ses kalinlasir, su gelince susar
for a,f,g in((42.0,392,.30),(42.5,261.6,.36),(43.0,174.6,.42),(43.52,98,.62)):hum(a,a+.52,f,g,.6,1.0,fi=.03,fo=.08);put(M,a,kal(81-0 if f>300 else 76 if f>200 else 69 if f>150 else 57,.8),.18)
for f,g in((392,.14),(261.6,.17),(174.6,.2),(98,.34)):hum(44.05,45.2,f*1.0,g,.8,1.0,fi=.05,fo=.25)
slide(45.15,.5,300,140,.07)
t=tt(1.7);put(L,44.85,flt(noise(1.7)[:len(t)],1200,7000)*np.minimum(1,np.minimum(t/.2,(1.7-t)/.5)),.13)
for k in range(26):bubble(45.4+k*.045,.07)
for q,m in enumerate((64,60)):put(M,46.1+q*.24,kal(m,.6),.2)
# 10 ninni
crick(46.9,54.2,.018);firecr(46.8,54.3,.05)
hum(46.85,48.9,95,.20,1,.5);snore(51.7,.05);snore(53.0,.05)
def ninni(a,seq,g):
    t=a
    for m,d in seq:
        if m:put(M,t,kal(m,1.8),g,-.1);hum(t,t+d*BT*1.05,hz(m-24),.20,.6,.9,M,.1,.08,.12)
        t+=d*BT
ninni(48.95,[(69,1),(72,.5),(76,1.5),(74,1),(72,.5),(74,1.5),(72,1),(69,.5),(67,1.5),(69,1.6)],.26)
for k,(r,c) in enumerate(((45,(57,60,64)),(41,(57,60,65)),(43,(55,59,62)),(45,(57,60,64)))):
    a=48.95+k*1.3
    if a<53.6:put(M,a,pad(c,min(1.9,54.4-a)),.13);put(M,a,bas(r,.8),.22)
ding(53.45,2093,.10,.3);ding(53.53,2637,.07,.3)
for i,m in enumerate((57,64,69,72,76)):put(M,54.0+i*.02-.25,kal(m,1.2),.13)
bg=(M+L*.5)[:n];w=bg.copy()
for dl,g in[(.031,.13),(.067,.10),(.113,.07)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.0);w=w[:int(54.5*sr)];w[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
