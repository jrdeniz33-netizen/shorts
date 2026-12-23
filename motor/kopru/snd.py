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
def march(a,b,gf,tr=0,jit=0,mg=1):
    k0=int(np.ceil((a-B0)/BT)) if a<36 else 0;o=B0 if a<36 else a;k=k0
    while o+k*BT<b-.05:
        t=o+k*BT;g=gf(t);j=lambda:R.uniform(-jit,jit)
        put(M,t+j(),boom(),.62*g);put(M,t+j(),tuba(bs[k%16]+tr-12),.3*g);put(M,t+BT/2+j(),snare(),.22*g,.3);put(M,t+BT*.75+j(),snare(),.1*g,.3)
        if k%4==3:put(M,t+j(),cym(),.13*g,-.4)
        k+=1
    q=k0-(k0%16)
    while o+q*BT<b:
        x=q
        for m,d in mel:
            t=o+x*BT
            if m and a-.05<=t<b-.1:put(M,t+j(),brass(m+tr,min(d*BT*.9,b-t)),.17*gf(t)*mg,-.2);put(M,t+j(),brass(m+tr-(5 if m in(67,72,74) else 4),min(d*BT*.9,b-t),1500),.09*gf(t)*mg,.3)
            x+=d
        q+=16
def pizz(a,b,seq,st,g):
    k=0
    while a+k*st<b:
        m=seq[k%len(seq)]
        if m:put(M,a+k*st,pz(m),g,.3*np.sin(k));
        k+=1
# hook
fizz(0,1.05,.22);bang(1.05,1.5);thud(1.05,1.2);put(L,1.05,flt(noise(1.6),40,260)*np.exp(-tt(1.6)*2.5),1.2)
pizz(1.95,4.7,[55,None,58,None,61,None,58,None],.17,.22)
for k in range(4):put(M,2.45+k*BT,boom(),.75);step(2.45+k*BT,.5)
wind(3,4.9,.25)
# Riza
pizz(4.76,9.9,[55,62,59,62,57,64,60,64,54,62,57,62,55,62,59,67],.17*1.5,.26)
for k in range(5):whoosh(4.7+k*.45,.3,.09)
for a in(7.55,8.6):thud(a,.35);ding(a,1300,.05)
for a in(8.62,9.14):whoosh(a-.22,.3,.13)
march(10.02,28.87,lambda t:np.interp(t,[10,12.4,15.2,22,22.5,28.8],[.3,.8,.9,.85,1.15,1.35]))
for k in range(20):
    t=B0+k*BT
    if t<28.8:step(t,.35 if t>22 else .25);step(t+.02,.2)
def creak(a,d,g,f0=140):t=tt(d);f=f0*(1+.35*np.sin(np.pi*t/d));p=np.cumsum(f)/sr;put(L,a,flt((p%1<.06)*1.,300,2600)*np.sin(np.pi*t/d),g,R.uniform(-.5,.5))
for k in range(9):creak(18+k*BT*2/2+.1,.5,.12+.04*k,120+R.uniform(0,60))
for k in range(6):creak(24.6+k*BT,.6,.45,100+R.uniform(0,80))
wind(24,30.5,.3)
# snap
for a in(28.87,28.93,29.0,29.1):bang(a,.55);put(L,a,ud(40+R.integers(0,14),.5,.2),.6)
for k in range(18):put(L,28.95+R.uniform(0,1.6),tek(),.25,R.uniform(-.6,.6))
t=tt(1.5);put(L,29,np.sin(2*np.pi*np.cumsum(1150-520*t/1.5+60*np.sin(t*40))/sr)*np.minimum(1,(1.5-t)/.3)*np.minimum(1,t/.1),.09)
splash(30.35,.6)
for a,g in((30.55,.6),(30.7,.5),(30.95,.8),(31.1,.7)):splash(a,g);thud(a,.3)
for i,m in enumerate((58,57,56,55)):put(M,31.35+i*.36,brass(m-2,.34 if i<3 else .9,900),.2)
pizz(32.95,36.1,[43,None,46,None,49,None,46,None],.2,.2)
whoosh(35.3,1.1,.4)
ding(36.4,1568,.12);ding(36.55,2093,.1)
# dusk music box, swing tempo
seq=[67,74,71,74,64,71,67,71,60,67,64,67,62,69,66,69]
for k in range(60):
    t=36.6+k*.355
    if t<47.3:put(M,t,bell(seq[k%16]+12),.13,.4*np.sin(k*1.3))
for a,b,m in((36.4,39.3,[43,55,59,62]),(39.1,42.1,[40,52,55,59]),(41.9,44.7,[36,52,55,60]),(44.5,47.5,[38,50,54,57])):put(M,a,pad(m,b-a),.15)
for k in range(4):t=39.75+k*1.42;creak(t-.6,.5,.12,260);whoosh(t,.7,.1+.06*k)
whoosh(44.2,.9,.25)
march(47.4,51.75,lambda t:np.interp(t,[47.4,51.7],[.75,1.2]))
for k in range(7):creak(47.5+k*BT,.55,.1+.05*k);ding(47.4+k*BT,1568+k*110,.04)
whoosh(51.55,.5,.3)
# soldiers: every foot its own time
for p,o in((.68,0),(.5,.4),(1.02,.7),(.8,1.3)):
    t=51.85+o%p
    while t<55.2:step(t,.3);t+=p
pizz(51.9,55.2,[55,59,62,59,57,60,64,60],.255,.22)
march(55.2,58.2,lambda t:.75,0,.09)
for k in range(5):
    a=58.36+k*BT
    if a<61:put(L,a,tek(),.6);step(a,.4);put(M,a,boom(),.3+.14*k);put(M,a+BT/2,cym(.12),.06)
for k in range(3):creak(59.4+k*.6,.6,.2+.15*k)
put(M,61.0,brass(55,.3),.2);put(M,61.0,boom(),.6);ding(61.0,2093,.1)
bg=(M+L*.5)[:n];w=bg.copy()
for dl,g in[(.031,.13),(.053,.1),(.089,.07)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.1);w=w[:int(61.4*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
# voice
import subprocess
v=np.frombuffer(open('v.wav','rb').read()[44:],'<i2').astype(float)/32768;v=np.pad(v,(0,max(0,len(w)-len(v))))[:len(w)]
rms=np.sqrt((v[np.abs(v)>.02]**2).mean());v*=.2/rms
e=np.sqrt(np.convolve(v[::50]**2,np.ones(180)/180,'same'));on=np.repeat(np.convolve((e>.02)*1.,np.hanning(260)/np.hanning(260).sum(),'same'),50)[:len(w)];on=np.pad(on,(0,len(w)-len(on)))
br=np.sqrt((w**2).mean());w*=.2*10**(-12/20)/br;w*=(10**(-6*on/20))[:,None]
x=np.tanh((v[:,None]+w)*1.25)
o=wave.open('mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes());o.close()
a=on>.95;print('konusurken fark dB',20*np.log10(np.sqrt((v[a]**2).mean())/np.sqrt((w[a]**2).sum(1).mean()/2)))
