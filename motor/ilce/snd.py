import numpy as np,wave
from scipy.signal import butter,sosfilt,lfilter
sr=44100;T=62;n=T*sr;R=np.random.default_rng(5);L=np.zeros((n+sr*3,2));M=np.zeros_like(L)
def put(B,a,x,g=1,p=0):
    i=int(a*sr)
    if i<0 or i>=n:return
    x=x[:len(B)-i];B[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2);B[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)
tt=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def flt(x,lo=None,hi=None):
    return sosfilt(butter(2,[lo,hi] if lo and hi else (lo or hi),'band' if lo and hi else ('high' if lo else 'low'),fs=sr,output='sos'),x)
def ud(m,d=1.4,b=.45):
    f=hz(m);N=int(sr/f);x=np.zeros(int(d*sr));x[:N]=flt(R.uniform(-1,1,N),hi=3800)[:N];a=np.zeros(N+2);a[0]=1;a[N]=-.996*(1-b);a[N+1]=-.996*b
    y=lfilter([1],a,x)*np.exp(-tt(d)*1.6);return y/np.abs(y).max()
def ney(m,d):
    t=tt(d);v=1+.006*np.sin(2*np.pi*5.2*t)*np.clip(t*2,0,1);ph=2*np.pi*np.cumsum(hz(m)*v)/sr;e=np.minimum(1,t/.12)*np.minimum(1,(d-t)/.18)
    return (np.sin(ph)+.35*np.sin(2*ph)+.12*np.sin(3*ph)+flt(R.normal(size=len(t)),1500,5000)*.12)*e*.5
def dum(g=1):t=tt(.4);return np.sin(2*np.pi*(62*t+ 38*(1-np.exp(-t*28))/28*2))*np.exp(-t*10)
def tek():t=tt(.12);return flt(R.normal(size=len(t)),1800,6500)*np.exp(-t*48)*.6+np.sin(2*np.pi*420*t)*np.exp(-t*60)*.5
def pad(ms,d):
    t=tt(d);e=np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6);return sum(np.sin(2*np.pi*hz(m)*t+k)+.4*np.sin(4*np.pi*hz(m)*1.002*t) for k,m in enumerate(ms))*e/len(ms)

def noise(d):return R.normal(size=int(d*sr))
def wind(a,b,g,lo=250,hi=1400):
    d=b-a;t=tt(d);put(L,a,flt(noise(d)[:len(t)],lo,hi)*np.minimum(1,np.minimum(t/.4,(d-t)/.3))*(.6+.4*np.sin(t*2.1+a)),g)
def whoosh(a,d,g):t=tt(d);put(L,a,flt(noise(d)[:len(t)],400,3200)*np.sin(np.pi*t/d)**2,g)
def thud(a,g):t=tt(.35);put(L,a,np.sin(2*np.pi*(55*t+4*(1-np.exp(-t*30))))*np.exp(-t*12)+flt(noise(.35)[:len(t)],hi=700)*np.exp(-t*20)*.6,g)
def gull(a,g,p):
    for k in range(3):
        d=.22;t=tt(d);f=1500-900*t/d*.6+250*np.sin(np.pi*t/d);put(L,a+k*.27,flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),900,4200)*np.sin(np.pi*t/d),g,p)
def crowd(a,b,g):
    d=b-a;t=tt(d);x=sum(flt(noise(d)[:len(t)],f*.9,f*1.1)*(1+.5*np.sin(t*R.uniform(5,11)+f)) for f in(520,760,1050,1450));put(L,a,x*np.minimum(1,np.minimum(t/.3,(d-t)/.6)),g)
def step(a,g=.12):t=tt(.07);put(L,a,flt(noise(.07)[:len(t)],250,1500)*np.exp(-t*60),g)
def ding(a,f,g,p=0):t=tt(.6);put(L,a,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*9),g,p)

def bang(a,g,p=0):
    t=tt(1.1);put(L,a,flt(noise(1.1)[:len(t)],hi=900)*np.exp(-t*6)+flt(noise(1.1)[:len(t)],1500,8000)*np.exp(-t*4)*(R.random(len(t))>.985)*3,g,p)
