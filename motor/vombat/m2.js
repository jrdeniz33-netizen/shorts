const DUR=55.8;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca kaya 1 gece uretim 2 kaya+kutuk mektup 3 Kenan kiskanir 4 toplar cay 5 tahta 6 bagirsak yolu 7 sert/esnek 8 kose kazanir 9 oyun hamuru 10 kup cikar 11 kup ev
const CUT=[0,4.25,7.45,14.1,16.95,24.02,28.72,31.45,38.35,41.85,44.85,46.97];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const NIGHT=s=>s===1||s===2;const INS=s=>s>=6&&s<=8;
const RTY=2.15;
// kup rampadan degil, poposundan cikar: yay cizip konar
const popc=(t,T,a,b,s,d=.42,h=.8,k=0)=>{const e=t-T;if(e<0)return;if(e<d){const u=e/d,q=min(1,.35+u*2);cube(mix(a[0],b[0],u),mix(a[1],b[1],u)+4*h*u*(1-u),mix(a[2],b[2],u),s*q,u*3,(1-u)*-3,1,0,k)}else{const f=e-d;cube(b[0],b[1],b[2],s,b[3]||0,0,1-.28*exp(-f*9)*cos(f*26),0,k)}};
// top yolu
const REL=[19.6,20.0,20.42],TGT=[[TBX-.45,1.95,TBZ+.25],[23.98,2.93,-1.12],[TBX+1.0,2.20,TBZ+.15]],BX0=[-1.0,-1.62,-2.24],PL=[17.75,18.3,18.85];
function ballP(i,t){const xs=BX0[i],Z0=.35,e=t-REL[i];if(e<0){const q=t-PL[i];if(q<0)return null;const w=q>.3?.05*sin(t*11+i*2)*st(t,19.0,19.6):0;return [RX+xs+w,3.32+.5*(1-st(q,0,.22)),Z0,w*3]}
 const tg=TGT[i],D1=1.7,arc=(a,b,h,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+4*h*u*(1-u),mix(a[2],b[2],u)];const A=[RX+3.35,1.60,.35],B=[21.0,.28,.4],Cc=[22.05,.28,.45];
 if(e<D1){const x=mix(xs,3.35,Math.pow(e/D1,1.75));return [RX+x,rampH(x)+.27+.22*abs(sin(e*9))*st(e,.2,.7)*(1-st(e,1.55,1.7)),Z0,-(x-xs)/.3]}
 let p;if(e<2.25)p=arc(A,B,.35,(e-D1)/.55);else if(e<2.8)p=arc(B,Cc,.85,(e-2.25)/.55);else if(e<3.5)p=arc(Cc,tg,1.25,(e-2.8)/.7);else p=[...tg];return [...p,-(e<3.5?e*8:28)]}
