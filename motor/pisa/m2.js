const DUR=57.0;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca 1 insa 2 egilir 3 ust katlar+muz 4 Dino guler 5 kaya 6 deprem 7 sallanir 8 moloz 9 salincak 10 kesit kaya 11 kesit camur 12 iskalar 13 skor 14 pizza
const CUT=[0,4.2,9.3,11.62,17.18,20.08,23.95,28.2,31.1,32.25,37.25,39.3,45.78,49.85,52.86];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const INS=s=>s>=10&&s<=12,TA=s=>s<=4||s===7||s===13||s===14,TB=s=>s===5||s===6||s===8;
const HOPK=t=>abs(sin(t*7.5)),back=u=>{u=sat(u);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
// ---- kule pozlari
const G1=[7.05,7.75,8.45],G3=[12.0,12.55,13.1,13.65,14.2];
const bana=t=>st(t,16.0,16.5),BND=[0,0,0,-.045,-.05,-.05,-.045,-.03];
const shk=(t,a,b,w)=>{const e=(t-a)/(b-a);return e<=0||e>=1?0:sin(PI*sqrt(e))*sin((t-a)*w)};
function kule(t){const s=seg(t);if(s===0){const sw=shk(t,2.42,4.1,9);return {x:0,y:.05,th:.15+.035*sw,bend:k=>BND[k]*.55+.012*sw}}
 if(s===1)return {x:0,y:.05,th:0,g:k=>k<3?back((t-G1[k])/.42):0};
 if(s===2){const e=t-10.35,u=e<0?0:1-exp(-e*3.4)*cos(e*7.5);return {x:0,y:.05,th:.16*u,g:k=>k<3?1:0}}
 if(s===3||s===4){const b=s===4?1:bana(t),w=s===3&&t>16.0?.03*exp(-(t-16)*2.5)*sin((t-16)*18):0;return {x:0,y:.05,th:.16+.20*b+w,bend:k=>BND[k]*(1+1.9*b)-.03*b*(k>0&&k<3)+w*.3,g:k=>k<3||s===4?1:back((t-G3[k-3])/.42)}}
 if(s===7){const q=sin((t-28.2)*3.3);return {x:0,y:.05,th:.13+.022*q,bend:k=>BND[k]*.55+.017*q}}
 if(s===13){const a=[49.95,50.45,50.92,51.36].reduce((m,T)=>m+(t>T?exp(-(t-T)*2.6)*sin((t-T)*9):0),0);return {x:0,y:.05,th:.14+.028*a,bend:k=>BND[k]*.55+.011*a}}
 if(s===11||s===12){const q=s===11?(t<43.1?.0:.35*st(t,43.6,44.6)*sin((t-43.6)*2.9)):.55*sin((t-43.6)*2.9);const z=cutU(t);return {x:UX+z.ut,y:5.14,s:.5,th:.09+.03*q,bend:k=>BND[k]*.35+.010*q}}
 return {x:0,y:.05,th:.15,bend:k=>BND[k]*.55}}
// ---- kesit: depremin itmesi
const DF=t=>{const s=seg(t);if(s===10)return sin((t-37.3)*11);if(s===11)return t>45.0?.0:0;const k=1-st(t,48.3,49.0);return k*sin((t-45.8)*(11-2.4*st(t,47.2,48.4)))};
function cutU(t){const s=seg(t);if(s===10){const u=.30*DF(t);return {ub:u,ut:u,rip:0}}if(s===12){const u=.42*DF(t);return {ub:u,ut:u*.16,rip:.9*(1-st(t,48.6,49.5))}}return {ub:0,ut:0,rip:.55*win(t,42.1,42.4,42.9,43.6)+.12}}
const RESO=t=>.18+1.25*st(t,37.4,39.2);
// ---- salincak acisi
const SA=t=>{const A=key(t,[[32.2,.30],[33.45,.55],[34.45,.95],[34.98,1.28],[35.45,1.02],[35.95,.50],[36.45,.16],[36.9,.03],[40,0]]);return A*sin(2*PI*(t-33.45)-PI/2)};
let TOP=[0,0,0];
function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};
 const bep=o=>add(Object.assign({who:'beppe'},o)),din=o=>add(Object.assign({who:'dino'},o)),dep=o=>add(Object.assign({who:'deprem'},o));
 const trow=(g,h)=>{ln(g,[[h[0],h[1]+.05],[h[0],h[1]-.12]],'#8a5a34',.055);pth(g,q=>{q.moveTo(h[0]-.10,h[1]-.14);q.lineTo(h[0]+.10,h[1]-.14);q.lineTo(h[0],h[1]-.42)},'#c8d0d8',.03)};
 if(s===0){const q=t>2.45&&t<4.0,ok=t>3.4;bep({x:ok?3.7:3.05,y:.14,z:1.0,eye:ok?'happy':q?'wide':'angry',mouth:ok?'grin':q?'o':'flat',red:ok?0:.55,sweat:!ok,lean:ok?0:-.22,look:ok?[0,0]:[-.4,-.5],tilt:ok?.08*sin(t*8):.04*sin(t*24),L:ok?[-.42,-1.75]:[-.62,-1.55],R:ok?[.42,-1.75]:[-.42,-1.15],feet:ok?undefined:[[.10,0],[.52,0]],bob:ok?-.10*HOPK(t):0})}
 if(s===1){const j=t>6.15&&t<7.0,b=t>7.0;const jy=j?.55*abs(sin((t-6.15)/.425*PI)):0;bep({x:t<5.9?2.9:3.35,z:2.0,y:.13+jy,eye:t<6.1?'dot':b?(t>9.0?'happy':'dot'):'happy',mouth:b?'grin':j?'open':'smile',talk,look:b?[-.6,-.6]:t<6?[-.8,0]:[0,.6],tilt:.05*sin(t*6),L:b?[-.52,-1.62-.1*sin(t*14)]:[-.40,-1.0-jy*.8],R:b?[.40,-1.15]:[.42,-1.0-jy*.8],sq:0,hand:b?trow:undefined})}
 if(s===2){const w=t>10.45,u=st(t,10.8,11.4);bep({x:3.35+.55*u,z:2.2,y:.12,eye:w?'wide':'happy',mouth:w?'yell':'grin',red:0,sweat:w,look:w?[-.6,-.7]:[0,0],lean:w?.10:0,tilt:w?.08*sin(t*20):.05*sin(t*5),L:w?[-.50,-1.95]:[-.34,-.9],R:w?[.50,-1.95]:[.34,-.9]})}
 if(s===3||s===7){const w=s===3&&t>16.1,sf=s===7;bep({x:TOP[0],y:TOP[1]-.02,z:0,s:1.15,rot:-TOP[2]*(sf?.6:.8),eye:w?'wide':sf?'happy':'dot',mouth:w?'o':sf?'grin':'smile',sweat:s===3,look:w?[.1,.6]:[0,.3],tilt:sf?.14*sin(t*3.3+1):w?.06*sin(t*22):.05*sin(t*8),L:sf?[-.62,-1.42-.22*sin(t*3.3)]:w?[-.52,-1.75]:[-.36,-.95],R:sf?[.62,-1.42+.22*sin(t*3.3)]:w?[.52,-1.75]:[.44,-1.15-.25*abs(sin(t*9))],hand:!sf&&!w?trow:undefined,feet:sf?[[-.26,0],[.26,0]]:undefined})}
 if(s===4){const f=st(t,18.75,19.2),rl=f*(PI/2)+(t>19.2?.10*sin((t-19.2)*15):0);din({x:5.3+1.5*f,z:3.6,y:.66*f,s:1.12,rot:rl,eye:sin(t*3)>.2&&t<18.3?'happy':'shut',mouth:'open',talk:.4+.8*abs(sin(t*15)),red:.35+.3*f,bob:-.05*abs(sin(t*15)),tilt:.12*sin(t*7.5),lean:t<18.7?.12*sin(t*7.5):0,L:f>.5?[-.12,-1.05]:[-.10,-1.02],R:f>.5?[.12+.0,-1.02]:t<18.7?[.72,-1.72+.05*sin(t*14)]:[.12,-1.0],feet:f>.6?[[-.13+.10*sin(t*22),-.16*max(0,sin(t*22))],[.13-.10*sin(t*22),-.16*max(0,-sin(t*22))]]:undefined})}
 if(s===5){const p=t>22.2;din({x:BX+4.9,z:3.4,s:1.12,eye:p?'half':'dot',sly:1,mouth:p?'smirk':'smile',look:p?[0,0]:[-.7,-.6],tilt:p?-.08:.04*sin(t*6),L:p?[-.40,-1.0]:[-.50,-1.7+.15*sin(t*12)],R:p?[.17,-1.36]:[.36,-.95]})}
 if(s===6){const e=t>24.6,r=t>27.35,u=st(t,27.35,28.2);const j=e&&!r?.05*abs(sin(t*31)):0;din({x:BX+4.9+(r?-1.2*u:0),z:3.4+3.4*u,y:j,s:1.12,ph:r?t*7:undefined,eye:e?'wide':'half',mouth:e?(r?'yell':t>25.5?'yell':'o'):'smirk',sweat:e,look:e&&!r?[-.6,-.6]:[0,0],tilt:e?.07*sin(t*29):0,L:e?[-.46,-1.85]:[-.36,-.9],R:e?[.46,-1.85]:[.17,-1.36]})}
 if(s===8){din({x:BX+1.0,z:5.4,s:1.12,eye:'wide',mouth:t>31.45?'open':'flat',talk,tilt:.10*sin(t*5),look:[0,0],L:[-.52,-1.10],R:[.52,-1.10-.12*st(t,31.3,31.5)],feet:[[-.13,0],[.13,0]],over:undefined})}
 if(s===9){const a=SA(t),bk=[33.45,34.45,35.45].reduce((m,T)=>max(m,exp(-Math.pow((t-T-.06)/.14,2))),0),miss=t>35.6;const sz=SWL*sin(a),sy=SWY-SWL*cos(a),q=.76*1.0;const fly=a>.9,r=a*.45;if(0)0;
  din({x:SX,y:sy-q*cos(r)+.04,z:sz+q*sin(r)+.05,rx:-r,yaw:.12,s:1.0,eye:t>36.1?'half':fly?'wide':t>34.3?'wide':'happy',mouth:t>36.1?'sad':fly||t>34.3?'yell':'grin',L:[-.54,-1.42],R:[.54,-1.42],feet:t<36.2?[[-.24,-.46],[.24,-.46]]:[[-.13,-.32],[.13,-.32]],tilt:t>36.1?.15:0,look:[.1,0]});
  bep({x:SX-.35,z:-3.6+.5*bk+(miss?.5:0),s:1.12,eye:miss?(t>36.3?'wide':'angry'):'angry',mouth:miss?(t>36.3?'o':'flat'):bk>.4?'yell':'flat',red:.3,lean:-.28*bk-(miss?.32*win(t,35.85,35.98,36.15,36.5):0),L:[-.42-.32*bk-(miss?.3*win(t,35.85,35.98,36.15,36.5):0),-1.25],R:[-.30-.32*bk,-1.12],sweat:t>34.6,look:[-.6,0]})}
 if(INS(s)){const u=cutU(t),d=DF(t),tired=t>48.4,sit=st(t,48.9,49.3);const idle=s===11;dep({x:UX+u.ub*1.1,z:.9,y:0,s:1.08,eye:tired?'half':idle?(t>42?'half':'dot'):'angry',mouth:tired?'open':idle?(t>45?'smirk':'flat'):'yell',talk:tired?.6+.5*sin(t*13):talk,red:tired?.25:idle?.1:.6,sweat:tired||s===12&&t>46.8,look:idle?[.1,-.8]:[0,-.2],tilt:tired?.16*sin(t*5):.05*d,lean:tired?.12*sin(t*3):.16*d,L:tired?[-.34,-.72+.0]:idle?(t<41?[-.38,-.9]:[-.36,-.9]):[-.46,-2.42],R:tired?[.34,-.72]:idle?(t<41?[.38,-.9]:[.14,-1.52]):[.46,-2.42],feet:[[-.24,0],[.24,0]],bob:tired?.05*sin(t*13)+.10:0})}
 if(s===13){const up=st(t,51.55,51.9),d=t>51.5;if(up>.02)dep({x:3.7,z:4.62,y:mix(-2.3,-.75,up),s:1.05,clipG:1,eye:'wet',mouth:'sad',sweat:1,look:[0,0],tilt:.08*sin(t*4),L:[-.30,-1.0],R:[.46,-1.80+.05*sin(t*9)],hand:(g,h)=>{ln(g,[[h[0],h[1]+.15],[h[0]+.04,h[1]-.62]],INK,.06);ln(g,[[h[0],h[1]+.15],[h[0]+.04,h[1]-.62]],'#c98a4a',.034);const w=.05*sin(t*11);pth(g,q=>{q.moveTo(h[0]+.03,h[1]-.62);q.quadraticCurveTo(h[0]-.18,h[1]-.70+w,h[0]-.42,h[1]-.60);q.lineTo(h[0]-.42,h[1]-.26);q.quadraticCurveTo(h[0]-.18,h[1]-.36+w,h[0]+.02,h[1]-.28)},'#fff',.034)}});
  bep({x:-1.5,z:4.4,s:1.1,eye:'happy',mouth:t>51.3?'grin':'smile',tilt:.07*sin(t*7),bob:-.10*HOPK(t),L:[-.56,-1.72],R:[.42,-1.55],look:[0,0]})}
 if(s===14){const cat=t>56.32,b1_=t<54.1;din({x:5.05,z:2.95,y:.02,s:1.12,eye:cat?'happy':t>55.7?'wide':b1_?'half':'dot',mouth:cat?'grin':t>55.7?'o':t<53.7?'sad':'open',talk,look:t>55.6&&!cat?[.7,.5]:[0,0],tilt:.06*sin(t*5),L:[-.44,-1.42],R:[.44,-1.42+(t>54&&t<55.5?.12*sin(t*11):0)]});
  bep({x:7.45,z:3.75,s:1.12,eye:cat?'happy':'dot',mouth:cat?'grin':'smile',look:[-.7,cat?.4:-.1],tilt:.05*sin(t*5+1),bob:cat?-.09*HOPK(t):0,L:[-.46,-1.02],R:[.10,-1.02],Lf:1,hand0:undefined,handU:(g,h)=>{el(g,-.17,-1.06,.46,.085,'#ffffff',.034);el(g,-.17,-1.075,.30,.045,'#dfe6ee')}})}
 return A}