def rise(a,g,p=0):t=tt(.55);f=700+2200*t;put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/.55)**2,g,p)
def fizz(a,b,g):
    d=b-a;t=tt(d);put(L,a,flt(noise(d)[:len(t)],3000,9000)*(.6+.4*np.sin(t*50))*np.minimum(1,np.minimum(t/.1,(d-t)/.1)),g)
def splash(a,g):t=tt(1.2);put(L,a,flt(noise(1.2)[:len(t)],400,5000)*np.exp(-t*4.5),g)

BT=.68;B0=15.25
def brass(m,d,br=2600):
    t=tt(d);f=hz(m)*(1+.004*np.sin(2*np.pi*5.5*t));p=np.cumsum(f)/sr;x=2*(p%1)-1+.6*(2*((p*1.004)%1)-1);return flt(x,hi=br)*np.minimum(1,t/.025)*np.minimum(1,np.maximum(0,(d-t))/.05)*np.exp(-t*1.2)*.4
def tuba(m,d=.4):t=tt(d);p=hz(m)*t;return flt(2*(p%1)-1,hi=500)*np.minimum(1,t/.02)*np.exp(-t*5)
def snare():t=tt(.14);return flt(R.normal(size=len(t)),1500,7000)*np.exp(-t*30)*.6+np.sin(2*np.pi*190*t)*np.exp(-t*35)*.4
def boom():t=tt(.5);return np.sin(2*np.pi*(58*t+1.6*(1-np.exp(-t*30))))*np.exp(-t*8)
def cym(d=.8):t=tt(d);return flt(R.normal(size=len(t)),4000,12000)*np.exp(-t*6)
def bell(m,d=1.2):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*4*f*t)*np.exp(-t*12))*np.exp(-t*4)
def pz(m,d=.35):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.2*np.sin(6*np.pi*f*t))*np.exp(-t*13)*np.minimum(1,t/.004)
mel=[(67,1),(67,.5),(69,.5),(71,1),(67,1),(74,1),(72,.5),(71,.5),(69,1.5),(None,.5),(69,1),(69,.5),(71,.5),(72,1),(69,1),(74,.5),(72,.5),(71,.5),(69,.5),(67,1.5),(None,.5)]
bs=[43,38]*4+[45,38,45,38,38,45,43,38]
def pizz(a,b,seq,st,g):
    k=0
    while a+k*st<b:
        m=seq[k%len(seq)]
        if m:put(M,a+k*st,pz(m),g,.3*np.sin(k));
        k+=1

# ragtime piano, 1904 style: stride left hand, syncopated right hand
Q=60/184
def pno(m,d=.5,v=1):
    t=tt(max(d,.12)+.25);f=hz(m);x=sum(a*np.sin(2*np.pi*f*k*(1+.0004*k*k)*t*(1+dt))*np.exp(-t*(2.2+.9*k)) for k,a in((1,1),(2,.55),(3,.32),(4,.2),(5,.12),(7,.06)) for dt in(0,.0022))
    e=np.minimum(1,t/.003)*np.where(t>d,np.exp(-(t-d)*22),1);c=flt(R.normal(size=len(t)),900,4000)*np.exp(-t*90)*.25;return (x*.5+c*v)*e*v
CH=[(48,(64,67,72)),(43,(65,67,71)),(48,(64,67,70)),(41,(65,69,72)),(45,(64,69,73)),(50,(65,69,74)),(43,(65,67,71)),(48,(64,67,72))]
RH=[[(0,76),(.5,79),(1,84),(1.5,79),(2.5,76),(3,79)],[(0,77),(.5,79),(1,83),(1.5,79),(2.5,77),(3,74)],[(0,76),(.5,79),(1,82),(1.5,79),(2.5,76),(3,72)],[(0,77),(.5,81),(1,84),(1.5,81),(2,80),(2.5,81),(3,77)],[(0,73),(.5,76),(1,81),(1.5,76),(2.5,73),(3,76)],[(0,74),(.5,77),(1,81),(1.5,77),(2.5,74),(3,78)],[(0,79),(.5,77),(1,74),(1.5,71),(2,74),(2.5,77),(3,79)],[(0,84),(.5,79),(1,76),(1.5,79),(2,84)]]

