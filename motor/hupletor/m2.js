const DUR=51.2;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca 1 adi 2 koyun 3 ev 4 pijama 5 boru 6 kapi 7 tavuk gider 8 uc bolge 9 sana 10 kale 11 orman 12 liman 13 yorum 14 adlar 15 baskan 16 dikkat 17 kacis
const CUT=[0,3.96,5.40,6.86,7.94,9.88,11.80,13.88,15.24,17.34,19.16,23.64,27.88,32.50,37.24,40.60,44.28,48.34];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const back=u=>{u=sat(u);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)},hop=(t,f=7.5,p=0)=>abs(sin(t*f+p));
const G=(x,z)=>hgt(x,z);
const KG=KY;const KFZ=KZ+9.0;
// ---- atislar [atis ani, vurus ani, baslangic, renk]
const HK={x:KX,y:KG+17.6,z:KZ+1.5},HO={x:OX,y:15.6,z:OZ+1},HL={x:LX+.4,y:16.6,z:LZ-1};
const SK_=[21.98,22.36,22.80,23.12].map((T,i)=>({T,H:T+.36,c:i%2,d:[-1.0,.9,-.2,1.4][i]})),SO_=[26.36,26.72,26.98,27.30].map((T,i)=>({T,H:T+.36,c:i%3,d:[-1.2,1.0,0,-.5][i]})),SL_=[31.24,31.52,31.80,32.04].map((T,i)=>({T,H:T+.34,c:i%3,d:[-1.1,1.1,0,-.6][i]}));
const hitS=(t,A)=>A.reduce((m,q)=>{const e=t-q.H;return m+(e>0?exp(-e*6)*cos(e*30)*(q.d>0?1:-1):0)},0);
const LAUNCH=(q,A,B,arc,t)=>{const u=(t-q.T)/(q.H-q.T);if(u<0||u>1.0)return null;return [mix(A[0],B[0],u),mix(A[1],B[1],u)+arc*sin(u*PI),mix(A[2],B[2],u),u]};
// ---- supurge
function hup(t){const s=seg(t);const o={};
 if(s===0){const y=key(t,[[0,14.6],[1.3,12.4],[4,12.6]]);return {x:.5*sin(t*1.3),y,z:-6,s:1.35,a:.46,k:.7,ang:.5,ly:-.35,hu:{x:0,y:1.0,z:-3,r:3.2,k:st(t,1.2,2.2)}}}
 if(s===1){const n=t>4.3;return {x:0,y:14,z:-6,s:1.35,a:n?.42+.06*sin(t*9):.5,yaw:.10*sin(t*2),roll:.05*sin(t*13)*(n?1:0),k:.9,op:n?.7:.1,ang:.55,ly:-.05,hz:.06*sin(t*8)}}
 if(s===2)return {x:mix(-1.6,1.2,sat((t-5.4)/1.46)),y:11.2,z:4.5,s:1,a:.42,k:1,ang:.45,ly:-.5,hu:{x:mix(-3.4,3.0,sat((t-5.4)/1.4)),y:1.3,z:5.6,r:2.5,k:1}};
 if(s===3)return {x:.2,y:12.6,z:-.5,s:1.0,a:.42,k:1.2,ang:.5,ly:-.5,op:win(t,7.5,7.8,7.9,8),hu:{x:0,y:1.2,z:1.5,r:2.9,k:1}};
 if(s===4)return {x:.6,y:11.6,z:-1.5,s:.95,a:.44,k:.9,ang:.35,ly:-.4,op:win(t,9.1,9.4,9.5,9.8),hu:{x:0,y:1.3,z:7,r:2.0,k:st(t,8.1,8.5)*(1-st(t,9.5,9.8))}};
 if(s===5)return {x:KX+7,y:KG+16,z:KZ-13,s:1.0,a:.4,yaw:-.3,k:.4,ang:.3};
 if(s===7)return {x:KX,y:KG+13.0+(t>14.62?.3*sin((t-14.62)*20)*exp(-(t-14.62)*5):0),z:KZ+5.5,s:1.0,a:.42,k:1,ang:.5,ly:-.5,op:win(t,14.3,14.5,14.55,14.75),hu:{x:KX,y:KG,z:KZ+6.6,r:1.9,k:st(t,13.9,14.05)*(1-st(t,14.6,14.8))}};
 if(s===8)return {x:1.2*sin(t*1.5),y:30,z:-26,s:2.0,a:.75,k:.5,ang:.4,ly:-.25,lx:.35*sin(t*3)};
 if(s===9)return {x:3.6,y:15.5,z:-22,s:1.15,a:.6,k:.5,ang:.4};
 if(s===10||s===11||s===12){const i=s-10,A=[SK_,SO_,SL_][i],P=[HK,HO,HL][i],T0=[21.4,25.7,30.5][i],e=back((t-T0)/.42),h=hitS(t,A),n=A.filter(q=>t>q.H).length;return t<T0?null:{x:P.x+.4*sin(t*3)+.5*h,y:P.y+15*(1-e)+.35*abs(h),z:P.z,s:1.0,a:.62,k:.8,roll:.22*h,hz:.25*h,ang:n?.10-.25*min(1,n/2):.5,ly:-.35,lid:n?-.35:-.05,op:n?.4:.2}}
 
 if(s===16){const q=tgt(t);return {x:q.x*.30,y:25-3.2*st(t,46.9,47.6),z:-10+q.z*.10,s:1.95,a:.62,k:.6+.8*st(t,46.9,47.2),ang:.5,lx:q.x*.022,ly:-.45-.1*(q.z>10?1:0),yaw:q.x*.012,op:st(t,47.0,47.5),hu:{x:q.x,y:2.5,z:q.z,r:5.0,k:.75*st(t,46.95,47.3)}}}
 if(s===17){const u=sat((t-48.4)/2.0),q=Math.pow(u,2.0);return {x:mix(1.0,0,u),y:mix(14.5,10.0,q),z:mix(-20,19.6,q),s:1.25,a:mix(.5,PI/2,st(t,49.45,50.2)),k:1.2,op:st(t,48.6,49.4),ang:.6,ly:-.1,by:3*q,bz:-2*q}}
 return null}
