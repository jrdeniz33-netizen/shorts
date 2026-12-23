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
def rag(a,b,g=1,tr=0,br=0,lead=1,sw=0):
    k=br;t0=a
    while t0<b-.02:
        ba,ch=CH[k%8]
        for q in range(4):
            t=t0+q*Q
            if t>=b-.03:break
            if q%2==0:put(M,t,pno(ba+tr-(0 if q==0 else 5),.3),.34*g,-.35);put(M,t,pno(ba+tr-12-(0 if q==0 else 5),.3),.2*g,-.35)
            else:
                for m in ch:put(M,t,pno(m+tr-12 if m>66 else m+tr,.12),.12*g,-.1)
        if lead:
            for q,m in RH[(k+k//8*3)%8 if k%16<8 else k%8]:
                t=t0+q*Q
                if t<b-.05:put(M,t,pno(m+tr,.24),.26*g*lead,.3);put(M,t,pno(m+tr-12,.2),.1*g*lead,.3)
        t0+=4*Q;k+=1
def crowd2(a,b,g):crowd(a,b,g)
def eng(a,b,g,f0=9,f1=9):
    t=a;i=0
    while t<b:
        f=mix(f0,f1,(t-a)/(b-a));p=tt(.09);put(L,t,(np.sin(2*np.pi*75*p)+flt(R.normal(size=len(p)),hi=700)*.8)*np.exp(-p*45),g*(.8+.4*R.random()),-.2);t+=1/f*(1+.06*R.normal());i+=1
mix=lambda a,b,u:a+(b-a)*u
def horn(a,g):
    for d,o in((.16,0),(.26,.2)):
        t=tt(d);f=233;put(L,a+o,flt(np.sign(np.sin(2*np.pi*f*t))+.6*np.sign(np.sin(2*np.pi*f*1.26*t)),hi=1800)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.03),g)
def pop(a,g,f=600):t=tt(.09);put(L,a,np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*40),g)
def bark(a,g):
    t=tt(.13);f=420-900*t;x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))+R.normal(size=len(t))*.6;put(L,a,flt(x,350,2400)*np.sin(np.pi*np.minimum(1,t/.13))**.6,g,.2)
def slide(a,d,f0,f1,g):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr+.6*np.sin(2*np.pi*6*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05),g)
def steam(a,b,g):d=b-a;t=tt(d);put(L,a,flt(noise(d)[:len(t)],2500,9000)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.3),g)
def snore(a,g):t=tt(.8);put(L,a,flt((2*((70*t+8*np.sin(t*3))%1)-1)*(.6+.4*np.sin(2*np.pi*24*t)),120,1100)*np.sin(np.pi*t/.8)**1.5,g)
def runst(a,b,f,g):
    t=a
    while t<b:step(t,g);t+=1/f
def clap(a,b,g):
    for _ in range(int((b-a)*70)):
        t=tt(.03);put(L,a+R.uniform(0,b-a),flt(noise(.03)[:len(t)],900,5000)*np.exp(-t*160),g*R.uniform(.4,1),R.uniform(-.7,.7))
