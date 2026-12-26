s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')])
# ==== pisa: tarantella 6/8 - mandolin tremolo, akordeon, tef; La minor, deprem icin davul ritmi
E=60/132/1.5*1.0;BAR=6*E;G0=0.0
def mand(m,d=.5):t=tt(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*(1+.0005*k*k)*t+dt)*np.exp(-t*(6+2.4*k))/k**.9 for k in range(1,8) for dt in(0,.9));return (x*.4+flt(R.normal(size=len(t)),2000,7000)*np.exp(-t*160)*.25)*np.minimum(1,t/.0015)
def acc(m,d):t=tt(d);f=hz(m);x=0
def acc(m,d):
    t=tt(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*dt*t)/k for k in(1,2,3,4,5,7) for dt in(.997,1.003));return flt(x,hi=3200)*np.minimum(1,t/.02)*np.minimum(1,np.maximum(0,d-t)/.03)*.3
def cb(m,d=.3):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*15))*np.minimum(1,t/.005)*np.exp(-t*6)*np.minimum(1,(d-t)/.03)
def tef(k=1):t=tt(.13);return (flt(R.normal(size=len(t)),6000,13000)*np.exp(-t*34)*(.6+.4*np.sin(2*np.pi*38*t))+.7*k*np.sin(2*np.pi*190*t)*np.exp(-t*45))
CHD=[(57,60,64),(57,60,64),(56,59,64),(57,60,64),(57,62,65),(57,60,64),(56,59,64),(57,60,64)];ROOT=[45,45,40,45,38,45,40,45]
MEL=[[76,76,76,77,76,74],[72,71,72,74,72,71],[71,71,71,72,71,69],[69,None,72,76,None,None],[77,77,77,79,77,76],[76,74,76,77,76,74],[74,72,71,72,71,68],[69,None,76,69,None,None]]
def band(a,b,g=1,lead=1,dr=1,tr=0,k0=0,ac=0):
    n=int(np.ceil((a-G0)/E-1e-6))
    while G0+n*E<b-.05:
        t=G0+n*E;q=n%6;br=(n//6+k0)%8
        if q in(0,3):put(M,t,cb(ROOT[br]+tr+(7 if q==3 else 0)),.40*g)
        else:
            if q in(2,5) or q in(1,4):
                for m in CHD[br]:put(M,t,mand(m+tr,.2),.050*g,.3)
        if dr:put(M,t,tef(1 if q in(0,3) else .1),(.17 if q in(0,3) else .07)*g*dr,-.3)
        m=MEL[br][q]
        if lead and m:
            put(M,t,mand(m+tr),.22*g*lead,-.2);put(M,t+E/2,mand(m+tr,.25),.09*g*lead,-.2)
            if ac:put(M,t,acc(m+tr-12,E*.92),.16*g*ac,.25)
        n+=1
def rum(a,b,g):
    d=b-a;t=tt(d);put(L,a,flt(noise(d)[:len(t)],28,130)*np.minimum(1,np.minimum(t/.12,(d-t)/.3))*(.7+.3*np.sin(2*np.pi*9*t)),g)
def crk(a,g=.2):
    for k in range(4):t=tt(.05);put(L,a+k*.035+R.uniform(0,.02),flt(noise(.05)[:len(t)],900,5000)*np.exp(-t*90),g*R.uniform(.5,1),R.uniform(-.4,.4))
def grow(T,k):tock(T,.28,360+60*k);thud(T+.12,.35);crk(T+.05,.12)
def squish(a,d,g,p=0):t=tt(d);put(L,a,flt(noise(d)[:len(t)],180,900)*np.sin(np.pi*t/d)**2*(1+.6*np.sin(2*np.pi*34*t)),g,p)
def creak(a,d,g,f=90):t=tt(d);q=f*(1+.5*np.sin(np.pi*t/d));put(L,a,flt(2*(np.cumsum(q)/sr%1)-1,300,2200)*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*11*t)),g)
def kampana(a,m,g):t=tt(1.8);f=hz(m);put(L,a,(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*2)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*4))*np.exp(-t*2.6),g)
def tahta(a,g,f=1700):t=tt(.05);put(L,a,np.sin(2*np.pi*f*t)*np.exp(-t*110),g)
def haha(a,g):
    for k in range(5):
        t=tt(.10);f=330-22*k;p=np.cumsum(f*(1+.12*np.sin(np.pi*t/.10)))/sr;put(L,a+k*.135,flt(2*(p%1)-1,500,2300)*np.sin(np.pi*t/.10),g,.2)