mix=lambda a,b,u:a+(b-a)*u
def pop(a,g,f=600):t=tt(.09);put(L,a,np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*40),g)
def slide(a,d,f0,f1,g):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr+.6*np.sin(2*np.pi*6*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05),g)
def snore(a,g):t=tt(.8);put(L,a,flt((2*((70*t+8*np.sin(t*3))%1)-1)*(.6+.4*np.sin(2*np.pi*24*t)),120,1100)*np.sin(np.pi*t/.8)**1.5,g)
def runst(a,b,f,g):
    t=a
    while t<b:step(t,g);t+=1/f
def clap(a,b,g):
    for _ in range(int((b-a)*70)):
        t=tt(.03);put(L,a+R.uniform(0,b-a),flt(noise(.03)[:len(t)],900,5000)*np.exp(-t*160),g*R.uniform(.4,1),R.uniform(-.7,.7))
def blip(a,f,g=.12,d=.06):t=tt(d);put(L,a,np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*30)*np.minimum(1,t/.002),g)
def hit(a,g=.12):blip(a,980,g)
def bnc(a,g=.10):blip(a,490,g)
def tock(a,g=.3,f=900):t=tt(.05);put(L,a,np.sin(2*np.pi*f*t)*np.exp(-t*90),g)
# 1958 lounge swing: walking bass, brushes, vibes
Q=60/152
def wb(m,d=.36):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.25*np.sin(6*np.pi*f*t)*np.exp(-t*16))*np.minimum(1,t/.006)*np.exp(-t*3.2)*np.minimum(1,(d-t)/.03)
def brush(d=.16):t=tt(d);return flt(R.normal(size=len(t)),3500,11000)*np.exp(-t*22)
def vib(m,d=1.1):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.28*np.sin(2*np.pi*4*f*t)*np.exp(-t*14))*np.exp(-t*3.2)*(1+.22*np.sin(2*np.pi*5.5*t))*np.minimum(1,t/.004)
def clar(m,d):t=tt(d);f=hz(m)*(1+.005*np.sin(2*np.pi*5*t));p=np.cumsum(f)/sr;return flt(sum(np.sin(2*np.pi*p*k)/k for k in(1,3,5)),hi=2600)*np.minimum(1,t/.03)*np.minimum(1,np.maximum(0,d-t)/.05)*.5
CH=[(43,(65,71,74)),(48,(64,69,74)),(45,(64,67,72)),(38,(65,69,72)),(43,(65,71,74)),(40,(62,68,71)),(45,(64,67,72)),(38,(66,69,72))]
ML=[[(0,79),(.67,81),(1,83),(2.67,81),(3,79)],[(0,76),(1.67,79),(2,81),(3,76)],[(.67,72),(1,76),(1.67,79),(2.67,76)],[(0,77),(.67,74),(1.67,72),(2,74)],[(0,79),(1,83),(1.67,86),(2.67,83)],[(0,80),(.67,83),(1.67,80),(2,76)],[(0,79),(.67,76),(1,72),(2.67,76),(3,79)],[(0,78),(.67,81),(1.67,84),(2.67,81)]]

Q=60/118
def dar(m,d=.22,br=1.):
    # plucked saz / clarinet-like lead over a 9/8-ish groove kept in 4
    t=tt(d+.25);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t*(1+.0006*k))*np.exp(-t*(5+2.2*k))/k**.8 for k in range(1,8));return x*np.minimum(1,t/.002)*.5
def kla(m,d,g0=0):
    t=tt(d);f=hz(m)*(1+.007*np.sin(2*np.pi*5.8*t)*np.minimum(1,t/.15))*2**((-.6*np.exp(-t*28))/12);p=np.cumsum(f)/sr;x=sum(np.sin(2*np.pi*p*k)/k**1.1 for k in(1,3,5,7))+.12*np.sin(4*np.pi*p);return flt(x,hi=3800)*np.minimum(1,t/.03)*np.minimum(1,np.maximum(0,d-t)/.04)*.5
