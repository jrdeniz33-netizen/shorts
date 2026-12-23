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
def swg(a,b,g=1,tr=0,br=0,lead=1,ld=vib):
    t0=a;k=br
    while t0<b-.02:
        r,c=CH[k%8];nx=CH[(k+1)%8][0]
        for q,m in enumerate((r,r+4 if k%2 else r+3,r+7,nx+(1 if nx<=r else -1))):
            t=t0+q*Q
            if t>b-.05:break
            put(M,t,wb(m+tr-12 if m>50 else m+tr,Q*.95),.42*g);put(M,t,brush(),.10*g,.3)
            if q%2:put(M,t+Q*.67,brush(.08),.07*g,.3)
        for q in(.67,2.67):
            t=t0+q*Q
            if t<b-.1:
                for m in c:put(M,t,pno(m+tr-12,.12),.09*g,-.35)
        if lead:
            for q,m in ML[k%8]:
                t=t0+q*Q
                if t<b-.08:put(M,t,ld(m+tr) if ld is vib else ld(m+tr-12,Q*.6),.13*g*lead,.2)
        t0+=4*Q;k+=1
def rally(a,b,g=1,off=0):
    # screen ball: hit every 1.2 s, bounce at .64
    k=int(np.floor(a/1.2))
    for i in range(k,k+60):
        t=i*1.2
        if a<=t<b:hit(t,.10*g)
        if a<=t+.768<b:bnc(t+.768,.08*g)
swg(0,2.34,.95);rally(0,2.34);
# desert
for m,p in((38,0),(45,.3),(50,-.3)):put(M,2.36,pad([m],2.6),.2,p)
for k in range(4):put(M,2.5+k*.36,pz(50+[0,3,5,3][k],.3),.22)
for k in range(5):tock(2.5+k*.24,.12,1500)
whoosh(3.62,.3,.14);t=tt(1.6);put(L,3.92,sum(np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,d in((420,2.2),(673,3),(1130,5),(1810,8))),.32);thud(3.92,.5);thud(4.5,.2);
for k in range(3):put(M,4.15+k*.27,boom(),.28)
whoosh(4.8,.4,.18)
swg(5.0,9.3,.85,0,2,1,clar)
for k in range(9):step(5.1+k*.5,.12)
slide(7.75,.7,150,210,.05);thud(8.65,.3);whoosh(8.7,.8,.3)
# boring show: lone slow bass, clock
for k in range(8):put(M,9.6+k*.6,wb([43,None,38,None,43,None,41,None][k] or 43,.5),.32*(k%2==0));tock(9.5+k*.6,.14)
for k in range(5):snore(10.7+k*.72,.17)
for i in range(7):pop(13.62+i*.1,.10,420-i*30);thud(13.9+i*.08,.10+.03*i)
thud(14.12,.45)
pizz(14.5,17.2,[55,None,59,62,None,59,57,None,60,64,None,60],Q*.67,.2)
for k in range(7):t=tt(.16);put(L,14.45+k*.42,flt(noise(.16)[:len(t)],1500,7000)*np.sin(np.pi*t/.16),.13)
pop(17.32,.22,500)
for a in(17.95,18.5,19.15):thud(a,.25);pop(a,.12,320)
for a in(19.85,20.35,20.8):thud(a,.22);tock(a,.25,520)
swg(17.3,20.1,.55,2,0,.7)
for i,m in enumerate((79,83,86,91)):put(M,20.14+i*.05,vib(m,1.3),.16)
ding(20.14,2093,.1)
swg(20.2,23.95,1.0,2,4)
for k in range(24):tock(21.25+k*.055,.10,1200+200*(k%2))
for k in range(6):t=tt(.18);put(L,21.3+k*.21,flt(noise(.18)[:len(t)],2500,8000)*np.sin(np.pi*t/.18),.12)
steam=lambda a,b,g:put(L,a,flt(noise(b-a),2500,9000)*np.minimum(1,(b-a-tt(b-a)[:len(noise(b-a))])/.2),g)
for k in range(20):t=tt(.05);put(L,22.6+k*.062,flt(noise(.05)[:len(t)],2000,9000)*np.exp(-t*60),.13)
steam(22.55,23.85,.07)
pizz(24.0,25.7,[62,None,66,None,69,None],.17,.17);ding(24.85,2637,.09);rally(24,25.8,.7)
bang(25.88,.45);runst(26.0,27.6,17,.16);crowd(26.0,28.8,.30);clap(26.9,28.6,.12);swg(26.1,28.7,1.1,5,0)
whoosh(28.3,.6,.4)
# Moon
for m,p in((50,-.3),(57,.3),(66,0),(73,.2)):put(M,28.85,pad([m],1.6),.17,p)
hit(28.88,.12);slide(28.95,1.3,500,1500,.05)
for i,m in enumerate((86,81,78,74)):put(M,28.95+i*.3,vib(m,1.2),.10)
# Jupiter
for m in(31,38):put(M,30.32,pad([m],2.1),.30)
slide(30.62,.24,900,120,.12);bang(30.88,.8);thud(30.88,1);thud(31.04,.4)
for k in range(4):put(M,31.2+k*.3,tuba(34-k%2*2,.3),.35)
swg(32.45,35.25,.6,0,1,0);rally(32.45,35.2,.8);slide(33.6,.4,600,900,.05);pop(34.0,.12)
# flashlight
for m,p in((45,0),(52,.3),(59,-.3)):put(M,35.35,pad([m],3.5),.15,p)
tock(35.45,.4,2200)
for k in range(5):whoosh(35.4+k*.33,.3,.05)
for k in range(11):whoosh(36.75+k*.185,.2,.15)
for i,m in enumerate((74,78,81,86)):put(M,37.25+i*.09,vib(m,1.1),.12)
# scanning
for a,d,f in((39.3,.76,440),(40.12,.43,660),(40.65,.37,880)):slide(a,d,f,f*1.25,.06);ding(a+d,f*2,.06)
e=0;ph=0;t=41.1
while t<44.3:
    u=min((t-41.1)/2.2,1);f=1.4*(36/1.4)**u
    for j in range(3):
        if f<14 or j==0:blip(t+j/f/3,[440,660,880][j],.07 if f<14 else .05,.03)
    t+=1/f
