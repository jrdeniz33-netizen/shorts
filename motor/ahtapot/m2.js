const DUR=56;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca 1 pizzaci 2 sokak 3 Nebahat 4 Kadir 5 odul 6 kalkis 7 yaris 8 pizza 9 neden 10 uc kalp 11 kucukler 12 buyuk 13 fiskirtma 14 durma 15 apartman 16 mavi kan 17 yuruyus 18 kapi 19 final
const CUT=[0,2.85,7.05,9.25,11.32,13.72,16.92,18.72,22.62,25.62,26.78,29.0,31.82,34.36,36.24,38.38,43.17,46.22,50.52,53.62];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const BODS=s=>(s>=10&&s<=12)||s===14,SEAS=s=>!BODS(s)&&s!==15&&s!==16;const NIGHT=s=>false;
const beat=(t,f=1.7,ph=0)=>{const u=((t*f+ph)%1+1)%1;return win(u,0,.10,.14,.34)+.55*win(u,.30,.38,.42,.62)};
const HKX=t=>t<1.75?-41+9*t:-41+9*1.75+9*.35*(1-exp(-(t-1.75)/.35));
const RCX=t=>{const e=t-18.72;return e<1.35?-46+11*e:-46+14.85+11*.62*(1-exp(-(e-1.35)/.62))};const RCE=RCX(22.62);
const KDX=t=>{const e=t-18.72;return -48.4+13.2*e};
const crateArc=(t,a,b,p,q,h)=>{const u=sat((t-a)/(b-a));return [mix(p[0],q[0],u),mix(p[1],q[1],u)+4*h*u*(1-u),mix(p[2],q[2],u),u]};
const JX=-19.6,JS=1.2;
const boxH=(rz,n=1)=>(g,h)=>{g.save();g.translate(h[0],h[1]);g.rotate(-rz);pbox(g,0,-.02,n);g.restore()};
const WK=t=>mix(6.6,13.0,sat((t-46.22)/4.3));
function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};
 if(s===0){const st0=st(t,1.86,2.02),z=mix(-9,1.2,1-Math.pow(1-sat(t/1.1),2)),rz=mix(1.25,.30,st(t,1.9,2.6))+.05*sin(t*9);add({draw:oct,x:HKX(t),y:mix(2.2,3.4,st(t,0,.9))-.55*st(t,2.0,2.85),z,s:1.2,pose:'jet',lim:st(t,1.95,2.35),rz,fr:-rz*.72,pale:.85*st(t,1.95,2.5),eye:t<1.86?'happy':'wide',mouth:t<1.86?'grin':t<2.3?'o':'sad',look:t<1.9?[.5,0]:[0,-.9],hv:st(t,.75,1.0)*1.05,hk:beat(t,2.6),hs:st0,sq:.05*sin(t*20)*(1-st0),brow:t>1.9?-.04:0,sweat:t>2.2?1:0})}
 if(s===1){const n=t<4.25?0:min(6,1+floor((t-4.25)/.42)),l=ceil2(n),r=floor(n/2),hr=t>5.4;add({draw:oct,x:-8.4,y:0,z:-.3,s:1.12,eye:t<3.8?'happy':hr?'wide':'dot',mouth:t<3.8?'smile':hr?'o':'smile',look:t<5.3?[-.8,-.1]:[.5*sin(t*6),0],rz:.03*sin(t*(hr?16:5)),ph:hr?t*9:undefined,hands:[[-.98,-1.20-.03*sin(t*12),l],[.98,-1.20+.03*sin(t*12),r]],sweat:hr?1:0});
  add({draw:balik,x:-10.25,y:.92,z:-2.02,s:.95,fc:'c',eye:'happy',mouth:'open',talk,look:[.6,0]})}
 if(s===2){const x=mix(-3.6,2.3,sat((t-7.05)/2.2));const n=t<7.75?3:t<8.5?2:1;add({draw:oct,x,y:.03*abs(sin(t*18)),z:1.0,s:1.12,ph:t*8.5,rz:.07+.03*sin(t*18),eye:'happy',mouth:'grin',look:[.6,-.2],hands:[[-.95,t<7.9?-1.55:-1.15],[.98,-1.25,n]]});
  for(const [fx,fc,T,fz] of [[-.9,'a',8.25,-1.5],[2.05,'d',8.98,-1.3]]){const h=t>T;add({draw:balik,x:fx,y:.75+.10*sin(t*3+fx),z:fz,s:1.0,fc,flip:fx<0?0:0,eye:h?'happy':'wide',mouth:h?'smile':'open',talk:1,look:[h?0:.4,-.3]})}}
 if(s===3){const T=win(t,10.3,10.45,11.0,11.2);add({draw:crab,x:15.75,y:0,z:.9,s:1.22,eye:t<9.9?'half':'angry',mouth:t>10.5?'yell':'flat',look:[-.8,0],bob:-.03*abs(sin(t*9)),claw:[[-.92,-.95+.16*max(0,sin(t*18)),0],[.88,-1.28-.10*T+.03*sin(t*7),0,acim]],op:.3+.7*max(0,sin(t*18))})}
 if(s===4){const u=sat((t-11.55)/.8),x=mix(-13,2.05,1-Math.pow(1-u,2.2)),br=win(t,12.2,12.35,12.4,12.75);const hit=t>12.38;add({draw:kadir,x,y:.42+.04*sin(t*5),z:.7,s:1.3,rz:-.12*br+.02*sin(t*5),wf:t<12.4?24:7,eye:hit&&t>12.8?'half':'dot',mouth:t>12.7?'grin':'smirk',look:[.8,0],brow:.02});
  const q=exp(-max(0,t-12.38)*3)*(hit?1:0);add({draw:oct,x:4.75+.18*st(t,12.36,12.5),y:0,z:.9,s:1.12,rz:.16*q+.02*sin(t*4),eye:t<11.9?'happy':t<13.1?'wide':'angry',mouth:t<11.9?'smile':t<13.1?'o':'flat',look:t<11.8?[.3,0]:[-.9,0],ban:t>13.1?-.05:0,hands:[[.98,-1.22,2],[-.62,t>12.4?-1.42:-.92]],sq:-.07*q})}
 if(s===5){const g=st(t,15.1,15.4);add({draw:kadir,x:1.55,y:1.15+.05*sin(t*4),z:-.5,s:1.22,rz:.02*sin(t*5)-.08*win(t,16.1,16.3,16.5,16.8),wf:9,eye:'half',mouth:'grin',look:[.6,.5]});add({draw:oct,x:3.55,y:0,z:1.9,s:1.08,eye:g>.5?'angry':'wide',mouth:g>.5?'flat':'o',look:g>.5?[-.8,-.4]:[-.3,-.9],ban:g>.5?-.05:0,rz:.02*sin(t*5),hands:[[-.95,-.95+.05*sin(t*8)],[.98,-1.20,1]]})}
 if(s===6){const p=st(t,17.25,18.1),f=t>18.22,e=max(0,t-18.22),wob=.03*p*sin(t*44);const rz=f?1.35:-.12*p+wob;add({draw:kadir,x:f?1.45+16*max(0,e-.05):1.45,y:1.15,z:-.5,s:1.22,rz:f?0:-.05*p,wf:f?26:12,eye:f?'dot':'half',mouth:f?'grin':'smirk',look:[.8,.2]});
  add({draw:oct,x:3.55+15*e,y:(f?1.1:0)+.10*p*(1-(f?1:0)),z:1.9,s:1.08,pose:f?'jet':p>.12?'puff':'stand',sq:f?-.10:.24*p,rz,fr:-rz*.7,eye:p>.3||f?'angry':'dot',mouth:f?'yell':p>.3?'flat':'o',look:[.9,0],hands:f?[[-.88,-1.25,0,boxH(rz)]]:[[.98,-1.20,1]]})}
 if(s===7){const li=st(t,21.1,21.9),pa=st(t,19.95,21.0),rz=mix(1.35,.35,st(t,20.9,22.1))+.03*sin(t*(li?3:14)),x=RCX(t);const kx=KDX(t);if(kx<-20)add({draw:kadir,x:kx,y:2.5+.1*sin(t*5),z:-1.3,s:1.22,wf:26,eye:t>19.9?'happy':'dot',mouth:'grin',look:[-.6,0]});
  add({draw:oct,x,y:2.55-1.15*st(t,21.1,22.62)+.06*sin(t*7)*(1-li),z:1.2,s:1.15,pose:'jet',lim:li,rz,fr:-rz*.7,pale:pa*.95,eye:t<19.8?'happy':t<21.9?'wide':'half',mouth:t<19.8?'grin':t<21?'o':'sad',look:t<19.8?[.9,0]:[.1,-.8],hv:st(t,19.6,19.85),hk:beat(t,2.4),hs:st(t,20.0,20.15),sweat:t>20.1?1:0,sq:t<20?.05*sin(t*18):0,hands:[[-.88,mix(-1.25,-1.02,li),0,boxH(rz)]]})}
 if(s===8){const fy=1.40*(1-st(t,22.62,23.7)),rz=mix(.35,-.10,st(t,22.62,23.8));add({draw:oct,x:RCE,y:fy,z:1.2,s:1.15,pose:'limp',rz,fr:-rz*.6,pale:.95,eye:t<23.4?'half':'x',mouth:'sad',look:[.8,-.4],hands:t<22.8?[[-.88,-1.02]]:[[-.75,-.40]]});
  const hit=t>24.62,j=win(t,24.6,24.68,24.7,25.0);add({draw:jelly,x:JX,y:.95-.15*j,z:.7,s:JS,eye:t<23.6?'happy':hit&&t<25.1?'wide':hit?'half':'wide',mouth:hit?(t<25.1?'o':'flat'):t<23.6?'smile':'o',look:hit?[0,-.9]:t<23.6?[.2,0]:[-.6,-.8],pz:hit,sp:j});
  if(t>22.78&&!hit){const p=crateArc(t,22.78,24.64,[RCE-.6,1.6,1.3],[JX,.95+1.95*JS-1.2*JS,.75],1.7);add({draw:pzfly,x:p[0],y:p[1],z:p[2],s:JS*.95,a:t*7,k:.45+.35*sin(t*9)})}}
 if(s===9)add({draw:oct,x:RCE,y:0,z:1.2,s:1.15,pose:'limp',rz:-.05,pale:.9,eye:'half',mouth:'sad',look:[.3*sin(t*3),-.8],hv:1.0+.35*st(t,25.7,26.3),hs:1,hands:[[-.75,-.40],[.75,-.40]]});
 if(s===13){const e=t-34.36,b=win(e,.25,.33,.36,.75)+win(e,.95,1.03,1.06,1.5);add({draw:oct,x:-40+5.2*e+1.6*st(e,.25,.6)+1.6*st(e,.95,1.35),y:2.3+.2*sin(t*3),z:1.2,s:1.25,pose:b>.05||e>.4?'jet':'jet',rz:1.05,fr:-.78,sq:.18-.30*b,eye:'angry',mouth:'flat',look:[.8,0],hv:1.05,hk:beat(t,2.4)*(e<1.2?1:0),hs:st(e,1.35,1.5)})}
 if(s===15){const y=i=>FH*i+.07;const sl=t>39.0;add({who:'kapici',x:LX-1.72,y:y(0),z:-.55,s:.98,eye:sl&&t<39.7?'wide':t<40.5?'half':'wet',mouth:sl&&t<39.7?'o':'sad',look:t<41?[.8,.1]:[.3,-.9],tilt:.04*sin(t*3),L:[-.36,-.85],R:t<40.4?[.30,-1.80+.04*sin(t*16)]:[.50,-1.25],hand:t<40.4?undefined:loaf});
  for(const [w,i,sc,o] of [['dede',1,.95,{L:[-.42,-1.15],handL:plate,R:[.44,-1.35+.10*sin(t*11)],hand:fork}],['abla',2,.95,{L:[-.40,-1.05+.05*sin(t*9)],R:[.42,-1.5+.12*sin(t*13)],hand:fork}],['cocuk',3,.84,{L:[-.44,-1.75+.08*sin(t*14)],R:[.44,-1.75-.08*sin(t*14)]}]])add(Object.assign({who:w,x:LX-1.72,y:y(i),z:-1.15,s:sc,eye:i===3?'wet':i===1?'half':'angry',mouth:i===1?'sad':'yell',look:[.4,.7],tilt:.05*sin(t*6+i),bob:i===3?-.05*abs(sin(t*9)):0},o))}
 if(s===16){const e=t-43.17,up=st(t,45.25,45.45);[[-1.25,.9,1.05,0],[1.15,.55,1.08,1],[-.05,-1.0,1.1,2]].forEach(([x,z,q,i])=>add({draw:kan,x:BX+x-1.0+.62*e,y:.02+.07*sin(t*3+i*2),z,s:q,i,eye:up>.5?'happy':'dot',mouth:up>.5?'grin':'smile',look:[.5,.0],bob:-.10*up*abs(sin(t*10+i)),hand:[.78,mix(-.92,-1.45,up)+.05*sin(t*7+i)]}))}
 if(s===17){const h=t>49.3;add({draw:oct,x:WK(t),y:.02*abs(sin(t*8)),z:1.3,s:1.15,ph:t*4.2,rz:.05*sin(t*5.2),eye:h?'happy':'dot',mouth:'smile',look:[.4,-.1],hv:st(t,46.9,47.2)*(1-st(t,49.0,49.3)),hk:beat(t,1.7),hands:[[-.92,-1.0+.14*sin(t*5.2)],[.98,-1.25-.04*sin(t*5.2),1]]});if(t>47.3)add({draw:balik,x:WK(t)-1.9+.5*sin(t*.9),y:2.35+.12*sin(t*3),z:-.6,s:.85,fc:'b',eye:t<48.6?'wide':'happy',mouth:t<48.6?'o':'smile',look:[.6,.5]})}
 if(s===18||s===19){const T=52.62,DX=15.74,go=t<T,e=max(0,t-T),x=go?DX-15*(T-t):DX,vib=.16*exp(-e*3.2)*sin(e*46);if(s===19||x>-30)add({draw:kadir,x,y:1.68+(go?.05*sin(t*7):0),z:-1.13,s:1.2,rz:go?.02*sin(t*9):vib,wf:go?26:e<.9?30:6,wag:go?.12:.12*exp(-e)+.05,eye:go?(t>51.1?'wide':'dot'):e<.9?'x':'half',mouth:go?(t>51.1?'yell':'grin'):'sad',look:go?[.9,0]:[-.4,.8],sweat:1,wash:s===19?wash(t-54.35):undefined});
  if(s===18){const h=t>52.0;add({draw:crab,x:18.35,y:0,z:.7,s:1.15,eye:h?'wide':'half',mouth:h?'yell':'flat',look:[-.8,-.2],bob:e>0?-.14*exp(-e*4)*abs(sin(e*16)):0,claw:h?[[-.80,-1.45,0],[.80,-1.45,0]]:[[-.86,-1.0,0],[.86,-1.0,0]],op:h?1:.3})}
  else{const w=st(t,53.62,54.4),x0=mix(13.6,15.3,w),gv=st(t,54.45,54.75),wk=t<54.4;add({draw:oct,x:x0,y:0,z:1.35,s:1.05,ph:wk?t*4.6:undefined,rz:wk?.05*sin(t*5):.03*sin(t*8),eye:gv>.5?'happy':'dot',mouth:gv>.5?'grin':'smile',look:[.8,0],bdy:0,hands:gv<.6?[[-.92,-1.0],[mix(.98,1.02,gv),mix(-1.25,-1.12,gv),1]]:[[-.92,-1.65+.12*sin(t*12)],[.95,-1.65-.12*sin(t*12)]]});
   add({draw:crab,x:mix(18.35,17.4,st(t,53.62,54.3)),y:0,z:1.0,s:1.05,walk:t<54.3,eye:gv>.5?'happy':'dot',mouth:gv>.5?'open':'smile',talk:.9,look:[-.8,0],bob:gv>.5?-.06*abs(sin(t*11)):0,claw:gv>.6?[[-.84,-1.10,0,(g,h)=>pbox(g,h[0]-.02,h[1]-.34,1)],[.84,-1.30+.08*sin(t*12),0]]:[[-.90,-1.0,0],[.86,-1.0,0]],op:.5});
   add({draw:balik,x:14.5,y:4.55+.10*sin(t*4),z:-1.2,s:.8,fc:'d',eye:'happy',mouth:'open',talk,look:[.6,.4]})}}
 return A}