def dum():t=tt(.35);return np.sin(2*np.pi*(74*t+1.4*(1-np.exp(-t*38))))*np.exp(-t*11)
def tk(br=1):t=tt(.07);return flt(R.normal(size=len(t)),1800,9000)*np.exp(-t*60)*br+np.sin(2*np.pi*620*t)*np.exp(-t*90)*.35
def bas(m,d=.3):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*10)+.2*np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*14))*np.exp(-t*4.5)*np.minimum(1,t/.005)
# D hicaz: D Eb F# G A Bb C D
SC=[62,63,66,67,69,70,72,74,75,78,79]
RIF=[[(0,4,.5),(.5,5,.25),(.75,4,.25),(1,3,.5),(1.5,2,.5),(2,3,.5),(2.5,2,.25),(2.75,1,.25),(3,0,.9)],[(0,0,.25),(.25,1,.25),(.5,2,.5),(1,3,.5),(1.5,4,.5),(2,5,.5),(2.5,4,.5),(3,4,.9)],[(0,7,.5),(.5,6,.25),(.75,5,.25),(1,4,.5),(1.5,5,.25),(1.75,4,.25),(2,3,.5),(2.5,2,.5),(3,3,.9)],[(0,4,.25),(.25,3,.25),(.5,2,.25),(.75,3,.25),(1,2,.5),(1.5,1,.5),(2,2,.25),(2.25,1,.25),(2.5,0,.5),(3,0,.9)]]
BS=[38,38,43,38];
def groove(a,b,g=1,lead=1,br=0,inst=dar,tr=0,dr=1):
    k=br;t0=a
    while t0<b-.02:
        for q,kind in((0,0),(.5,1),(.75,1),(1.25,1),(1.5,0),(2,0),(2.5,1),(3,1),(3.5,1),(3.75,1)):
            t=t0+q*Q
            if t<b-.03 and dr:put(M,t,dum() if kind==0 else tk(.8 if q%1 else 1),(.62 if kind==0 else .19)*g*dr,0 if kind==0 else .25)
        r=BS[k%4]+tr
        for q,o in((0,0),(1.5,0),(2,7),(3,0),(3.5,5)):
            t=t0+q*Q
            if t<b-.05:put(M,t,bas(r+o-(0)),.36*g)
        if lead:
            for q,n_,d in RIF[k%4]:
                t=t0+q*Q
                if t<b-.05:
                    m=SC[n_]+tr
                    if inst is dar:
                        put(M,t,dar(m),.22*g*lead,-.2);put(M,t+.045,dar(m,.1),.09*g*lead,-.2)
                    else:put(M,t,inst(m,min(d*Q*.95,b-t)),.17*g*lead,.2)
        t0+=4*Q;k+=1
def korna(a,g,f=370,d=.35,p=0):
    t=tt(d);x=sum(np.sign(np.sin(2*np.pi*q*t)) for q in(f,f*1.26));put(L,a,flt(x,250,2600)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.02),g*.5,p)
def havali(a,g,d=.7):
    t=tt(d);x=sum(2*((f*t)%1)-1 for f in(155,196,233));put(L,a,flt(x,90,1600)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.08),g*.45,.2)
def motor(a,b,f0,f1,g):
    d=b-a;t=tt(d);f=f0+(f1-f0)*t/d;p=np.cumsum(f)/sr;x=(2*(p%1)-1)+.5*np.sin(2*np.pi*p*.5);put(L,a,flt(x,40,420)*(1+.15*R.normal(size=len(t)))*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.12),g)
def fren(a,d,g):t=tt(d);f=2100-500*t/d+60*np.sin(t*55);x=np.sin(2*np.pi*np.cumsum(f)/sr)+.6*flt(noise(d)[:len(t)],1500,5000);put(L,a,x*np.minimum(1,t/.04)*np.minimum(1,(d-t)/.15),g)
def tik(a,g=.2,f=1400):t=tt(.03);put(L,a,np.sin(2*np.pi*f*t)*np.exp(-t*140),g)

