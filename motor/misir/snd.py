s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
# ==== misir: lunapark laternasi (kalliope) + polka tuba, 138 bpm, Fa major
BT=60/138;R=np.random.default_rng(31)
def cal(m,d):t=tt(d);v=1+.006*np.sin(2*np.pi*6.5*t);p=np.cumsum(hz(m)*v)/sr;return (np.sin(2*np.pi*p)+.33*np.sin(6*np.pi*p)+.12*np.sin(10*np.pi*p)+.05*flt(R.normal(size=len(t)),2500,7000))*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.03)*.6
def glk(m,d=.5):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*18))*np.exp(-t*8)
CHD=[(65,69,72),(65,69,74),(67,70,74),(64,67,72)];RT=[41,38,43,36]
MEL=[[(0,84),(.5,81),(1,77),(1.5,81),(2,84),(3,86)],[(0,81),(1,77),(1.5,74),(2,77),(3,81)],[(0,82),(.5,79),(1,74),(1.5,79),(2,82),(3,86)],[(0,84),(.5,83),(1,84),(1.5,79),(2,76),(3,72)]]
def band(a,b,g=1,lead=1,dr=1,tr=0,k0=0):
    n=0
    while a+n*BT<b-.05:
        t=a+n*BT;q=n%4;br_=(n//4+k0)%4;c=CHD[br_]
        if q%2==0:put(M,t,tuba(RT[br_]+tr+(7 if q==2 else 0),.36),.55*g)
        else:
            for m in c:put(M,t,cal(m+tr,.13),.10*g,.3)
        if dr:
            put(M,t,boom() if q%2==0 else snare(),(.24 if q%2==0 else .15)*g*dr,-.1)
        if lead and q==0:
            L_=MEL[br_]
            for i,(o,m) in enumerate(L_):
                d=((L_[i+1][0] if i+1<len(L_) else 4)-o)*BT*.8
                if t+o*BT<b-.1:put(M,t+o*BT,cal(m+tr,min(d,.4)),.12*g*lead,-.25);put(M,t+o*BT,glk(m+tr+12),.05*g*lead,.35)
        n+=1
def slid(a,d,f0,f1,g,p=0):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**.6,g,p)
def pt(a,g=.3,p=0,f=None):
    f=f or R.uniform(330,620);t=tt(.10);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+2.2*np.exp(-t*90)))/sr)*np.exp(-t*48)+.7*flt(noise(.10)[:len(t)],900,7000)*np.exp(-t*85),g,p)
def bigpat(a,g):pt(a,g,0,240);thud(a,g*.8);whoosh(a,.4,g*.5)
def rattle(a,b,g,r=60):
    for _ in range(int((b-a)*r)):t=tt(.025);put(L,a+R.uniform(0,b-a),np.sin(2*np.pi*R.uniform(1500,3400)*t)*np.exp(-t*200),g*R.uniform(.4,1),R.uniform(-.5,.5))