const HOPK=t=>abs(sin(t*7.5));
function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};
 const vedat=o=>add(Object.assign({draw:vombat},VED,o)),kenan=o=>add(Object.assign({draw:kang},o));
 if(s===0){const c=[-.12,.75,1.4,2.0,2.55].reduce((m,T)=>max(m,exp(-Math.pow((t-T)/.10,2))),0),pr=t>3.1;vedat({x:-.75,y:RTY,z:.55,s:1.15,fx:-1,sq:pr?0:.75+.25*c,eye:pr?'happy':c>.4?'shut':'squeeze',mouth:pr?'grin':c>.4?'o':'flat',red:pr?0:.35+.5*c,sweat:!pr,tilt:pr?.08*sin(t*7):.05*sin(t*22)*(1-c),bob:pr?-.10*abs(sin(t*8)):0})}
 if(s===1){const u=(t-4.25)/3.2,x=mix(-10.8,-3.3,u);vedat({x,z:3.9,s:1.05,ph:t*8.5,bob:-.05*abs(sin(t*13.3)),eye:'wide',mouth:'open',talk,look:[.6,.2],sweat:1,tilt:.05*sin(t*13)})}
 if(s===2){const J0=8.42,J1=8.98,u=sat((t-J0)/(J1-J0));const x=t<J0?mix(-.4,.9,st(t,7.5,8.3)):mix(.9,LOGX-1.3,u),z=mix(.4,LOGZ+.05,u),y=(t<J0?RTY:mix(RTY,LOGY-.03,u))+1.5*4*u*(1-u)*.6;const fly=t>J0&&t<J1,wk=t>9.1&&t<10.5,x2=t>9.05?mix(LOGX-1.3,LOGX-.2,st(t,9.1,10.5)):x;const pr=t>12.7;vedat({x:x2,y,z,s:1.0,fx:t>10.8&&!pr?1:1,ph:(t<8.3||wk)?t*6:undefined,fly,eye:pr?'happy':t>10.7?'dot':'dot',mouth:pr?'grin':'smile',tilt:pr?.09*sin(t*9):0,bob:pr?-.16*abs(sin((t-12.7)*8)):0,look:[.7,0],lean:fly?-.15:0});
  if(t>10.3){const w=st(t,10.3,11.5),q=t>12.0;add(Object.assign({draw:vombat},SUK,{x:mix(13.4,LOGX+3.45,w),z:LOGZ+.5,s:.98,fx:-1,ph:w<.97?t*6:undefined,eye:q?'wide':'dot',mouth:q?'o':'flat',hx:.04*sin(t*3),hy:q?-.04:.03,tilt:t>11.4&&!q?.06*sin(t*16):-.05,look:[.6,-.6]}))}}
 if(s===3||s===4&&t<17.2){const pk=t<15.95;kenan({x:s===4?RX-2.3:mix(TX+.62,TX+1.75,st(t,16.05,16.95)),y:s===4?3.05:pk?0:.55*HOPK(t),z:s===4?-1.15:TZ+(pk?-.85:mix(-.85,.7,st(t,16.0,16.4))),eye:pk?(t<15.1?'half':'half'):'wide',angry:pk,mouth:pk?(t>15.5?'sad':'flat'):'grin',red:pk?.8:0,look:pk?[-.9,.1]:[.9,0],tilt:pk?.10+.03*sin(t*4):0,ear:pk?.12*sin(t*5):-.1,L:[-.34,-.9],R:pk?[.36,-1.0+.05*sin(t*12)]:[.40,-1.2],back:undefined});
  if(s===3)vedat({x:LOGX-.2,y:LOGY-.03,z:LOGZ+.05,eye:'happy',mouth:'smile',tilt:.06*sin(t*5),fx:1})}
 if(s===4&&t>=17.2){const pl=t<19.2,k=t<18.0?0:t<18.55?1:2,q=sin(sat((t-PL[k]+.35)/.5)*PI),w=t>19.55;kenan({x:RX-2.3+(pl?.32:0),y:3.05,z:-1.0,eye:w?'wide':pl?'happy':'happy',mouth:w?(t<20.2?'flat':'open'):'grin',talk,worry:w,look:w?[.9,.6]:[.3,.6],L:w?[-.42,-1.85]:[-.34,-.8],R:pl?[.40,-.55-.55*(1-q)]:w?[.42,-1.85]:[.36,-1.35],bob:!pl&&!w?-.12*HOPK(t):0,ear:w?.35:0,tilt:w?.05*sin(t*12):0});
  const hit=t>23.1,h2=t>23.5;add({who:'nesrin',x:23.98,y:0,z:-1.15,s:1.05,eye:hit?'wide':'happy',mouth:hit?(h2?'yell':'o'):'smile',red:hit?.7*st(t,23.2,23.7):0,look:hit?[-.4,.5]:[-.2,.2],tilt:hit?0:.05*sin(t*2),L:hit?[-.44,-1.75]:[-.34,-1.12],R:hit?[.44,-1.75]:[.34,-1.15+.05*sin(t*6)],hand:(g,h)=>{ln(g,[[h[0],h[1]],[h[0]-.10,h[1]-.24]],INK,.06);ln(g,[[h[0],h[1]],[h[0]-.10,h[1]-.24]],'#d8dde4',.032);el(g,h[0]-.12,h[1]-.28,.05,.07,'#d8dde4',.02)}})}
 if(s===5){const no=t>26.45&&t<28.2;add({who:'nesrin',x:BX-1.3,z:1.3,s:1.0,eye:no?'angry':'dot',mouth:t<26.4?(sin(t*17)>0?'open':'flat'):no?'open':'smile',talk,look:[.7,-.5],tilt:no?.13*sin(t*13):.04*sin(t*3),L:[-.40,-.95],R:[.50,-1.80+.06*sin(t*5)],hand:(g,h)=>{ln(g,[[h[0]-.05,h[1]+.10],[h[0]+.28,h[1]-.62]],INK,.05);ln(g,[[h[0]-.05,h[1]+.10],[h[0]+.28,h[1]-.62]],'#c98a4a',.028)}});vedat({x:BX+1.05,z:1.35,s:.92,fx:-1,eye:t<27.1?'wide':no?'shut':'happy',mouth:t<27.1?'o':no?'sad':'smile',red:t>27.1&&t<28.2?.9:.1,worry:1,sweat:t>27,tilt:.05*sin(t*6),look:[.2,-.7]})}
 if(s===7||s===8){const f=HRD(t);const done=t>41.2;for(const k of [0,1]){const d=k?1:-1,X=d*(3.42+.0)-d*.18*f;add({who:'sert',x:X,y:0,z:.25,s:1.55,eye:done?'happy':'angry',mouth:done?'grin':f>.5?'yell':'flat',red:.55,sweat:1,look:[-d*.7,.1],lean:-d*(.10+.16*f),tilt:-d*.05,...(d<0?{L:[.12,-1.42],R:[.54+.10*f,-1.36]}:{L:[-.54-.10*f,-1.36],R:[-.12,-1.42]}),feet:[[-.20-d*-.0,0],[.20,0]]})}
  const g=SE(t),ya=(t%3.1)/3.1;add({who:'esnek',x:0,y:5.42-.30*g+(s===8?0:0)-.38,z:.35,s:1.1,eye:g>.55?'half':'shut',mouth:ya<.45?'open':'flat',talk:sin(ya/.45*PI)*1.3,tilt:.12*sin(t*1.4),L:ya<.45?[-.46,-1.9]:[-.36,-.62],R:ya<.45?[.46,-1.9]:[.36,-.62],feet:[[-.24,-.42],[.24,-.42]],kn:1})}
 if(s===9){const sq=.5+.5*sin(t*8);const L=CLR(t);add({who:'nesrin',x:TBX-.05,y:.36,feet:[[-.13,.34],[.13,.34]],z:-1.22,s:1.05,eye:t>44.2?'happy':'dot',mouth:t>44.2?'grin':'smirk',look:[0,.9],tilt:.05*sin(t*4),L:[-.56-.10*(1-sq)*(1-L),-1.10],R:[.56+.10*(1-sq)*(1-L),-1.10]});}
 if(s===10){const o=t>45.84;vedat({x:-.5,y:RTY,z:.55,s:1.12,fx:-1,sq:o?.2*(1-st(t,45.9,46.2)):.7+.3*st(t,45.3,45.8),eye:o?'happy':'squeeze',mouth:o?'grin':'flat',red:o?0:.4+.6*st(t,44.9,45.8),sweat:!o,tilt:o?.08*sin(t*9):.05*sin(t*34),bob:o?-.10*abs(sin((t-45.84)*8)):0});
  kenan({x:3.05,z:2.6,s:1.12,fx:-1,eye:o?'wide':'half',mouth:o?'open':'flat',talk,look:[.4,-.5],L:[-.34,-.8],R:[.34,mix(-.9,-1.55,st(t,46.0,46.25))],bob:o?-.10*HOPK(t):0,hand:t>45.95?(g,h)=>{ln(g,[[h[0],h[1]+.05],[h[0]+.02,h[1]-.30]],'#8a5a34',.05);g.save();g.translate(h[0]+.03,h[1]-.52);g.scale(-1,1);pth(g,q=>{q.moveTo(-.27,-.22);q.lineTo(.27,-.22);q.lineTo(.27,.22);q.lineTo(-.27,.22)},'#fff',.04);g.fillStyle='#d8432f';g.font='.34px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.fillText('10',0,.02);g.textBaseline='alphabetic';g.restore()}:undefined})}
 if(s===11){const see=t>48.45,st_=t>52.4;add({who:'nesrin',x:HX+2.45,z:4.1,s:1.05,eye:t<48.3?'half':st_?'shut':'wide',mouth:t<48.3?'flat':st_?'sad':t<49.6?'o':'open',talk,look:see?[-.9,-.2]:[0,.2],tilt:st_?.08*sin(t*10):0,sweat:st_,L:st_?[-.40,-.95]:see&&t<51.4?[-.52,-1.45]:[-.30,-.95],R:st_?[.09,-1.80]:[.32,-1.12-(see?.0:.06*sin(t*4))],handL:undefined,over:st_?(g,sh)=>{}:undefined,hand:st_?undefined:(g,h)=>{pth(g,q=>{q.moveTo(h[0]-.09,h[1]-.20);q.lineTo(h[0]+.11,h[1]-.20);q.lineTo(h[0]+.08,h[1]+.03);q.lineTo(h[0]-.06,h[1]+.03)},'#f6f3ea',.028)}});
  if(t>48.3){vedat({x:HX+.24,z:2.75,s:.92,fx:-1,eye:'happy',mouth:t>51&&t<52.4?'open':'grin',talk,tilt:.07*sin(t*6),bob:-.06*abs(sin(t*6))});
   const kx=mix(HX-7.2,HX-1.95,st(t,50.9,52.1)),fa=st(t,53.3,53.75);if(t>50.8)kenan({x:kx,z:4.3,y:t<52.1?.45*HOPK(t):.34*fa,s:1.0,rot:-fa*1.5,eye:t<52.5?'happy':fa>.3?'swirl':'wide',mouth:t<52.5?'grin':'flat',green:st(t,52.5,53.2),look:[.8,0],L:[-.36,-.7],R:[.44,-.72],hand:fa>.05?undefined:(g,h)=>{g.save();g.translate(h[0]+.05,h[1]+.28);pth(g,q=>{q.moveTo(-.28,-.18);q.lineTo(.28,-.18);q.lineTo(.28,.2);q.lineTo(-.28,.2)},'#b0683a',.042);for(const k of [-.15,.15])ln(g,[[k,-.18],[k,.2]],'#ffd84a',.04);cur(g,[-.09,-.18],[0,-.32],[.09,-.18],INK,.04);g.restore()}})}}
 return A}
// ---- inside rhythm: stiff quick, soft slow
const HRD=t=>Math.pow(.5+.5*sin(t*11.0),1.6),SE=t=>Math.pow(.5+.5*sin(t*3.2-.6),1.6);
const HL=t=>t<38.35?.02+.10*st(t,34.5,38.3):mix(.12,1,st(t,38.6,41.3)),CLR=t=>st(t,42.1,44.2);
// ---- camera
const KK=[
[[0,1.0,3.0,5.0,.45,2.75,.6,46],[.5,1.3,3.1,6.2,.2,2.8,.6,47],[1.5,1.8,3.5,8.6,.1,2.75,.5,48],[2.6,-.6,3.5,8.2,.0,2.85,.5,47],[3.3,-1.9,3.3,6.0,-1.05,3.0,.55,46],[4.3,-1.9,3.2,4.9,-1.5,3.15,.6,44]],
[[4.25,-10.5,1.7,9.0,-9.6,1.1,2,50],[5.2,-7.6,3.0,12.4,-7.2,1.4,1.0,52],[6.4,-5.6,5.4,13.6,-5.8,1.0,.8,50],[7.5,-4.6,3.6,9.8,-4.6,1.4,1.2,50]],
[[7.45,-.6,4.4,8.2,.1,2.6,.4,50],[8.4,1.6,4.2,8.6,1.6,2.4,.4,50],[9.1,5.0,3.2,8.6,5.5,1.8,.8,50],[10.4,7.0,2.6,8.2,6.6,1.6,.8,48],[11.6,9.4,2.0,6.6,8.7,1.25,1,44],[12.5,9.6,2.0,6.4,8.6,1.3,1,44],[13.0,7.6,2.4,9.4,6.9,2.2,.6,50],[14.15,7.2,2.5,10.0,6.8,2.3,.6,50]],
[[14.1,8.0,2.6,7.4,8.4,1.7,-.5,48],[15.0,10.4,2.0,4.8,10.6,1.5,-1.5,42],[16.0,10.8,2.0,4.4,10.85,1.5,-1.6,42],[17.0,11.9,2.3,5.6,11.75,1.55,-.4,46]],
[[16.95,13.6,4.6,6.6,14.3,4.0,-.4,50],[18.4,14.6,4.6,6.0,14.5,3.9,-.3,48],[19.5,15.6,4.6,7.4,15.0,3.8,-.2,50],[20.6,17.4,3.6,8.8,16.9,2.7,0,52],[21.6,20.0,2.8,8.2,19.6,1.8,.1,52],[22.5,22.6,2.8,7.4,22.6,1.6,0,50],[23.2,23.9,2.5,5.8,23.8,1.85,-.2,48],[24.1,23.6,2.3,5.0,23.9,1.95,-.3,48]],
[[24.02,BX+.5,3.2,10.2,BX,2.75,0,50],[25.4,BX-.4,3.3,10.4,BX-.1,2.85,0,48],[26.6,BX+.2,3.2,9.9,BX,2.85,0,49],[27.5,BX+.3,3.5,9.0,BX+.15,3.1,0,48],[28.2,BX+1.0,3.7,4.6,BX+1.05,3.72,-.3,42],[28.8,BX+1.10,3.70,.62,BX+1.10,3.70,-.3,38]],
[[28.72,0,4.2,66,0,3.4,40,66],[29.6,1.2,5.6,54,0,3.8,34,68],[30.6,-1.0,5.2,39,0,4.2,10,64],[31.5,0,4.6,24,0,3.8,0,56]],
[[31.45,0,4.4,22,0,3.6,0,50],[32.6,-2.6,4.0,15.6,-1.0,3.5,0,47],[33.5,.6,5.2,15.8,.2,4.2,0,47],[34.6,0,4.6,17.6,0,3.7,0,48],[35.6,-3.0,3.2,11.6,-2.0,2.9,0,46],[36.6,.8,5.4,14.6,.1,4.2,0,48],[37.6,1.8,5.0,16.4,.2,3.9,0,48],[38.4,1.0,4.6,17.4,0,4.4,0,49]],
[[38.35,0,4.8,18.6,0,4.7,0,50],[39.6,-1.8,4.6,15.6,0,4.5,0,50],[40.8,1.2,3.8,10.4,.1,3.5,0,46],[41.9,.6,3.4,7.8,0,3.2,0,44]],
[[41.85,TBX+1.5,2.9,5.6,TBX+.2,1.65,-.4,46],[43.0,TBX-.3,2.8,4.9,TBX,1.75,-.4,45],[44.0,TBX-.4,2.6,4.2,TBX,1.75,-.4,43],[44.9,TBX+.3,2.3,4.3,TBX+.2,1.65,-.4,45]],
[[44.85,.2,3.1,7.8,-.3,2.6,.5,45],[45.75,.7,3.2,7.4,.15,2.65,.5,45],[46.25,1.4,3.4,10.6,1.2,2.3,.7,50],[47.0,1.6,3.4,11.2,1.3,2.2,.7,50]],
[[46.97,HX+.5,1.9,8.6,HX+2.5,1.65,4.1,42],[48.2,HX+.3,1.9,8.9,HX+2.35,1.65,4.1,43],[49.2,HX+.2,3.0,16.6,HX+.2,2.0,0,54],[50.6,HX-.6,3.4,17.4,HX,1.9,0,54],[52.0,HX-.3,2.6,15.8,HX+.1,1.5,1,53],[53.4,HX+.4,2.5,14.6,HX+.2,1.4,1.2,53],[54.6,HX+.3,2.9,15.4,HX+.1,1.6,.6,54],[55.8,HX,3.6,17.0,HX,1.9,0,54]]];
//CAMAT
const SHK=[[.3,.05,.3],[23.1,.12,.4],[23.5,.07,.3],[45.86,.08,.3],[53.7,.08,.3]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);if(t<28||t>29){camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1)}for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69)}}if(!INS(seg(t)))camera.position.y=max(camera.position.y,hgt(camera.position.x,camera.position.z)+.6);camera.near=.1;camera.far=900;camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- light: [zenith, mid, horizon, sun, sunI, hemi, ground, hemiI, fog, fn, ff, dir, tint]
const DAY=[0x0a55c0,0x3fa0ea,0xe8f6e0,0xfff2d2,3.4,0xc4e2ff,0x6d8a48,1.15,0xcfe8e0,45,230,[-.45,.70,.55],0xffffff];
const NGT=[0x04102c,0x0c3358,0x2a6a7a,0xa8d0ff,2.9,0x6aa8d8,0x2a4a40,1.5,0x1c4a5c,30,170,[-.45,.66,.55],0xc4dcf2];
const AFT=[0x1660b8,0x6ab4e0,0xffe6b0,0xffe6b8,3.5,0xc8dcff,0x7a8a48,1.1,0xe8e0b8,45,240,[.60,.58,.55],0xffffff];
const MOR=[0x3a5ac0,0xf09ab0,0xffd890,0xffd8a0,3.3,0xd8d0ff,0x8a7a50,1.2,0xf8c8a0,45,240,[.62,.50,.60],0xfff2e6];
const GTL=[0x5a1030,0x8a2040,0xc04060,0xfff0e2,2.9,0xffd0d8,0x8a2a48,1.35,0x7a1c3c,26,74,[.35,.62,.80],0xffffff];
const LG=[DAY,NGT,NGT,AFT,AFT,DAY,GTL,GTL,GTL,AFT,MOR,MOR];
const MOON=new THREE.Mesh(new THREE.CircleGeometry(20,48),new THREE.MeshBasicMaterial({fog:false,toneMapped:false,map:cv(256,256,(g)=>{g.fillStyle='#fff9e0';g.fillRect(0,0,256,256);for(let i=0;i<9;i++){g.fillStyle='rgba(214,206,170,.6)';g.beginPath();g.arc(40+rng(i*3)*180,40+rng(i*5)*180,8+rng(i*7)*20,0,7);g.fill()}})}));scene.add(MOON);
const STR=new THREE.Points((()=>{const g=new THREE.BufferGeometry(),p=[];for(let i=0;i<500;i++){const a=rng(i*3)*6.283,h=.10+rng(i*5)*.85,r=sqrt(1-h*h);p.push(cos(a)*r*390,h*390,sin(a)*r*390)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})(),new THREE.PointsMaterial({color:0xffffff,size:2.6,sizeAttenuation:false,fog:false}));scene.add(STR);
function light(t,c){const s=seg(t),L=LG[s],n=NIGHT(s),fx=V(c[3],c[4],c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(d);skyU.sc.value.copy(sun.color).multiplyScalar(n?0:.8);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(46,max(6,dist*1.1)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=INS(s)?60:260;sc.updateProjectionMatrix();if(INS(s))fx.y=3;sun.position.copy(fx).addScaledVector(d,INS(s)?9.5:110);sun.target.position.copy(fx);sun.castShadow=true;
 clouds.forEach((m,i)=>{m.visible=!n&&!INS(s)&&i%2===0;m.material.color.set(s>=10?0xffd0c0:0xffffff);const a=m.userData.a+t*.006;m.position.x=camera.position.x+cos(a)*m.userData.r;m.position.z=camera.position.z+sin(a)*m.userData.r;m.lookAt(camera.position.x,m.position.y*.9,camera.position.z)});sky.position.copy(camera.position);sky.visible=!INS(s);scene.background=INS(s)?C(0x4a0c24):null;
 ENVM.forEach(m=>{if(!m.userData.k)m.userData.k=m.envMapIntensity;m.envMap=n?envN:envRT;m.envMapIntensity=m.userData.k*(n?1.1:INS(s)?.55:1)});LAMP.emissiveIntensity=n?4:.1;FL.intensity=n?(s===1?15:8):0;FL.position.set(s===1?-4.9:3.6,1.4,2.5);
 STR.visible=n;STR.position.copy(camera.position);MOON.visible=n;MOON.position.copy(camera.position).add(V(.17,.40,-1).normalize().multiplyScalar(380));MOON.lookAt(camera.position);return C(L[12])}
// ---- particles
const DUST=0xd8c8a0;
for(const T of [-.12,.75,1.4,2.0,2.55])for(let i=0;i<4;i++)smoke(T+.02,[.65,2.75,.55],[1.6+rng(i)*1.2,.4+rng(i*3),.5],.55,.28,0xfff4d8,.6,1.6,2.0);
for(const [T,x] of [[.3,1.2],[1.17,1.75],[1.82,1.45],[2.42,2.1],[2.97,1.6]])for(let i=0;i<5;i++)smoke(T,[x,2.3,.8],[(rng(i*3+T)-.5)*2,.6,(rng(i*5+T)-.3)*1.5],.6,.22,DUST,.6,1.6,2.2);
for(let i=0;i<44;i++){const T=4.27+i*.07,x=mix(-10.8,-3.3,(T-4.25)/3.2)-.9;smoke(T,[x,.25,3.9],[-1.2,.7+rng(i),.2],.7,.35,0xb8c8b0,.45,1.6,1.6)}
for(let i=0;i<12;i++)smoke(8.98+i*.01,[LOGX-1.3+(rng(i)-.5),1.1,1.3],[(rng(i*3)-.5)*3,.9,.8],.6,.3,0xb8c8c0,.5,1.5,2);
for(let i=0;i<10;i++)smoke(16.05+i*.09,[mix(TX+.6,TX+1.75,i/10),.15,TZ+.6],[(rng(i)-.5)*1.5,.7,.5],.7,.35,DUST,.55,1.5,1.6);
REL.forEach((T,i)=>{for(let k=0;k<12;k++){const p=ballP(i,T+.4+k*.11);smoke(T+.4+k*.11,[p[0]-.2,p[1]-.25,p[2]],[-.5,.6,.2],.6,.18,DUST,.5,1.6,1.4)}for(const e of [2.25,2.8])for(let k=0;k<6;k++){const p=ballP(i,T+e);emit(T+e,[p[0],.1,p[2]],[(rng(k)-.5)*3,2+2*rng(k*3),(rng(k*5)-.5)*2],.6,.05,0x7fb040,9)}});
for(let i=0;i<70;i++){const a=rng(i)*6.283,r=.8+rng(i*3)*2.0;emit(23.1,[TBX-.45,1.8,TBZ+.25],[cos(a)*r,2.4+rng(i*7)*3.2,sin(a)*r],1.0,.025+.03*rng(i*9),0xd8782a,9)}
for(let i=0;i<14;i++)smoke(23.12,[TBX-.45,1.9,.45],[(rng(i)-.5)*2,1.6+rng(i*3),(rng(i*5)-.5)*1.4],.8,.3,0xfff2e0,.6,1.7,1.4);
for(let k=0;k<5;k++)smoke(17+k*1.25,[TBX-.45,1.85,.45],[.05,.6,0],1.6,.14,0xffffff,.5,1.2,.4);
// steam while the dough dries
for(let i=0;i<34;i++){const T=38.5+i*.10,a=rng(i)*6.283;smoke(T,[cos(a)*1.0,3.4+rng(i*3)*1.1,1.1],[cos(a)*.7,1.6+rng(i*5),.9],1.1,.32,0xfff6ee,.34,1.5,.8)}
for(let i=0;i<26;i++){const T=31.6+i*.40,s=i%2?1:-1;emit(T,[s*3.1,5.6,.6],[s*(1+rng(i)),2.2,.8],.8,.09,0x7fd0f5,8);emit(T+.1,[s*3.4,5.5,.6],[s*(1.4+rng(i*3)),1.8,.6],.8,.07,0x7fd0f5,8)}
for(let i=0;i<14;i++)smoke(45.86,[.72,2.85,.6],[2.4+rng(i)*1.8,.4+(rng(i*3)-.3)*1.8,(rng(i*5)-.3)*1.8],.8,.34,0xfff4d8,.75,1.8,2.2);
for(let i=0;i<70;i++){const a=rng(i)*6.283;emit(46.27,[2.0,2.9+.6*rng(i*11),.8],[cos(a)*3*rng(i*3),3+3*rng(i*5),sin(a)*2.4*rng(i*7)],1.1,.07,[0xffd84a,0xe0483a,0x3fa0e0,0x7ac04a][i%4],8)}
for(const q of HOU)if(q[3]){for(let k=0;k<1;k++)smoke(q[3],[q[0],q[1]+.1,q[2]+.4],[(rng(q[0]*9)-.5)*1.5,.5,1],.6,.26,DUST,.5,1.5,1.8)}
for(let i=0;i<46;i++){const T=51.9+i*.085,x=HX+(rng(i*3)-.5)*5;smoke(T,[x,.6+rng(i*5)*4.2,2.3],[(rng(i*7)-.5)*.8,.9,.5],1.7,.42,i%3?0xa8d84a:0x86b83a,.50,1.2,.5)}
for(let i=0;i<16;i++)smoke(53.72,[HX-1.9+2.0*rng(i),.2,4.5],[(rng(i*3)-.5)*3,.8,.8],.8,.35,DUST,.6,1.6,2);
// ---- piles made in one night
const PIL=[];{const q=.36;let n=0;for(const [x,z] of [[-10,1.3],[-8.4,1.3],[-6.8,1.3],[-5.4,1.3],[-9.2,2.7],[-7.6,2.7],[-6.0,2.7]])for(let y=0;y<3;y++)for(let i=0;i<3-y;i++)for(let j=0;j<3-y;j++)PIL.push([x+(i-(2-y)/2)*q*1.03,y*q,z+(j-(2-y)/2)*q*1.03]);PIL.push([-4.6,0,2.6],[-4.1,0,2.9])}
const PT=i=>4.32+2.85*Math.pow(i/100,.85);
const STK=[[1.2,2.13,1.0,.1,-.12],[1.75,2.13,.65,-.2,.75],[1.45,2.13+.52,.85,.3,1.4],[2.1,2.13,1.05,.2,2.0],[1.62,2.13+1.04,.82,0,2.55]];
const RCK=[[-1.7,1.0],[-1.1,1.25],[1.75,.9],[1.9,.35],[1.25,1.2],[-1.9,.35]],LGC=[-.95,-.35,.25,.85,1.45,2.0];
// ---- board drawing
function board(t){const g=BB.g,w=BB.W,h=BB.H;g.setTransform(1,0,0,1,0,0);g.fillStyle='#1d4a3c';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle='rgba(255,255,255,.025)';g.beginPath();g.ellipse(rng(i)*w,rng(i*3)*h,170,60,rng(i*5)*3,0,7);g.fill()}g.strokeStyle='#b8844c';g.lineWidth=26;g.strokeRect(13,13,w-26,h-26);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='70px "Archivo Black"';g.fillText('KÜP NASIL OLUYOR?',w/2,92);
 g.save();g.translate(330,610);g.scale(260,260);vombat(g,{t:0,fx:-1,eye:'dot',mouth:'smile',vest:'#f08a28',helm:1,look:[0,0]});g.restore();
 const X=w/2+1.10/4.7*w,Y=h/2+.05/3.5*h,R=172;g.lineCap='round';g.strokeStyle='#ffe066';g.lineWidth=11;g.setLineDash([26,20]);g.beginPath();g.moveTo(612,455);g.quadraticCurveTo(630,430,X-R+2,Y+10);g.stroke();g.setLineDash([]);g.fillStyle='#c89c74';g.beginPath();g.arc(X,Y,R,0,7);g.fill();g.strokeStyle='#ffe066';g.lineWidth=14;g.stroke();const rd=st(t,27.95,28.2),q=66;g.fillStyle='#180d0a';g.strokeStyle='#5a3a24';g.lineWidth=12;g.beginPath();g.roundRect(X-q,Y-q,2*q,2*q,mix(4,q,rd));g.fill();g.stroke();
 const xk=st(t,26.6,26.85)*(1-st(t,27.9,28.0));if(xk>.02){g.strokeStyle='#ff4a3a';g.lineWidth=30;const e=120*xk;for(const s of [-1,1]){g.beginPath();g.moveTo(X-e,Y-s*e);g.lineTo(X+e,Y+s*e);g.stroke()}}
 g.font='54px "Archivo Black"';g.fillStyle=t>28?'#8fe08a':t>26.6?'#ff8a7a':'#ffe066';g.fillText(t>28?'YUVARLAK':t>26.6?'KARE DEĞİL':'KARE Mİ?',X,Y+R+58);BB.up()}
// ---- frame
const slots=[];for(let i=0;i<4;i++)slots.push(new Bill(900));const big=new Bill(1280);const CAP=__CAP__;const c1_=C(0);let lastN='';
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c),I_=INS(s);smokes(t);parts(t);FM.visible=false;ci_=0;TER.visible=!I_;GUT.visible=I_;GC.visible=s===8;CNT.visible=s<4;MEK.visible=t>12.72&&s===2;BRD.visible=s===5;HOU_=s===11;HSG.visible=s===11;CLAY.visible=s===9;ENV.visible=s===2&&t>11.2;ROCK.visible=true;
 if(s===0||s===1||s===2||s===3||s===10){if(s===0)STK.forEach((q,i)=>popc(t,q[4],[.45,2.62,.6],q,.25,.42,.7,i));else if(s===10){[[1.45,2.13,.95],[2.0,2.13,.7],[1.72,2.65,.85]].forEach((q,i)=>cube(q[0],q[1],q[2],.25,i*.3,0,1,0,i));popc(t,45.84,[.72,2.6,.6],[1.72,3.17,.85,.15],.25,.45,.9,3)}
  else RCK.forEach((q,i)=>{const T=7.5+i*.13;s===2?drop(t,T,q[0],2.12,q[1],.22,i*.7,1.6,i):s===3&&cube(q[0],2.12,q[1],.22,i*.7,0,1,0,i)});
  if(s===2||s===3)LGC.forEach((x,i)=>{const T=9.15+i*.24;s===2?drop(t,T,LOGX+x-(i<3?.9:0)*0,LOGY-.03,LOGZ+(i%2?.12:-.05)+.10,.21,i*.5,.55,i+9):cube(LOGX+x,LOGY-.03,LOGZ+(i%2?.12:-.05)+.10,.21,i*.5,0,1,0,i+9)});
  if(s===1)PIL.forEach((p,i)=>drop(t,PT(i),p[0],p[1],p[2],.178,0,2.2,i));else if(s<4)PIL.forEach((p,i)=>cube(p[0],p[1],p[2],.178,0,0,1,0,i))}
 if(s<4){const n=s===0?'0':String(s===1?min(100,PIL.filter((p,i)=>t>PT(i)).length):100);if(n!==lastN){numB(CB,'BU GECE',n);lastN=n}}
 if(MEK.visible){const u=sat((t-12.72)/.35),b=1+.25*sin(u*PI)*(1-u)*2;MEK.scale.set(1,u*b,1)}
 if(ENV.visible){const u=st(t,11.2,11.5),x=LOGX+2.0;ENV.position.set(x,LOGY+.21+.06*sin(t*3)*0+.02,LOGZ+.53);ENV.scale.setScalar(u*(.86))}
 BALL.forEach((b,i)=>{const p=s===4&&i<3?ballP(i,t):null;b.visible=!!p;if(p){b.position.set(p[0],p[1],p[2]);b.rotation.z=p[3];}});
 TEA.visible=s!==9;if(s===4){const e=t-23.1;TEA.rotation.z=e>0?.18*exp(-e*4)*sin(e*30):0}else TEA.rotation.z=0;
 if(s===9){const u=CLR(t),sq=.5+.5*sin(t*8),g=lev(u);CLM.geometry=g;CLO.geometry=g;const k=.33,a=.10*(1-u)*sq;CLAY.position.set(TBX-.05,TBY+k*(1+a),TBZ-.62);CLAY.scale.set(k*(1-a),k*(1+a),k);CLAY.rotation.y=.42*sin(t*.9)*0+.35*u}
 if(s===5)board(t);
 if(I_){const f=HRD(t),e=SE(t);PAD.forEach((g,i)=>{const d=i?1:-1;g.position.set(d*(2.06-.20*f),3.2,0)});SOF.forEach((g,i)=>{const d=i?-1:1;g.position.set(0,3.2+d*(2.04-.30*e),0);g.scale.set(1+.05*e,1-.08*e,1)});
  const u=HL(t),g=lev(u);HM.geometry=g;HO.geometry=g;const R_=mix(1.42,1.30,u);HER.position.set(0,3.2,s===6?0:.1);HER.scale.set(R_*(1-.10*f*(1-u*.6)+.03*e),R_*(1-.13*e*(1-u*.6)+.03*f),R_*.96);HER.rotation.z=.05*sin(t*2.3)*(1-u);const ez=mix(.86,.98,u);EYE.forEach((q,i)=>{const d=i?1:-1;q.g.position.set(d*.33,.20,ez);q.p.position.x=.08*sin(t*(u>.8?1.2:5))*(1);q.p.position.y=u>.8?.03:.04*cos(t*7);q.b.rotation.z=d*(u>.8?.14:-.34);q.b.position.y=.38+(u>.8?.06*abs(sin(t*6)):0)});MOU.position.set(0,-.32,u>.6?ez+.02:.93);MT.rotation.z=u>.6?PI:0;MOU.position.y=u>.6?-.24:-.44;MOU.scale.set(u>.6?1.2:.8,u>.6?1:.7,1);
  LINE.forEach((q,i)=>{q.visible=s===6;const z=58-i*7.2-(t-28.7)*3.2;q.position.set((i%2?1:-1)*(1.7+.3*sin(i)),1.05+.18*abs(sin(t*4+i)),z);q.scale.set(1.05+.06*sin(t*6+i),1.0-.06*sin(t*6+i),1.1);q.rotation.set(-(t-28.7)*2.4+i,i,0)});SGA.visible=s===6;
  if(s===8)numB(GCB,'KASILMA SAYACI',String(floor(40*st(t,38.4,41.2))*1000).replace(/(\d)(\d{3})$/,'$1.$2'),'#2a1220','#ffd84a')}
 if(s===11)HOU.forEach((q,i)=>q[3]?drop(t,q[3],q[0],q[1],q[2],HS,0,3,i):cube(q[0],q[1],q[2],HS,0,0,1,0,i));
 cEnd();const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
let HOU_=false;
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.30)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).map(a=>[a,.26]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,NIGHT(seg(a-.01)));pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),NIGHT(seg(t)));if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