for m in(38,45,50):put(M,38.8,pad([m],8.3),.15)
for k in range(20):put(M,41.1+k*Q*.67,pz([50,57,62,65][k%4],.2),.13)
for i,m in enumerate((69,74,78,81,86)):put(M,44.0+i*.05,vib(m,1.4),.12)
pop(45.05,.18,260);pop(45.75,.16,280);whoosh(46.3,.8,.3)
swg(47.2,50.2,.75,-2,2,1,clar);
for k in range(3):step(47.25+k*.33,.25)
runst(49.4,50.3,3.2,.25);slide(48.75,.5,520,300,.07);ding(47.4,1760,.07)
# taken apart
for i,m in enumerate((67,66,64,62,59,55)):put(M,50.35+i*.42,clar(m-12,.38),.2)
steam(50.95,51.25,.16);tock(50.95,.4,300);thud(51.35,.3);runst(51.0,52.3,4,.2);thud(52.72,.45)
for k in range(9):blip(52.8+k*.11,200+R.integers(0,900),.05,.05)
# today: band is back, chiptune on top
swg(53.85,58.95,1.15,0,0)
sq=[79,83,86,83,81,84,88,84,79,83,86,91,90,86,83,86]
for k in range(25):
    a=53.85+k*Q*.5
    if a<58.7:blip(a,hz(sq[k%16]),.045,.11)
crowd(53.9,59.2,.22);whoosh(54.6,1.2,.25);whoosh(56.6,.9,.25);clap(57.4,59.1,.12)
for i in range(5):pop(56.7+i*.22,.12,500+i*60)
for i,m in enumerate((79,83,86,91)):put(M,58.35+i*.07,vib(m,1.2),.15)
bg=(M+L*.5)[:n];w=bg.copy()
for dl,g in[(.027,.13),(.051,.1),(.087,.07)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.1);w=w[:int(59.2*sr)];w[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