def squeak(a,g,f=900,d=.3):t=tt(d);put(L,a,flt(np.sign(np.sin(2*np.pi*np.cumsum(f+180*np.sin(2*np.pi*9*t))/sr)),700,4000)*np.sin(np.pi*t/d),g)
# kanca
fizz(0,1.25,.07);rattle(0,1.2,.05,30);slid(.3,.95,300,1100,.05);bigpat(1.27,.75);pt(1.33,.3);slid(1.46,.5,260,620,.09);thud(2.33,.3);whoosh(2.36,1.0,.35);slid(2.36,.95,500,1500,.05);thud(3.36,.5)
band(1.35,3.5,.9,1,1)
# lab
for q,m in enumerate((65,69,72,77)):put(M,3.55+q*.1,glk(m+12,.9),.16)
band(3.6,6.8,.7,0,.35,0,2)
for a in(3.75,4.75,5.75):pt(a,.4);whoosh(a,.6,.15);thud(a+.72,.18)
for k in range(44):tock(3.7+k*.07,.035,2400)
# lunapark
crowd(6.83,16,.03);band(6.85,13.2,.9,1,.9);whoosh(6.9,1.2,.25);rattle(9.5,11.25,.09,90);thud(11.2,.25)
for k in range(6):step(11.65+k*.2,.18)
ding(12.7,1760,.07);squeak(12.9,.05,500,.25);fizz(12.0,13.7,.05)
pt(13.72,.55);slid(13.75,.8,420,900,.05);thud(14.62,.18);squeak(14.64,.08,1300,.12)
for i in range(11):pt(14.92+i*.075,.36,(-1)**i*.4)
for q,m in enumerate((65,67,69,70,72,74,76)):put(M,15.1+q*.12,brass(m-12,.12,1800),.18)
# sel
bigpat(16.07,.9);bang(16.08,.35);wind(16.1,20.5,.22,300,2400)
for i in range(95):pt(16.12+R.uniform(0,3.6),R.uniform(.08,.24),R.uniform(-.8,.8))
band(16.07,20.5,1.15,1,1.5,2);crowd(16.4,20.5,.07);slid(16.5,1.6,600,1200,.03)
squeak(18.75,.14,420,.7);squeak(19.3,.12,360,.6);clk=0
for k in range(5):thud(18.78+k*.2,.35*(1-.14*k));tock(18.8+k*.2,.2,500)
for q,m in enumerate((58,57,56,55)):put(M,19.6+q*.2,brass(m-5,.22,1500),.26)
# soru
put(M,20.6,pad((53,57,60),1.3),.2);ding(20.62,1397,.10);ding(20.78,1760,.08);slid(21.1,.7,300,700,.05);whoosh(22.0,.8,.3)
# tanenin ici: sicak vurmali minor
for k in range(int((37.3-22.6)/(BT*2))):
    a=22.6+k*BT*2;m=[38,38,34,36][k//4%4];g=.26+.012*k;put(M,a,tuba(m,.5),g);put(M,a+BT,boom(),.10+.004*k)
    for j,o in enumerate((0,3,7,12)):put(M,a+j*BT/2,pz(m+36+o,.25),.09,.35*(-1)**j)
put(M,22.6,pad((50,53,57),8.5),.15);put(M,31.0,pad((50,53,56),6),.15)
pop(23.0,.25,420);ding(23.1,2093,.07)
for k in range(7):t=tt(.09);put(L,25.1+k*.18,np.sin(2*np.pi*np.cumsum(350+2400*t)/sr)*np.exp(-t*24),.12,R.uniform(-.4,.4))
fizz(25.0,29.0,.05);whoosh(26.45,.5,.35);slid(26.5,.4,400,1100,.07)
for k in range(5):thud(27.45+k*.3,.28)
slid(29.15,.5,1400,300,.08);t=tt(.6);put(L,29.68,sum(np.sin(2*np.pi*620*k*t)*np.exp(-t*(8+4*i)) for i,k in enumerate((1,1.48,2.31,3.17)))*.3,.5);thud(29.68,.6);fizz(30.0,31.85,.16);slid(30.0,1.85,900,2300,.05)
slid(31.9,1.4,240,1500,.07)
for a in(33.3,33.48,33.66):ding(a,2349,.10)
rattle(33.2,33.9,.05,40);bigpat(33.92,.7);t=tt(.5);put(L,33.92,flt(noise(.5)[:len(t)],600,5000)*np.exp(-t*12)*(R.random(len(t))>.7),.5);fizz(33.95,35.0,.14)
for k in range(30):pop(34.66+k*.062,.12,300+14*k)
# bacak
band(37.45,42.9,.95,1,.9,0,0)
slid(37.92,.55,260,640,.10);pop(38.5,.2,500);squeak(38.9,.08,300,.45);thud(39.45,.6);whoosh(39.45,.9,.4);slid(39.45,1.5,400,1600,.05);slid(41.0,1.5,1600,420,.045)
for k in range(4):whoosh(39.9+k*.65,.4,.2)
thud(42.56,.5);
for q,m in enumerate((77,81,84)):put(M,42.58+q*.07,glk(m+12,.8),.14)
# pat
rattle(42.95,43.45,.05,40);bigpat(43.49,1.0);fizz(43.5,45.0,.12);slid(43.6,1.2,500,1500,.05)
band(43.95,46.1,.6,.6,.4,0,2)
# kapak
band(46.15,48.65,.85,.7,.8,0,0)
for k in range(12):pt(46.2+k*.2+R.uniform(0,.08),.13,R.uniform(-.4,.4))
squeak(47.0,.06,700,.2);whoosh(47.55,.8,.42);slid(47.6,.9,500,1300,.05)
# yarisma
crowd(48.7,53.4,.045);band(48.72,52.35,1.05,1,1.2,2,0);thud(49.02,.25);whoosh(49.05,1.1,.3);thud(50.28,.35)
for q,m in enumerate((79,83,86,91)):put(M,50.45+q*.08,glk(m,1.2),.2)
clap(50.5,52.3,.16);crowd(50.45,52.3,.09);thud(51.23,.2);whoosh(51.25,.9,.3);slid(51.25,1.05,900,350,.06)
pop(52.38,.35,260);t=tt(.18);put(L,52.44,np.sin(2*np.pi*np.cumsum(300-900*t)/sr)*np.sin(np.pi*t/.18),.3)
for q,m in enumerate((60,59,58,53)):put(M,52.56+q*.15,brass(m-5,.16 if q<3 else .32,1500),.34)
D_=53.4;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