# ==== harita salonu: muzip pizzicato + fagot benzeri bas, Do major, 132 bpm
B=60/132
def fag(m,d):t=tt(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)/k**.9*(1 if k%2 else .55) for k in range(1,9));return x*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.04)*np.exp(-t*1.6)*.42
def ksil(m,d=.5):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22))*np.exp(-t*9)*.6
def isl(m,d):t=tt(d);f=hz(m)*(1+.008*np.sin(2*np.pi*5.5*t));return (np.sin(2*np.pi*np.cumsum(f)/sr)+.10*flt(noise(d)[:len(t)],1500,5000))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)*.5
CH=[(48,55),(45,52),(41,48),(43,50)]
ML=[[(0,76),(.5,79),(1,84),(1.5,79),(2,76),(3,79)],[(0,81),(.5,79),(1,76),(2,72),(2.5,74),(3,76)],[(0,77),(.5,81),(1,84),(1.5,81),(2,77),(3,81)],[(0,79),(.5,77),(1,74),(1.5,71),(2,74),(3,79)]]
def tatl(a,b,g=1,ld=1,k0=0,per=1,inst=ksil,hiz=1.):
    q=B/hiz;k=k0;t0=a
    while t0<b-.03:
        r,f5=CH[k%4]
        for i,n_ in enumerate((r,f5,r,f5)):
            t=t0+i*q
            if t<b-.05:put(M,t,fag(n_,.32),.42*g,-.2)
        for i in range(8):
            t=t0+i*q/2
            if t>b-.04:break
            if i%2:
                for m in(r+16 if (k%4)!=1 else r+15,r+19,r+24):put(M,t,pizz1(m),.10*g,.25)
            if per:put(M,t,tk(.5 if i%2 else .8),.10*g*per,.4)
        if ld:
            for o,m in ML[k%4]:
                t=t0+o*q
                if t<b-.06:put(M,t,inst(m) if inst is ksil else inst(m,.42*q*2),.20*g*ld,.12)
        t0+=4*q;k+=1
def pizz1(m):t=tt(.28);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(12+5*k))/k for k in range(1,6))*np.minimum(1,t/.002)
def pat(a,g,f=520):t=tt(.09);put(L,a,np.sin(2*np.pi*f*(1+1.2*t/.09)*t)*np.exp(-t*34),g)
def ayak(a,b,hz_,g):
    t=a
    while t<b:pat(t,g*R.uniform(.7,1.1),R.uniform(380,760));t+=1/hz_*R.uniform(.8,1.2)
def hapsu(a):
    # hazirlik nefesleri ve patlama (sentez, soz degil)
    t=tt(.42);put(L,a,flt(noise(.42)[:len(t)],500,7000)*np.exp(-t*7)*1.2,.62);put(L,a,np.sin(2*np.pi*(210*t-150*t*t))*np.exp(-t*8),.30);bang(a,.28)
