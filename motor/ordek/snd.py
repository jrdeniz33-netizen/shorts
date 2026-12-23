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

# ==== ordek: deniz shanty'si, akordeon + ukulele + tuba, 6/8
Q=.355
def acc(m,d):
    t=tt(d);x=sum(2*((hz(m)*k*t)%1)-1 for k in(1,1.006,.995));return flt(x,220,3000)*np.minimum(1,t/.05)*np.minimum(1,np.maximum(0,d-t)/.06)*(.8+.2*np.sin(2*np.pi*5.5*t))*.25
def uke(m,d=.5):
    t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+2.5*k))/k for k in(1,2,3,4))*np.minimum(1,t/.002)
CHD=[(50,(62,65,69)),(50,(62,65,69)),(48,(60,64,67)),(48,(60,64,67)),(46,(62,65,70)),(48,(60,64,67)),(50,(62,65,69)),(45,(61,64,69))]
MEL=[[(0,74,2),(2,77,1),(3,81,2),(5,79,1)],[(0,77,2),(2,76,1),(3,74,3)],[(0,72,2),(2,76,1),(3,79,2),(5,77,1)],[(0,76,2),(2,74,1),(3,72,3)],[(0,74,2),(2,77,1),(3,82,2),(5,81,1)],[(0,79,2),(2,76,1),(3,79,3)],[(0,77,1),(1,76,1),(2,74,1),(3,81,2),(5,77,1)],[(0,76,2),(2,73,1),(3,69,3)]]
def shanty(a,b,g=1,lead=1,br=0,tr=0,drum=1,vox=acc):
    e=Q/2*1.0;k=br;t0=a
    while t0<b-.05:
        r,c=CHD[k%8]
        for q in range(6):
            t=t0+q*e
            if t>b-.04:break
            if q in(0,3):
                put(M,t,tuba(r-12+tr+(7 if q==3 else 0),.32),.55*g)
                if drum:put(M,t,dum(),.40*g*drum)
            else:
                for i,m in enumerate(c):put(M,t+i*.007,uke(m+tr,.3),.075*g,.25)
                if drum:put(M,t,tk(.7),.09*g*drum,-.3)
        if lead:
            for q,m,d in MEL[k%8]:
                t=t0+q*e
                if t<b-.05:put(M,t,vox(m+tr,min(d*e*.94,b-t)),.42*g*lead*(1 if vox is acc else .45),-.15)
        t0+=6*e;k+=1
def vak(a,g=.3,f=620,p=0):
    # plastik ordek sesi
    for q,(d,f0) in enumerate(((.10,f*1.25),(.16,f))):
        t=tt(d);fr=f0*(1+.35*np.sin(np.pi*t/d));x=np.sin(2*np.pi*np.cumsum(fr)/sr);x=np.tanh(2.2*x+.8*np.sin(4*np.pi*np.cumsum(fr)/sr));put(L,a+q*.13,flt(x,500,5000)*np.sin(np.pi*t/d)**.6,g*.55,p)
def sea(a,b,g,sp=.6):
    d=b-a;t=tt(d);x=flt(noise(d)[:len(t)],200,1800)*(.45+.55*np.sin(2*np.pi*t*sp/2+a)**2)+.5*flt(noise(d)[:len(t)],hi=260);put(L,a,x*np.minimum(1,np.minimum(t/.25,(d-t)/.25)),g)
def bubble(a,g=.12):t=tt(.08);f=500+2600*t+R.uniform(0,500);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*26),g,R.uniform(-.6,.6))
def creak(a,g,d=.7):t=tt(d);put(L,a,flt(np.sign(np.sin(2*np.pi*np.cumsum(70+25*np.sin(t*9))/sr)),200,1300)*np.sin(np.pi*t/d)**2,g)
# 0 kanca
sea(0,6.4,.16);vak(.05,.5,560);vak(1.15,.25,700,.5);whoosh(.9,1.5,.25);shanty(.25,6.3,.95)
for k in range(9):vak(2.0+k*.23,.12,R.uniform(480,820),R.uniform(-.8,.8))
crowd(4.3,6.3,.12);clap(4.4,6.2,.05)
# 1 firtina
sea(6.2,14.0,.55,.8);wind(6.2,13.95,.5)
for q,m in enumerate((38,45,50,53)):put(M,6.35,pad([m],7.4),.20,(-.3,.3,0,.1)[q])
for k in range(20):put(M,6.4+k*Q*1.02,tuba(26 if k%4<3 else 25,.33),.5)
for a in(7.0,8.9,10.3,11.5):creak(a,.16)
put(M,10.76,boom(),.9);thud(10.76,.5)
import json as _j
for n_ in range(12):
    a=11.72+n_*.135;creak(a,.10,.3);thud(a+.03,.28)
