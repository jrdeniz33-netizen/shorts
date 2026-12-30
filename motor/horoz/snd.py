s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
# ==== horoz: karli sabah valsi, fagot + pizzicato + kizak cingiragi, 3/4, 168 bpm, Re minor -> Fa major
BT=60/168;R=np.random.default_rng(77)
def slid(a,d,f0,f1,g,p=0):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**.6,g,p)
def pt(a,g=.3,p=0,f=None):
    f=f or R.uniform(330,620);t=tt(.10);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+2.2*np.exp(-t*90)))/sr)*np.exp(-t*48)+.7*flt(noise(.10)[:len(t)],900,7000)*np.exp(-t*85),g,p)
def bigpat(a,g):pt(a,g,0,240);thud(a,g*.8);whoosh(a,.4,g*.5)
def rattle(a,b,g,r=60):
    for _ in range(int((b-a)*r)):t=tt(.025);put(L,a+R.uniform(0,b-a),np.sin(2*np.pi*R.uniform(1500,3400)*t)*np.exp(-t*200),g*R.uniform(.4,1),R.uniform(-.5,.5))
def squeak(a,g,f=900,d=.3):t=tt(d);put(L,a,flt(np.sign(np.sin(2*np.pi*np.cumsum(f+180*np.sin(2*np.pi*9*t))/sr)),700,4000)*np.sin(np.pi*t/d),g)

def bsn(m,d):
    t=tt(d);p=np.cumsum(hz(m)*(1+.004*np.sin(2*np.pi*5*t)))/sr;return flt(sum(a*np.sin(2*np.pi*p*k) for k,a in((1,.5),(2,.9),(3,.7),(4,.4),(5,.3),(7,.15))),hi=1500)*np.minimum(1,t/.018)*np.minimum(1,np.maximum(0,d-t)/.04)*np.exp(-t*1.5)*.45