# 0 kanca
whoosh(.1,1.3,.35);creak(.0,1.0,.10,70);band(0,2.35,1,1,1,ac=.6);rum(2.42,4.0,.95);band(2.42,4.15,.7,.7,1.2,0,2)
for k in range(5):kampana(2.5+k*.33,81 if k%2 else 76,.09)
for k in range(9):squish(2.45+k*.16,.12,.12)
ding(3.45,1568,.10)
# 1 insa
thud(4.28,.5);band(4.2,9.3,.9,1,1,0,0,.5)
for T in(6.15,6.575,7.0):squish(T-.04,.16,.35);pop(T,.10,260)
for k,T in enumerate((7.05,7.75,8.45)):grow(T,k);squish(T,.25,.35)
for k in range(9):tock(5.0+k*.0,0,700)
# 2 egilir
band(9.3,10.3,.8,.8,.8);tock(9.78,.3,900);creak(10.32,1.15,.32,60);squish(10.45,.5,.45);slide(10.35,.8,620,210,.10);thud(10.85,.4);kampana(11.0,69,.10)
# 3 ust katlar, muz
band(11.62,15.9,1,1,1.1,0,4,.6)
for k,T in enumerate((12.0,12.55,13.1,13.65,14.2)):grow(T,k+3);pop(T,.12,400+90*k)
whoosh(14.7,.9,.25);creak(15.95,.7,.28,80);slide(16.0,.45,300,900,.13)
for q,m in enumerate((76,75,74,73)):put(M,16.5+q*.15,acc(m-12,.16),.35)
# 4 Dino guler
band(17.3,20.0,.65,.5,.9,3,0,0)
for T in(17.5,18.3,19.25):haha(T,.12)
whoosh(18.75,.4,.25);thud(19.14,.55)
# 5 kaya: marsimsi, dik
band(20.05,23.9,.95,1,1.4,3,4,1)
for k in range(21):T=20.33+k*.092;tock(T,.22,300+18*k);tahta(T,.05,900)
slide(22.28,.25,400,1300,.09);tock(22.62,.4,1200);ding(23.15,2093,.13)
# 6 deprem
rum(24.6,28.1,1.25);thud(24.62,.8)
for q,m in enumerate((69,63)):put(M,24.05+q*.3,acc(m-12,.28),.4)
t0=24.75;k=0
while t0<27.35:put(M,t0,boom(),.45+.05*(k%2));put(M,t0+.14,boom(),.25);t0+=.2856*1;k+=1
for k in range(14):crk(25.3+k*.15,.05+.018*k)
for q in range(8):put(M,25.4+q*.24,acc(57+q,.22),.20)
bang(27.38,.7);thud(27.4,.9)
for k in range(60):T=27.45+R.uniform(0,1)**.8*1.2;tock(T,R.uniform(.08,.26),R.uniform(220,620));
for k in range(12):thud(27.6+k*.075,.35)
# 7 Beppe
band(28.25,31.05,.62,.8,.5,0,0,0)
for k in range(3):kampana(28.6+k*.95,76-(k%2)*5,.10);creak(28.5+k*.95,.6,.05,60)
# 8 neden
for q,m in enumerate((64,63)):put(M,31.45+q*.28,acc(m-12,.3),.35)
for k in range(5):tock(31.15+k*.17,.14,300+R.uniform(0,200))
# 9 salincak
band(32.3,35.35,.8,.9,1,5,0,.3)
for T in(32.45,33.45,34.45):creak(T-.35,.45,.08,150);whoosh(T+.05,.6,.24)
for T in(33.5,34.5):thud(T,.3);pop(T,.14,500)
slide(34.6,.5,500,1500,.12);slide(35.5,1.1,900,180,.12);whoosh(35.85,.3,.2);thud(36.4,.25)
for q,m in enumerate((64,63,62)):put(M,36.4+q*.2,acc(m-12,.22),.35)
# 10 deprem ritmi: iki metronom ayni anda
def met(a,b,w,t0,g,f,pan):
    k=int(np.ceil((a-t0)*w/np.pi-.5))
    while True:
        T=t0+(k+.5)*np.pi/w
        if T>b:break
        t=tt(.05);put(L,T,np.sin(2*np.pi*f*t)*np.exp(-t*100),g,pan);k+=1
rum(37.3,39.25,.8);met(37.3,39.3,11,37.3,.16,1900,-.5);met(37.3,39.3,11,37.3,.16,1200,.5)
T=37.44
while T<39.3:put(M,T,boom(),.5);T+=2*np.pi/11
for k in range(9):crk(38.1+k*.13,.10+.012*k)
for q in range(7):put(M,37.6+q*.24,acc(56+q,.22),.18)
# 11 toprak
band(39.4,43.0,.55,.6,.3,-5,0,0);whoosh(39.5,.8,.2)
for T,f in((40.24,900),(40.84,700)):tock(T,.4,f);pop(T,.10,f)
squish(42.3,.5,.4);pop(42.32,.16,260);slide(43.7,.8,500,900,.05)
met(43.6,45.75,2.9,43.6,.26,1200,.5);met(43.15,45.75,11,0,.05,1900,-.5);band(43.1,45.7,.45,.5,.2,-5,4,0)
# 12 iskalar
rum(45.85,48.5,.75);met(45.8,48.5,11,45.8,.13,1900,-.5);met(45.8,49.8,2.9,43.6,.26,1200,.5)
band(45.85,49.7,.7,.8,.6,0,0,.3)
for k in range(9):squish(45.9+k*.29,.2,.20)
for k in range(3):t=tt(.35);put(L,48.55+k*.42,flt(noise(.35)[:len(t)],500,2600)*np.sin(np.pi*t/.35)**2,.16)
# 13 skor
band(49.9,52.75,1,1,1.3,0,0,.8)
for k,T in enumerate((49.95,50.45,50.92,51.36)):rum(T,T+.4,.7);thud(T,.5);ding(T+.08,1047*2**(k*2/12),.16)
crowd(51.45,52.7,.10);clap(51.45,52.6,.12);pop(51.62,.25,240);squish(51.55,.25,.3)
# 14 pizza
for q,m in enumerate((69,64)):put(M,52.95+q*.3,acc(m-12,.28),.35)
band(53.75,56.2,1.05,1,1.2,0,0,1);whoosh(53.6,.9,.25);slide(55.45,.6,420,900,.10);whoosh(55.95,.35,.22);squish(56.27,.16,.4);thud(56.3,.35);ding(56.36,2093,.16)
for q,m in enumerate((69,72,76,81)):put(M,56.38+q*.09,mand(m,.6),.3);put(M,56.38+q*.09,mand(m-12,.6),.2)
put(M,56.72,cb(33,.28),.5)
D_=57.0;bg=(M+L*.55)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.2*sr):]*=np.linspace(1,0,int(.2*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