const TR_=[[45.36,1],[45.95,0],[46.55,2],[47.05,1],[47.32,0],[47.58,2],[47.84,1],[48.08,0]];const tgt=t=>{let i=0;while(i<TR_.length-1&&t>=TR_[i+1][0])i++;const a=REG[TR_[max(0,i-1)][1]],b=REG[TR_[i][1]],u=back((t-TR_[i][0])/.22);return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),i:TR_[i][1]}};
// ---- karakterler (canli cizim)
const horn=(g,h)=>{g.save();g.translate(h[0],h[1]);g.rotate(-.35);pth(g,q=>{q.moveTo(-.30,-.03);q.quadraticCurveTo(.2,-.04,.44,-.26);q.lineTo(.56,.20);q.quadraticCurveTo(.2,.06,-.30,.05)},'#ffc81e',.04);el(g,.51,-.03,.09,.245,'#a8741a',.034,-.25);el(g,-.31,.01,.04,.06,'#fff',.024);g.restore()};
const pIm=emo('🫵');
const pencl=(g,h)=>{g.save();g.translate(h[0],h[1]);g.rotate(-1.0);g.fillStyle='#ffc21a';g.fillRect(-.3,-.07,.9,.14);g.fillStyle='#ff8aa0';g.fillRect(-.44,-.07,.14,.14);g.strokeStyle=INK;g.lineWidth=.03;g.strokeRect(-.44,-.07,1.04,.14);pth(g,q=>{q.moveTo(.6,-.07);q.lineTo(.82,0);q.lineTo(.6,.07)},'#f4dcb0',.026);g.restore()};
let BY=1.3;function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};const K=o=>add(Object.assign({who:'kralf',big:1},o));
 if(s===0){const j=.16*hop(t,9);K({who:'kral',x:-1.35,z:14.2,y:G(-1.35,14.2)+j,s:1.15,eye:'wide',mouth:'yell',sweat:1,look:t<.5?[0,0]:[.35,-.7],tilt:.08*sin(t*21),L:[-.62,-1.85+.12*sin(t*23)],R:[.62,-1.85+.12*sin(t*23+2)]})}
 if(s===4){const p=t>8.78,e=t-8.78,z=7.6,x=0;const lift=p?0:.35*st(t,8.25,8.75);K({who:p?'kralf':'kral',x,z,y:G(x,z)+lift+(p?.28*abs(sin(min(e,.7)*9))*exp(-e*4):.05*abs(sin(t*25))),s:1.3,eye:p?(t>9.45?'half':'wide'):'wide',mouth:p?(t>9.45?'sad':'o'):'yell',red:p?.55:0,sweat:1,look:p?[0,0]:[0,-.6],tilt:p?.05*sin(t*5):.10*sin(t*24),L:p?[-.40,-1.05]:[-.52,-1.95],R:p?[.40,-1.05]:[.52,-1.95],feet:p?undefined:[[-.18+.06*sin(t*30),0],[.18-.06*sin(t*30),0]]})}
 if(s===5){const b=t>10.55&&t<11.75,x=KX-1.3,z=KFZ+1.0;K({x,z,y:G(x,z)+(b?.05*hop(t,16):0),s:1.25,eye:b?'shut':'angry',mouth:b?'o':'yell',talk,red:b?.55:.1,look:[.1,-.1],lean:b?.06:0,tilt:b?-.10:.04*sin(t*8),L:[-.42,-1.0],R:b?[.34,-1.62]:[.46,-1.35],hand:horn})}
 if(s===6){const u=st(t,12.45,13.05),x=KX,z=mix(KZ+1.6,KZ+6.6,u);add({draw:tavukD,x,z,y:G(x,z)-.02+(u<1?.10*hop(t,18):0),s:mix(.75,.78,u),eye:t>13.55?'wide':'angry',a:t>13.15&&t<13.5?abs(sin(t*22)):0,f:u<1&&u>0?sin(t*24):0,big:1})}
 if(s===7){const S=suck(t-14.02,[KX,KG,KZ+6.6],.56,1),z=KZ+6.6;if(t<14.02)add({draw:tavukD,x:KX,z,y:G(KX,z)+.12*hop(t,20),s:.78,eye:'wide',a:1,wing:1,f:sin(t*40),big:1});else if(S.u<1)add({draw:tavukD,x:S.x,y:S.y,z:S.z,rot:S.rot,piv:.9,s:.95*S.s,eye:'wide',a:1,wing:1,sw:0,big:1})}
 if(s===9){const x=-.35,z=11.5,p=t>17.55;K({x,z,y:G(x,z)+.05*hop(t,8),s:1.2,eye:p?(t>18.55?'wet':'dot'):'dot',mouth:'open',talk,look:[0,0],tilt:.05*sin(t*5),L:[-.40,-1.05],R:p?[.62,-1.10]:[.40,-1.0]});if(p)add({draw:(g)=>{const u=back((t-17.55)/.22);g.save();g.translate(0,-1.0);g.scale(u,u);g.drawImage(pIm,-.62,-.62,1.24,1.24);g.restore()},x:x+.74,z:z+.75,y:G(x,z)+.45+.05*sin(t*9),s:1.0})}
 if(s===13){const x=0,z=9.0,q=t<33.6;K({x,z,y:G(x,z)+.08*hop(t,8),s:1.15,eye:q?'dot':'happy',mouth:q?'open':'open',talk,look:q?[0,0]:[0,-.5],tilt:q?.12*sin(t*4):.05*sin(t*6),L:q?[-.62,-1.35]:[-.60,-1.80+.05*sin(t*9)],R:q?[.62,-1.35]:[.50,-1.55+.1*sin(t*16)],hand:q?undefined:pencl})}
 if(s===15){const c=t>43.2,e=t-43.2,x=0,z=4.0;add({draw:(g,o)=>{if(c)pelerin(g,t);human(g,GUY[c?'bas':'sov'],o)},big:1,x,z,y:G(x,z)+1.62+(c?.14*hop(t,9):.05*hop(t,6)),s:1.35,eye:c?'happy':t>42?'wide':'dot',mouth:c?'yell':t>42?'o':'smile',look:c?[0,0]:[0,-.8],tilt:c?.05*sin(t*7):0,L:c?[-.52,-1.85]:[-.36,-.95],R:c?[.50,-1.72]:[.42,-1.25],hand:terH(c?.15+.2*sin(t*9):0)})}
 if(s===17&&t<49.95){const u=(t-48.4);K({x:-1.0,z:9.5+3.6*u,y:G(-1,min(20,9.5+3.6*u))+.10*hop(t,14),s:1.2,eye:'wide',mouth:'yell',sweat:1,ph:t*7,tilt:.08*sin(t*20),look:[0,-.1],L:[-.60,-1.85+.1*sin(t*22)],R:[.60,-1.85+.1*sin(t*22+2)]})}
 return A}
