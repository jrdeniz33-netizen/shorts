s_=open('../pisa/snd.py').read();exec(s_[:s_.index('# 0 kanca')])
# ==== hupletor: muzip savas marsi - pizzicato tuba, trampet, bakir; supurge ugultusu
E=60/138/2
def brs(m,d,br=2400):t=tt(d);p=np.cumsum(hz(m)*(1+.004*np.sin(2*np.pi*5.5*t)))/sr;return flt(sum((2*((p*k)%1)-1) for k in(1,1.004)),hi=br)*np.minimum(1,t/.02)*np.minimum(1,np.maximum(0,d-t)/.05)*np.exp(-t*1.4)*.35
def tub(m,d=.28):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)+.2*np.sin(6*np.pi*f*t))*np.minimum(1,t/.01)*np.exp(-t*8)
def snr(d=.12):t=tt(d);return flt(R.normal(size=len(t)),1500,7500)*np.exp(-t*34)*.6+np.sin(2*np.pi*190*t)*np.exp(-t*40)*.35
def pzz(m,d=.3):t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.2*np.sin(6*np.pi*f*t))*np.exp(-t*14)*np.minimum(1,t/.003)
# re minor
PR=[(50,(62,65,69)),(50,(62,65,69)),(55,(62,67,70)),(45,(61,64,69)),(50,(62,65,69)),(46,(62,65,70)),(45,(61,64,69)),(50,(62,65,69))]
ME=[[74,None,74,76,77,None,74,None],[69,None,74,None,77,76,74,None],[79,None,79,77,74,None,70,None],[73,None,76,None,69,None,73,76],[77,None,77,79,81,None,77,None],[82,None,81,79,77,None,74,None],[76,77,76,73,69,None,73,None],[74,None,69,None,74,None,None,None]]
def marsh(a,b,g=1,lead=1,dr=1,tr=0,k0=0,bra=0,piz=1):
    n=0
    while a+n*E<b-.06:
        t=a+n*E;q=n%8;r,ch=PR[(n//8+k0)%8]
        if q%4==0:put(M,t,tub(r+tr-(0 if q==0 else 5)),.50*g)
        elif q%2==0 and piz:
            for m in ch:put(M,t,pzz(m+tr,.18),.085*g,.25)
        if dr:
            if q%4==0:put(M,t,boom(),.30*g*dr)
            if q%2==0 and q%4:put(M,t,snr(),.26*g*dr,-.2)
            if q in(3,7):put(M,t,snr(.07),.10*g*dr,-.2)
        m=ME[(n//8+k0)%8][q]
        if m and lead:
            put(M,t,pzz(m+tr,.28),.24*g*lead,-.2)
            if bra:put(M,t,brs(m+tr-12,E*1.5),.22*g*bra,.2)
        n+=1
def vac(a,b,g,f0=95,f1=140):
    d=b-a;t=tt(d);e=np.minimum(1,np.minimum(t/.25,(d-t)/.18));f=f0+(f1-f0)*np.minimum(1,t/d*1.3)+4*np.sin(2*np.pi*3*t);p=np.cumsum(f)/sr
    x=flt(2*(p%1)-1,120,1500)*.35+flt(2*((p*2.01)%1)-1,300,2600)*.18+flt(noise(d)[:len(t)],350,3800)*(.75+.25*np.sin(2*np.pi*7*t))*.7;put(L,a,x*e,g)
def baa(a,f,g,p=0):
    t=tt(.42);v=1+.05*np.sin(2*np.pi*11*t);q=np.cumsum(f*v*(1-.12*t))/sr;put(L,a,flt(2*(q%1)-1,500,2600)*(.6+.4*np.sin(2*np.pi*11*t))*np.sin(np.pi*np.minimum(1,t/.42))**.6,g,p)
def gulp(a,g):
    t=tt(.16);put(L,a,np.sin(2*np.pi*np.cumsum(170+900*(t/.16)**2)/sr)*np.sin(np.pi*t/.16),g);thud(a+.13,g*1.4)
def bkk(a,g,f=700):
    t=tt(.09);p=np.cumsum(f*(1+.5*np.sin(np.pi*t/.09)))/sr;put(L,a,flt(2*(p%1)-1,700,3500)*np.sin(np.pi*t/.09),g)
def fnf(a,ns,g):
    for m,o,d in ns:
        t=tt(d);p=np.cumsum(hz(m)*(1+.006*np.sin(2*np.pi*6*t)*np.minimum(1,t*4)))/sr;put(L,a+o,flt(2*(p%1)-1+.5*(2*((p*1.003)%1)-1),300,3800)*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.04),g)
def tok(a,g=.4):t=tt(.12);put(L,a,flt(noise(.12)[:len(t)],600,4500)*np.exp(-t*45)+np.sin(2*np.pi*240*t)*np.exp(-t*35)*.8,g)
def splat(a,g):squish(a,.22,g);t=tt(.18);put(L,a,flt(noise(.18)[:len(t)],300,2600)*np.exp(-t*22),g*1.2);thud(a,g*.8)
def gunb(a,g):t=tt(.5);put(L,a,flt(noise(.5)[:len(t)],hi=700)*np.exp(-t*11)+np.sin(2*np.pi*(52*t+2.5*(1-np.exp(-t*28))))*np.exp(-t*9),g)
def fan(a,ms,d=.14,g=.35):
    for i,m in enumerate(ms):put(M,a+i*d,brs(m,.5 if i==len(ms)-1 else d*1.1),g);put(M,a+i*d,brs(m-12,.5 if i==len(ms)-1 else d*1.1),g*.7)
# 0
vac(0,3.95,.30);rum(.9,3.8,.55);thud(1.25,.6)
t0=.05
while t0<3.9:put(M,t0,boom(),.42);put(M,t0+.21,tub(38,.2),.32);put(M,t0+.42,tub(39,.2),.32);t0+=.63
for q in range(6):put(M,.1+q*.63,brs(62+q%2,.5),.17)
for i,T in enumerate((1.6,1.95,2.3,2.65,2.95,3.2)):baa(T,430+40*(i%3),.10,(-1)**i*.4);whoosh(T,.8,.10)
# 1
thud(4.3,.9);gunb(4.32,.5);fan(4.32,(50,51),.25,.5);vac(4.0,5.4,.22,70,85);put(M,4.05,brs(38,.35),.4)
# 2
vac(5.4,6.86,.30,110,150);marsh(5.42,6.86,.8,1,.8)
for i in range(5):T=5.72+i*.215;baa(T,440+50*(i%3),.13,(-1)**i*.4);whoosh(T,.4,.18);gulp(T+.45,.13)
# 3
vac(6.86,7.94,.34,110,190);creak(6.9,.32,.25,60);crk(7.18,.4);crk(7.25,.3);thud(7.2,.5);slide(7.2,.62,220,900,.10);gulp(7.80,.35);marsh(6.88,7.75,.7,0,1)
# 4
vac(7.96,9.6,.26,110,170);marsh(7.96,8.6,.7,1,.6,0,4);slide(8.2,.5,300,800,.07);pop(8.76,.30,420);whoosh(8.76,.6,.3);gulp(9.5,.25)
for q,m in enumerate((66,65,64)):put(M,9.05+q*.22,brs(m-12,.2),.26)
# 5 boru
fnf(10.55,[(62,0,.16),(62,.18,.10),(67,.30,.34),(62,.68,.12),(67,.82,.12),(71,.96,.34)],.13);marsh(9.9,11.8,.55,0,1.2)
# 6 kapi
creak(11.86,.5,.35,70);thud(11.9,.5);thud(12.36,.4)
for k in range(8):put(M,12.45+k*.085,snr(.05),.09+.012*k)
for k in range(5):bkk(12.55+k*.12,.09,620+50*(k%2))
bkk(13.18,.22,760);bkk(13.32,.16,640);bkk(13.42,.26,900);put(M,13.14,snr(.2),.3);put(M,13.14,boom(),.5)
for q,m in enumerate((61,60)):put(M,13.5+q*.18,brs(m-12,.2),.24)
# 7
vac(13.9,14.95,.32,120,220);whoosh(14.02,.6,.4)
for k in range(6):bkk(13.95+k*.095,.18,700+70*k)
gulp(14.52,.40);pop(14.70,.12,300)
for q,m in enumerate((57,56,50)):put(M,14.7+q*.16,brs(m,.2),.25)
# 8-9
marsh(15.28,17.3,.85,1,1,0,0,.5);[ (thud(T,.4),ding(T,1047*2**(i*4/12),.12)) for i,T in enumerate((16.24,16.44,16.82))]
vac(15.3,17.3,.07,70,80);fan(17.55,(62,65,69),.12,.36);pop(17.56,.25,380);marsh(18.0,19.1,.8,1,1.1,0,4,.4)
# 10 kale
fan(19.2,(62,62,69),.13,.34);thud(19.25,.45);marsh(19.62,23.6,.95,1,1.2,0,0,1);crowd(19.5,21.3,.10);whoosh(21.3,.6,.35);vac(21.4,23.6,.13,85,90)
for i,(T,H) in enumerate(((21.98,22.34),(22.36,22.72),(22.80,23.16),(23.12,23.48))):creak(T-.1,.14,.16,200);whoosh(T,.36,.32);tok(H,.75);pop(H,.10,200)
# 11 orman
fan(23.72,(65,65,70),.13,.34);thud(23.73,.45);marsh(24.12,27.85,.95,1,1.0,3,2,.6);whoosh(25.6,.6,.35);vac(25.7,27.85,.13,85,90)
for i,(T,H) in enumerate(((26.36,26.72),(26.72,27.08),(26.98,27.34),(27.30,27.66))):creak(T-.40,.36,.20,110);slide(T,.3,300,900,.06);whoosh(T,.36,.25);tok(H,.6);tahta(H,.18,1300)
# 12 liman
fan(27.97,(67,67,72),.13,.34);thud(27.98,.45);marsh(28.38,32.45,.95,1,1.2,0,4,.8);wind(27.9,32.4,.05,300,1200);gull(28.2,.05,-.4);gull(29.6,.04,.4);whoosh(30.4,.6,.35);vac(30.5,32.45,.13,85,90)
for T,H in((31.24,31.58),(31.52,31.86),(31.80,32.14),(32.04,32.38)):gunb(T,.75);whoosh(T,.3,.2);splat(H,.5)
# 13 yorum
marsh(32.55,37.2,.75,1,.7,0,0,0);pop(33.68,.2,500);thud(33.70,.35)
for i,T in enumerate((34.72,35.44,36.32)):pop(T,.22,480+90*i);ding(T+.03,1319*2**(i*2/12),.15)
# 14 adlar
marsh(37.26,40.55,.75,1,.6,5,4,0)
for i in range(9):T=38.24+i*.175;ding(T,1047*2**([0,2,4,5,7,9,11,12,14][i]/12),.10,(i%3-1)*.4);tock(T,.14,900)
# 15 baskan
for k in range(26):blip(40.78+k*.058,500+26*k,.030)
ding(42.3,2093,.18)
for k in range(12):put(M,42.35+k*.07,snr(.06),.07+.016*k)
fan(43.2,(67,71,74,79),.10,.42);thud(43.2,.6);crowd(43.2,44.3,.16);clap(43.2,44.3,.16);marsh(40.65,42.3,.6,1,.7,0,0,0);gunb(43.2,.3)
# 16 dikkat
vac(44.4,48.3,.14,70,110);put(M,44.35,brs(50,.5),.4);put(M,44.35,brs(51,.5),.3);thud(44.35,.6)
for k in range(12):put(M,45.0+k*.26,tub(38 if k%2 else 39,.2),.42);put(M,45.0+k*.26,boom(),.25+.02*k)
for T in(45.36,45.95,46.55,47.05,47.32,47.58,47.84,48.08):blip(T,880,.10,.12);blip(T+.09,880,.07,.10)
rum(46.9,48.3,.6);whoosh(46.95,1.0,.35)
# 17 kacis
vac(48.3,51.0,.42,110,260);rum(48.4,50.9,.9)
k=0;T=48.42
while T<50.3:put(M,T,boom(),.45);put(M,T,tub(38+(k%2),.12),.45);put(M,T+.105,snr(.05),.18);put(M,T,brs(62+k//2,.18),.22);T+=.21-.004*k;k+=1
for i in range(5):whoosh(49.0+i*.17,.5,.2)
gulp(50.35,.6);gunb(50.42,.7);put(M,50.45,brs(38,.7),.5);put(M,50.45,brs(26,.7),.5)
D_=51.2;bg=(M+L*.55)[:n];w=bg.copy()
for dl,g in[(.029,.12),(.061,.09),(.107,.06)]:k=int(dl*sr);w[k:]+=bg[:-k,::-1]*g
w=np.tanh(w);w=w[:int(D_*sr)];w[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))[:,None]
g_=np.interp(np.arange(len(w))/sr,[0,45,45.8,51.2],[1,1,.80,.80]);w*=g_[:,None]
np.save('bg.npy',w.astype(np.float32));print('fon',len(w)/sr)
