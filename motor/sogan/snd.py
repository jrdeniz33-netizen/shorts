s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
# ==== sogan: meydan yarismasi, akordeon tarantellasi 6/8 + tef + tuba; aglama kisminda agit tangosu; final Sol major
BT=60/138;R=np.random.default_rng(91);E8=BT/3
def slid(a,d,f0,f1,g,p=0):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**.6,g,p)
def pt(a,g=.3,p=0,f=None):
    f=f or R.uniform(330,620);t=tt(.10);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+2.2*np.exp(-t*90)))/sr)*np.exp(-t*48)+.7*flt(noise(.10)[:len(t)],900,7000)*np.exp(-t*85),g,p)
def boing(a,g,f=140,d=.7):t=tt(d);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+.6*np.sin(2*np.pi*9*t)*np.exp(-t*4)))/sr)*np.exp(-t*4),g)
def squeak(a,g,f=900,d=.3):t=tt(d);put(L,a,flt(np.sign(np.sin(2*np.pi*np.cumsum(f+180*np.sin(2*np.pi*9*t))/sr)),700,4000)*np.sin(np.pi*t/d),g)
def acc(m,d,g=1):
    t=tt(d);x=0
    for dt in(-.0045,0,.005):
        p=np.cumsum(hz(m)*(1+dt)*np.ones(len(t)))/sr;x=x+sum(np.sin(2*np.pi*p*k)*w for k,w in((1,.7),(2,.6),(3,.55),(4,.3),(5,.28),(7,.14)))
    return flt(x,180,4200)*np.minimum(1,t/.018)*np.minimum(1,np.maximum(0,d-t)/.03)*.16*g
def tef(g=1):t=tt(.13);return g*(flt(R.normal(size=len(t)),5000,13000)*np.exp(-t*34)*.5+sum(np.sin(2*np.pi*f*t) for f in(5900,7300,8800))*np.exp(-t*26)*.12)
def wail(a,d,f,g,p=0):
    # sulu goz aglamasi: iki notali hickirik
    t=tt(d);u=t/d;fr=f*(1.25-.38*u)*(1+.05*np.sin(2*np.pi*8*t));ph=2*np.pi*np.cumsum(fr)/sr;put(L,a,flt(sum(np.sin(ph*k)*w for k,w in((1,1),(2,.7),(3,.4),(4,.2))),250,2600)*np.sin(np.pi*u)**.7*.35,g,p)