// ---- kagit askerler
const CR=[];for(let i=0;i<13;i++)CR.push([(i%5-2)*2.05+(floor(i/5)%2?1.0:0)+.4*(rng(i)-.5),floor(i/5)*1.55,i]);
function crowd(t,SP,x0,z0,o={}){const f=o.fire||[];CR.slice(0,o.n||13).forEach(([dx,dz,i])=>{const x=x0+dx*(o.w||1),z=z0-dz,on=o.t0===undefined?1:back((t-o.t0-i*.035)/.25);if(on<=.02)return;const y=o.y!==undefined?o.y:G(x,z);SP[(floor(t*4+i*.7)+i)%2].add(x,y-.05+.26*hop(t,8+i%3,i*1.7),z,.92*on*(o.s||1),.07*sin(t*9+i),i%2?1:-1)})}
function sprites(t){const s=seg(t);
 if(s===0){[[-5,1,1.6],[4.6,2.5,1.95],[-2.6,5,2.3],[6.5,-1,2.65],[1.8,6,2.95],[-7,3,3.2]].forEach(([x,z,T],i)=>{if(t<T)SP_S[0].add(x,G(x,z)+.05*hop(t,16,i),z,.95,0,i%2?1:-1);else{const S=suck(t-T,[x,G(x,z),z],1.15,i);if(S.u<1)SP_S[1].add(S.x,S.y,S.z,S.s*.95,S.rot)}})}
 if(s===2||s===1){[-4.6,-2.4,-.1,2.3,4.5].forEach((x,i)=>{const z=6.2+.7*sin(i*2.3),T=5.72+i*.215;if(t<T)SP_S[t>5.5?1:0].add(x,G(x,z)+.10*hop(t,17,i),z,1.05,.06*sin(t*20+i),i%2?1:-1);else{const S=suck(t-T,[x,G(x,z),z],.52,i);if(S.u<1)SP_S[1].add(S.x,S.y,S.z,S.s*1.05,S.rot)}})}
 if(s===4&&t>8.75){const S=suck(t-8.75,[0,G(0,7.6)+1.2,7.7],.80,3);if(S.u<1)SP_P.add(S.x*.5,S.y,S.z,1.25*S.s,.5*S.rot)}
 if(s===8||s===16){[[SP_K,KX,KZ+12],[SP_O,OX,OZ+9]].forEach(([a,x,z],i)=>crowd(t,a,x,z,{n:s===8?0:10,s:1.35,w:1.25}));if(s===16)crowd(t,SP_L,-5.6,31,{n:4,w:.35,y:1.25,s:1.35})}
 if(s===10)crowd(t,SP_K,KX,KFZ+2.4,{t0:19.45,w:1.0});
 if(s===11)crowd(t,SP_O,OX,OZ+9.6,{t0:23.75,w:1.0});
 if(s===12){const b=.12*sin(t*1.6);[-3.9,-1.3,1.3,3.7].forEach((x,i)=>SP_L[(floor(t*4+i))%2].add(LX+x,2.35+b+.22*hop(t,8,i),LZ-.6,.9*back((t-27.95-i*.05)/.25),.06*sin(t*9+i),i%2?1:-1));[[-7,31.6],[-5.2,31.0],[-6.4,29.6]].forEach(([x,z],i)=>SP_L[(floor(t*4+i+1))%2].add(x,1.2+.22*hop(t,9,i),z,.92,.06*sin(t*9+i),1))}
 if(s===13){SP_K[t>34.7?0:1].add(-2.45,G(-2.45,8)+.16*hop(t,8),8,.95,0,1);SP_L[t>36.3?0:1].add(2.45,G(2.45,8)+.16*hop(t,8,1),8,.95,0,1);SP_O[t>35.4?0:1].add(-1.2,G(-1.2,6.6)+.16*hop(t,8,2),6.6,.95,0,1)}
 if(s===14)NM.forEach((q,i)=>[SP_K,SP_O,SP_L][i%3][t>q.T?0:1].add(q.x,q.y-.05+(t>q.T?.24*hop(t,9,i):0),q.z,1.0,.05*sin(t*8+i),i%2?1:-1));
 if(s===15){[[-3.0,6.4],[3.0,6.4],[-4.4,4.0],[4.4,4.0],[-3.3,1.6],[3.3,1.6],[-1.2,.2],[1.3,.2],[-5.6,1.5],[5.6,1.5]].forEach(([x,z],i)=>[SP_K,SP_O,SP_L][(i*2+1)%3][t>43.1||(floor(t*3+i)%2)?0:1].add(x,G(x,z)-.05+(t>43.1?.42:.12)*hop(t,9,i*1.3),z,1.0,.06*sin(t*9+i),i%2?1:-1))}
 if(s===17){for(let i=0;i<9;i++){const x=-5+i*1.3+.4*rng(i),z=4+rng(i*3)*4+3.4*(t-48.4),T=49.0+rng(i*7)*.7;const a=[SP_K,SP_O,SP_L][i%3];if(abs(x+1)<1&&i!==0)continue;if(t<T||i%2)a[(floor(t*8+i))%2].add(x,G(x,min(z,20))+.2*hop(t,15,i),z,1.0,.10*sin(t*17+i),i%2?1:-1);else{const S=suck(t-T,[x,1.3,z],.6,i);if(S.u<1)a[0].add(S.x,S.y,S.z,S.s,S.rot)}}}}