def nefes(a,d,g):t=tt(d);put(L,a,flt(noise(d)[:len(t)],900,4200)*np.sin(np.pi*t/d)**1.5*(.5+t/d),g)
def klik(a,g=.25):t=tt(.05);put(L,a,np.sin(2*np.pi*1900*t)*np.exp(-t*110),g)
# 0
tatl(0,3.84,.95,1,0)
for k in range(46):pop(3.86+R.uniform(0,.75),.07,R.uniform(420,1300))
whoosh(3.84,1.0,.35);slide(3.9,.7,900,240,.10)
# 1
tatl(4.9,6.9,.6,1,1,.5);nefes(6.6,.45,.10);nefes(7.15,.55,.16);slide(6.6,1.3,300,900,.05)
hapsu(7.95);whoosh(8.0,1.6,.6);wind(8.0,11.0,.40)
for k in range(60):pop(8.1+R.uniform(0,2.0),.05,R.uniform(400,1500))
runst(9.3,10.7,9,.05) if False else None
for i,m in enumerate((72,76,79,84,88,91,96)):put(M,9.35+i*.12,ksil(m),.14)
ayak(10.95,12.6,16,.13);tatl(10.9,12.55,.9,1,2,1,ksil,1.25)
# 2
motor(12.55,15.0,34,34,.16);tatl(12.6,18.0,.70,.8,0,.8,isl);korna(12.9,.10,349,.22);whoosh(14.9,.5,.25)
for i in range(4):t_=12.9+i*.45;t=tt(.16);put(L,t_,np.sin(2*np.pi*(620+140*np.sin(2*np.pi*12*t))*t)*np.exp(-t*14),.05)
for k in range(12):put(L,15.4+k*.21,flt(noise(.08),1500,6000)[:int(.08*sr)]*np.exp(-tt(.08)[:int(.08*sr)]*40),.13)
# 3
motor(18.0,22.1,44,44,.12);pizz(18.05,19.7,[48,None,51,None,54,None,51,None],.18,.22)
for a,f in((18.1,880),(18.35,740),(18.6,620),(18.9,500)):blip(a,f,.12,.12)
blip(19.85,988,.10,.14);blip(19.98,1319,.14,.14)
slide(20.7,1.3,300,1400,.07);blip(21.2,660,.1,.14);blip(21.45,440,.2,.14)
# 4
tatl(22.2,25.0,1.05,1,0,1.2,ksil,1.35);ayak(22.2,25.1,13,.12);runst(22.2,25.0,5,.22);whoosh(24.95,.45,.45);thud(25.2,.6);pop(25.25,.3,500)
for i,m in enumerate((79,84,88)):put(M,26.25+i*.09,ksil(m,.8),.22)
pizz(27.3,29.3,[48,None,47,None,46,None,45,None],.20,.24)
for i,m in enumerate((55,54,53,52)):put(M,28.65+i*.17,fag(m,.2 if i<3 else .5),.22)
# 5
for m,p in((60,0),(64,.3),(67,-.3)):put(M,29.7,pad([m],3.9),.14,p)
tatl(29.75,33.7,.55,.8,0,.5,isl)
# 6
tatl(33.75,39.2,.85,.9,0)
for T,ms in((34.86,(72,76,79,84)),(36.66,(74,77,81,86)),(38.32,(76,79,84,88))):
    whoosh(T-.05,.35,.32);pop(T+.16,.32,700)
    for i,m in enumerate(ms):put(M,T+.18+i*.05,bell(m,.9),.12)
for T in(35.76,37.4):whoosh(T,.42,.42)
nefes(36.0,.5,.12);put(L,36.72,isl(76,.5)*1.0,.10)
for i in range(3):put(L,38.75+i*.12,np.sin(2*np.pi*2600*tt(.05))*np.exp(-tt(.05)*70),.08)
# 7
tatl(39.25,45.95,1.0,1,1,1.1)
for T in(39.5,39.9,40.3,41.3):pop(T,.22,620);klik(T+.02,.10)
for k in range(22):put(L,42.9+k*.13,flt(noise(.07),2500,8000)[:int(.07*sr)]*np.exp(-tt(.07)[:int(.07*sr)]*30),.07)
for T in(41.8,):ding(T,1568,.12)
# 8
pizz(46.0,48.0,[48,None,None,51,None,None,54,None],.18,.22);ayak(46.1,47.8,5,.08)
for a,d,g in((48.3,.5,.12),(49.0,.42,.16),(49.55,.8,.24)):nefes(a,d,g)
slide(48.3,2.0,240,1100,.08);ayak(49.1,50.2,17,.13)
for k in range(24):t_=48.3+k*.085;put(M,t_,tk(.7),.05+.009*k)
bg=(M+L*.55)[:n];w=bg.copy()
for dl,g in[(.027,.12),(.049,.09),(.083,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.1);w=w[:int(50.4*sr)];w[-int(.06*sr):]*=np.linspace(1,0,int(.06*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