def spray(a,b,g):t=tt(b-a);put(L,a,flt(noise(b-a)[:len(t)],1800,9000)*np.minimum(1,np.minimum(t/.02,(b-a-t)/.12)),g)
def chop(a,g):tock(a,g,520);tock(a,g*.8,1500);thud(a,g*.7)
CD=[(43,(62,67,70)),(43,(62,67,70)),(48,(63,67,72)),(50,(62,66,69)),(51,(63,67,70)),(48,(63,67,72)),(50,(62,66,69)),(43,(62,67,70))]
ML=[[79,78,79,82,79,74],[79,81,82,86,82,79],[84,83,84,87,84,79],[81,78,81,84,81,78],[82,79,82,87,82,79],[84,82,79,75,79,84],[81,82,84,86,84,81],[79,None,79,79,None,None]]
def tar(a,b,g=1,lead=1,dr=1,k0=0,tr=0,CD=None,ML=None):
    CD=CD or globals()['CD'];ML=ML or globals()['ML'];n=0
    while a+n*E8<b-.04:
        t=a+n*E8;q=n%6;i=(n//6+k0)%8;r,c=CD[i]
        if q==0:put(M,t,tuba(r-12+tr if r>45 else r+tr,.3),.55*g)
        if q==3:put(M,t,tuba(r-5+tr,.26),.42*g)
        if q in(2,5):
            for m in c:put(M,t,acc(m+tr,E8*.8),.26*g,.3)
        if dr:put(M,t,tef(1 if q in(0,3) else .5),.13*g*dr,-.35)
        if dr and q==0:put(M,t,boom(),.18*g*dr)
        if lead and ML[i][q]:put(M,t,acc(ML[i][q]+tr,E8*.92),.55*g*lead,-.25)
        n+=1
TG=[(43,(58,62,67)),(41,(57,62,65)),(39,(55,58,63)),(38,(54,57,62))]
def agit(a,b,g=1,sp=.36):
    n=0;T=[79,None,78,79,82,None,81,79,77,None,75,77,79,None,78,None]
    while a+n*sp<b-.05:
        t=a+n*sp;r,c=TG[(n//4)%4]
        if n%4 in(0,3):put(M,t,tuba(r,.32),.5*g)
        if n%2==0:
            for m in c:put(M,t,acc(m,sp*.55),.3*g,.3)
        m=T[n%16]
        if m:put(M,t,acc(m,sp*1.6),.5*g,-.25);put(M,t,clar(m-12,sp*1.5),.10*g,.2)
        n+=1
# 0 kanca
for q in range(9):put(M,.05+q*.21,pz(55+q,.25),.16)
squeak(.7,.05,300,1.2);slid(1.0,1.0,180,520,.10);pop(2.06,.5,260);spray(2.06,2.76,.13)
for q in range(8):pt(2.2+q*.075,.10,R.uniform(-.4,.4),700)
put(M,2.12,acc(67,.4),.5);put(M,2.12,acc(73,.4),.5);boing(2.14,.16)
# yaris
tar(2.95,4.45,.95,1,1.4,4);runst(2.95,4.4,13,.08);slid(2.98,.4,500,1800,.10,-.4);slid(3.12,.45,520,1900,.08,.3);whoosh(3.05,.5,.3);ding(3.72,1760,.12);ding(3.84,2217,.12);clap(3.8,4.45,.05)
# meydan
tar(4.55,8.95,1.0,1,1.1,0);crowd(4.5,7.1,.10);clap(4.6,6.9,.05);whoosh(4.6,1.6,.2)
C1=[9.05,9.62,12.02,12.34,12.62,12.86,13.06,13.24,13.40,13.56,13.72,13.88,14.04]
for i,c in enumerate(C1):chop(c,.34 if i<2 else .24);pop(c+.01,.14,500+40*i);spray(c+.01,c+(.35 if i<2 else .12),.06)
boing(9.08,.18,170,.5);boing(9.65,.14,190,.5)
for q,m in enumerate((69,68,67,66)):put(M,10.35+q*.14,acc(m,.13),.55)
fizz(10.4,11.3,.05);wail(11.0,.7,520,.20)
for q in range(14):put(M,11.8+q*.16,tuba(38+q//2,.13),.34+.012*q)
rise(13.5,.05)
# aglayanlar
agit(14.1,19.55,1.0)
for a,f,p in((14.3,700,-.5),(14.55,380,0),(14.8,560,.5),(15.1,680,-.5),(15.3,400,.1)):wail(a,.55,f,.13,p)
for i in range(16):wail(15.9+R.uniform(0,1.1),.5,R.uniform(350,780),.05,R.uniform(-.8,.8))
crowd(15.85,17.3,.12);spray(15.9,17.2,.03)
thud(18.36,.35);bell_=lambda a,g:put(L,a,bell(43,1.6),g);bell_(18.36,.3);splash(18.5,.12);spray(18.4,19.6,.05);wail(18.45,.9,210,.20)
# feride
for q,(m) in enumerate((67,71,74,79)):put(M,19.75+q*.09,bell(m+12,.9),.08)
MJ=[(43,(62,67,71)),(48,(64,67,72)),(50,(62,66,69)),(43,(62,67,71))]*2;MM=[[83,None,81,79,None,None],[84,None,83,79,None,None],[81,None,79,78,None,None],[79,None,None,83,None,None]]*2
def lal(a,b,g=.8):
    n=0;S=.21
    while a+n*S<b-.05:
        t=a+n*S;i=(n//6)%4;q=n%6;r,c=MJ[i]
        if q==0:put(M,t,pz(r,.4),.4*g)
        if q in(2,4):
            for m in c:put(M,t,pz(m,.2),.13*g,.3)
        if MM[i][q]:put(M,t,vib(MM[i][q],.8),.17*g,-.2)
        n+=1
lal(20.1,24.4)
for k in range(6):slid(20.75+k*.6,.22,2400,3400,.018)
ding(22.95,2637,.10);ding(23.07,3136,.08);wail(19.75,.6,480,.08,-.6)
# soru
put(M,24.6,pad((50,54,57),1.9),.22);ding(25.15,1397,.08);ding(25.33,1760,.07);wail(24.8,.6,480,.06,-.5);whoosh(25.8,.6,.3)
# ketcap
tar(26.45,27.4,.7,0,.7);slid(27.4,.65,300,1300,.12);
for k in range(5):tock(27.45+k*.12,.10,900)
pop(27.75,.4,240);whoosh(27.6,.4,.3);tar(28.05,29.6,.7,1,.7,4);squeak(28.8,.06,260,.7);boing(28.35,.10,120)
# kesit
for k in range(int((34.4-29.8)/.42)):
    a=29.8+k*.42;put(M,a,tuba([38,38,39,41,42,43,44,45,46,47,48,49][min(11,k)],.36),.34);put(M,a+.21,pz(62+k%4,.2),.10,.3)
thud(30.2,.3);squeak(30.4,.05,220,.6);squeak(31.6,.07,190,.7)
t=tt(1.9);put(L,32.6,flt(noise(1.9)[:len(t)],hi=260)*(t/1.9)**2,.7);slid(32.6,1.9,160,900,.13)
for k in range(16):tock(32.6+1.85*(1-(1-k/16)**1.7),.10,700+40*k)
bang(34.5,.55);thud(34.5,1.0);pop(34.5,.5,200);spray(34.52,37.3,.075)
for i in range(26):pop(34.6+i*.1,.07,R.uniform(420,950))
tar(34.65,37.35,1.0,1,1.5,0)
# goz
put(M,37.5,pad((43,46,50),2.0),.22);slid(38.0,.7,180,420,.08);fizz(38.0,39.3,.035)
for q,m in enumerate((55,56,57,58,59)):put(M,38.55+q*.17,tuba(m-12,.15),.34)
pop(39.44,.35,900);squeak(39.46,.09,1200,.3);boing(39.48,.16,220,.5)
for q in range(4):put(L,40.3+q*.2,brass(74 if q%2 else 69,.17),.11)
spray(40.85,41.9,.09);tar(40.35,42.5,.9,1,1.3,2);splash(41.0,.2);wind(41.0,42.6,.10,500,3000);slid(41.35,.5,900,2200,.07,.5)
# keskin
lal(42.7,46.2,.85);slid(43.5,2.1,1900,2900,.022);ding(43.65,2637,.06)
for q,m in enumerate((79,83,86)):put(M,45.75+q*.1,bell(m,.8),.10)
# bileme + kesim
for (a,b) in((46.42,47.2),(47.35,48.4)):
    t=tt(b-a);put(L,a,flt(noise(b-a)[:len(t)],2600,9000)*(.6+.4*np.sin(2*np.pi*22*t))*np.minimum(1,np.minimum(t/.05,(b-a-t)/.08)),.10);put(L,a,np.sin(2*np.pi*(2300*t+260*t*t))*np.minimum(1,np.minimum(t/.05,(b-a-t)/.08)),.018)
tar(46.4,48.4,.95,1,1.2,0);ding(47.7,3136,.14)
MJT=[(43,(62,67,71)),(43,(62,67,71)),(48,(64,67,72)),(50,(62,66,69)),(52,(64,67,71)),(48,(64,67,72)),(50,(62,66,69)),(43,(62,67,71))];MLT=[[79,78,79,83,79,74],[79,81,83,86,83,79],[84,83,84,88,84,79],[81,78,81,84,81,78],[83,79,83,88,83,79],[84,83,79,76,79,84],[81,83,84,86,84,81],[79,None,79,79,None,None]]
tar(48.55,52.05,.95,1,1.2,0,0,MJT,MLT)
for c in(49.0,49.4,49.8,50.2):tock(c,.14,800);slid(c-.1,.14,2400,3400,.018)
ding(49.85,2637,.09);crowd(50.6,52.1,.11);clap(50.6,52.0,.09)
for q,m in enumerate((67,71,74,79)):put(M,50.65+q*.1,brass(m,.16),.18)
# juri
squeak(52.1,.05,700,.2)
for k in range(12):put(L,52.3+k*.115,snare(),.07+.006*k)
put(M,53.75,acc(62,.2),.4)
bang(53.98,.2);thud(53.98,.6);thud(54.52,.7);thud(54.66,.6)
for m in(50,57,62,66):put(M,53.98,brass(m,.35),.13);put(M,54.54,brass(m+1,.8),.17)
crowd(54.6,55.7,.12)
# final
for q,m in enumerate((67,66,65,64)):put(M,55.8+q*.13,brass(m-7,.13,1300),.22)
wail(56.15,1.0,560,.24);wail(57.2,.9,540,.20);spray(56.3,58.3,.035)
tar(56.35,58.0,1.15,1,1.5,6,0,MJT,MLT);clap(56.4,58.2,.07);crowd(56.4,58.4,.09)
for i in range(10):pop(56.5+i*.12,.05,600+60*i)
for m in(43,55,62,67,71,79):put(M,58.02,acc(m,.36),.34)
put(M,58.02,boom(),.3)
D_=58.5;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
for a in range(0,58,2):print(a,round(20*np.log10(1e-6+np.sqrt((w[a*sr:(a+2)*sr]**2).mean())),1),end=' | ')