const ceil2=n=>floor((n+1)/2);
// ---- kamera
const KK=[
[[0,-39.5,3.6,8.0,-39.5,3.3,0,56],[.6,-34.4,4.3,8.4,-35.0,4.2,0,52],[1.3,-29.3,5.0,8.2,-29.0,4.75,1,48],[1.9,-23.2,5.1,6.8,-23.6,4.75,1.2,46],[2.35,-22.6,4.8,4.9,-22.75,4.6,1.2,42],[2.85,-22.3,4.6,4.4,-22.45,4.30,1.2,40]],
[[2.85,-7.6,5.6,9.0,-9.2,4.0,-2,50],[3.7,-9.0,3.0,8.4,-9.25,2.5,-1.5,49],[4.8,-9.3,2.6,8.0,-9.1,2.05,-1.2,48],[6.0,-8.8,2.4,6.4,-8.55,1.95,-.8,47],[7.05,-8.5,2.3,5.4,-8.4,1.85,-.4,47]],
[[7.05,-4.4,2.4,7.0,-3.2,1.85,.4,50],[7.9,-1.6,2.8,7.4,-1.0,2.0,0,50],[8.6,.4,2.6,7.5,.9,2.0,0,50],[9.25,2.0,2.4,7.4,2.1,2.0,0,50]],
[[9.25,14.2,3.8,9.8,16.3,2.7,-.6,49],[10.2,15.4,2.2,7.2,16.1,1.85,.2,48],[11.32,15.9,1.8,5.2,15.95,1.62,.7,46]],
[[11.32,5.3,2.3,6.6,4.7,1.85,.8,48],[12.0,3.9,2.4,9.4,3.7,1.9,.7,50],[12.7,3.3,2.0,10.4,3.2,1.85,.7,50],[13.72,3.3,1.8,9.6,3.2,1.80,.7,50]],
[[13.72,2.0,6.0,7.8,2.6,5.3,-1.8,46],[14.7,2.7,5.4,8.6,2.6,5.0,-1.6,47],[15.6,2.9,3.2,9.8,2.75,3.1,-.4,50],[16.92,2.6,2.6,10.2,2.75,2.75,0,50]],
[[16.92,2.9,2.2,9.4,2.95,2.2,.6,49],[18.1,3.5,1.7,7.8,3.3,1.85,1.4,46],[18.3,4.6,1.9,7.4,4.3,2.1,1.0,49],[18.72,8.6,2.6,9.8,9.0,2.7,.6,54]],
[[18.72,-44.6,3.4,9.8,-45.4,3.5,0,53],[19.4,-38.0,4.0,9.2,-38.0,3.9,.3,51],[20.05,-31.0,4.2,7.6,-31.0,3.9,.8,49],[20.7,-26.0,4.1,5.9,-26.2,3.95,1.1,46],[21.5,-24.4,3.9,6.6,-24.6,3.4,1.1,47],[22.62,RCE+.6,3.2,7.4,RCE+.3,2.85,1.1,48]],
[[22.62,RCE+.6,3.2,7.4,RCE+.3,2.85,1.1,48],[23.5,RCE+2.0,3.4,9.4,RCE+1.8,2.9,1,50],[24.5,JX-.9,3.0,8.6,JX-.7,2.6,.8,49],[25.0,JX-.4,2.8,6.6,JX-.2,2.45,.8,47],[25.62,JX-.2,2.7,6.0,JX-.05,2.4,.8,47]],
[[25.62,RCE+.5,2.1,6.0,RCE,1.75,1.2,46],[26.2,RCE+.15,2.0,4.6,RCE-.05,1.85,1.2,44],[26.78,RCE-.05,1.95,2.5,RCE-.09,1.88,1.2,34]],
[[26.78,PX,2.4,4.2,PX,2.1,0,48],[27.5,PX+.5,3.2,8.2,PX,2.9,0,49],[28.3,PX-.4,3.7,10.6,PX,3.45,0,50],[29.0,PX-.2,3.9,10.9,PX,3.5,0,50]],
[[29.0,PX-.5,4.7,8.2,PX-.1,4.7,0,50],[29.9,PX+.3,5.2,8.6,PX,5.0,0,50],[30.9,PX+.3,6.2,8.4,PX,5.9,0,49],[31.82,PX-.2,6.4,8.6,PX,6.1,0,49]],
[[31.82,PX+.5,2.9,6.2,PX,2.0,0,48],[32.7,PX+.3,2.3,6.6,PX,1.65,0,48],[33.5,PX-.4,1.4,8.0,PX,.75,0,50],[34.36,PX-.1,1.2,8.8,PX,.70,0,50]],
[[34.36,-39.6,3.9,6.4,-39.7,3.6,1,49],[35.1,-34.3,4.0,6.2,-34.6,3.7,1,49],[36.24,-27.5,4.0,5.3,-27.6,3.75,1,48]],
[[36.24,PX-.5,2.6,8.6,PX,2.1,0,49],[37.1,PX+.3,2.3,6.6,PX,1.85,0,48],[38.38,PX+.1,2.1,5.6,PX,1.70,0,46]],
[[38.38,LX+.5,2.6,8.4,LX-.25,2.0,-.6,49],[39.5,LX-.5,2.1,7.6,LX-.55,1.5,-.6,49],[40.5,LX+.2,2.1,8.6,LX-.1,1.4,-.6,50],[41.4,LX+.3,3.2,7.6,LX-.2,2.7,-.8,50],[42.4,LX-.3,6.2,11.0,LX-.1,5.0,-1,51],[43.17,LX-.2,6.9,12.6,LX,5.15,-1,51]],
[[43.17,BX-1.6,3.0,9.6,BX-.9,2.5,-.6,50],[44.2,BX-.3,2.5,8.2,BX-.25,2.35,-.2,50],[45.3,BX+.2,2.2,8.6,BX+.25,2.15,0,50],[46.2,BX+.6,2.1,8.0,BX+.75,2.0,0,50]],
[[46.22,7.4,1.5,6.6,6.9,1.65,1,48],[47.4,8.6,2.4,7.8,8.4,1.95,.6,49],[48.8,10.7,2.6,8.6,10.5,2.1,.3,49],[49.7,12.2,2.2,7.8,11.95,1.95,.6,49],[50.52,13.2,2.0,7.0,13.0,1.85,.8,48]],
[[50.52,-14.0,3.0,7.6,-14.2,2.45,-1,52],[51.3,-2.6,2.9,7.4,-3.3,2.45,-1,52],[51.75,5.0,2.9,8.2,4.4,2.45,-1,52],[52.3,13.2,2.8,9.2,13.4,2.5,-.6,51],[52.62,15.8,2.8,10.2,16.5,2.6,-.4,50],[53.62,16.1,2.8,9.8,16.5,2.5,-.2,50]],
[[53.62,16.1,2.8,9.8,16.5,2.5,-.2,50],[54.6,16.3,2.7,9.9,16.4,2.45,.1,50],[56,16.2,2.9,10.4,16.3,2.55,0,50]]];
//CAMAT
const SHK=[[1.9,.10,.4],[12.36,.10,.35],[18.22,.16,.45],[20.0,.08,.3],[24.62,.09,.3],[37.3,.10,.4],[38.98,.16,.45],[52.62,.24,.55]];
const EXX=t=>{const e=t-34.36;return -40+5.2*e+1.6*st(e,.25,.6)+1.6*st(e,.95,1.35)};
const KY={9:.13,1:.10,2:.11,3:.14,4:.09,5:.10,6:.11,8:.05,16:.05,17:.11,18:.03,19:.09,14:.06,12:.03};
const trk=(c,x,w)=>{const d=c[0]-c[3];c[3]=mix(c[3],x,w);c[0]=mix(c[0],x+d,w)};
function setCam(t){const c=camAt(t),s=seg(t);if(s===7)trk(c,RCX(t)+.5,1-st(t,20.1,20.7));if(s===0)trk(c,HKX(t)+.1,1);if(s===13)trk(c,EXX(t)+.25,1);if(s===18)trk(c,15.74-15*(52.62-t)+.4,1-st(t,51.8,52.4));
 camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4]-(KY[s]||0)*(c[2]-c[5]),c[5]);camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1);for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d&&seg(a)===s){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69)}}camera.near=.08;camera.far=900;camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- isik
