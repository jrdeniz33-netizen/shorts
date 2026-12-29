s_=open('../ordek/snd.py').read();exec(s_[:s_.index('# ==== ordek')] if '# ==== ordek' in s_ else s_)
# ==== ahtapot: denizalti kalipso (celik davul + marimba), 116 bpm, Re major
L[:]=0;M[:]=0
BT=60/116;R=np.random.default_rng(47)
def stl(m,d=.55):t=tt(d);f=hz(m);v=1+.10*np.sin(2*np.pi*7*t);return (np.sin(2*np.pi*f*t)+.55*np.sin(4*np.pi*f*1.003*t)*np.exp(-t*5)+.28*np.sin(6*np.pi*f*.998*t)*np.exp(-t*9))*np.exp(-t*6)*np.minimum(1,t/.006)*v*.6
def mrb(m,d=.3):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*30))*np.exp(-t*13)
def bas(m,d=.42):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*4.5)*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.04)
def shk(g=1):t=tt(.06);return flt(R.normal(size=len(t)),5000,12000)*np.exp(-t*55)*g
def cng(f=230):t=tt(.18);return np.sin(2*np.pi*np.cumsum(f*(1+.35*np.exp(-t*60)))/sr)*np.exp(-t*22)
CH=[(62,66,69),(67,71,74),(69,73,76),(62,66,69)];RT=[38,43,45,38]
ML=[[(0,78),(.75,81),(1.5,78),(2,74),(2.75,78),(3.5,81)],[(0,83),(.75,79),(1.5,83),(2.25,86),(3,83)],[(0,81),(.75,85),(1.5,81),(2,79),(2.75,76),(3.5,73)],[(0,74),(.75,78),(1.5,81),(2.5,86),(3,81)]]
def band(a,b,g=1,lead=1,dr=1,tr=0,k0=0):
    n=0
    while a+n*BT/2<b-.05:
        t=a+n*BT/2;q=n%8;br_=(n//8+k0)%4;c=CH[br_]
        if q in(0,3,6):put(M,t,bas(RT[br_]+tr+(0 if q!=3 else 7)),.50*g)
        if q in(1,2,4,5,7):put(M,t,mrb(c[(q*2)%3]+tr),.17*g,.35)
        if dr:
            put(M,t,shk(),(.16 if q%2 else .09)*dr*g,-.4)
            if q in(0,4):put(M,t,boom(),.17*dr*g)
            if q in(2,5,6):put(M,t,cng(230 if q!=5 else 310),.15*dr*g,.3)
        if lead and q==0:
            for o,m in ML[br_]:
                if t+o*BT<b-.1:put(M,t+o*BT,stl(m+tr),.20*g*lead,-.15)
        n+=1
def slid(a,d,f0,f1,g,p=0):t=tt(d);f=f0*(f1/f0)**(t/d);put(L,a,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**.6,g,p)
def blp(a,g=.12,f=None,p=None):
    f=f or R.uniform(320,900);t=tt(.09);put(L,a,np.sin(2*np.pi*np.cumsum(f*(1+9*t))/sr)*np.sin(np.pi*t/.09),g,R.uniform(-.6,.6) if p is None else p)
def bubs(a,b,r,g):
    for _ in range(int((b-a)*r)):blp(a+R.uniform(0,b-a),g*R.uniform(.4,1))
def jet(a,d,g):t=tt(d);put(L,a,flt(noise(d)[:len(t)],250,2600)*np.exp(-t*3/d)*np.minimum(1,t/.02),g);bubs(a,a+d,45,g*.35)
def hb(a,g):thud(a,g);thud(a+.17,g*.65)
def boing(a,g,f=170,d=.9):t=tt(d);put(L,a,np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.25*np.sin(2*np.pi*13*t)*np.exp(-t*3)))/sr))*np.exp(-t*4.5)*.5,g)
def flat(a,d,g):t=tt(d);put(L,a,np.sin(2*np.pi*880*t)*np.minimum(1,(d-t)/.05)*np.minimum(1,t/.01),g)
bubs(0,56,2.2,.05)
# kanca
jet(0,1.7,.32);band(0,1.88,.9,1,1);slid(0,.8,260,900,.06)
for a in(.35,.75,1.15,1.52):hb(a,.42)
thud(1.92,.7);flat(1.98,.75,.07);slid(2.05,.7,700,180,.12)
# pizzaci, sokak
band(2.9,9.2,.95,1,1,0,0);ding(2.95,1760,.07)
for k in range(6):whoosh(3.65+k*.42,.5,.10);pop(4.25+k*.42,.22,380+40*k)
for k in range(16):step(5.4+k*.23,.09)
whoosh(7.75,.5,.16);pop(8.25,.3,520);whoosh(8.5,.45,.16);pop(8.98,.3,620)
band(9.3,11.3,.6,0,.7,0,1)
for k in range(6):tock(9.4+k*.35,.10,1500)
slid(10.35,.6,500,320,.08)
# Kadir
whoosh(11.5,.9,.5);jet(11.5,.8,.25);squeak=lambda a,g,f=900,d=.3:put(L,a,flt(np.sign(np.sin(2*np.pi*np.cumsum(f+180*np.sin(2*np.pi*9*tt(d)))/sr)),700,4000)*np.sin(np.pi*tt(d)/d),g)
squeak(12.2,.09,800,.3);ding(12.42,2637,.12)
for q,m in enumerate((50,53,56)):put(M,12.6+q*.22,brass(m,.2,1500),.24)
band(13.75,16.9,.85,.8,1.1,0,2)
for q,m in enumerate((74,78,81,86)):put(M,13.8+q*.09,bell(m,.9),.10)
# kalkis
slid(17.2,1.0,160,620,.14);bubs(17.2,18.15,30,.10)
for a in(17.0,17.45,17.9):tock(a,.2,900)
jet(18.22,1.3,.6);thud(18.22,.7);band(18.25,19.95,1.15,1,1.5,2,0);jet(19.0,1.0,.25)
for a in(18.8,19.15,19.5,19.82):hb(a,.35)
thud(20.05,.7);flat(20.1,.7,.05);slid(20.2,1.4,620,150,.10);bubs(20.5,22.6,8,.08)
for q,m in enumerate((57,56,55,54)):put(M,21.3+q*.32,brass(m-7,.28,1300),.26)
whoosh(22.75,1.7,.28);slid(22.8,1.75,420,1300,.05);thud(23.8,.4);pop(23.9,.2,300)
thud(24.64,.5);splash(24.64,.22);pop(24.68,.4,240);boing(24.72,.07,220,.6)
# soru
put(M,25.65,pad((50,54,57),1.2),.18);ding(25.7,1175,.10);ding(25.9,1568,.09);whoosh(26.3,.6,.25)
# ici
for k in range(int((34.3-26.8)/(BT*2))):
    a=26.8+k*BT*2;m=[38,38,43,45][k//2%4];put(M,a,bas(m,.7),.42);hb(a,.20)
    for j,o in enumerate((0,4,7,12)):put(M,a+j*BT/2,mrb(m+36+o,.35),.13,.35*(-1)**j)
put(M,26.8,pad((62,66,69),7.5),.11)
for a,f in((27.55,420),(27.86,520),(28.12,300)):pop(a,.4,f);ding(a+.02,f*4,.07)
for a in(30.35,30.85,31.35):blp(a,.18,300);blp(a+.12,.18,460)
for k in range(12):blp(33.0+k*.1,.09,700-30*k)
# fiskirtma, durma
band(34.4,36.2,.9,0,1.2,2,0);jet(34.62,.55,.5);jet(35.32,.55,.55);thud(34.62,.4);thud(35.32,.45)
for a in(34.5,34.95,35.4):hb(a,.3)
slid(36.4,.9,300,130,.14);squeak(36.5,.05,350,.5);squeak(37.0,.06,300,.4);thud(37.3,.8);flat(37.45,.65,.05);pop(37.55,.35,260)
# apartman
slid(38.42,.55,900,220,.10);bang(38.98,.35);thud(38.98,.8);boing(39.1,.10,120,.8)
for k in range(9):put(M,39.6+k*BT/1.0*.75,mrb(50+[0,3,7,3,0,-2,3,7,0][k],.35),.22)
for q,m in enumerate((62,60,58,57)):put(M,42.25+q*.2,brass(m-5,.2,1500),.24)
crowd(41.6,43.1,.05)
# mavi kan
band(43.2,46.15,.85,1,.8,5,0);bubs(43.2,46.2,8,.08)
for q,m in enumerate((86,90,93,98)):put(M,45.38+q*.07,bell(m,1.0),.13)
for a in(45.4,45.62,45.84):ding(a,1320,.10)
# yuruyus
band(46.25,50.5,.95,1,1,0,0)
for k in range(17):step(46.3+k*.24,.10)
# Kadir kapi
band(50.55,52.5,1.1,0,1.6,3,0);jet(50.5,2.1,.32);slid(50.6,2.0,300,1300,.07)
bang(52.62,.5);thud(52.62,1.0);boing(52.68,.24,150,1.1);bubs(52.6,53.5,14,.10)
# final
band(53.65,55.75,1.05,1,1.2,0,0);pop(54.5,.35,520);ding(54.55,1760,.12)
for q,m in enumerate((74,78,81,86,90)):put(M,54.62+q*.07,bell(m,1.2),.14)
clap(54.7,55.7,.13);crowd(54.6,55.8,.07)
for i in range(3):pop(54.45+i*.22,.12,700+90*i)
D_=56.0;bg=(M+L*.62)[:n];w=bg.copy()
for dl,g in[(.031,.13),(.067,.10),(.113,.07)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
