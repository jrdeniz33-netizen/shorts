s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')])
# ==== vombat: marimba + tuba + tahta blok, 116 bpm, Fa major, muzip yuruyus
BT=60/116;G0=0.0
def mar(m,d=.7):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*9.2*f*t)*np.exp(-t*60))*np.exp(-t*8)*np.minimum(1,t/.002)
def tb(m,d=.34):t=tt(d);f=hz(m)*(1-.03*np.exp(-t*40));p=np.cumsum(np.broadcast_to(f,t.shape))/sr;return flt(sum(np.sin(2*np.pi*p*k)/k for k in(1,2,3,4,5)),hi=620)*np.minimum(1,t/.018)*np.exp(-t*4.5)*np.minimum(1,(d-t)/.03)
def wbk(f=900):t=tt(.07);return np.sin(2*np.pi*f*t)*np.exp(-t*75)+.4*np.sin(2*np.pi*f*1.51*t)*np.exp(-t*95)
def shk(d=.07):t=tt(d);return flt(R.normal(size=len(t)),5000,12000)*np.sin(np.pi*t/d)**2
ROOT=[41,38,43,36];CHD=[(65,69,72),(62,65,69),(62,67,70),(64,67,72)]
MEL=[[(0,77),(.5,76),(1,77),(1.75,81),(2.5,79),(3,77)],[(0,74),(.5,77),(1.5,74),(2,72),(2.5,69),(3.5,72)],[(0,70),(.5,74),(1,79),(1.75,77),(2.5,74),(3,70)],[(0,72),(.5,76),(1,79),(1.5,82),(2.5,79),(3,76),(3.5,72)]]
def band(a,b,g=1,lead=1,dr=1,tr=0,mn=0,k0=0):
    n=int(np.ceil((a-G0)/BT-1e-6));n0=n
    while G0+n*BT<b-.05:
        t=G0+n*BT;q=n%4;br=(n//4+k0)%4;c=CHD[br]
        put(M,t,tb(ROOT[br]+tr+(7 if q==2 else 0)) if q in(0,2) else tb(ROOT[br]+tr+12,.16)*.4,.42*g)
        for j,m in enumerate(c):put(M,t+BT/2,mar(m+tr-(1 if mn and m%12==9 else 0),.4),.09*g,.3)
        if dr:
            put(M,t+BT/2,wbk(1050),.13*g*dr,-.3)
            if q%2==0:put(M,t,boom(),.26*g*dr)
            for h in(0,.5):put(M,t+h*BT,shk(),(.06 if h==0 else .11)*g*dr,.4)
        if lead and q==0:
            for o,m in MEL[br]:
                u=t+o*BT
                if a<=u<b-.05:
                    m2=m-(1 if mn and m%12==9 else 0);put(M,u,mar(m2+tr),.27*g*lead,-.15);put(M,u,mar(m2+tr+12,.4),.07*g*lead,.2)
        n+=1
def bubble(a,g=.1):t=tt(.08);f=400+2200*t+R.uniform(0,400);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*26),g,R.uniform(-.6,.6))
def plop(a,g=.3,f=260):t=tt(.16);q=f+900*np.clip(t/.09,0,1)**2;put(L,a,np.sin(2*np.pi*np.cumsum(q)/sr)*np.exp(-t*20)*np.minimum(1,t/.004),g)
def squish(a,d,g,p=0):t=tt(d);put(L,a,flt(noise(d)[:len(t)],180,900)*np.sin(np.pi*t/d)**2*(1+.6*np.sin(2*np.pi*34*t)),g,p)
def crick(a,b,g):
    t0=a
    while t0<b:
        for k in range(3):blip(t0+k*.055,4200,g,.03)
        t0+=R.uniform(.55,.9)
# 0 kanca
for T in(0.02,.75,1.4,2.0,2.55):plop(T,.40);whoosh(T,.3,.12)
for T in(.3,1.17,1.82,2.42,2.97):thud(T,.42);tock(T,.16,480)
band(0,4.2,1);ding(3.32,1568,.12);ding(3.40,2093,.10)
# 1 gece uretimi: her kup bir tik
crick(4.4,14,.018);band(4.25,7.4,.95,1,1.3,2)
for i in range(100):
    T=4.32+2.85*(i/100)**.85
    if i%2==0:tock(T,.16,380+i*7)