for n_ in range(12):splash(13.0+n_*.075,.10)
bang(8.0,.10,.5);havali(9.2,.22,1.2)
# 2 konteyner
sea(13.85,19.5,.2);thud(14.42,.8);pop(14.42,.35,240);creak(14.05,.12,.35);whoosh(14.4,.8,.4);shanty(14.62,19.5,.95,1,4)
for k in range(34):
    a=14.6+k*.13;f=760 if a<16.1 else(420 if a<17.4 else 300);(vak(a,.13,f*R.uniform(.9,1.15),R.uniform(-.8,.8)) if k%2 else bubble(a,.10))
# 3 kepce
sea(19.5,24.4,.16);shanty(19.55,22.9,1,1,0)
for k in range(4):whoosh(19.7+k*1.05,.4,.28);splash(20.02+k*1.05,.13);vak(20.2+k*1.05,.16,640,.4)
for q,m in enumerate((69,68,67,62)):put(M,22.95+q*.2,acc(m-5,.26 if q<3 else .7),.5)
vak(23.72,.5,600)
# 4 alaska
sea(24.3,34.7,.2,.5);gull(24.6,.05,-.4);gull(27.3,.04,.5);shanty(24.45,29.7,.62,.9,2,0,.4,uke)
for k in range(16):step(24.5+k*.33,.10)
ding(30.05,1568,.10);pop(30.35,.15,500);vak(31.35,.55,560)
for q,m in enumerate((62,None,65,None,61,None,64)):
    if m:put(M,32.7+q*.27,uke(m,.7),.3)
whoosh(33.3,1.4,.25)
# 5 kuvet
def tubs(a,b,g):
    for k in range(int((b-a)*5)):bubble(a+k*.2+R.uniform(0,.1),g)
tubs(34.7,49.8,.05);shanty(34.95,43.4,.62,.8,0,5,.5,uke);wind(37.8,42.8,.42,300,2400);whoosh(39.2,2.0,.28);slide(41.45,1.2,300,900,.07)
whoosh(43.6,2.4,.4);shanty(43.5,46.1,1,1,0,5)
for a,f in((43.5,1046),(44.35,1318),(45.15,1568)):ding(a,f,.16)
for k in range(12):blip(46.4+k*.17,[880,1174,988,1318][k%4],.035)
for k in range(7):put(M,46.4+k*Q,uke([62,65,69,65][k%4]+5,.4),.24)
thud(48.70,.4);ding(49.05,1568,.15);ding(49.17,2093,.15);crowd(49.1,49.9,.12)
# 6 buz
wind(49.85,52.4,.4);
for m,p in((50,0),(57,.3),(65,-.3),(69,.2)):put(M,49.9,pad([m],2.7),.16,p)
for k in range(4):tock(50.0+k*.57,.35,1500);tock(50.04+k*.57,.2,2300)
for q,m in enumerate((81,84,88,86,93)):put(M,50.15+q*.4,bell(m,1.4),.10,.3)
# 7 final
tubs(52.4,58,.05);shanty(52.5,57.5,.95,1,0);vak(55.2,.25,700,.4);thud(56.05,.12);vak(56.75,.45,600,.3);vak(57.2,.45,600,.3)
for m in(50,57,62,65,69,74):put(M,57.55,uke(m,1.2),.22)
put(M,57.55,boom(),.7);put(M,57.55,cym(.7),.10);vak(57.72,.6,560)
bg=(M+L*.5)[:n];w=bg.copy()
for dl,g in[(.027,.12),(.051,.09),(.087,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.1);w=w[:int(58.2*sr)];w[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