def slg():t=tt(.16);return sum(np.sin(2*np.pi*f*t) for f in(5200,6350,7480,8900))*np.exp(-t*30)*.25+flt(R.normal(size=len(t)),6000,14000)*np.exp(-t*45)*.4
CD=[(50,(62,65,69)),(50,(62,65,69)),(55,(62,67,70)),(57,(61,64,67)),(53,(60,65,69)),(48,(60,64,67)),(55,(62,67,70)),(57,(61,64,69))]
ML=[[(0,74),(1,77),(2,81)],[(0,80),(.5,81),(1,77),(2,74)],[(0,79),(1,82),(2,86)],[(0,85),(.5,86),(1,81),(2,76)],[(0,77),(1,81),(2,84)],[(0,83),(.5,84),(1,79),(2,76)],[(0,74),(.5,77),(1,79),(2,82)],[(0,81),(1,73),(2,76)]]
def band(a,b,g=1,lead=1,dr=1,k0=0,tr=0):
    n=0
    while a+n*BT<b-.05:
        t=a+n*BT;q=n%3;i=(n//3+k0)%8;r,c=CD[i]
        if q==0:put(M,t,bsn(r-12+tr,BT*.9),.50*g,-.15)
        else:
            for m in c:put(M,t,pz(m+tr,.2),.13*g,.3)
        if dr:
            put(M,t,slg(),(.10 if q==0 else .06)*g*dr,.4)
            if q==0:put(M,t,boom(),.16*g*dr)
        if lead and q==0:
            L_=ML[i]
            for j,(o,m) in enumerate(L_):
                d=((L_[j+1][0] if j+1<len(L_) else 3)-o)*BT*.75
                if t+o*BT<b-.05:put(M,t+o*BT,clar(m+tr,max(.09,d)),.15*g*lead,-.3);put(M,t+o*BT,bell(m+12+tr,.6),.035*g*lead,.3)
        n+=1
def crow(a,d,g,p=0,k=1.):
    # u-u-ru-uuu
    seg=[(0,.13,520,640),(.16,.27,640,720),(.30,.42,700,820),(.45,1.0,880,560)]
    for u0,u1,f0,f1 in seg:
        l=(u1-u0)*d;t=tt(l);u=t/l;f=k*(f0+(f1-f0)*u+60*np.sin(np.pi*u))*(1+.012*np.sin(2*np.pi*27*t));ph=2*np.pi*np.cumsum(f)/sr
        x=sum(np.sin(ph*h)*w for h,w in((1,.5),(2,1),(3,.8),(4,.5),(5,.3),(6,.2)))+flt(R.normal(size=len(t)),1200,5000)*.5
        put(L,a+u0*d,flt(x,500,5200)*np.minimum(1,t/.02)*np.minimum(1,(l-t)/.05)*.35,g,p)
def baa(a,g,p=.3):t=tt(.6);f=330*(1+.05*np.sign(np.sin(2*np.pi*9*t)));put(L,a,flt(2*((np.cumsum(f)/sr)%1)-1,500,2600)*np.sin(np.pi*t/.6)**.6,g,p)
def flap(a,b,g):
    t=a
    while t<b:whoosh(t,.10,g);t+=.09
# kanca
crow(.0,1.0,.18);crow(1.28,1.2,.30);pop(1.42,.35,300);ding(1.6,2093,.10);flap(2.75,4.3,.10)
for q,m in enumerate((62,65,69,68,69)):put(M,2.7+q*.18,pz(m,.3),.22)
band(3.6,4.45,.7,0,.5)
# koy
band(4.55,9.95,.85,1,.9);wind(4.5,8,.05,300,900)
for a in(5.1,6.2,7.1):snore(a,.10)
for i in range(3):slid(8.15+i*.55,.4,380,900,.06);thud(8.57+i*.55,.28);flap(8.15+i*.55,8.5+i*.55,.12)
slid(10.0,.5,260,520,.06);t=tt(.45);put(L,10.02,flt(noise(.45)[:len(t)],800,3500)*(t/.45)**2,.10)
crow(10.55,2.05,.42);thud(10.58,.5);baa(10.75,.10);rattle(10.6,12.5,.05,40)
# oda
snore(12.72,.10);ding(13.12,1200,.07);put(M,13.15,brass(62,.3),.2);boing=lambda a,g,f=140,d=.7:(lambda t:put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+.6*np.sin(2*np.pi*9*t)*np.exp(-t*4)))/sr)*np.exp(-t*4),g))(tt(d))
boing(13.72,.35);slid(13.74,.85,300,1500,.10);whoosh(13.74,.7,.3);bang(14.62,.45);thud(14.62,.9);rattle(14.65,15.3,.06,50)
for k in range(4):squeak(14.85+k*.24,.035,520,.18)
# riza
for q,m in enumerate((50,53,56,59)):put(M,15.9+q*.12,brass(m,.14,1800),.22)
pop(16.25,.2,300);slid(16.3,.6,200,420,.05);thud(17.42,.45);flap(17.1,17.45,.15);band(16.6,18.25,.8,0,1.2,2)
for q,m in enumerate((62,65,69)):put(M,17.6+q*.16,brass(m-5,.16,2200),.24)
crow(18.32,.85,.34,.4,.80);thud(18.34,.4);band(19.2,22.15,1.0,1,1.5,0)
crow(19.5,1.0,.28,.5,.80);crow(20.58,1.5,.38,-.5,1.05)
# cam + cig
for k in range(3):crow(22.25+k*1.14,1.1,.22,-.5,1.06+.03*k);crow(22.3+k*1.14,1.1,.22,.5,.82+.03*k)
rattle(22.25,23.7,.13,95)
for k in range(12):ding(22.3+k*.11,2600+200*(k%3),.03)
t=tt(2.0);put(L,23.7,flt(noise(2.0)[:len(t)],hi=260)*(t/2)**2,.9)
wind(25.0,25.95,.35,200,1800);slid(25.2,.65,900,200,.08);bang(25.87,.45);thud(25.87,1.0)
for q,m in enumerate((57,56,55,54)):put(M,26.15+q*.13,brass(m-7,.14,1300),.22)
# soru
put(M,26.75,pad((50,53,57),2.6),.20);ding(27.2,1397,.09);ding(27.38,1760,.07);crow(27.3,.6,.10,-.4,1.05);whoosh(28.6,.9,.35)
# kafa ici
for k in range(int((37-29.6)/(BT*1.5))):
    a=29.6+k*BT*1.5;m=[38,38,43,45][k//4%4];put(M,a,tuba(m,.4),.30);put(M,a+BT*.75,pz(m+24+[0,3,7,10][k%4],.25),.13,.3*(-1)**k)
put(M,29.6,pad((50,53,57),7.3),.13);squeak(30.0,.07,240,1.2);crow(30.95,1.3,.16,-.6)
runst(31.5,32.7,9,.09);slid(31.9,.8,500,180,.12);pop(32.74,.4,160);thud(32.75,.6);boing(32.8,.22,180,.7)
for k in range(8):put(L,33.9+k*.17,boom(),.22);tock(33.9+k*.17,.12,300)
slid(34.45,.83,900,160,.10);thud(35.28,.55);whoosh(35.0,.4,.25)
for k in range(8):put(L,35.45+k*.17,boom(),.06)
# kapi
band(37.05,39.3,.8,1,.8,4);squeak(39.3,.08,320,.55);pop(39.95,.2,500);runst(39.55,40.68,10,.10);squeak(40.3,.05,900,.3);bang(40.68,.5);thud(40.68,1.0);boing(40.75,.25,150,.8)
for k in range(4):ding(41.0+k*.13,1500+250*k,.05)
# hucreler (major)
CD=[(53,(60,65,69)),(48,(60,64,67)),(58,(62,65,70)),(48,(58,64,67))]*2;ML=[[(0,77),(1,81),(2,84)],[(0,79),(1,84),(2,82)],[(0,82),(1,86),(2,82)],[(0,84),(.5,82),(1,79),(2,76)]]*2
band(41.7,42.3,.7,1,.7);slid(42.45,.55,700,180,.12);thud(43.0,.3)
for q,m in enumerate((60,58,57)):put(M,42.55+q*.25,brass(m-5,.24,1400),.2)
pop(44.1,.35,420);slid(44.1,.4,300,1000,.08)
for q,m in enumerate((77,81,84,89)):put(M,44.4+q*.08,bell(m,1.0),.14)
band(44.4,45.3,.7,0,.8);whoosh(45.05,.7,.25);put(M,45.55,bsn(50,.5),.35);put(M,46.05,bsn(45,.6),.35)
for k in range(24):blip(45.6+k*.045,1400+R.uniform(-300,700),.012,.03)
# yastik + final
for q,m in enumerate((65,67,69)):put(M,46.85+q*.25,pz(m,.3),.22)
ding(47.72,1760,.14);ding(47.82,2217,.10);whoosh(47.75,.35,.25);band(48.0,50.9,.9,1,1.1);whoosh(49.85,.25,.3);thud(50.1,.35);squeak(50.15,.06,600,.2)
for k in range(7):tock(50.95+k*.13,.14,420);step(50.95+k*.13,.12)
band(50.95,54.9,1.15,1,1.5)
for k in range(3):crow(52.12+k*1.05,1.0,.24,-.5,1.05);crow(52.2+k*1.05,1.0,.24,.5,.82)
crow(52.66,1.1,.20,0,.52);crow(53.95,1.15,.26,0,.50);baa(54.3,.14)
for i in range(14):pop(52.7+i*.09,.06,600+60*i)
put(M,54.86,bsn(41,.3),.5);put(M,54.86,bell(89,.4),.2)
D_=55.2;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