const SEAL=[0x7fe6f2,0x1f9fd0,0x0f6fa8,0xf2fff0,3.0,0x9fe8ff,0x4a90a0,1.75,0x1a86b8,11,62,[-.30,.85,.48],0xf4fdff];
const BODL=[0x2a0a4a,0x3a1060,0x4a1470,0xffeef4,2.8,0xe0c0ff,0x7a2a8a,1.5,0x3a1050,30,90,[-.40,.62,.70],0xffffff];
const PIPL=[0x0a1a5a,0x143a9a,0x1a4ab0,0xfff4ec,2.8,0xb8d0ff,0x2a4ac0,1.6,0x12308a,9,30,[-.35,.70,.62],0xffffff];
const APTL=[0x1a6ad8,0x6ac0f4,0xe6f6fa,0xfff2d8,2.9,0xdcecff,0xa09080,1.45,0xcfe6f2,60,200,[-.34,.50,.80],0xffffff];
const PLA=new THREE.PointLight(0xffb060,0,26,1.5),PLB=new THREE.PointLight(0xff7ab0,0,34,1.5);scene.add(PLA,PLB);
function light(t,c){const s=seg(t),L=SEAS(s)?SEAL:s===15?APTL:s===16?PIPL:BODL,fx=V(c[3],s===15?4:0,c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(d);skyU.sc.value.copy(sun.color).multiplyScalar(SEAS(s)?.5:.3);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(40,max(8,dist*1.4)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=260;sc.updateProjectionMatrix();sun.castShadow=!BODS(s)&&s!==16;sun.position.copy(fx).addScaledVector(d,110);sun.target.position.copy(fx);
 clouds.forEach(m=>m.visible=s===15);sky.position.copy(camera.position);sky.visible=true;scene.background=null;ENVM.forEach(m=>{if(!m.userData.k)m.userData.k=m.envMapIntensity});
 PLA.intensity=PLB.intensity=0;if(BODS(s)){PLA.color.set(0xff8ac0);PLA.position.set(PX-4,5,5);PLA.intensity=30;PLB.color.set(0x7a8aff);PLB.position.set(PX+4,-1,4);PLB.intensity=26}else if(s===1){PLA.color.set(0xffb060);PLA.position.set(-10,2,-1);PLA.intensity=8}
 return C(L[12])}
// ---- parcacik ve kabarcik
const burst=(T,p,n,c,v,s,g=9,l=1)=>{for(let i=0;i<n;i++){const a=rng(i*3+T)*6.283,r=rng(i*5+T)*v;emit(T,p,[cos(a)*r,v*(.6+rng(i*7+T)),sin(a)*r*.8],l,s*(.5+rng(i*9)),c,g)}};
const puff=(T,p,n,v,s,c=0xf4dca8,l=.8,a=.7)=>{for(let i=0;i<n;i++){const q=rng(i*3+T)*6.283,e=rng(i*5+T);smoke(T+.02*rng(i),p,[cos(q)*v*(.5+e),v*(.3+rng(i*7+T)),sin(q)*v*.6*(.5+e)],l*(.7+.6*e),s,c,a,1.6,1.8)}};
const jetB=(T0,T1,r,fx,fy,z,vx,sz=.13)=>{const n=round((T1-T0)*r);for(let i=0;i<n;i++){const T=T0+i/r;bub(T,[fx(T),fy(T),z],[vx*(.6+.6*rng(i*3)),(rng(i*5)-.5)*1.8,(rng(i*7)-.5)*1.6],.8+.6*rng(i*9),sz*(.35+rng(i*11)))}};
const colB=(x,y,z,T0,T1,r,s)=>{for(let i=0;i<(T1-T0)*r;i++)bub(T0+i/r,[x+(rng(i*3+x)-.5)*.3,y,z+(rng(i*5+x)-.5)*.3],[(rng(i*7+x)-.5)*.3,0,0],3.2,s*(.5+rng(i*9+x)),1.7,.4)};
jetB(0,1.85,70,t=>HKX(t)-1.2,t=>mix(3.3,4.4,st(t,0,.9))-.3,.6,-3.5,.17);jetB(1.9,2.8,14,t=>HKX(t)+.2,t=>5.6,1.3,.2,.12);
colB(-7.8,4.8,-4.2,1.0,9,5,.16);colB(-1,.3,-2.6,6,9.3,3,.10);colB(4,.2,-3,6,9.3,3,.12);colB(13.6,.2,-1.0,8,11.3,3,.12);colB(20.2,.3,.2,8,11.3,3,.12);colB(-.4,.2,-2,11,17,3,.12);colB(6.3,.2,-1.5,11,17,3,.12);
puff(7.75,[-1,2.2,0],5,1,.12);for(let i=0;i<14;i++)puff(7.1+i*.15,[mix(-3.6,2.3,i/14.5),.05,1.0],3,.9,.18,0xf4dca8,.6,.55);
jetB(11.5,12.35,60,t=>mix(-13,2.05,1-Math.pow(1-sat((t-11.55)/.8),2.2))-1.3,t=>1.9,.7,-1.5,.14);puff(12.30,[2.0,.1,.9],20,3.0,.42);puff(12.38,[4.5,.1,1.1],8,1.6,.26);
for(let i=0;i<44;i++){const T=17.2+i*.02,a=rng(i)*6.283;const p=[3.55+cos(a)*1.9,1.3+sin(a)*1.3,2.1];bub(T,p,[-cos(a)*3.4,-sin(a)*2.4,0],.42,.08+.06*rng(i*3),0,1.2)}
puff(18.22,[3.5,.1,1.9],30,4.6,.62,0xf4dca8,1.1);jetB(18.22,18.75,110,t=>3.0+15*(t-18.22),t=>2.2,1.9,-5,.17);
jetB(18.6,20.0,80,t=>RCX(t)-1.25,t=>3.75,1.0,-4,.15);jetB(18.6,22,40,t=>KDX(t)-1.7,t=>3.8,-1.4,-2,.12);jetB(20.6,22.5,7,t=>RCX(t)+.2,t=>4.7,1.3,0,.10);
puff(22.72,[RCE-.4,2.6,1.2],8,1.4,.22,0xffffff,.5,.5);puff(23.78,[RCE,.1,1.3],22,2.0,.40);burst(24.64,[JX,3.3,1.0],20,0xffcf45,2.6,.07,6,.9);puff(24.64,[JX,3.3,.9],10,1.8,.24,0xfff2c0,.5);colB(-18.2,.2,-1.4,20,26,4,.14);colB(-25.5,.2,-1.4,20,27,4,.14);
for(const T of [34.62,35.32])jetB(T,T+.42,130,t=>EXX(t)-1.3,t=>3.1,1.1,-6,.18);jetB(34.36,36.2,14,t=>EXX(t)+2.5,t=>1.5+3*rng(t*97),-1.5,-.4,.12);
for(const T of [36.45,36.95])for(let i=0;i<40;i++)bub(T+i*.012,[PX+(rng(i)-.5)*1.6,-1.6+rng(i*3)*1.0,1.2],[(rng(i*5)-.5)*2,-5-3*rng(i*7),0],.6,.13*(.5+rng(i*9)),0,.6);
puff(38.98,[LX,.15,.2],26,3.2,.42,0xd8cfc0,1.0);for(let i=0;i<26;i++)emit(38.98+rng(i)*.5,[LX+(rng(i*3)-.5)*1.2,2.1,.05],[(rng(i*5)-.5)*4,2+rng(i*7)*3,1.5*rng(i*9)],.55,.045,i%2?0xffe04a:0xff9a3a,10);
for(let i=0;i<50;i++)bub(43.0+i*.065,[BX-3.5+rng(i*3)*7,.4+rng(i*5)*4,-2+rng(i*7)*3.5],[1.1,0,0],1.6,.06+.07*rng(i*9),.25,.1);for(let i=0;i<40;i++)emit(45.36+rng(i*3)*.35,[BX-1.6+rng(i)*3.6,2.6+rng(i*5)*.6,.6],[(rng(i*7)-.5)*2,1.2+rng(i*9)*1.6,.5],.9,.05,i%2?0xffc080:0xff9a4a,3);
for(let i=0;i<18;i++)puff(46.25+i*.24,[WK(46.25+i*.24),.05,1.3],3,.7,.15,0xf4dca8,.6,.5);colB(8.6,.2,-1.6,46,51,3,.12);colB(13.4,.2,-.8,46,56,3,.12);colB(20.2,.3,.0,50,56,4,.14);
jetB(50.4,52.6,60,t=>15.74-15*(52.62-t)-1.7,t=>3.0,-1.1,-2,.15);puff(52.62,[17.0,3.0,-.8],26,3.6,.44,0xe8c8a0,.9);burst(52.62,[17.0,3.0,-.7],26,0xb07a48,4.0,.085,8,1);
for(let i=0;i<90;i++){const a=rng(i)*6.283;emit(54.6+rng(i*11)*.6,[16.9+(rng(i*3)-.5)*4,4.6+rng(i*5),.2],[cos(a)*1.6*rng(i*5),.8+1.4*rng(i*7),sin(a)*1.2*rng(i*9)],2.2,.06,[0xffd84a,0xff4a6a,0x9af0ff,0x8ae06a][i%4],1.6,0,.8)}
const bubs=t=>{for(const q of BL){const e=t-q.t0;if(e<0||e>q.l||seg(q.t0)!==seg(t)&&!(seg(t)===13&&0))continue;const m=q.dr?(1-exp(-q.dr*e))/q.dr:e,u=e/q.l,k=q.s*(u<.1?u/.1:1)*(u>.88?(1-u)/.12:1),w=.10*sin(e*6+q.r);const x=q.p[0]+q.v[0]*m+w,y=q.p[1]+q.v[1]*m+q.up*e,z=q.p[2]+q.v[2]*m;if(hypot(x-camera.position.x,y-camera.position.y,z-camera.position.z)<1.5)continue;BUB.add(x,y,z,k*(1+.08*sin(e*17+q.r)),k*(1-.08*sin(e*17+q.r)),k)}};
// ---- yildiz
const STT=cv(128,128,(g)=>{g.translate(64,64);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?9:60,a=i*PI/4;g.lineTo(cos(a)*r,sin(a)*r)}g.closePath();g.fill()});const STARS=Array.from({length:8},()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:STT,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));m.renderOrder=9;scene.add(m);return m});let sti=0;const star=(x,y,z,s,k,t,c=0xffffff)=>{if(sti>=8||k<=0)return;const m=STARS[sti++];m.visible=true;m.material.color.set(c);m.position.set(x,y,z);m.quaternion.copy(camera.quaternion);m.rotateZ(t*1.4);m.scale.setScalar(s*k)};
// ---- kare
const slots=[];for(let i=0;i<4;i++)slots.push(new Bill(900));const big=new Bill(1280);const CAP=__CAP__;const IS=[KLP,FSA,FSB,BUB,CEL,COIN,LOAF];
const SP3=[0,.33,.66];
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c);smokes(t);parts(t);FM.visible=false;sti=0;STARS.forEach(m=>m.visible=false);IS.forEach(q=>q.b());PBX.forEach(b=>b.visible=false);
 const sea=SEAS(s),bod=BODS(s);SEA.visible=sea;BODY.visible=bod;PIPE.visible=s===16;APT.visible=s===15;for(const h of [HB,HL,HR])h.G.visible=false;STP.visible=false;
 if(sea){kelp(t);school(t);bubs(t);CAUM.map.offset.set(.02*t+.02*sin(t*.9),.016*t);RAYS.forEach((m,i)=>{m.material.opacity=.09+.07*sin(t*.8+i*1.9)});const f=PBX;
  if(s===1)for(let k=0;k<6;k++){const T=4.25+k*.42,p=crateArc(t,T-.62,T,[-9.9,1.75,-1.9],[k%2?-8.4+1.10:-8.4-1.10,1.45+.146*(floor(k/2)),-.25],1.1);if(t>T-.62&&t<T){f[k].visible=true;f[k].position.set(p[0],p[1],p[2]);f[k].rotation.set(.6+p[3]*2*PI,.4*p[3],0);f[k].scale.setScalar(.85)}}
  if(s===2){[[7.75,8.25,-.9,-1.5,-1.2],[8.5,8.98,2.05,-1.3,1.0]].forEach(([a,b,x,z,ox],k)=>{if(t>a){const p=crateArc(t,a,b,[ox,1.9,.9],[x+.05,2.02+.10*sin(t*3+x),z],1.1);f[k].visible=true;f[k].position.set(p[0],p[1],p[2]);f[k].rotation.set(.55,.35-p[3]*2*PI,0);f[k].scale.setScalar(.95)}})}
  if(s===8&&t>22.75){f[0].visible=true;const p=crateArc(t,22.75,23.9,[RCE-.8,2.6,1.4],[RCE-2.0,.10,1.9],.9);f[0].position.set(p[0],p[1],p[2]);f[0].rotation.set(0,p[3]*2,p[3]*2*PI);f[0].scale.setScalar(1)}
  if(s===9||(s===8&&t>23.9))for(let i=0;i<4;i++){const a=t*3+i*PI/2;star(RCE+cos(a)*.95,(s===9?2.95:2.8+0)+.12*sin(a),1.25+sin(a)*.3,.32,1,t,0xffe04a)}}
 if(bod){const S=s===14,b0=beat(t,1.5),dead=S?st(t,37.25,37.55):0,ps=S?.55*win(t,36.4,36.6,36.75,37.0)+st(t,37.0,37.3):0,in0=s===10?st(t,26.9,27.3):1;
  const bk=b0*(1-dead);WALL.scale.set(1-.05*ps,1,1-.05*ps);PAD.forEach((m,i)=>{const k=i?1:-1;m.visible=S;m.position.set(k*(3.95-1.45*ps+.03*sin(t*31)*ps),1.7,.2);m.scale.set(1,.72,1)});
  const jmp=T=>s===10?.35*win(t,T,T+.14,T+.18,T+.5):0,big_=st(t,26.9,27.2);
  HB.at((S?.03*sin(t*53)*ps*(1-dead):0),BHP[1]+jmp(28.12),0,1.08*(1+.08*jmp(28.12)),{k:bk,sx:.16*ps,dead,rz:dead*.10*sin(t*1.5),mouth:s===12?'open':S?(dead>.5?'sad':'open'):'smile',talk:.9,shut:dead>.5,look:s===12?[0,-.8]:S?[.9*sin(t*9)*(1-dead),0]:[.2*sin(t*2),.3],brow:S?.4*(1-dead)+.1:s===12?-.35:-.05,up:S&&dead<.5?.06:0,arms:dead>.5?[[-.66,-.62],[.66,-.62]]:S?[[-1.5,.1+.1*sin(t*25)],[1.5,.1-.1*sin(t*25)]]:s===12?[[-1.42,.45+.3*bk],[1.42,.45+.3*bk]]:[[-1.3,.35],[1.3,.35]]});
  const pk=s===11;[[HL,-1,27.55],[HR,1,27.86]].forEach(([h,k,T],i)=>{const b=beat(t,1.9,i*.5);h.at(k*1.45,4.55+jmp(T)*.8,0,.62*(1+.1*jmp(T)),{k:b,mouth:pk?'open':'smile',talk:.6+.4*b,look:pk?[0,.9]:[-k*.3,-.3],brow:pk?-.3:-.05,arms:pk?[[-1.05,1.15+.35*b],[1.05,1.15+.35*b]]:[[-1.4,.3],[1.4,.3]]})});
  GILL.forEach(({g,L},k)=>L.forEach(([q,sd,i])=>{const w=.09*sin(t*3+i*.6+k);q.rotation.z=sd>0?.42+w:PI-.42-w}));
  const F=t*.55+.10*b0,T_s=S?min(t,37.35):t;const F2=T_s*.7+.12*beat(T_s,1.5);for(const c_ of T1)flow(c_,4,F*1.6,.13);for(const c_ of T2)flow(c_,13,F*.7,.12);flow(T3,7,F2,.19);for(const c_ of T4)flow(c_,11,F2*.8,.13);
  if(S&&t>37.5){const k=st(t,37.5,37.7);STP.visible=true;STP.position.set(0,BHP[1]-.62,1.28);STP.scale.setScalar(max(.01,k*(1+.25*sin(k*PI))));STP.rotation.z=.06*sin(t*3)}
  if(S&&dead>.5)for(let i=0;i<3;i++){const a=t*2.6+i*2.09;star(PX+cos(a)*1.0,BHP[1]+1.75+.1*sin(a),.3+sin(a)*.4,.34,1,t,0xffe04a)}}
 if(s===16){const e=t-43.17;for(let i=0;i<26;i++){const x=((rng(i)*13+e*(1.3+.5*rng(i*3)))%13)-6.5,z=i%2?-2.0-1.6*rng(i*5):-1.9-1.4*rng(i*5),y=.75+3.3*rng(i*7);COIN.add(BX+x,y+.12*sin(t*2+i),z,.20,.20,.20,0,t*2.4+i,.2)}RIV.position.y=.25+.04*sin(t*2)}
 if(s===15){const T=38.98,y=t<T?1.5*(1-Math.pow(sat((t-38.45)/(T-38.45)),2)):.16*abs(sin((t-T)*11))*exp(-(t-T)*5);CAB.position.y=.05+y;CAB.rotation.z=t<T?.02*sin(t*40):.055*st(t,T,T+.12);const bx=1.72;BSK.position.set(bx,.07,-.75);for(let i=0;i<11;i++){const a=i*2.4,r=i<6?.32:.14;LOAF.add(LX+bx+cos(a)*r,.07+(i<6?.56:.76),-.75+sin(a)*r,.95,.95,.95,.2*sin(i),i*1.3,.35*sin(i*3))}}
 IS.forEach(q=>q.e());
 const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(4,10,30,0)');v.addColorStop(1,'rgba(4,10,30,.26)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).filter(a=>![16.92,22.62,53.62].includes(a)).map(a=>[a,.24]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,NIGHT(seg(a-.01)));pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),NIGHT(seg(t)));if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
