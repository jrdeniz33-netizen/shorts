s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
R=np.random.default_rng(77)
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

# ==== esneme: uykulu gece cazi: yuruyen kontrbas + vibrafon + firca + esneyen trombon; okul kismi hizli, uzay ninni valsi
def esn(a,d,f0,g,p=0,f=1):
    # esneme: agiz acilirken yukselen, sonra uzun dusen trombon-insan arasi ses
    t=tt(d);u=t/d;fr=f0*np.where(u<.28,1+.45*np.sin(u/.28*np.pi/2),1.45-.75*np.clip((u-.28)/.72,0,1)**1.15)*(1+.012*np.sin(2*np.pi*5.5*t)*u);ph=2*np.pi*np.cumsum(fr)/sr
    x=sum(np.sin(ph*k)*w for k,w in((1,1),(2,.75),(3,.5),(4,.32),(5,.2),(6,.1)));o=np.sin(np.pi*np.clip(u*1.15,0,1))**.8;x=flt(x,120,900)*.55+flt(x,500,2200)*.45*o
    put(L,a,(x+flt(noise(d)[:len(t)],500,2600)*.22*o)*np.sin(np.pi*u)**.6*.3,g,p)
def bass(m,d=.42):t=tt(d);h=hz(m);return (np.sin(2*np.pi*h*t)+.55*np.sin(4*np.pi*h*t)+.22*np.sin(6*np.pi*h*t))*np.exp(-t*5.5)*np.minimum(1,t/.006)+flt(R.normal(size=len(t)),600,2400)*np.exp(-t*90)*.10
def brush(d=.16,g=1):t=tt(d);return flt(R.normal(size=len(t)),2500,9000)*np.sin(np.pi*t/d)**1.5*.35*g
def vb(m,d=.9):t=tt(d);h=hz(m);return (np.sin(2*np.pi*h*t)+.28*np.sin(8*np.pi*h*t)*np.exp(-t*9))*(1+.25*np.sin(2*np.pi*5*t))*np.exp(-t*3.2)*np.minimum(1,t/.004)
def mute(m,d):t=tt(d);h=hz(m)*(1+.008*np.sin(2*np.pi*5.6*t));p=np.cumsum(h)/sr;return flt(2*(p%1)-1,700,2600)*np.minimum(1,t/.03)*np.minimum(1,np.maximum(0,d-t)/.06)*.5
WB=[[38,41,45,48],[43,47,50,53],[36,40,43,45],[45,43,41,40]]
CH4=[(60,65,69),(59,65,69),(59,64,67),(61,64,67)]
VM=[(0,77,1),(1.67,76,.5),(2,74,1),(3.67,69,1),(4,71,1.2),(5.67,74,.5),(6,77,1),(7.67,76,1),(8,79,1),(9.67,76,.5),(10,72,1),(11.67,67,1),(12,69,1.2),(13.67,73,.5),(14,76,1),(15.67,81,1)]
def caz(a,b,bpm=116,g=1,lead=1,k0=0,tr=0,dr=1):
    q=60/bpm;n=0
    while a+n*q<b-.05:
        t=a+n*q;i=((n+k0)//4)%4;j=(n+k0)%4
        put(M,t,bass(WB[i][j]+tr,.5),.62*g);
        if dr:
            put(M,t,brush(.14,1 if j%2 else .6),.5*g*dr,-.3);put(M,t+q*.667,brush(.09,.6),.4*g*dr,-.3)
            if j%2:put(M,t,tek(),.06*g*dr)
        if j in(1,3):
            for m in CH4[i]:put(M,t+(.667*q if j==3 else 0),vb(m+tr,.5),.09*g,.3)
        n+=1
    if lead:
        for r in range(8):
            for (x,m,d) in VM:
                t=a+(x-k0+r*16)*q
                if a-.01<=t<b-.1:put(M,t,vb(m+12*(lead>1)+tr,.9*d),.26*g,-.25);put(M,t,mute(m-12+tr,q*.8*d),.06*g,.25) if lead>.9 else None
def tick(a,b,st,g=.05,f=1900):
    k=0
    while a+k*st<b:tock(a+k*st,g*(1 if k%2 else .7),f*(1 if k%2 else .8));k+=1
# 0 kanca
esn(.0,2.0,210,.95);whoosh(.0,.6,.25);pop(.76,.35,420);slid(.8,.7,380,900,.07,.4);slid(1.9,.5,600,1500,.06);caz(.35,2.45,116,.6,0,0)
for q,m in enumerate((74,77,81,86)):put(M,1.95+q*.08,vb(m,.7),.13)
# 1 kuyruk
caz(2.5,8.1,116,.95,1,0)
for i,(a,f) in enumerate(((2.78,170),(3.44,330),(4.07,230),(4.74,180))):pop(a,.3,420+70*i);esn(a+.05,1.25,f,.42,(-.4,-.1,.2,.4)[i]);slid(a-.28,.26,900,420,.06)
# 2 us
wind(5.5,8.2,.10,200,900);put(M,5.55,pad((50,57,62),2.5),.16);ding(5.7,880,.05)
# 3 rasim
caz(8.2,10.9,116,.85,0,0);tick(8.2,10.9,.2632,.07);
for i in range(5):ding(8.2+i*.53,1760,.045)
slid(9.1,1.6,140,330,.07);put(M,10.3,snare(),.07)
for k in range(10):put(M,10.35+k*.065,snare(),.04+.006*k)
esn(11.02,1.5,185,.95);pop(11.76,.3,420)
# 4 sule
caz(12.5,15.4,116,.8,1,4);slid(12.6,.5,420,760,.05,-.5);slid(13.3,.7,760,500,.05,-.3);squeak(13.7,.03,700,.3);slid(14.1,.42,500,1500,.08);pop(14.51,.35,500);esn(14.55,1.25,360,.8)
# 5 dalga
caz(15.5,19.45,132,1.1,2,0)
for i in range(13):
    a=15.55+i*.135;pop(a,.12,450+35*i);esn(a+.03,R.uniform(.8,1.2),R.uniform(170,420),.17,.8-i*.125)
for i in range(14):esn(17.6+R.uniform(0,.8),R.uniform(1.0,1.5),R.uniform(150,430),.15,R.uniform(-.8,.8))
fizz(16.4,18.8,.018);esn(18.0,1.5,185,.4)
# 6 yasak
tuba_=[38,38,41,38,43,41]
for k in range(8):put(M,19.6+k*.22,tuba([38,38,41,38,43,41,38,37][k],.2),.5);put(M,19.6+k*.22,tek(),.10)
squeak(19.68,.05,1500,.25);slid(20.8,.5,1300,300,.08);bang(21.36,.28);thud(21.36,1.0)
for k in range(8):ding(21.36+k*.05,1500+R.uniform(-400,900),.03)
for m in(50,56,62):put(M,21.36,brass(m,.6),.16)
# 7 tutma
for k in range(int(3.2/.16)):
    a=22.2+k*.16;put(M,a,pz(50+k//2,.2),.28);put(M,a+.08,pz(62+k//2,.15),.12,.4)
t=tt(3.1);put(L,22.35,flt(noise(3.1)[:len(t)],hi=240)*(t/3.1)**2,.6);slid(22.4,3.0,150,620,.07)
for a in(22.6,23.3,23.9,24.4,24.8,25.1,25.3):squeak(a,.035,R.uniform(380,700),.3)
# 8 kopek
caz(25.55,28.0,112,.75,1,0)
def hav(a,g):t=tt(.16);put(L,a,flt(2*((np.cumsum(520*np.exp(-t*7))/sr)%1)-1,300,2600)*np.exp(-t*14)*np.minimum(1,t/.01),g)
hav(25.7,.3);hav(25.92,.26);slid(26.62,.36,800,350,.07);pop(26.99,.3,420);esn(27.05,1.2,430,.85);slid(27.9,.25,900,1900,.05)
for i in range(6):esn(27.5+R.uniform(0,.3),1.0,R.uniform(170,400),.10,R.uniform(-.8,.8))
# 9 soru
put(M,28.15,pad((50,54,57,61),1.9),.24);ding(28.8,1397,.07);ding(28.98,1760,.06);whoosh(29.35,.6,.4)
# 10 okul
caz(29.95,35.6,138,.85,2,0,5)
ding(30.0,2093,.08);ding(30.12,2093,.08);ding(30.24,2093,.08)
esn(32.4,1.5,185,.35);slid(32.35,.2,700,1400,.07)
for i in range(7):put(L,34.1+i*.11,flt(noise(.09),1500,6000)*np.sin(np.pi*np.arange(int(.09*sr))/(.09*sr)),.10)
for q,m in enumerate((79,83,86,91)):put(M,34.97+q*.07,vb(m,.7),.18)
pop(34.97,.3,500)
# 11 kopya
caz(35.65,38.5,176,1.05,2,0,7)
for i in range(12):thud(35.75+i*.23,.18);squeak(35.7+i*.46,.03,1000,.16) if i<6 else None
for i in range(40):put(L,35.8+i*.066,flt(noise(.05),1500,7000)*np.hanning(int(.05*sr)),.09,R.uniform(-.6,.6))
for i in range(8):pop(35.77+i*.24,.14,420+70*i)
# 12 deney
caz(38.6,42.0,112,.75,1,8);tick(38.7,42.0,.268,.04,2300);esn(39.1,1.3,220,.28,-.5);esn(40.9,1.1,220,.24,-.5)
slid(39.4,2.1,240,1250,.055,.3)
for a in(39.6,40.1,40.6,41.0,41.3):squeak(a,.03,R.uniform(420,760),.28)
ding(41.42,2093,.10);ding(41.54,2637,.08)
# 13 nobetci
wind(42.05,44.8,.08,200,900)
for k in range(6):put(L,42.2+k*.42,np.sin(2*np.pi*4200*tt(.16))*(np.sin(2*np.pi*28*tt(.16))>0)*np.sin(np.pi*tt(.16)/.16),.018,.6)
for q,m in enumerate((74,81,77,84)):put(M,42.35+q*.13,vb(m,1.0),.14)
caz(42.1,43.7,100,.6,0,0,0,.5);esn(43.74,1.2,150,.8)
# 14 dusus
LUL=[(81,1),(77,.5),(74,1),(81,1),(77,.5),(74,1)]
a=44.95
for m,d in LUL:
    if a<46.8:put(M,a,vb(m,1.2),.22);a+=.34*d
put(M,44.9,pad((50,53,57),2.0),.18);esn(44.9,.95,185,.35)
for k in range(2):snore(45.75+k*.7,.16)
slid(46.9,.22,900,180,.14);thud(47.12,1.1);bang(47.13,.18);boing(47.15,.20,150,.5)
for k in range(5):put(L,47.15+k*.11,brass(81 if k%2 else 76,.1),.07)
# 15 kalkis
t=tt(2.6);e=np.minimum(1,t/.25)*np.where(t>1.2,np.exp(-(t-1.2)*2.2),1);put(L,47.72,flt(noise(2.6)[:len(t)],40,420)*e,1.1);put(L,47.72,flt(noise(2.6)[:len(t)],900,5000)*e*(.7+.3*np.sin(2*np.pi*17*t)),.10)
for q,(m,d) in enumerate(((50,.25),(57,.25),(62,.9))):
    for x in(0,4,7):put(M,47.95+q*.26,brass(m+x,d),.16)
for k in range(8):put(M,47.95+k*.13,boom(),.16)
# 16 uzay, 17 ay: ninni valsi
put(M,49.3,pad((50,57,61,66),3.4),.34);put(M,52.2,pad((43,55,59,62),2.4),.30);put(M,54.3,pad((50,57,62,66),2.3),.30)
NV=[(78,2),(81,1),(76,2),(74,1),(78,2),(83,1),(81,3),(79,2),(83,1),(78,2),(74,1),(76,2),(73,1),(74,3)];a=49.35;S=.262
for m,d in NV:
    if a<56:put(M,a,vb(m,1.3),.24,-.2);put(M,a,bell(m+12,1.2),.05,.3)
    a+=S*d
for k in range(8):
    b=49.35+k*3*S;r=[38,43,38,45,43,38,45,38][k];put(M,b,bass(r,.6),.42)
    for x in(1,2):
        for m in(62,66,69) if r==38 else (59,62,67) if r==43 else (61,64,67):put(M,b+x*S,vb(m,.4),.06,.3)
slid(51.8,1.3,900,420,.05,.3);esn(52.2,1.25,92,1.25);esn(52.2,1.25,184,.35);pop(53.16,.5,220);boing(53.3,.16,110,.5)
for q in range(3):pop(53.6+q*.10,.10,600+120*q)
ding(54.45,2093,.09);esn(54.9,1.65,98,.9);esn(55.05,1.3,420,.35,.3)
put(M,55.95,vb(86,.7),.2)
D_=56.6;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
for a in range(0,56,2):print(a,round(20*np.log10(1e-6+np.sqrt((w[a*sr:(a+2)*sr]**2).mean())),1),end=' | ')