# --- cues
rag(0,3.3,.95);crowd(0,3.6,.2);clap(.3,3.4,.12);pop(.42,.3);runst(.1,3.3,3,.25)
rag(3.3,6.35,.8,-2,3);eng(3.3,6.4,.3,11,11);horn(4.9,.14);whoosh(5.95,.9,.3)
rag(6.5,8.15,.55,0,0,.5);bang(8.2,.8);whoosh(8.25,.5,.15)
rag(8.3,16.4,.85,0,1);runst(8.3,11,8,.18);slide(8.3,1.0,300,900,.05);
for a in(10.1,10.35,10.7,11.0):t=tt(.12);put(L,a,flt(noise(.12)[:len(t)],400,2200)*np.exp(-t*25),.22)
eng(10.6,13.1,.24,10,7);slide(11.4,.5,500,260,.07);slide(13.35,.6,300,900,.08);thud(14.05,.3);eng(14.1,16.6,.32,8,12);horn(14.95,.15);horn(15.7,.12);whoosh(16.05,.6,.3)
rag(16.5,19.6,.75,5,0);slide(17.1,.4,160,110,.18)
for a in(18.75,18.95,19.15,19.35,19.5):t=tt(.07);put(L,a,flt(noise(.07)[:len(t)],700,4500)*np.exp(-t*45),.3)
for i,m in enumerate((63,62,61,60)):put(M,19.75+i*.36,pno(m-12,.3),.3);put(M,19.75+i*.36,pno(m-6,.3),.18)
pop(20.0,.2,300);slide(20.35,.6,400,190,.08);slide(21.32,.35,700,200,.08);thud(21.66,.35);snore(21.75,.3)
rag(22.25,25.2,1.0,7,4);runst(22.3,25.2,12,.2)
for a in(22.5,22.72,23.2,23.42,23.95,24.2,24.7,24.92):bark(a,.17)
eng(24.6,25.9,.3,11,6);bang(25.9,1.1);thud(25.9,.8);steam(25.95,29.2,.13);thud(26.25,.4)
for k in range(5):ding(26.1+k*.13,900+R.integers(0,900),.06,R.uniform(-.4,.4))
for i,m in enumerate((60,59,58)):put(M,26.3+i*.22,pno(m-12,.2),.3)
slide(26.95,.6,300,800,.07);thud(27.7,.25);runst(27.95,29.3,13,.2);whoosh(27.95,1.2,.3)
rag(27.9,30.5,1.0,0,2);crowd(28.7,31.0,.3);clap(29.0,31.0,.16);pop(30.25,.25)
put(M,30.9,pno(48,.6),.5);put(M,30.9,pno(54,.6),.4);crowd(31.0,33.6,.22);slide(31.95,.5,900,1500,.05);ding(34.0,1568,.14);ding(34.12,2093,.12)
rag(32.0,34.9,.55,-4,5,.6);runst(32.4,34.8,3.4,.2)
for i,m in enumerate((55,54,53,52,51,50)):put(M,35.1+i*.42,pno(m-12,.36),.34);put(M,35.1+i*.42,pno(m-5,.36),.2)
wind(34.9,40.5,.25)
pizz(37.75,43.2,[43,None,50,None,46,None,50,None,42,None,50,None,45,None,49,None],.17,.26)
for k in range(5):ding(38.4+k*.33,1900+200*(k%2),.05)
for k in range(4):pop(41.2+k*.24,.16,260+k*20)
whoosh(43.0,.7,.45)
# engine room
eng(43.7,49.9,.22,8,9);eng(49.9,51.7,.42,12,24)
for k in range(46):
    a=43.8+k*.1277
    if a<49.7:put(M,a,pz([43,50,55,50,46,53,58,53][k%8]-12*(k%2),.2),.2)
for k in range(60):
    a=44.3+k*.09
    if a<48.6:pop(a,.05,900+R.integers(0,700))
slide(48.1,1.4,700,170,.06);steam(49.9,51.8,.22);t=tt(1.8);put(L,49.9,np.sin(2*np.pi*np.cumsum(300+500*(t/1.8)**2)/sr)*np.minimum(1,t/.2)*np.minimum(1,(1.8-t)/.1),.09)
bang(50.95,.9);
for k in range(6):ding(50.95+k*.08,1200+R.integers(0,1400),.06,R.uniform(-.5,.5))
rag(51.75,54.9,.55,-2,1,.5)
for k in range(18):thud(52.55+k*.085+.12,.16);pop(52.55+k*.085,.06,420-k*8)
snore(55.0,.3);slide(56.05,.4,300,1100,.1);pop(56.45,.2);
rag(56.5,60.4,1.0,0,0);runst(57.05,58.25,13,.22);whoosh(57.05,1.2,.32);crowd(57.9,60.6,.28);clap(58.2,60.5,.16);pop(59.1,.25);runst(58.3,59.6,3,.2)
for a in(59.3,59.55,60.0,60.25):bark(a,.14)
bg=(M+L*.5)[:n];w=bg.copy()
for dl,g in[(.023,.12),(.047,.09),(.083,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w*1.1);w=w[:int(60.6*sr)];w[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr,20*np.log10(np.sqrt((w**2).mean())))
