s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
# ==== golf: ukulele + islik + firca davul, 126 bpm, Sol major, neseli sahil
BT=60/126;R=np.random.default_rng(18)
def uke(m,d=.45):return ud(m,d,.30)*np.exp(-tt(d)*3.2)
def wh(m,d):t=tt(d);v=1+.008*np.sin(2*np.pi*6*t)*np.clip(t*4,0,1);sl=1-.05*np.exp(-t*30);p=2*np.pi*np.cumsum(hz(m)*v*sl)/sr;return (np.sin(p)+.08*np.sin(2*p)+.05*flt(R.normal(size=len(t)),1500,5000))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)
def bs_(m,d=.36):t=tt(d);p=2*np.pi*hz(m)*t;return (np.sin(p)+.45*np.sin(2*p)+.15*np.sin(3*p))*np.exp(-t*6)*np.minimum(1,t/.006)
def br(d=.10):t=tt(d);return flt(R.normal(size=len(t)),2500,9000)*np.exp(-t*34)
CHD=[(67,71,74),(64,67,71),(60,64,67),(62,66,69)];RT=[43,40,36,38]
MEL=[[(0,83),(.75,81),(1.5,79),(2.5,81),(3,83)],[(0,79),(1,76),(1.5,79),(2.5,83)],[(0,84),(.75,83),(1.5,81),(2.5,79),(3,76)],[(0,78),(1,81),(2,78),(3,74),(3.5,78)]]
def band(a,b,g=1,lead=1,dr=1,tr=0,k0=0,old=0):
    n=0
    while a+n*BT<b-.05:
        t=a+n*BT;q=n%4;br_=(n//4+k0)%4;c=CHD[br_]
        if q%2==0:put(M,t,bs_(RT[br_]+tr+(7 if q==2 else 0)),.50*g)
        for o in(.5,)if old else(.5,.83):
            for j,m in enumerate(c):put(M,t+o*BT+j*.009,(pz(m+tr,.25) if old else uke(m+tr)),(.13 if o==.5 else .07)*g,.25)
        if dr:
            if q%2:put(M,t,br(),.17*g*dr,-.2)
            else:put(M,t,boom(),.22*g*dr)
            put(M,t+BT*.66,br(.05),.07*g*dr,.35)
        if lead and q==0:
            L_=MEL[br_]
            for i,(o,m) in enumerate(L_):
                d=((L_[i+1][0] if i+1<len(L_) else 4)-o)*BT*.85
                if t+o*BT<b-.1:put(M,t+o*BT,(pz(m+tr,.3) if old else wh(m+tr,min(d,.55))),(.13 if old else .10)*g*lead,-.2)
        n+=1
def slide(a,d,f0,f1,g,p=0):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**.6,g,p)
def pop(a,g=.2,f=500):t=tt(.09);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+3*t))/sr)*np.exp(-t*42),g)
def crack(a,g):t=tt(.12);put(L,a,flt(noise(.12)[:len(t)],900,7000)*np.exp(-t*70)+.8*np.sin(2*np.pi*1150*t)*np.exp(-t*55),g);thud(a,g*.6)
def squeak(a,g,f=1500):t=tt(.11);put(L,a,np.sin(2*np.pi*np.cumsum(f+500*np.sin(np.pi*t/.11))/sr)*np.sin(np.pi*t/.11),g)
def quack(a,g,f=330):
    t=tt(.15);p=np.cumsum(f*(1+.25*np.sin(np.pi*t/.15)))/sr;put(L,a,flt(np.sign(np.sin(2*np.pi*p))*(1+.5*np.sin(2*np.pi*55*t)),500,2600)*np.sin(np.pi*t/.15)**.7,g,.2)
def bubble(a,g=.12):t=tt(.09);put(L,a,np.sin(2*np.pi*np.cumsum(350+2400*t)/sr)*np.exp(-t*24),g,R.uniform(-.4,.4))
def clang(a,g,f=620):
    t=tt(.5);put(L,a,sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(9+4*i)) for i,k in enumerate((1,1.48,2.31,3.17,4.4)))*.35+flt(noise(.5)[:len(t)],1500,8000)*np.exp(-t*60)*.6,g);thud(a,g*.8)