// ---- pizza yolu
function pizza(t){const c=cos(-.13),sn=sin(-.13),loc=(x,y,z)=>[4.7+x*c-y*sn,x*sn+y*c,3.6+z];if(t<55.45)return [...loc(.15,1.56,.25),-.13];const e=t-55.45,x=.15+2.6*e*e+.35*e;if(x<1.72)return [...loc(x,1.56,.25),-.13];const te=(-.35+sqrt(.1225+4*2.6*1.57))/5.2,p=loc(1.72,1.56,.25),q=[7.45-.17*1.12,1.24,3.98],T=56.30-55.45-te,u=min(1,(e-te)/T);const g=e-te-T,bo=u>=1?-.09*HOPK(t)*-1:0;return [mix(p[0],q[0],u),mix(p[1],q[1],u*u)+(1-u)*u*.25+(u>=1?.09*1.12*HOPK(t):0),mix(p[2],q[2],u),mix(-.13,0,u)-.5*sin(u*PI)]}
// ---- kamera
const KK=[
[[0,4.0,1.8,5.0,2.9,1.5,.9,46],[.45,4.3,1.9,5.8,2.7,1.8,.8,47],[1.5,4.6,3.0,24,.5,7.4,0,54],[2.5,1.2,3.0,24.5,.3,7.4,0,54],[3.3,-.4,2.4,19,1.3,5.6,0,52],[4.25,.6,2.1,14,2.2,3.6,.4,50]],
[[4.2,-3.4,1.7,12.2,-3.6,1.35,3.6,42],[5.5,-3.0,1.8,12.6,-3.3,1.4,3.4,43],[6.2,2.6,1.9,10.6,2.9,1.5,1.6,46],[7.05,2.2,2.4,13,2.0,1.7,.8,48],[8.2,1.6,4.0,16,.9,2.9,0,50],[9.35,.2,4.6,18,.3,3.2,0,50]],
[[9.3,-1.8,2.6,17.5,-.7,2.9,.6,50],[10.3,.4,2.2,17.0,.6,2.9,.4,50],[11.0,2.4,2.0,16.0,1.4,3.0,.4,49],[11.7,3.0,1.9,14.6,1.9,2.9,.4,48]],
[[11.62,3.0,8.6,12.6,1.0,7.6,0,50],[13.0,3.6,12.6,13.0,1.4,11.4,0,50],[14.6,2.6,17.0,13.0,1.9,15.2,0,50],[15.6,-.6,11.6,23.5,1.4,9.4,0,52],[16.5,-1.6,6.2,25,1.4,8.1,0,53],[17.25,-1.0,5.0,24,1.6,7.9,0,53]],
[[17.18,5.2,1.9,8.6,4.7,1.9,3.4,46],[18.4,4.7,1.7,9.0,4.7,1.8,3.2,48],[19.1,5.6,2.0,9.4,4.9,1.6,3.2,48],[20.15,5.8,2.6,9.0,5.0,1.3,3.4,48]],
[[20.08,BX+3.4,2.2,11,BX+2.4,2.6,1.6,50],[21.0,BX+2.4,4.4,20,BX+1.6,6.3,0,53],[22.3,BX+.2,5.6,23,BX+1.4,7.6,0,54],[23.2,BX+3.2,3.2,16.5,BX+2.7,4.4,.8,50],[24.0,BX+4.4,2.2,10.4,BX+4.0,2.2,2.6,48]],
[[23.95,BX+4.8,1.9,8.2,BX+4.6,1.9,3.2,46],[24.7,BX+4.4,2.0,9.4,BX+4.2,2.1,3.0,47],[25.5,BX+1.0,3.6,22,BX+1.5,7.0,0,54],[27.2,BX-1.0,4.4,23.5,BX+1.3,7.1,0,54],[28.25,BX+.4,3.4,20,BX+1.2,4.6,0,53]],
[[28.2,-3.6,5.0,25,1.3,8.2,0,54],[29.3,-.6,12.6,17,1.7,13.4,0,51],[30.3,2.2,16.4,11.0,1.9,15.9,0,48],[31.15,3.6,17.0,9.6,1.8,16.2,0,48]],
[[31.1,BX+1.0,2.0,12.6,BX+1.0,1.9,4.4,46],[31.7,BX+1.0,1.95,10.0,BX+1.0,1.9,4.4,43],[32.3,BX+1.0,2.0,9.0,BX+1.0,1.95,4.4,42]],
[[32.25,SX+3.6,2.6,10.6,SX-.1,2.4,-.6,48],[33.4,SX+3.4,2.4,10.2,SX,2.5,-.4,49],[34.4,SX+2.4,2.2,10.4,SX,2.8,0,51],[35.1,SX+1.6,2.6,11.4,SX,3.2,.6,54],[36.1,SX+2.6,2.3,9.4,SX-.3,2.2,-.6,49],[37.3,SX+2.4,2.2,8.2,SX-.4,2.0,-1.0,48]],
[[37.25,UX,3.4,13,UX,2.7,0,50],[38.0,UX+1.4,5.0,20.0,UX,4.3,0,55],[39.35,UX-.8,5.4,20.6,UX,4.4,0,55]],
[[39.3,UX-1.8,7.6,20.4,UX,6.6,0,51],[40.3,UX-.6,9.0,15.0,UX+.3,8.9,0,48],[41.35,UX+1.0,8.0,15.4,UX+.2,7.8,0,48],[42.2,UX+1.8,5.2,14.0,UX,4.2,0,48],[43.2,UX+2.0,5.4,15.6,UX+.9,4.8,0,48],[44.2,UX+3.4,7.0,10.4,UX+2.4,7.0,0,48],[45.1,UX+2.6,7.2,13,UX+1.2,7.0,0,50],[45.8,UX,5.4,19,UX,4.6,0,54]],
[[45.78,UX-.6,4.2,17.0,UX,3.7,0,54],[46.6,UX+1.2,5.2,20.6,UX,4.5,0,56],[47.6,UX-1.2,5.2,20.4,UX,4.4,0,56],[48.6,UX-.4,3.4,13.0,UX,2.6,0,50],[49.9,UX+.2,2.2,9.6,UX,1.75,0,46]],
[[49.85,-3.0,3.2,17.4,-2.9,3.4,.6,52],[50.9,-1.4,3.6,24.5,-1.1,6.7,0,55],[51.5,-.2,3.4,23.5,-.8,6.0,.6,54],[52.1,2.6,2.6,15.6,2.6,2.6,2.6,48],[52.9,3.0,2.4,13.8,3.0,2.1,3.0,46]],
[[52.86,5.2,2.4,9.6,5.0,2.0,2.8,42],[53.6,5.2,2.4,10.6,4.9,2.2,2.8,44],[54.5,3.8,3.6,25.0,3.0,7.0,0,54],[55.35,5.6,2.7,15.0,5.5,2.2,3.4,50],[56.2,5.9,2.4,13.6,5.8,2.0,3.5,48],[57,5.7,2.5,14.2,5.6,2.1,3.5,48]]];
//CAMAT
const SHK=[[7.05,.05,.25],[2.42,.13,1.4],[19.15,.07,.3],[24.6,.10,1.1],[25.7,.12,1.8],[27.4,.26,.75],[37.3,.05,1.9],[45.8,.05,2.4],[49.95,.12,.4],[50.45,.12,.4],[50.92,.12,.4],[51.36,.14,.4]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1);for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d&&seg(a)===seg(t)){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69);l.x+=k*.6*sin(t*61)}}if(!INS(seg(t)))camera.position.y=max(camera.position.y,hgt(camera.position.x,camera.position.z)+.6);camera.near=.1;camera.far=900;camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- isik: [zenith, mid, horizon, sun, sunI, hemi, ground, hemiI, fog, fn, ff, dir, tint]
const DAY=[0x0a55c0,0x3fa0ea,0xf6f2dc,0xfff0cc,3.3,0xc4e2ff,0x8a8a48,1.1,0xe0e8dc,45,240,[-.50,.62,.60],0xffffff];
const MOR=[0x2a62c8,0x8ac0f0,0xffe4b0,0xffe0a8,3.4,0xd8dcff,0x9a8050,1.15,0xf4dcb8,45,240,[-.62,.46,.60],0xfff8ee];
const STO=[0x2a1c50,0x9a4a6a,0xffb060,0xffc890,3.1,0xc8b0e8,0x7a5a40,1.15,0xd89070,40,210,[-.55,.42,.68],0xfff0e6];
const GOL=[0x2448a8,0xe89a70,0xffd880,0xffc878,3.6,0xe0c8ff,0xa07840,1.15,0xf8c890,45,240,[-.60,.40,.66],0xfff2e2];
const UGL=[0x10303c,0x1a4a58,0x2a6a78,0xfff0e0,3.0,0xb8e0f0,0x5a3a40,1.2,0x123440,40,120,[-.42,.66,.72],0xffffff];
const LG=[DAY,MOR,MOR,DAY,DAY,DAY,STO,STO,STO,DAY,UGL,UGL,UGL,GOL,GOL];
function light(t,c){const s=seg(t),L=LG[s],I_=INS(s),fx=V(c[3],c[4],c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(d);skyU.sc.value.copy(sun.color).multiplyScalar(.8);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(40,max(7,dist*.95)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=260;sc.updateProjectionMatrix();sun.position.copy(fx).addScaledVector(d,110);sun.target.position.copy(fx);sun.castShadow=true;
 clouds.forEach((m,i)=>{m.visible=!I_&&i%2===0;m.material.color.set(L===STO?0xd890a0:L===GOL?0xffd0b0:0xffffff);const a=m.userData.a+t*.006;m.position.x=camera.position.x+cos(a)*m.userData.r;m.position.z=camera.position.z+sin(a)*m.userData.r;m.lookAt(camera.position.x,m.position.y*.9,camera.position.z)});sky.position.copy(camera.position);sky.visible=!I_;scene.background=I_?C(0x123440):null;return C(L[12])}
// ---- parcaciklar
const DUST=0xe8d0a8,MUDC=0x9a5c30;
const ring=(T,x,y,z,r,n,c,v=2,s=.35,a=.6)=>{for(let i=0;i<n;i++){const q=i/n*6.283+rng(i+T)*.4;smoke(T+rng(i*3)*.08,[x+cos(q)*r,y,z+sin(q)*r],[cos(q)*v,.6+rng(i)*.7,sin(q)*v],.8,s,c,a,1.6,2)}};
const mudsp=(T,n=34,r=2.4)=>{for(let i=0;i<n;i++){const q=rng(i+T)*6.283,v=.8+rng(i*3+T)*1.8;emit(T,[cos(q)*r,.2,sin(q)*r],[cos(q)*v,2.2+rng(i*7+T)*3,sin(q)*v],.95,.05+.07*rng(i*9),MUDC,10)}};
G1.forEach(T=>{mudsp(T);ring(T,0,.3,0,2.6,12,DUST,1.6,.3,.4)});for(const T of [6.15,6.575,7.0])for(let i=0;i<14;i++){const q=rng(i)*6.283;emit(T,[3.35,.2,2.1],[cos(q)*1.6,1.6+2*rng(i*3),sin(q)*1.2+.5],.7,.045+.04*rng(i),MUDC,10)}
mudsp(10.6,40);mudsp(10.95,40);for(let k=0;k<9;k++)for(let i=0;i<4;i++){const q=rng(k*5+i)*6.283;emit(2.45+k*.16,[cos(q)*2.5,.2,sin(q)*2.5],[cos(q)*1.2,1.6+2*rng(i+k),sin(q)*1.2],.8,.06,MUDC,10)}
G3.forEach((T,i)=>{for(let k=0;k<10;k++){const q=k/10*6.283;smoke(T,[.75+i*.3+cos(q)*2.2,5.8+i*1.6,sin(q)*2.2],[cos(q)*1.6,.3,sin(q)*1.6],.7,.3,0xfff4e4,.55,1.6,2)}});
for(let i=0;i<12;i++)smoke(19.12+rng(i)*.05,[5.2+(rng(i*3)-.3)*1.6,.1,4.0],[(rng(i)-.5)*3,.7,.6],.7,.3,DUST,.6,1.6,2);
ring(20.15,BX,1.8,0,2.4,14,DUST,1.6,.3,.5);for(let k=0;k<7;k++)ring(20.4+k*.27,BX,2.6+k*1.7,0,1.9,6,0xf0c0a0,1.2,.22,.4);ring(22.32,BX+2.45,1.8,.7,.6,8,DUST,1.2,.25,.5);
for(let k=0;k<16;k++)for(let i=0;i<3;i++)smoke(24.65+k*.17,[BX+(rng(k*7+i)-.5)*11,.15,1+4*rng(k*3+i)],[(rng(i+k)-.5)*1.5,.9,.4],.9,.35,DUST,.5,1.6,1.6);
for(let k=0;k<9;k++)for(let i=0;i<8;i++){const q=rng(k*9+i)*6.283;smoke(27.4+k*.075,[BX+cos(q)*(1.4+k*.18),1.9+(8-k)*.9*rng(i+k),sin(q)*(1.4+k*.14)],[cos(q)*3.2,.8+rng(i),sin(q)*2.6],1.1,.7,0xd8a080,.62,1.7,1.6)}
for(let i=0;i<14;i++)smoke(30.9+i*.10+.21,[BX+(rng(i*3)-.5)*6,1.6+rng(i)*1.4,2.6],[.3,.6,.2],1.3,.5,0xd8b090,.35,1.4,.6);
for(const T of [33.45,34.45])for(let i=0;i<7;i++)smoke(T+.05,[SX-.5,1.4+rng(i)*.8,-2.9],[(rng(i*3)-.5)*2.4,.6,1.4],.5,.2,0xffffff,.6,1.6,2);
for(let k=0;k<22;k++){const T=k<9?37.35+k*.21:45.85+(k-9)*.22,s=k%2?1:-1;for(let i=0;i<3;i++)smoke(T,[UX+s*(4.4+rng(i)),2.7,2.2],[s*.8,-.4,.8],.7,.28,0xb8a0b0,.5,1.6,1.4)}
for(let i=0;i<26;i++){const T=37.9+i*.055;emit(T,[UX+(rng(i*3)-.5)*2,11.2-2.5*rng(i),.9],[(rng(i*5)-.5)*4,1.5,1+rng(i)],1.1,.09,[0xc8583a,0xa84028][i%2],10)}
for(let i=0;i<9;i++)smoke(48.5+i*.14,[UX+.55,1.9,1.3],[.9,.4,.3],.7,.16,0xffffff,.5,1.6,1);
[49.95,50.45,50.92,51.36].forEach(T=>{mudsp(T,24);ring(T,0,.3,0,2.7,10,DUST,2,.32,.45)});for(let i=0;i<16;i++){const q=rng(i)*6.283;emit(51.6,[3.7,.1,4.6],[cos(q)*2,2+2.4*rng(i*3),sin(q)*1.4],.9,.08,MUDC,10)}
for(let k=0;k<22;k++)smoke(52.95+k*.18,[4.75,1.75,3.85],[.12,.6,.05],1.1,.13,0xffffff,.42,1.4,.5);
for(let i=0;i<40;i++){const a=rng(i)*6.283;emit(56.34,[7.2+(rng(i*7)-.5)*2,3.0,4.0],[cos(a)*2.4*rng(i*3),2.4+2.4*rng(i*5),sin(a)*1.5],.66,.05,[0xffd84a,0xe0483a,0x3fa0e0,0x7ac04a][i%4],8)}
// ---- kare
const slots=[];for(let i=0;i<4;i++)slots.push(new Bill(900));const big=new Bill(1280);const CAP=__CAP__;let lp='',ls=-1;
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c),I_=INS(s);smokes(t);parts(t);FM.visible=false;TER.visible=!I_;CUTG.visible=I_;
 PLQ.visible=s===1||s===2;SOFT.visible=s===0||s===3||s===4||s===7;if(PLQ.visible){const n=t>9.75?'1178':'1173';if(n!==lp){plq(n);lp=n}PLQ.scale.setScalar(s===1?back((t-4.22)/.3):1+.12*win(t,9.75,9.85,9.86,10.1))}
 SCO.visible=HOL.visible=s===13;if(s===13){HOL.visible=t>51.5;const n=[49.95,50.45,50.92,51.36].filter(T=>t>T).length;if(n!==ls){sco(n);ls=n}}PZ.visible=PIZ.visible=s===14;if(s===14){const p=pizza(t);PIZ.position.set(p[0],p[1],p[2]);PIZ.rotation.z=p[3]}
 TOW.visible=TA(s)||s===11||s===12;TOP=towP(kule(t));const y=s===3?bana(t):s===4?1-st(t,17.3,18.2):0;MCOL.forEach(([m,a],i)=>m.color.copy(a).lerp(YEL,y*(i===2?.6:.95)));
 if(TA(s)){const k=kule(t),A=s===0?.6*st(t,2.4,2.6)*(1-st(t,3.4,4.1)):s===1?G1.reduce((m,T)=>m+(t>T?exp(-(t-T)*3.2)*.9:0),.08):s===2?.9*win(t,10.3,10.5,10.9,11.6)+.1:s===13?[49.95,50.45,50.92,51.36].reduce((m,T)=>m+(t>T?.8*exp(-(t-T)*4):0),0):s===7?.22:.0;mud(t,A,k.th)}
 RUL.visible=s===5||s===6;if(RUL.visible){const u=back((t-22.3)/.4),q=s===6?st(t,24.8,25.3):0;RUL.position.set(BX+2.45,RKY-.05-13*(1-min(1,u))*(u<1?1:0),.75);RUL.scale.y=s===5?max(.001,u):1;if(s===5)RUL.position.y=RKY-.05;RUL.rotation.z=-1.62*q*q;RUL.position.x+=.1*q;RUL.position.y=RKY-.05+ .1*q;RUL.visible=s===5?t>22.3:t<25.6}
 BRI.visible=BRO.visible=TB(s)||s===10;DARKB.visible=false;
 SWS.rotation.x=s===9?-SA(t):0;
 if(s===5)brickT({x:BX,y:RKY-.03,z:0,lay:k=>st(t,20.15+k*.092,20.36+k*.092),core:min(12.2,max(0,(t-20.5)/.092*BLH))});
 if(s===6){const a=.04*st(t,24.6,25)+1.25*Math.pow(st(t,25.2,27.35),1.6);brickT({x:BX,y:RKY-.03,z:0,sw:f=>a*sin((t-24.6)*11)*Math.pow(max(0,f),1.6),fall:(y,i)=>t-(27.36+(20-y)*.016+rng(i*17)*.10),core:t<27.42?12.2:0})}
 if(s===8)brickT({x:BX,y:RKY-.03,z:0,fall:()=>9});
 if(I_){const u=cutU(t);JEL.visible=s!==10;STN.visible=s===10;layer(s===10?STN:JEL,t,u.ub,u.ut,u.rip);
  if(s===10){const a=RESO(t);brickT({x:UX+u.ut,y:5.2,z:0,s:.5,sw:f=>a*sin((t-37.3)*11)*Math.pow(max(0,f),1.6),core:12.2})}
  const w1=.55*(s===11?sin(t*11)*(t<43?0:1)*st(t,43.1,43.3):sin((t-(s===10?37.3:45.8))*11)*(1-st(t,48.3,49))),w2=s===10?.55*sin((t-37.3)*11):s===11?.55*st(t,43.5,44.1)*sin((t-43.6)*2.9):.55*sin((t-43.6)*2.9);METR[0].p.rotation.z=-w1;METR[1].p.rotation.z=-w2;METR[0].q.position.y=1.0;METR[1].q.position.y=s===10?1.0:s===11?mix(1.0,2.0,st(t,43.7,44.6)):2.0;METR.forEach((m,i)=>{m.g.position.x=(i?3.55:-3.55)+u.ut});
  const tg=(m,T,x,y,z)=>{const u=s===11?back((t-T)/.28):0;m.visible=s===11&&t>T;m.scale.setScalar(max(.001,u));m.position.set(UX+x,y,z);m.rotation.z=.05*sin(t*5)};tg(TAG[0],40.22,-1.55,10.6,1.3);tg(TAG[1],40.82,1.75,8.9,1.3);tg(TAG[2],42.3,0,4.1,2.5)}
 const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.30)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).map(a=>[a,.26]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,false);pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),false);if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