const NM=[];for(let r=0;r<3;r++)for(let i=0;i<3;i++){const x=(i-1)*[2.75,2.95,3.15][r]*1.0,z=11-r*5.0;NM.push({x,z,y:G(x,z),T:38.24+(r*3+i)*.175})}
// ---- kamera
const KK=[
[[0,.6,2.2,20.6,-.4,4.9,12,62],[.75,1.0,2.4,22.0,-.2,5.4,10,62],[1.9,2.6,4.6,31,.2,7.6,-3,58],[3.0,1.4,7.6,40,.3,8.8,-4,56],[4.0,.6,8.6,43,.3,9.2,-4,55]],
[[3.96,2.4,9.0,13.5,.1,14.8,-6,58],[4.45,.6,10.6,11.0,0,15.0,-6,58],[5.45,-.8,11.0,12.2,0,15.0,-6,56]],
[[5.40,-2.4,2.6,20.4,-1.0,5.6,5,52],[6.0,-.6,2.6,20.8,.0,6.4,5,53],[6.9,1.8,2.8,21,.6,6.8,5,53]],
[[6.86,3.2,2.3,18.5,.4,4.4,1.5,54],[7.3,2.8,2.5,20.5,.2,6.6,1.5,56],[7.98,2.0,3.0,22,.2,8.6,1.5,56]],
[[7.94,1.2,2.6,16.4,.0,4.2,7,52],[8.7,1.0,2.6,17.0,.1,5.6,7,54],[9.25,.4,2.7,15.2,.1,4.1,7.4,50],[9.9,.2,2.9,13.2,0,3.2,7.6,42]],
[[9.88,KX+1.4,KG+1.5,KFZ+8.6,KX-.8,KG+2.0,KFZ,48],[10.6,KX+.6,KG+1.6,KFZ+7.8,KX-.7,KG+2.0,KFZ,48],[11.85,KX-.2,KG+1.8,KFZ+9.6,KX-.4,KG+2.8,KFZ-2,52]],
[[11.80,KX+.8,KG+2.2,KZ+16.5,KX,KG+2.9,KZ+3,48],[12.5,KX+.3,KG+1.9,KZ+14.5,KX,KG+2.2,KZ+3,46],[13.1,KX,KG+1.3,KZ+11.5,KX,KG+1.05,KZ+6,42],[13.4,KX-.1,KG+1.0,KZ+9.9,KX-.05,KG+.95,KZ+6.6,40],[13.95,KX-.1,KG+1.0,KZ+9.6,KX-.05,KG+.95,KZ+6.6,40]],
[[13.88,KX-.3,KG+1.2,KZ+12.0,KX,KG+1.6,KZ+6.6,48],[14.2,KX-.6,KG+1.6,KZ+16.5,KX,KG+5.4,KZ+6,54],[14.6,KX-.8,KG+2.4,KZ+21,KX,KG+9.4,KZ+6,56],[15.3,KX-.8,KG+3.4,KZ+21.5,KX,KG+11.6,KZ+5.6,54]],
[[15.24,-8,30,64,0,6,4,56],[16.2,-2,43,77,0,4,4,57],[17.4,3,44,78,0,4.4,4,56]],
[[17.34,.7,2.6,17.8,-.15,3.0,11.5,46],[17.7,.4,2.6,16.6,-.1,2.9,11.5,44],[19.2,.1,2.7,15.7,-.1,2.95,11.5,42]],
[[19.16,KX+3.4,KG+2.2,KZ+24,KX,KG+3.6,KZ+6,50],[19.9,KX+1.2,KG+3.6,KZ+33,KX,KG+8.0,KZ+3,53],[21.4,KX-.6,KG+4.2,KZ+34,KX,KG+8.9,KZ+3,53],[22.0,KX-1.4,KG+4.4,KZ+36.5,KX,KG+10.2,KZ+2,54],[23.7,KX+1.2,KG+5.2,KZ+37,KX,KG+10.6,KZ+2,54]],
[[23.64,OX-3.4,2.8,OZ+23,OX,4.0,OZ+6,50],[24.4,OX-1.2,4.6,OZ+30,OX,6.0,OZ+3,54],[25.7,OX+.6,5.0,OZ+31,OX,6.3,OZ+3,54],[26.3,OX+1.4,4.8,OZ+33,OX,7.1,OZ+2,56],[27.95,OX-1.2,5.4,OZ+33.5,OX,7.4,OZ+2,56]],
[[27.88,LX-6,2.2,LZ+17,LX-1,3.4,LZ,52],[28.7,LX-2.4,3.6,LZ+24,LX-.4,6.4,LZ,54],[30.4,LX+.6,4.4,LZ+25,LX,7.6,LZ,54],[31.0,LX+1.8,3.8,LZ+27,LX+.2,9.0,LZ,56],[32.6,LX-1.0,4.2,LZ+27.5,LX+.2,9.4,LZ,56]],
[[32.50,.9,2.8,17.5,0,3.3,9,48],[33.5,.3,3.0,18.6,0,3.9,9,50],[34.5,0,3.8,21.8,0,5.7,8.6,52],[37.3,-.3,4.0,22.4,0,5.9,8.6,52]],
[[37.24,-1.2,12.5,27,-.1,2.6,6,42],[38.2,-.3,15,27.5,0,2.0,5.4,42],[40.65,.5,15,27,0,2.0,5.4,41]],
[[40.60,1.6,3.6,17.5,.0,4.8,4,50],[41.6,.6,3.9,18.6,0,5.0,4,51],[43.1,-.6,4.0,18.0,0,5.0,4,50],[43.5,-.2,4.2,20.2,0,5.0,4,53],[44.3,.2,4.4,20.8,0,5.2,4,53]],
[[44.28,3,30,60,0,14,0,56],[45.3,0,42,74,0,9,3,58],[48.4,-2,41,73,0,9.4,3,58]],
[[48.34,.6,2.4,20.5,-.2,5.2,6,56],[49.2,.2,3.2,24.5,-.1,6.6,8,60],[50.0,0,8.6,26.8,0,9.7,18,62],[50.4,0,10,26.6,0,10,18,60],[51.3,0,10,25.6,0,10,18,58]]];
//CAMAT
const SHK=[[0,.10,.5],[1.25,.14,.5],[2.6,.06,1.3],[4.34,.22,.5],[6.95,.10,.9],[8.78,.10,.3],[11.92,.06,.4],[13.12,.05,.25],[14.62,.16,.3],[43.2,.10,.35],[47.0,.35,1.2],[48.4,.10,2.6]].concat([...SK_,...SO_,...SL_].flatMap(q=>[[q.T,.10,.2],[q.H,.20,.25]]));
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1);for(const [a,g,d] of SHK){const e=t-a;if(e>=0&&e<d&&seg(a+.001)===seg(t)){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69);l.x+=k*.6*sin(t*61)}}camera.position.y=max(camera.position.y,hgt(camera.position.x,camera.position.z)+.55,.7);camera.near=.1;camera.far=1200;camera.fov=c[6];camera.up.set(.03*sin(t*.9),1,0).normalize();camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- isik
const DAY=[0x0a5ac8,0x3fa6f0,0xe6f6f4,0xfff0cc,3.3,0xc4e2ff,0x7a9a58,1.15,0xd4eef4,70,420,[-.50,.62,.60],0xffffff];
const PURS=[0x2a1478,0x8a4ad0,0xffb48a,0xffd8b0,3.1,0xd8c0ff,0x7a6a80,1.25,0xe0a8c8,60,340,[-.55,.55,.62],0xfff4f4];
const GOLD=[0x2a50b8,0xf0a070,0xffe090,0xffd090,3.5,0xe8d0ff,0xa08850,1.2,0xf8d0a0,70,380,[-.60,.46,.66],0xfff6ea];
const FOR=[0x0a6a9a,0x4ac8c8,0xe8ffd8,0xfff4c8,3.3,0xd0ffe8,0x5a8a48,1.2,0xc8f0dc,70,380,[.50,.66,.56],0xffffff];
const SUNS=[0x3a1050,0xd04a5a,0xffb050,0xffc088,3.3,0xe8b0d0,0x8a5a50,1.2,0xf09a78,90,460,[-.62,.42,.62],0xfff0ea];
const STO=[0x180c48,0x5a2ab0,0xf07ab8,0xffd0c0,3.0,0xc8b0ff,0x6a5a80,1.3,0xb880c8,50,300,[-.45,.60,.66],0xfaf0ff];
const LG=[PURS,STO,DAY,DAY,DAY,GOLD,GOLD,GOLD,DAY,DAY,GOLD,FOR,DAY,DAY,FOR,GOLD,SUNS,STO];
function light(t,c){const s=seg(t),L=LG[s],fx=V(c[3],min(c[4],s===8||s===16?4:9),c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9]+(s===8||s===16?60:0);scene.fog.far=L[10]+(s===8||s===16?120:0);const d=V(...L[11]).normalize();skyU.sd.value.copy(d);skyU.sc.value.copy(sun.color).multiplyScalar(.8);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(46,max(8,dist*.85)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=320;sc.updateProjectionMatrix();sun.position.copy(fx).addScaledVector(d,130);sun.target.position.copy(fx);
 clouds.forEach((m,i)=>{m.visible=i%2===0;m.material.color.set(L===STO?0xb890e8:L===PURS?0xf0b0d8:L===SUNS?0xf0a0a0:L===GOLD?0xffdcb8:0xffffff);const a=m.userData.a+t*.006;m.position.x=camera.position.x+cos(a)*m.userData.r;m.position.z=camera.position.z+sin(a)*m.userData.r;m.lookAt(camera.position.x,m.position.y*.9,camera.position.z)});sky.position.copy(camera.position);return C(L[12])}
// ---- parcaciklar
const DUST=0xf0e0b8,PURP=0xc8a0ff;
const ringS=(T,x,y,z,r,n,c,v=2,s=.35,a=.6,l=.8)=>{for(let i=0;i<n;i++){const q=i/n*6.283+rng(i+T)*.4;smoke(T+rng(i*3)*.08,[x+cos(q)*r,y,z+sin(q)*r],[cos(q)*v,.6+rng(i)*.7,sin(q)*v],l,s,c,a,1.6,2)}};
const stars=(T,p,n=16,cs=[0xffe04a,0xffffff,0xff8a3a],v=6,sz=.13)=>{for(let i=0;i<n;i++){const a=rng(i*3+T)*6.283,b=(rng(i*7+T)-.5)*2.2;emit(T,p,[cos(a)*v*(.5+rng(i)),b*v*.6+1.5,sin(a)*v*.5+1.6],.6,sz*(.6+.8*rng(i*5)),cs[i%cs.length],9)}};
const konf=(T,x,y,z,n,w=2.4)=>{for(let i=0;i<n;i++)emit(T+rng(i)*.25,[x+(i%2?w:-w),y,z],[(i%2?-1:1)*(.4+2.6*rng(i*7)),6+6*rng(i*5+T),1.6*(rng(i*9)-.3)],1.9,.05+.05*rng(i*11),[0xffd83a,0xff5a4a,0x3aa8f0,0x4cc46a,0xff6ab0,0xffffff][i%6],8)};
ringS(1.25,0,1.3,-3,3.5,18,DUST,3.4,.8,.7);for(let k=0;k<34;k++){const a=k*2.1,r=3+3.5*rng(k*3);smoke(1.5+k*.072,[cos(a)*r,1.4,-3+sin(a)*r],[-sin(a)*2.4,4.5+2*rng(k),cos(a)*2.4],1.2,.4,DUST,.5,1.2,.6)}
for(let k=0;k<60;k++){const a=k*1.7,r=2+5*rng(k*5);emit(1.4+k*.042,[cos(a)*r,1.6,-3+sin(a)*r],[-sin(a)*3-cos(a)*1.5,9+4*rng(k),cos(a)*3-sin(a)*1.5],1.0,.08+.10*rng(k*3),[0x6cc04a,0xa87a48,0xffffff,0xff8a5a][k%4],-4)}
for(let k=0;k<26;k++)smoke(5.45+k*.055,[mix(-3.4,3.0,k/26)+(rng(k)-.5)*3,1.4,6],[(rng(k*3)-.5)*2,6,(rng(k*5)-.5)*2],.7,.28,0xffffff,.55,1.2,.4);
ringS(6.95,0,1.3,1.5,2.4,14,DUST,2,.5,.7);ringS(7.22,0,1.3,1.5,2.2,16,DUST,3,.6,.7);for(let i=0;i<46;i++){const a=rng(i*3)*6.283;emit(7.2+rng(i)*.25,[cos(a)*2.2,1.6,1.5+sin(a)*1.9],[cos(a)*2*rng(i),6+7*rng(i*5),sin(a)*2*rng(i)],.8,.09+.12*rng(i*7),[0xa87a48,0x8a5a34,0xe8482e,0x6cb83a][i%4],3)}
ringS(8.76,0,2.6,7.9,.5,12,0xffffff,2.0,.35,.85,.6);for(let i=0;i<10;i++)smoke(8.76,[(rng(i)-.5)*1.4,1.6+rng(i*3)*1.8,8.1],[(rng(i*5)-.5)*2,.8,.8],.55,.45,0xffffff,.8,1.4,2);
for(const T of [10.6,10.95,11.3,11.62])for(let i=0;i<7;i++)smoke(T,[KX-.55,KG+2.35,KFZ+1.5],[2.4+rng(i)*1.4,1.2+(rng(i*3)-.4)*1.6,1.4*rng(i*5)],.5,.16,0xfff0c0,.6,1.6,2);
for(let i=0;i<22;i++)smoke(11.92+rng(i)*.15,[KX+(rng(i*3)-.5)*3.4,KG+.3+rng(i*5)*2.4,KZ+4.3],[(rng(i*7)-.5)*2.6,.4,1.8+rng(i)],1.0,.5,DUST,.55,1.4,1.6);
ringS(14.02,KX,KG+.1,KZ+6.6,.4,12,DUST,2,.3,.7);for(let i=0;i<22;i++)smoke(14.05+i*.026,[KX+(rng(i)-.5)*1.2,KG+.8+i*.42,KZ+6.6],[(rng(i*3)-.5)*1.6,-.8,.6],1.2,.13,0xffffff,.95,.2,1.5);ringS(14.6,KX,KG+13.0,KZ+6.6,1.2,10,0xffffff,2.6,.35,.7,.5);
SK_.forEach(q=>{stars(q.H,[HK.x+q.d,HK.y+1.6,HK.z+3.4],18,[0xffe04a,0xffffff,0x3aa0ff]);ringS(q.H,HK.x+q.d,HK.y+1.5,HK.z+3.2,.3,8,0xffffff,2.4,.4,.8,.45)});
SO_.forEach(q=>{stars(q.H,[HO.x+q.d,HO.y+1.6,HO.z+3.4],20,[0xb8743a,0x8a5a28,0xffe04a]);ringS(q.H,HO.x+q.d,HO.y+1.5,HO.z+3.2,.3,8,0xfff0d0,2.4,.4,.8,.45);const h=HPI[q.c];for(let i=0;i<12;i++)emit(q.T,[h.x,h.y+4,h.z],[(rng(i*3)-.5)*5,2+3*rng(i),2*rng(i*5)],.9,.10,[0x3fae4a,0x5abc4a][i%2],7)});
SL_.forEach(q=>{stars(q.H,[HL.x+q.d,HL.y+1.6,HL.z+3.4],34,[0xff3a4a,0xff5a6a,0xff3a4a,0x2a1414],7,.2);ringS(q.H,HL.x+q.d,HL.y+1.5,HL.z+3.2,.3,9,0xff8a90,2.6,.5,.85,.5);const x=LX+[-2.6,0,2.6][q.c];for(let i=0;i<9;i++)smoke(q.T,[x,4.6,LZ+1.6],[(rng(i*3)-.5)*2,2.4+2*rng(i),1],.8,.4,0xffffff,.8,1.8,1.8)});
[34.72,35.44,36.32].forEach((T,i)=>stars(T,[0,[9.75,7.65,5.55][i],8.2],14,[0xffe04a,0xffffff,[0xd8302e,0x1f8a3e,0x1f66c8][i]],5,.07));
NM.forEach(q=>stars(q.T,[q.x,q.y+2.9,q.z],7,[0xffe04a,0xffffff],3.4,.06));konf(43.2,0,1.4,6.5,110,3.6);stars(43.2,[0,6.2,4.4],22,[0xffe04a,0xffffff,0xffc81e],5,.09);
for(let k=0;k<44;k++){const a=k*2.1,r=2+4*rng(k*3);smoke(46.95+k*.03,[tgt(46.95+k*.03).x+cos(a)*r,3,tgt(46.95+k*.03).z+sin(a)*r],[-sin(a)*3,9,cos(a)*3],1.0,1.0,DUST,.5,1.4,.5)}
for(let k=0;k<50;k++){const a=k*1.9;emit(48.6+k*.036,[(rng(k*3)-.5)*12,1.4+3*rng(k),20-8*rng(k*5)],[-(rng(k*3)-.5)*8,2,-12],.7,.07+.09*rng(k*7),[0x6cc04a,0xa87a48,0xffffff,0xffd83a][k%4],-2)}
// ---- kare
const slots=[];for(let i=0;i<2;i++)slots.push(new Bill(760));const big=new Bill(1200);const CAP=__CAP__;
const vis=(a,v)=>a.forEach(m=>m.visible=v);
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c);smokes(t);parts(t);FM.visible=false;SEA.material.map.offset.set(t*.012,t*.02);FOAM.forEach((f,i)=>{const u=(t*.35+i*.5)%1;f.scale.set(1+.035*u,1,1+.035*u);f.material.opacity=.85*(1-u)*sat(u*6)});FLG.forEach((f,i)=>{const p=f.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,.16*x*sin(x*4-t*9+i))}p.needsUpdate=true});
 const h=hup(t);if(h)hupP(t,h);else{HUP.visible=false;vis(VXS,false)}
 HEV2.visible=t>7.9;HEV2.rotation.set(t*.9,t*1.3,t*.6);HEV2.position.set(.6*sin(t*1.7),.7+.4*sin(t*2.1),.5*cos(t*1.4));
 if(h&&t>6.3&&s!==17){const B=TNK.localToWorld(V(0,.9,0)),k=HUP.scale.x;for(let i=0;i<(t>6.8?3:2);i++){const a=t*1.9+i*2.1;SP_S[1].add(B.x+cos(a)*1.25*k,B.y+(.5*sin(a*1.3)-.5)*k,B.z+sin(a)*1.0*k,.46*k,a*.7)}if(t>14.7){SP_T.add(B.x+.5*sin(t*2)*k,B.y+(.6*cos(t*1.6)+.1)*k,B.z+.9*k,.5*k,t*1.2)}}
 // ev
 HEV.visible=s===0||s===2||s===1||s===3&&t<7.88;if(HEV.visible){const y0=G(0,1.5)-.2;HEV.position.set(0,y0,1.5);HEV.rotation.set(0,0,0);HEV.scale.setScalar(1);if(s===3){const T=7.2;if(t<T){HEV.rotation.z=.05*sin(t*60);HEV.position.y=y0+.25*sat((t-6.9)/.3)}else{const S=suck(t-T,[0,y0+.25,1.5],.66,0);HEV.position.set(S.x*.6,S.y,S.z);HEV.rotation.set(S.u*1.2,S.u*3,S.u*2.0);HEV.scale.setScalar(S.s*mix(1,.62,S.u))}}else if(s===0&&t>1.3)HEV.rotation.z=.03*sin(t*40)}
 // kapi
 const go=s===6?back((t-11.86)/.5):s===7?1:0;GATE.forEach((g,i)=>g.rotation.y=(i?-1:1)*-1.75*go*-1);
 // mancinik + terlik
 CAT.forEach((k,i)=>{const L=SK_.filter(q=>q.c===i);let a=.42;for(const q of L){const e=t-q.T+.10;if(e>0)a=e<.12?mix(.42,-1.15,e/.12):mix(-1.15,.42,st(e,.2,.42))}k.p.rotation.z=(i?-1:1)*0+a});
 TERL.forEach(m=>m.visible=false);if(s===10)SK_.forEach((q,i)=>{const k=CAT[q.c],r=LAUNCH(q,[k.X-.6,G(k.X,k.Z)+3.4,k.Z],[HK.x+q.d,HK.y+1.6,HK.z+3.2],2.4,t),m=TERL[i];if(r){m.visible=true;m.position.set(r[0],r[1],r[2]);m.rotation.set(r[3]*13,.3,r[3]*4);m.scale.setScalar(1.25)}else if(t>=q.H&&t<q.H+.8){const e=t-q.H;m.visible=true;m.position.set(HK.x+q.d+(q.d>0?4:-4)*e,HK.y+1.6+3*e-16*e*e,HK.z+3.4+3*e);m.rotation.set(e*9,.3,e*7);m.scale.setScalar(1.25)}else if(t<q.T&&(i<2||t>SK_[i-2].T+.4)){m.visible=true;const e=V(-2.2,.62,0).applyAxisAngle(V(0,0,1),k.p.rotation.z);m.position.set(k.X+e.x,G(k.X,k.Z)+1.75+e.y,k.Z);m.rotation.set(-PI/2,0,.5);m.scale.setScalar(1.05)}});
 // camlar + kozalak
 HPI.forEach((h_,i)=>{const L=SO_.filter(q=>q.c===i);let a=s===11?.05*sin(t*3+i):.02*sin(t*2+i);for(const q of L){const e=t-q.T;if(e>-.42)a=e<0?-.62*ease((e+.42)/.36):e<1.2?-.62*exp(-e*4)*cos(e*21):a}h_.a=a;h_.g.rotation.x=a});
 KOZ.forEach(m=>m.visible=false);if(s===11)SO_.forEach((q,i)=>{const h_=HPI[q.c],top=[h_.x,h_.y+4.9*h_.s*cos(h_.a),h_.z+4.9*h_.s*sin(h_.a)],r=LAUNCH(q,[h_.x,h_.y+4.9*h_.s,h_.z],[HO.x+q.d,HO.y+1.6,HO.z+3.2],1.6,t),m=KOZ[i];m.scale.setScalar(1.15);if(r){m.visible=true;m.position.set(r[0],r[1],r[2]);m.rotation.set(r[3]*10,0,r[3]*7)}else if(t>=q.H&&t<q.H+.8){const e=t-q.H;m.visible=true;m.position.set(HO.x+q.d+(q.d>0?4:-4)*e,HO.y+1.6+3*e-16*e*e,HO.z+3.4+3*e);m.rotation.set(e*9,.3,e*7)}else if(t<q.T&&(i<3||t>27.0)){m.visible=true;const u=i<3?1:back((t-27.0)/.2);m.scale.setScalar(1.05*max(.01,u));m.position.set(...top);m.rotation.set(h_.a,0,0)}});
 // gemi + karpuz
 SHP.visible=PIER.visible=s===8||s===12||s===16;CAT.forEach(k=>k.g.visible=s===10||s===8||s===16);SHP.position.set(LX,.35+.12*sin(t*1.6),LZ);SHP.rotation.z=.025*sin(t*1.4);CAN.forEach((b,i)=>{const L=SL_.filter(q=>q.c===i);let r=0;for(const q of L){const e=t-q.T;if(e>0)r=max(r,exp(-e*7))}b.rotation.z=[-.10,0,.10][i];b.rotation.x=.10;b.position.y=-.5*r;b.scale.set(1+.25*r,1-.22*r,1+.25*r)});
 KRP.forEach(m=>m.visible=false);if(s===12)SL_.forEach((q,i)=>{const x=LX+[-2.6,0,2.6][q.c],r=LAUNCH(q,[x,5.0,LZ+1.5],[HL.x+q.d,HL.y+1.6,HL.z+3.2],.6,t);if(r){const m=KRP[i];m.visible=true;m.position.set(r[0],r[1],r[2]);m.rotation.set(r[3]*9,0,r[3]*5)}});
 // tabelalar
 REG.forEach((r,i)=>{const T=[16.24,16.44,16.82][i],a=s===8?back((t-T)/.28):s===16?1:0;r.g.visible=a>.02;if(!r.g.visible)return;const on=s===16&&t>45.36&&tgt(t).i===i;r.g.scale.setScalar(a*(s===16?1.35:1.5)*(on?1.10+.05*sin(t*30):1));r.g.position.set(r.x*(s===8||s===16?.86:1),r.y+(s===8?.6*sin(t*3+i):.3*sin(t*3+i))+(i===2?2.6:0),r.z-(i===2?5:0));r.g.rotation.set(-.42,0,.03*sin(t*5+i));CNT[i].visible=s===16});
 SPOT.visible=s===16&&t>45.36;if(SPOT.visible){const q=tgt(t);SPOT.position.set(q.x,q.i===0?KG+1:2.2,q.z+(q.i===2?-2:3));SPOT.scale.setScalar(9.5+.7*sin(t*24));SPOT.material.opacity=.55+.45*sin(t*24)**2}
 BIG.forEach((b,i)=>{const T=[19.24,23.72,27.96][i],E=[21.45,25.72,30.55][i],a=s===10+i?back((t-T)/.3)*(1-st(t,E-.12,E+.05)):0;b.visible=a>.02;if(!b.visible)return;b.scale.setScalar(a*[2.05,1.95,2.0][i]);b.position.set(...[[KX,KG+17.4,KZ+4],[OX,14.4,OZ+4],[LX-.2,16.4,LZ+1]][i]);b.rotation.set(.05,0,.035*sin(t*5))});
 BUB.forEach((b,i)=>{const T=[34.72,35.44,36.32][i],a=s===13?back((t-T)/.25):0;b.visible=a>.02&&t>T;if(!b.visible)return;b.scale.setScalar(a*.98);b.position.set([-.15,.15,-.05][i],[9.75,7.65,5.55][i]+.06*sin(t*4+i),8.3+.02*i);b.lookAt(camera.position.x,b.position.y,camera.position.z);b.rotation.z+=[-.035,.03,-.02][i]});
 YAZ.visible=s===13&&t>33.62&&t<34.74;if(YAZ.visible){YAZ.scale.setScalar(back((t-33.66)/.25)*(1-st(t,34.6,34.74))+.001);YAZ.position.set(0,7.0,8.6);YAZ.rotation.z=.04*sin(t*9)}
 TAGS.forEach((g,i)=>{const q=NM[i],on=t>q.T,a=s===14?back((t-37.3-i*.03)/.25):0;g.forEach((m,j)=>{m.visible=a>.02&&(j===1)===on;if(!m.visible)return;const p=on?1+.5*exp(-(t-q.T)*9):1;m.scale.setScalar(a*p*1.0);m.position.set(q.x,q.y+3.05+(on?.10*hop(t,9,i):0),q.z+.1);m.quaternion.copy(camera.quaternion)})});
 KUR.visible=s===15;if(s===15){KUR.position.set(0,G(0,4)-.1,4);heart(t<40.7?1:round(1+998*Math.pow(st(t,40.75,42.3),1.5)));const e=t-42.3;HEA.m.scale.setScalar(back((t-40.62)/.25)*(e>0?1+.25*exp(-e*7):1));HEA.m.rotation.z=.03*sin(t*7);HEA.m.position.y=6.5;CIT.visible=true;}else{CIT.visible=s!==14&&s!==13&&s!==9}
 sprites(t);SPRS.forEach(q=>q.end(tint));
 const A=actors(t);slots.forEach(q=>q.m.visible=false);big.m.visible=false;let k=0,ub=false;for(const a of A){if(a.big&&!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
const YAZ=sign('YORUMA|YAZ!',6.0,2.7,{bg:'#ffd21e',bd:'#d8302e',c:'#d8302e',c2:'#15120f'});inkO(YAZ.children[0],1.03);YAZ.visible=false;
const LNS=[[0,.5,.5,.45,.7],[4.32,.45,.5,.42,.95],[7.2,.5,.5,.4,.7],[8.76,.3,.5,.45,.7],[13.12,.3,.5,.55,.6],[14.04,.55,.5,.4,.9],[43.2,.4,.5,.42,.9],[48.4,1.9,.5,.42,.8]].concat([...SK_,...SO_,...SL_].map(q=>[q.H,.2,.5,.25,.6]));
function speed(g,t){for(const [a,d,cx,cy,k] of LNS){const e=t-a;if(e<0||e>d)continue;const al=k*sat((d-e)/d*2)*sat(e*20+.4),f=floor(t*30/2);g.save();g.translate(cx*OW,cy*OH);for(let i=0;i<60;i++){const q=rng(i*7+f*13),b=(i+q)/60*2*PI,r0=640+420*rng(i*3+f*5),w=.004+.012*rng(i*5+f*3);g.fillStyle=`rgba(255,255,255,${.6*al})`;g.beginPath();g.moveTo(cos(b)*r0,sin(b)*r0);g.lineTo(cos(b-w)*1500,sin(b-w)*1500);g.lineTo(cos(b+w)*1500,sin(b+w)*1500);g.fill()}g.restore()}}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.30)');g.fillStyle=v;g.fillRect(0,0,OW,OH);speed(g,t);
 if(t>50.15){const u=back((t-50.15)/.28);g.save();g.translate(540,800);g.scale(u,u);g.rotate(.03*sin(t*9));g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const [x,y,z,c] of [['HANGİ BÖLGE',-84,108,'#ffffff'],['DÜŞECEK?',66,146,'#ffd21e']]){g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(x,0,y);g.fillStyle=c;g.fillText(x,0,y)}g.restore()}
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).map(a=>[a,.2]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,false);pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),false);if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