runst(4.3,7.4,9,.10);ding(7.2,1760,.14)
# 2 kaya, kutuk, mektup
band(7.45,14.05,.85,1,.7)
for i in range(6):tock(7.5+i*.13,.2,420+40*i);tock(9.15+i*.24,.24,460+50*i)
whoosh(8.42,.55,.3);thud(8.98,.4);runst(10.35,11.4,6,.08)
for k in range(5):squish(11.5+k*.12,.08,.10)
slide(12.0,.25,500,900,.05);slide(12.7,.22,300,1000,.08);thud(12.95,.25)
for m,o in((77,0),(81,.12),(84,.24)):put(M,12.9+o,mar(m,1),.2)
# 3 Kenan kiskanir
band(14.1,16.95,.75,.7,.8,-2,1);slide(15.0,.5,420,300,.05)
for T in(16.15,16.5,16.85):thud(T,.22);slide(T-.2,.18,300,620,.05)
# 4 toplar
band(16.95,19.5,.95,1,1,0)
for T in(17.75,18.3,18.85):thud(T+.2,.28);pop(T+.2,.16,320)
wind(19.55,20.2,.12);slide(19.3,.35,880,520,.06)
band(19.6,23.05,1.05,1,1.7,3)
for r in(19.6,20.0,20.42):
    for k in range(8):
        T=r+.35+k*.165*(1-.02*k);tock(T,.20,520+R.uniform(-90,90));tock(T+.07,.12,760)
    for e in(2.25,2.8):thud(r+e,.26)
splash(23.1,.42);plop(23.1,.45,180)
for T,f in((23.5,300),(23.92,520)):thud(T,.35);tock(T,.3,f);ding(T,f*5,.05)
for q,m in enumerate((65,64,63,62)):put(M,23.3+q*.15,tb(m-12,.2),.35)
# 5 tahta
band(24.05,28.2,.7,.6,.7,0)
for k in range(5):tik(24.5+k*.22,.09,2300)
for q in(26.62,26.74):t=tt(.24);put(L,q,flt(np.sign(np.sin(2*np.pi*150*t)),80,1600)*np.minimum(1,(.24-t)/.05),.12)
ding(28.0,1568,.14);ding(28.08,2093,.12);whoosh(28.15,.7,.45);slide(28.2,.55,900,180,.08)
# 6-8 bagirsak: kalp atisi gibi bas + sikisma ritmi
for k in range(int((41.8-28.75)/(BT*2))+1):put(M,28.75+k*BT*2,boom(),.42);put(M,28.75+k*BT*2+.18,boom(),.25)
wind(28.7,31.6,.22)
for k in range(16):bubble(28.8+R.uniform(0,2.6),.10)
band(28.8,41.8,.72,.55,.5,-5,0)
t0=31.5
while t0<41.6:
    # sert taraf: sin(11t) tepeleri
    k=np.ceil((11*t0-np.pi/2)/(2*np.pi));T=(k*2*np.pi+np.pi/2)/11
    if T>41.6:break
    squish(T-.08,.16,.22,-.4);squish(T-.08,.16,.22,.4);thud(T,.16);t0=T+.1
for k in range(8):
    T=(k*2*np.pi+np.pi/2+.6+2*np.pi*15)/3.2
    if 31.5<T<41.5:squish(T-.45,.9,.16);slide(T-.4,.8,150,105,.06)
snore(32.6,.05);snore(35.8,.05)
for k in range(24):tik(38.45+k*.115,.10,1500+k*40)
fizz(38.6,41.6,.03)
for q,m in enumerate((65,69,72,77,81)):put(M,40.9+q*.09,mar(m,1),.24)
# 9 hamur
band(41.85,44.8,.95,1,1,0)
for k in range(6):squish(42.0+k*.39,.22,.16);
ding(44.2,2093,.12)
# 10 kup cikar
t=tt(.95);put(L,44.9,np.sin(2*np.pi*np.cumsum(180+260*(t/.95)**2+12*np.sin(t*120))/sr)*np.minimum(1,t/.1)*np.minimum(1,(.95-t)/.03),.09)
for k in range(8):put(M,44.95+k*.11,wbk(600+60*k),.13)
plop(45.84,.6,200);whoosh(45.84,.45,.3);thud(46.29,.4);crowd(46.3,47.3,.10);clap(46.3,47.2,.12)
for q,m in enumerate((77,81,84,89)):put(M,46.3+q*.07,mar(m,1),.28)
# 11 sabah
for a,f in((47.1,2600),(47.6,3000),(48.0,2800)):
    for k in range(3):t=tt(.09);put(L,a+k*.11,np.sin(2*np.pi*np.cumsum(f+900*np.sin(t*70))/sr)*np.sin(np.pi*t/.09),.035,.4)
band(47.0,48.3,.6,.7,0);slide(48.35,.3,400,1100,.08)
band(48.6,52.35,1.1,1,1.4,0)
for k in range(30):tock(49.2+k*.042,.16,420+R.uniform(-60,160))
for k in range(5):tock(50.0+k*.13,.3,500+70*k)
for k in range(4):thud(51.0+k*.3,.16)
wind(52.4,55.2,.12);slide(52.5,.8,520,240,.08)
for q,m in enumerate((65,64,63,62,61)):put(M,52.5+q*.17,tb(m-12,.25),.34)
thud(53.72,.6);t=tt(.5);slide(53.3,.4,900,200,.07)
for q,(m,o) in enumerate(((65,0),(65,.18),(69,.36),(72,.54),(77,.95))):put(M,54.3+o,mar(m,1.2),.32);put(M,54.3+o,mar(m-12,1.2),.2)
put(M,55.25,tb(41,.5),.5);put(M,55.25,boom(),.4)
D_=55.8;bg=(M+L*.55)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