wind(0,3.3,.16,300,1800);band(0,3.55,1,1,1)
for k in range(8):squeak(.55+k*.155,.10,1100+(k%2)*300)
whoosh(1.9,.7,.20);slide(2.62,.72,1300,260,.09);thud(3.34,.6);whoosh(3.34,.5,.28)
band(3.72,8.3,.95,.8,.9)
for k in range(12):squeak(5.36+k*.15,.075,1500+(k%2)*350)
for a in(5.9,6.5,7.0):ding(a,2349,.07)
slide(7.7,.5,300,620,.06);whoosh(8.30,.24,.4);crack(8.46,.65);slide(8.5,1.0,900,300,.07)
splash(9.55,.6);thud(9.55,.4)
for q,m in enumerate((62,61,60,59)):put(M,9.75+q*.2,brass(m-12,.24,1500),.30)
for k in range(9):bubble(10.05+k*.13)
ding(9.75,1568,.10)
for k in range(9):quack(11.12+k*.175,.15*(1-.05*k),300+30*(k%3))
band(12.8,18.7,.85,.7,.8,0,0)
for k in range(6):step(12.9+k*.27,.2)
pop(14.8,.25,420);slide(15.3,.4,420,520,.04);squeak(16.5,.06,700);squeak(17.0,.06,620);ding(17.7,1760,.08)
whoosh(18.98,.24,.45);crack(19.21,.8);rise(19.25,.09)
wind(19.3,22.4,.22,300,2200);band(19.24,22.4,1.15,1,1.5,2);slide(19.4,3.0,500,1500,.03)
quack(20.35,.10,420);pop(21.1,.2,300)
thud(22.5,.35);tock_=(22.86,.2);thud(22.86,.22)
for q,m in enumerate((79,83,86,91)):put(M,23.1+q*.08,bell(m,1.2),.20)
crowd(23.05,24.3,.05)
for k in range(5):step(23.35+k*.18,.18)
slide(24.4,.6,900,200,.06);whoosh(24.55,.6,.35)
# tunel
wind(24.9,33.0,.30,200,1500);wind(33.0,38.95,.20,500,3200)
for k in range(int((38.8-25.1)/(BT*2))):
    a=25.1+k*BT*2;m=[31,31,34,29][k//4%4] if a<33.8 else [43,43,40,38][k//4%4];put(M,a,bs_(m+12,.5),.38);put(M,a+BT,boom(),.18)
    for j,o in enumerate((0,7,12,15 if a<33.8 else 16)):put(M,a+j*BT/2,pz(m+36+o,.25),.10,.3*(-1)**j)
put(M,25.1,pad((55,58,62),8.0),.18);put(M,33.3,pad((55,59,62),5.4),.18)
slide(28.4,1.0,120,300,.12)
for q,m in enumerate((50,49,48)):put(M,28.8+q*.22,brass(m-5,.28,1200),.26)
whoosh(31.05,.5,.5);thud(31.25,.45);slide(31.3,.8,420,180,.07)
for k in range(9):pop(33.08+k*.10,.17,420+60*k)
ding(34.0,1976,.10);slide(36.05,.95,700,1600,.06);whoosh(37.36,.6,.38);pop(37.9,.25,600);rise(38.2,.10)
# eski zamanlar: tiz piyano
band(39.0,42.95,.95,1,.45,-2,0,1)
crack(39.2,.45);slide(39.22,.75,800,420,.05);thud(40.0,.3);crack(40.34,.6);rise(40.4,.07);thud(41.45,.35);thud(41.72,.18)
for q,m in enumerate((77,81,84)):put(M,42.05+q*.08,bell(m,1),.16)
# sayim
band(43.1,46.6,.8,.5,.8,0,2)
for k in range(28):blip_t=43.8+2.3*(k/28)**.9;pop(blip_t,.09,700+18*k)
ding(46.15,1568,.13);ding(46.23,2093,.11)
# araba
band(46.75,50.1,.85,.8,.8,0,0)
for a in(48.95,49.35,49.65):ding(a,2637,.08)
slide(47.75,.4,300,700,.05)
band(50.18,52.4,1.05,.6,1.2,0,1)
for i,T in enumerate((50.18,50.62,51.06,51.48,51.88,52.26)):whoosh(T-.16,.16,.22);clang(T,.42,520+60*(i%3))
clang(52.56,.5,300);thud(52.56,.6);whoosh(52.5,.4,.25)
for k,g in enumerate((.3,.2,.12)):thud(52.75+k*.22,g)
for q,m in enumerate((55,54,53,50)):put(M,52.62+q*.14,brass(m-5,.2 if q<3 else .45,1500),.34)
D_=53.7;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
