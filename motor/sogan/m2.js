const DUR=58.5;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca 1 yaris 2 meydan 3 cafer 4 juri 5 seyirci 6 heykel 7 feride 8 soru 9 ketcap 10 kor kesit 11 goz 12 keskin kesit 13 bileme 14 kesim 15 kupa 16 levha 17 final
const CUT=[0,2.92,4.5,7.0,14.05,15.85,17.2,19.6,24.5,26.35,29.7,37.45,42.6,46.35,48.5,50.55,53.8,55.75];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const VILS=s=>s===0||(s>1&&s<9)||s>12;const NIGHT=s=>false;
const CX=-TZ,CZ=.10,CS=1.1,CT=-.914,ONR=.21,ONY=CT-ONR*.95;
const CH1=[9.05,9.62,12.02,12.34,12.62,12.86,13.06,13.24,13.40,13.56,13.72,13.88,14.04];
const CH2=[49.0,49.4,49.8,50.2];
const upF=(t,L,rest=.55)=>{let p=-9,n=99;for(const c of L){if(c<=t)p=c;else{n=c;break}}const a=t-p,b=n-t,G=n-p;if(n>90)return a<.2?st(a,0,.2)*rest:rest;if(p<0)return b>.5?rest:b>.10?mix(rest,1,st(.5-b,0,.35)):b/.10;const h=min(.12,G*.4);return b<h?Math.pow(b/h,.8):st(a,.03,max(.06,G-h))*min(1,.35+G)};
const sqF=(t,L)=>{let q=0;for(const c of L){const e=t-c;if(e>=0&&e<.25)q=max(q,exp(-e*14)*cos(e*22))}return q};
const spit=t=>win(t,2.02,2.10,2.72,2.86);
const caf=(t,s)=>{const o={who:'cafer',x:CX,y:STY,z:CZ,s:CS};
 if(s===0){const h=st(t,2.10,2.24),ck=st(t,.7,1.9)*(1-st(t,2.02,2.10));return Object.assign(o,{hx:mix(-.02,-.16,h),hy:mix(.34,.20,h),tilt:mix(.10,-.16,h)+.02*sin(t*9),eye:t<2.12?(t<.9?'dot':'wide'):'shut',look:[.8,.5],mouth:t<2.12?'o':'yell',wet:t>2.2,red:.25*h,L:[-.40,-1.02],R:h>.3?[.46,-1.62]:[.42,-1.02],over:(g)=>{const X=1.0,Y=CT-.34*.95;sog(g,X,Y,.34,{lw:.095,ck,eye:t<2.0?'sly':t<2.75?'shut':'happy',look:[-.9,-.4],mouth:t<.7?'smirk':t<2.02?'pout':t<2.75?'spit':'grin',md:-1,tilt:t<2.02?.10*st(t,1.6,2.0):-.14*spit(t),sq:-.25*st(t,1.5,2.0)*(1-st(t,2.02,2.1))+.18*spit(t)});const k=spit(t);if(k>.02){for(let i=0;i<13;i++){const u=((t*3.4+i/13)%1);if(t-2.05<u*.28)continue;const x=mix(X-.24,.30,u),y=mix(Y-.13,-1.55+.16*(rng(i)-.5),u)-.12*sin(u*PI)+.10*(rng(i*3)-.5)*u;drop(g,x,y,.045+.025*rng(i*7),'#e2f07a',-1.4)}}}})}
 if(s===2)return Object.assign(o,{eye:'happy',mouth:'grin',bob:-.05*abs(sin(t*7)),L:[-.52,-1.75+.08*sin(t*12)],R:[.52,-1.70-.08*sin(t*12)],hand:(g,R)=>bic(g,R[0],R[1],-1.9,{k:1}),over:(g)=>sog(g,.0,ONY,ONR,{lw:.15,eye:'sly'})});
 if(s===3){const u=upF(t,CH1),q=sqF(t,CH1),burn=st(t,10.35,10.8),mad=t>11.75;const yR=mix(-1.44,-2.0,u);return Object.assign(o,{hy:-.02+.03*q,tilt:burn&&!mad?.10*sin(t*22):mad?.05*sin(t*30):-.04,eye:t<10.4?'angry':t<10.95?'wide':mad?'angry':'shut',look:[.25,.55],mouth:t<9?'grin':t<10.4?'flat':mad?'yell':'sad',red:mad?.9:.55*burn,cry:t>10.95?.30+.62*st(t,10.95,11.4):0,cg:1.5,sweat:t>12.4,L:t>10.45&&t<11.7?[-.30,-1.62+.03*sin(t*30)]:[.02,-1.02],bob:mad?-.02*abs(sin(t*18)):0,R:burn&&!mad?[.90,-1.70+.03*sin(t*28),-1]:[mix(.80,.92,u),yR,1],over:(g)=>sog(g,.36,ONY,ONR,{lw:.15,sq:max(0,q)+.12*(u<.04?1:0),eye:u<.25?'shut':t>9.7?'happy':'sly',mouth:t>9.7?'grin':'smirk',tilt:.10*q}),hand:(g,R)=>bic(g,R[0]-.03,R[1],burn&&!mad?1.95:-.05+1.15*u,{k:1})})}
 if(s===7||s===8)return Object.assign(o,{eye:'shut',mouth:sin(t*3)>0?'yell':'sad',cry:.95,cg:1.5,red:.6,tilt:.08*sin(t*5),L:[-.40,-1.30],R:s===8?[.90,-1.72+.03*sin(t*9),-1]:[.80,-1.5+.06*sin(t*9),1],hand:(g,R)=>bic(g,R[0]-.03,R[1],1.95,{k:1}),over:(g)=>sog(g,.36,ONY,ONR,{lw:.15,eye:'happy',mouth:'grin',tilt:.08*sin(t*7)})});
 if(s===14){const u=sat((t-48.7)/1.6),v=upF(t,CH2,.35)*.6,yR=mix(-1.16,-1.55,v);return Object.assign(o,{eye:t<49.6?'dot':'happy',look:[.25,.4],mouth:t<49.6?'smile':'grin',tilt:.03*sin(t*5),L:[-.12,-1.02],R:[mix(.66,.98,u),yR,1],over:(g)=>dil(g,.44,ONY,ONR,u,{eye:'shut',mouth:'o'}),hand:(g,R)=>bic(g,R[0]-.02,R[1],-.02+.12*v,{L:.60})})}
 return o};
const fer=(t,s)=>{const o={who:'feride',x:TZ,y:STY,z:CZ,s:CS};
 if(s===2)return Object.assign(o,{eye:'half',mouth:'smile',L:[-.34,-.98],R:[.50,-1.50],hand:(g,R)=>bic(g,R[0],R[1],-1.9),over:(g)=>sog(g,.0,ONY,ONR,{lw:.15,eye:'dot',mouth:'o'})});
 if(s===17)return Object.assign(o,{eye:'wide',look:[-.8,.2],mouth:'o',L:[-.45,-1.35],R:[.45,-1.35]});
 const u=s===8?1:sat((t-20.7)/3.2),v=.5+.5*sin(t*5.2),yR=s===8?-1.35:mix(-1.17,-1.52,v);
 return Object.assign(o,{eye:s===8?'happy':t>22.7&&t<23.7?'dot':'half',look:s===8?[-.5,0]:t>22.7&&t<23.7?[0,0]:[.2,.5],mouth:t>22.6?'smile':'flat',tilt:.03*sin(t*3),L:[-.14,-1.02],R:[mix(.66,.98,u),yR,1],over:(g)=>dil(g,.44,ONY,ONR,u,{eye:'shut',mouth:'o'}),hand:(g,R)=>bic(g,R[0]-.02,R[1],-.02+.12*v,{L:.60})})};
const JX=1.22,JY=STY+.6,JZ=-3.42;
const juri=(t,s,add)=>[['sevim',-JX],['ragip',0],['tolga',JX]].forEach(([w,x],i)=>{const o={who:w,x,y:JY,z:JZ,s:1};
 if(s===4){const k=st(t,14.15+i*.22,14.5+i*.22);Object.assign(o,{eye:k>.4?'shut':'wide',mouth:k>.4?(sin(t*7+i)>0?'yell':'sad'):'o',cry:k*.95,red:.45*k,tilt:.09*sin(t*6+i*2)*k,bob:-.03*abs(sin(t*9+i)),L:[-.36,k>.4?-1.52:-1.0],R:[.36,k>.4?-1.52:-1.0]})}
 else if(s===2||s===8)Object.assign(o,s===8?{eye:'wide',mouth:'o',look:[0,.4]}:{eye:'happy',mouth:'smile',R:[.46,-1.6+.1*sin(t*11+i)],bob:-.03*abs(sin(t*6+i))});
 else if(s===3||s===7||s===14)Object.assign(o,{eye:s===7?'shut':'dot',look:[s===3?-.7:-.3,.3],mouth:s===7?'sad':'flat',cry:s===7?.8:0});
 else if(s===15){const tk=t-52.0-i*.18;Object.assign(o,{eye:tk<0?'dot':tk<.55?'happy':'half',look:[0,.2],mouth:tk<.0?'smile':tk<.35?'open':tk<.7?'flat':'sad',tilt:tk>.7?.05*sin(t*4+i):0,R:tk<-.3?[.36,-1.0]:tk<.45?[.24,mix(-1.0,-1.44,st(tk,-.3,.05))]:[.40,-1.15],hand:kasik})}
 else if(s===16){const T0=[54.52,53.98,54.66][i],k=st(t,T0-.14,T0),y=mix(-.40,-1.02,k)-.10*sin(sat((t-T0+.1)/.25)*PI);Object.assign(o,{eye:k>.5?'angry':'half',mouth:k>.5?(t<55.45?'yell':'flat'):'flat',red:.25*k,L:[-.36,-1.0],R:[.02,y,1],hand:k>.02?levha('SOĞANSIZ!',1.12):null,tilt:.04*sin(t*13+i)*k})}
 else if(s===17)Object.assign(o,{eye:'happy',mouth:'grin',bob:-.05*abs(sin(t*8+i)),L:[-.5,-1.7],R:[.5,-1.7]});
 add(o)});
const bronz=(g,o)=>{human(g,GUY.cafer,Object.assign({},o,{fl:0}));g.save();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(150,92,30,.62)';g.fillRect(-2,-3,4,4);const q=g.createLinearGradient(-.5,-2,.6,0);q.addColorStop(0,'rgba(255,225,140,.40)');q.addColorStop(.5,'rgba(255,225,140,0)');q.addColorStop(1,'rgba(40,15,30,.35)');g.fillStyle=q;g.fillRect(-2,-3,4,4);g.restore()};
const tavaH=(g,R)=>{ln(g,[[R[0],R[1]+.05],[R[0]+.12,R[1]-.38]],INK,.10);ln(g,[[R[0],R[1]+.05],[R[0]+.12,R[1]-.38]],'#7a4a2a',.05);el(g,R[0]+.17,R[1]-.58,.27,.24,'#d8743a',.05);el(g,R[0]+.17,R[1]-.58,.19,.165,'#f0522a',.02);for(const [a,b] of [[-.07,-.04],[.07,.03]]){el(g,R[0]+.17+a,R[1]-.58+b,.065,.05,'#fff');el(g,R[0]+.17+a,R[1]-.58+b,.03,.026,'#ffc21a')}};
const depF=t=>key(t,[[29.95,0],[30.25,.02],[30.7,.42],[31.45,.48],[32.0,1.0],[32.6,1.02],[34.42,1.18],[34.56,1.75],[37.5,1.85]]);
const RUP=34.5;
function actors(t){const A=[],s=seg(t);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};
 if(s===0)add(caf(t,s));
 if(s===1){const e=t-2.92;add({draw:kosB,x:MX-1.9+1.15*e,z:0,s:1.12,ph:t*5,look:[t<3.5?-1:1,0],mouth:'open',lean:.10,bob:-.05*abs(sin(t*15))});
  [[-3.6,1.5,0],[-5.2,-1.5,.10],[-6.6,1.5,.28]].forEach(([x0,z,d],i)=>{const x=x0+13.2*max(0,e-d);add({draw:dam,x:MX+min(x,7.2+.9*(2-i)),z,s:.98,ph:t*9,tl:x<6.5?.32:0,bob:-.08*abs(sin(t*28)),eye:x>6.3?'happy':'angry',mouth:'open',arms:x>6.3?[[-.5,-1.15],[.5,-1.15]]:undefined})})}
 if(s===2){add(caf(t,s));add(fer(t,s));juri(t,s,add);add({who:'sunucu',x:0,y:STY,z:1.75,s:1.02,eye:'happy',mouth:sin(t*19)>-.2?'open':'smile',talk:.5+.5*sin(t*19),L:[-.60,-1.62+.06*sin(t*6)],R:[.24,-1.32],bob:-.03*abs(sin(t*6)),hand:(g,R)=>{ln(g,[[R[0],R[1]+.06],[R[0]-.04,R[1]-.10]],INK,.09);el(g,R[0]-.05,R[1]-.14,.065,.065,'#8a8f98',.026)}})}
 if(s===3){add(caf(t,s));if(t<8.4)juri(t,s,add)}
 if(s===4)juri(t,s,add);
 if(s===6){const c=t>18.35;add({draw:bronz,x:HK[0],y:2.59,z:HK[1],s:1.15,eye:c?'shut':'dot',mouth:c?'sad':'flat',tilt:c?.05*sin(t*8):0,L:[-.36,-.92],R:[.52,-1.42,1],hand:tavaH})}
 if(s===7){add(fer(t,s));if(t<21.6)add(caf(t,s));if(t<20.9)juri(t,s,add)}
 if(s===8){add(caf(t,s));add(fer(t,s));juri(t,s,add)}
 if(s===9){const sp=st(t,27.45,28.05),a=sp*PI*5,cs=cos(a),pk=sp>.5,sq=pk?(.10*st(t,28.3,28.5)+.42*st(t,28.8,29.5))*(1+.06*sin(t*30)):0,b=-.05*abs(sin(t*7))-.5*sin(sp*PI);add({x:MX-.2,z:.2,s:1.62,draw:(g,o)=>{g.save();g.translate(0,b);g.scale(max(.06,abs(cs)),1);if(pk)pak(g,{t,sq});else soganW(g,Object.assign({},o,{legs:1,eye:t<27?'sly':'wide',mouth:t<27?'smirk':'o',look:[.2,0],arms:[[-.72,-.62+.05*sin(t*6)],[.72,-.62-.05*sin(t*6)]]}));g.restore()}})}
 if(s===10){const e=t-RUP;if(e>0)[[-1,1.5,5.2,0],[1,1.3,5.6,.25],[-1,.75,6.4,.55],[1,.8,6.0,.85],[-1,1.4,5.0,1.2],[1,1.5,5.8,1.5]].forEach(([d,vx,vy,o],i)=>{const u=e-o;if(u<0)return;const q=u%1.75;const y=2.0+vy*q-5.2*q*q;if(y<.4)return;add({draw:dam,fly:1,x:OX+d*(.95+vx*q*.55),y,z:1.5+.1*i,s:.74,eye:i%2?'happy':'angry',mouth:'open',tl:d*(.5-q*.8)+.1*sin(t*9),arms:[[-.52,-1.05+.1*sin(t*22+i)],[.52,-1.05-.1*sin(t*22+i)]]})})}
 if(s===11){const g0=st(t,38.0,38.7),in_=st(t,38.75,39.42),hit=win(t,39.42,39.5,40.2,40.5),off=max(0,t-41.35);
  if(t<39.6)add({draw:dam,fly:1,x:EX+mix(-2.6,-.92,st(t,37.4,38.0))-2.2*st(t,38.75,39.3),y:.75+.10*sin(t*5),z:2.6,s:1.05,eye:'happy',mouth:'smile',look:[1,-.4]});
  if(g0>0)add({draw:gaz,x:EX+mix(mix(-.8,1.05,g0),.80,in_)+4.2*off,y:mix(mix(1.5,1.95,g0),2.35,in_)+2.4*off-3*off*off+.06*sin(t*6),z:mix(2.6,2.9,g0),s:.88*g0,rot:-off*4,eye:t>41.2?'swirl':'angry',mouth:t>41.2?'sad':'yell',look:[-1,-.3],arms:hit>.2?[[-.72+.10*sin(t*34),-.22],[.74,.1]]:t>40.6?[[-.66,-.5],[.66,-.5]]:[[-.80,-.05],[.80,-.05]]});
  const f=st(t,40.35,40.75);if(f>0){const y=mix(.4,1.93,f)-.05*abs(sin(t*9));add({draw:itf,x:EX-1.02,y:y+.05,z:1.5,s:.92,hose:1,eye:'angry',mouth:'open',look:[.8,-.2],arms:[[-.1,-.52],[.46,-.72+.04*sin(t*25)]],tl:.08*sin(t*7)});if(t>40.9)add({draw:itf,x:EX+1.0,y:mix(.4,1.98,st(t,40.9,41.2))-.05*abs(sin(t*9+1)),z:1.5,s:.70,eye:'happy',mouth:'open',arms:[[-.52,-1.05],[.52,-1.05]]})}}
 if(s===13)add({who:'cafer',x:-5.52,y:0,z:4.2,s:1.1,eye:'angry',mouth:'grin',look:[.7,.4],tilt:.03*sin(t*30),L:[.10,-1.10],R:[.30,-1.30+.012*sin(t*50),1],bob:.012*sin(t*40),hand:(g,R)=>{g.save();g.translate(R[0]+.02,R[1]);g.scale(-1,1);bic(g,0,0,.13,{L:.60,k:t<47.7});g.restore()}});
 if(s===14){add(caf(t,s));juri(t,s,add)}
 if(s===15){const pl=st(t,52.05,52.35),up=st(t,51.2,51.9);add({who:'cafer',x:-.66,y:STY,z:1.85,s:1.06,eye:t<52.2?'happy':'wide',mouth:t<52.2?'grin':'o',look:[.8,0],bob:-.05*abs(sin(t*8))*(1-pl),lean:.08*up,L:[mix(.25,.52,up),-1.32],R:[mix(.45,.74,up),-1.22],wet:0});add({who:'sunucu',x:.78,y:STY,z:1.85,s:1.02,eye:t<52.1?'happy':'dot',mouth:t<52.1?(sin(t*19)>0?'open':'smile'):'flat',look:t<52.1?[-.6,0]:[.5,-.7],L:[mix(-.40,.10,pl),mix(-1.05,-1.10,pl)],R:[mix(.0,.45,pl),mix(-.98,-1.0,pl)],over:(g)=>{const x=mix(-.24,.26,pl);kupa(g,x,-1.10,.95)}});juri(t,s,add)}
 if(s===16)juri(t,s,add);
 if(s===17){const k=st(t,56.05,56.4);add({who:'cafer',x:-.42,y:STY,z:1.9,s:1.08,eye:k>.3?'shut':'wide',mouth:k>.3?'yell':'sad',cry:k,cg:1.85,red:.35*k,tilt:.10*sin(t*6)*k,bob:-.03*abs(sin(t*9)),L:[-.46,-1.02+.1*sin(t*14)*k,1],R:[.46,-1.02-.1*sin(t*14)*k,-1]});
  add({draw:soganW,x:1.42,y:STY,z:2.05,s:1.12,legs:1,eye:'happy',mouth:'grin',bob:-.10*abs(sin(t*9)),tilt:.08*sin(t*9),arms:[[-.60,-1.30],[.60,-1.30]],over:(g)=>{kupa(g,0,-1.62-.10*abs(sin(t*9)),.95)}});add(fer(t,s));juri(t,s,add)}
 return A}
// ---- camera
const OWX=CX+.36*CS;
const KK=[
[[0,CX+1.12,1.98,1.45,CX+1.10,1.86,.1,44],[.7,CX+1.0,2.0,2.1,CX+.92,1.90,.1,45],[1.5,CX+.72,2.2,3.7,CX+.60,2.02,.1,46],[2.1,CX+.66,2.15,3.5,CX+.56,2.02,.1,46],[2.95,CX+.50,2.3,4.1,CX+.46,2.08,.1,47]],
[[2.92,MX-2.6,1.6,5.4,MX-1.9,1.25,0,48],[3.22,MX-1.2,1.7,5.9,MX-1.1,1.3,0,49],[3.62,MX+3.6,1.9,7.2,MX+4.4,1.5,0,50],[4.0,MX+6.6,2.1,8.0,MX+7.0,1.7,0,50],[4.55,MX+7.3,2.3,8.6,MX+7.4,1.75,0,50]],
[[4.5,9,15,30,0,4,-3,50],[5.5,3.5,8.5,19.5,0,3.6,-2,50],[6.4,.6,4.6,13.6,0,3.3,-1.5,50],[7.05,-.6,3.6,10.5,-.5,2.8,-.5,49]],
[[7.0,CX+1.4,3.1,8.2,CX+.3,2.3,0,48],[7.8,CX+.5,2.5,4.6,CX+.16,2.12,0,47],[8.9,CX+.2,2.3,3.9,CX+.16,2.08,0,46],[9.7,CX+.45,2.2,3.5,CX+.24,2.10,0,46],[10.7,CX+.05,2.45,2.9,CX+.06,2.38,0,45],[11.6,CX-.1,2.5,3.3,CX+.06,2.32,0,46],[12.6,CX+.55,2.3,3.9,CX+.16,2.14,0,47],[14.1,CX+.2,2.6,5.0,CX+.12,2.3,0,48]],
[[14.05,-1.6,3.3,1.0,-1.1,3.0,-3.4,48],[14.7,-.5,3.3,2.6,-.2,2.95,-3.4,49],[15.9,.5,3.4,3.3,.1,2.95,-3.4,50]],
[[15.85,-4.6,3.1,3.6,-6.2,2.6,-3,50],[16.6,-6.2,3.3,3.8,-7.0,2.7,-3,50],[17.25,-7.6,3.6,4.6,-7.4,2.8,-3,50]],
[[17.2,11.6,1.8,3.2,13.0,3.2,-3.6,50],[18.2,12.4,3.4,3.0,13.2,3.8,-3.6,50],[18.7,13.0,3.7,3.9,13.2,3.35,-3.6,51],[19.65,14.2,3.8,5.4,13.2,3.1,-3.6,51]],
[[19.6,-1.0,2.7,7.0,-1.2,2.35,0,48],[20.5,1.3,2.5,5.6,1.7,2.2,0,48],[21.4,TZ+.3,2.35,4.2,TZ+.2,2.12,0,46],[22.6,TZ+.2,2.4,3.6,TZ+.22,2.13,0,46],[23.5,TZ+.1,2.55,3.0,TZ+.12,2.34,0,45],[24.55,TZ+.25,2.5,3.8,TZ+.15,2.2,0,46]],
[[24.5,.6,3.4,12.4,0,2.7,-.4,49],[25.4,-.3,3.0,10.6,-.2,2.5,-.2,49],[26.0,OWX+.05,2.0,3.2,OWX,1.76,0,46],[26.4,OWX,1.80,1.25,OWX,1.74,0,42]],
[[26.35,MX+.0,1.3,2.6,MX-.2,1.15,.2,46],[27.2,MX+.5,1.7,5.0,MX-.15,1.4,0,48],[28.2,MX-.5,1.7,5.2,MX-.15,1.45,0,48],[29.1,MX-.15,1.6,5.0,MX-.2,1.4,0,47],[29.75,MX-.15,1.55,4.6,MX-.2,1.38,0,46]],
[[29.7,OX+.4,3.2,9.6,OX,2.75,0,50],[31.0,OX-.3,2.8,8.6,OX,2.45,0,49],[32.2,OX+.2,2.5,8.3,OX,2.3,0,49],[33.4,OX+.5,2.8,8.2,OX+.25,2.6,0,50],[34.4,OX+.1,2.5,8.2,OX,2.4,0,49],[35.0,OX,3.0,9.6,OX,3.0,0,51],[36.4,OX-.5,3.2,10.2,OX,3.1,0,51],[37.5,OX+.4,3.2,10.6,OX,3.1,0,51]],
[[37.45,EX-.7,2.6,8.4,EX-.4,2.5,0,49],[38.7,EX+.2,3.0,8.8,EX+.05,2.9,0,49],[39.6,EX+.3,3.1,7.4,EX+.1,2.95,0,48],[40.5,EX-.3,2.9,8.2,EX-.1,2.8,0,49],[41.6,EX+.2,3.0,9.2,EX+.0,2.8,0,50],[42.65,EX-.2,3.0,9.8,EX+.0,2.7,0,50]],
[[42.6,OX-.5,3.6,10.2,OX,3.2,0,50],[43.8,OX+.3,3.0,8.8,OX,2.7,0,49],[45.2,OX-.2,2.5,7.8,OX,2.2,0,49],[46.4,OX+.3,2.3,7.4,OX,1.95,0,49]],
[[46.35,-3.4,1.9,7.0,-4.9,1.45,4.2,47],[47.4,-4.6,1.9,8.2,-5.05,1.55,4.2,47],[48.55,-5.0,1.8,7.7,-5.05,1.6,4.2,46]],
[[48.5,CX+.9,2.6,5.0,CX+.2,2.15,0,47],[49.4,CX+.35,2.35,3.7,CX+.24,2.10,0,46],[50.6,CX+.1,2.5,3.6,CX+.2,2.2,0,46]],
[[50.55,-.6,2.6,7.4,.05,2.0,1.85,47],[51.3,.1,2.2,6.0,.06,1.85,1.85,47],[52.0,.2,2.3,5.9,.10,1.9,1.85,47],[52.42,.15,2.9,4.4,.06,2.5,-1.5,48],[52.8,.1,3.45,1.5,.03,2.85,-3.4,50],[53.85,-.1,3.35,1.2,.0,2.85,-3.4,49]],
[[53.8,.35,3.2,.6,.05,2.72,-3.4,46],[54.35,.2,3.2,1.6,.0,2.75,-3.4,48],[54.75,.0,3.3,3.9,.0,2.8,-3.4,49],[55.8,-.25,3.4,4.5,.0,2.85,-3.4,49]],
[[55.75,-.4,2.6,5.6,-.4,2.25,1.9,46],[56.35,-.1,2.4,6.9,.0,2.1,1.9,48],[56.9,.4,2.5,8.4,.36,2.1,1.7,49],[57.3,.6,2.7,9.2,.4,2.15,1.5,49],[58.5,1.6,4.2,13.6,.2,2.9,0,50]]];
//CAMAT
const SHK=[[2.06,.06,.6],[9.05,.07,.25],[9.62,.05,.2],...CH1.slice(2).map(c=>[c,.05,.15]),[14.3,.03,1.5],[31.7,.06,.5],[33.0,.035,1.45],[34.52,.24,.7],[39.45,.16,.5],[46.6,.015,1.8],[53.98,.05,.2],[54.52,.10,.4],[56.1,.04,2.2]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);{camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1)}for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d&&seg(a)===seg(t)){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69)}}camera.near=.08;camera.far=900;camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- light
const DAY=[0x0f48b8,0x3a94ec,0xffe6b8,0xfff0d0,3.3,0xcfe2ff,0xb08a68,1.25,0xf0d8b8,60,260,[-.46,.72,.62],0xffffff];
const TEZL=[0x1a6a7a,0x2a8a92,0x3aa0a0,0xfff0d8,2.9,0xe0f4ff,0xa07858,1.35,0x2a8a8a,40,120,[-.45,.75,.6],0xffffff];
const ONL=[0x2a0a40,0x4a1a5a,0x6a2a6a,0xfff2e0,2.5,0xffe8f8,0x7a4a80,1.35,0x3a1450,40,120,[-.35,.6,.8],0xffffff];
const GOZL=[0x0f3a6a,0x1a6a9a,0x4ab0d0,0xfff0e0,2.4,0xe8f4ff,0x8a80a8,1.35,0x2a7aa8,40,120,[-.45,.6,.8],0xffffff];
function light(t,c){const s=seg(t),L=s===1||s===9?TEZL:s===10||s===12?ONL:s===11?GOZL:DAY,vv=VILS(s),fx=V(c[3],0,c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(d);skyU.sc.value.set(0x000000);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(34,max(6,dist*1.3)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=260;sc.updateProjectionMatrix();fx.y=vv?2:c[4];sun.position.copy(fx).addScaledVector(d,vv?110:30);sun.target.position.copy(fx);
 clouds.forEach(m=>{m.visible=vv;m.material.color.set(0xffffff)});sky.position.copy(camera.position);sky.visible=true;scene.background=null;
 ENVM.forEach(m=>{if(!m.userData.k)m.userData.k=m.envMapIntensity;m.envMap=envRT;m.envMapIntensity=m.userData.k*.9});return C(L[12])}
// ---- particles
const burst=(T,p,n,c,v,s,g=9,l=1)=>{for(let i=0;i<n;i++){const a=rng(i*3+T)*6.283,r=rng(i*5+T)*v;emit(T,p,[cos(a)*r,v*(.6+rng(i*7+T)),sin(a)*r*.8],l,s*(.5+rng(i*9)),c,g)}};
const puff=(T,p,n,v,s,c=0xffffff,l=.8,a=.7)=>{for(let i=0;i<n;i++){const q=rng(i*3+T)*6.283,e=rng(i*5+T);smoke(T+.02*rng(i),p,[cos(q)*v*(.5+e),v*(.3+rng(i*7+T)),sin(q)*v*.6*(.5+e)],l*(.7+.6*e),s,c,a,1.6,1.8)}};
const JUC=0xf0ff6a,YAS=0x5ac0f5;
burst(2.1,[CX+.42,2.15,.3],16,JUC,1.6,.035,6,.6);burst(2.3,[CX+.42,2.2,.3],16,JUC,1.6,.03,6,.6);
for(const c of CH1){burst(c,[OWX,1.92,.32],c<11?26:16,JUC,2.6,.034,7,.8);puff(c,[OWX,1.9,.34],c<11?7:4,1.1,.15,0xd8f090,.7,.55)}
for(let i=0;i<34;i++)smoke(12.1+i*.055,[OWX+(rng(i)-.5)*.5,1.9,.36],[(rng(i*3)-.5)*1.2,.8+.5*rng(i*5),.15],1.5,.24,0xc8e87a,.38,1.0,1);
for(let i=0;i<12;i++)smoke(10.5+i*.07,[CX+(i%2?.16:-.16),2.72,.5],[(rng(i)-.5)*.5,.9,.1],.7,.09,0xffffff,.6,1.5,.8);
const yas=(a,b,x,y,z,dx,n,k=1)=>{for(let i=0;i<n;i++){const T=mix(a,b,i/n),s=i%2?1:-1;burst(T,[x+s*dx,y,z],2,YAS,1.1*k,.045*k,8,.5)}};
yas(11.4,14.0,CX,1.55,.5,1.15,36);yas(14.7,15.8,-JX,2.2,-2.9,.9,12);yas(14.9,15.8,0,2.2,-2.9,.9,12);yas(15.0,15.8,JX,2.2,-2.9,.9,12);yas(18.5,19.7,HK[0],.75,HK[1]+.5,1.72,60,2.2);yas(19.6,21.6,CX,1.55,.5,1.1,24);yas(24.5,26.0,CX,1.55,.5,1.1,24);yas(56.4,58.5,-.42,STY+.05,2.0,1.1,70,1.3);
for(let i=0;i<60;i++){const T=15.86+i*.022,x=-9.4+rng(i*3)*4.8,z=-1.2-rng(i*5)*3.4;burst(T,[x,1.7+(-1.6-z)*.52,z+.4],3,YAS,1.5,.05,8,.6)}
for(let i=0;i<26;i++){const e=i*.05,q=e;puff(2.95+e,[MX-3.6+13.2*q,.1,1.5],2,.8,.20,0xfff4e0,.5,.6);puff(3.02+e,[MX-5.2+13.2*q,.1,-1.5],2,.8,.20,0xfff4e0,.5,.6)}
for(let i=0;i<60;i++){const a=rng(i)*6.283;emit(3.72+rng(i*11)*.35,[MX+6.4+(rng(i*3)-.5)*2,3.2+rng(i*5),(rng(i*7)-.5)*3],[cos(a)*2,1+2*rng(i*7),sin(a)*1.6],1.6,.06,[0xffd84a,0xff4a6a,0x4ab0f0,0x8ae06a][i%4],3,0,.8)}
puff(27.75,[MX-.2,1.2,.6],20,3.0,.42,0xffffff,.7,.9);burst(27.75,[MX-.2,1.4,.7],20,0xffd21e,4,.07,8,.8);
// patlama
burst(RUP+.03,[OX,2.0,1.0],70,JUC,6.4,.085,8,1.1);puff(RUP+.03,[OX,1.9,1.1],22,3.2,.42,0xe8f8b0,.9,.7);
for(let i=0;i<330;i++){const T=RUP+.05+i*.0088,s=i%2?1:-1,a=.25+.9*rng(i*3);emit(T,[OX+s*.78,1.95,.4+rng(i)*.8],[s*sin(a)*(3+3*rng(i*5)),cos(a)*(5+4*rng(i*7)),(rng(i*9)-.3)*2],1.05,.035+.055*rng(i*11),i%3?JUC:0xf6ffc0,8.5)}
for(let i=0;i<40;i++){const T=RUP+.1+i*.07,s=i%2?1:-1;smoke(T,[OX+s*.8,2.2,1.0],[s*(.6+rng(i)),2.4+rng(i*3),.3],1.1,.34,0xe8f8b0,.34,1.5,1)}
puff(38.05,[EX-.85,1.9,3.0],16,1.4,.30,0xb8e04a,1.0,.7);puff(39.45,[EX+.2,2.9,2.6],16,2.4,.26,0xb8e04a,.7,.8);burst(39.45,[EX+.2,2.9,2.7],18,0xffe04a,3.4,.07,6,.7);
for(let i=0;i<150;i++){const T=40.85+i*.0068,x=EX-.36;emit(T,[x,2.72,1.7],[4.2+rng(i)*1.2,1.3+(rng(i*3)-.5)*1.1,1.8+(rng(i*5)-.3)*.9],.34,.055+.04*rng(i*7),i%3?YAS:0xc8f0ff,5)}
for(let i=0;i<150;i++){const T=40.5+i*.0145;emit(T,[EX-1.7+rng(i*3)*3.4,1.95,1.75],[(rng(i*5)-.5)*1.2,.4+1.4*rng(i*7),.8+rng(i)],1.1,.05+.05*rng(i*9),i%3?YAS:0xd8f4ff,8)}
for(let i=0;i<170;i++){const T=46.42+i*.012,a=1.0+.9*rng(i*3);fire(T,[-4.72,1.55,4.33],[-cos(a)*2.2*rng(i*5)+.5,sin(a)*(2.2+2.6*rng(i*7)),.4*rng(i)],.42,.018+.018*rng(i*9),i%3?0xffc83a:0xfff2b0,8)}
for(let i=0;i<70;i++){const a=rng(i)*6.283;emit(50.6+rng(i*11)*.6,[(rng(i*3)-.5)*4,3.8+rng(i*5),.4],[cos(a)*1.4,.6+1.4*rng(i*7),sin(a)*.5],1.3,.05,[0xffd84a,0xff4a6a,0x4ab0f0,0x8ae06a][i%4],2.2,0,.9);emit(56.0+rng(i*13)*1.6,[(rng(i*3)-.2)*4,4.6+rng(i*5),1.4],[cos(a)*1.4,.6+1.4*rng(i*7),sin(a)*1],2.2,.06,[0xffd84a,0xff4a6a,0x4ab0f0,0x8ae06a][i%4],2.2,0,.9)}
puff(54.54,[-JX,2.25,-2.7],6,1.4,.2,0xfff4e0,.5,.5);puff(54.68,[JX,2.25,-2.7],6,1.4,.2,0xfff4e0,.5,.5);puff(54.0,[0,2.25,-2.7],6,1.4,.2,0xfff4e0,.5,.5);
// sparkle stars
const STT=cv(128,128,(g)=>{g.translate(64,64);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?9:60,a=i*PI/4;g.lineTo(cos(a)*r,sin(a)*r)}g.closePath();g.fill()});const STARS=Array.from({length:8},()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:STT,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));m.renderOrder=9;scene.add(m);return m});let sti=0;const star=(x,y,z,s,k,t)=>{if(sti>=8||k<=0)return;const m=STARS[sti++];m.visible=true;m.position.set(x,y,z);m.quaternion.copy(camera.quaternion);m.rotateZ(t*1.4);m.scale.setScalar(s*k)};

// ---- frame
const slots=[];for(let i=0;i<8;i++)slots.push(new Bill(900));const big=new Bill(1280);const CAP=__CAP__;
const skinY=(x,d,w)=>SKN-d*exp(-(x/w)*(x/w))+.20*min(d,1.2)*exp(-Math.pow((abs(x)-2.15)/.75,2))-.02*x*x;
function kesit(t,s){const bl=s===10,d=bl?depF(t):0,rp=bl?st(t,RUP,RUP+.12):0,tip=bl?0:key(t,[[42.6,4.2],[43.6,2.75],[45.7,-.2],[46.6,-.3]]),in_=bl?0:sat((SKN-tip)/.5),w=1.25;
 KNB.visible=bl;KNS.visible=!bl;GAUGE.visible=true;const sh=bl&&t>32.5&&t<RUP?.02*sin(t*60)*st(t,32.5,34):0;KNB.position.set(sh,t<30.2?mix(5.2,SKN+.13,st(t,29.6,30.2)):SKN+.13-d,0);KNS.position.set(0,tip,0);
 const gap=bl?.70*rp:.20*in_;SKI.b();for(let i=0;i<=100;i++){const x=-4.6+i*.092;let y=skinY(x,d,w),a=atan2(skinY(x+.05,d,w)-skinY(x-.05,d,w),.1);const e=abs(x)-gap;if(gap>.02&&e<0)continue;let X=x;if(rp>0&&e<.9){const k=(1-e/.9)*rp;y+=.85*k*k;a+=-Math.sign(x)*1.1*k;X+=Math.sign(x)*.14*k}SKI.add(X,y,-.1,.115/max(.35,cos(a)),.20,2.2,0,0,a)}SKI.e();
 const pr=bl?(t<RUP?sat(d/1.18)*.55+.45*st(t,32.5,34.35):.95*(1-st(t,RUP,RUP+.8))):.04+.03*sin(t*3);NED.rotation.z=mix(2.3,-2.3,pr)+(pr>.8?.06*sin(t*50):0);GAUGE.scale.setScalar(.76+(pr>.8&&bl?.05*sin(t*40):0));
 const FT=ONX.userData.FT;for(const c of CEL){const inner=abs(c.x)<.7;const E=x=>exp(-(x/w)*(x/w));const tops=[min(skinY(c.x,d,w),skinY(c.x-.42,d,w)+.03,skinY(c.x+.42,d,w)+.03)-.13,.98-.38*d*E(c.x)-.02*c.x*c.x,-.55-.15*d*E(c.x)-.02*c.x*c.x,-2.05];const T0=tops[c.r],B0=tops[c.r+1],h=max(.12,T0-B0-.05);const sq=1.5/max(.4,h);c.g.visible=!(rp>.05&&inner&&c.r===0);const push=(bl?.35*rp*(c.r===0?1:.2):.20*sat((tops[c.r]-tip)/.4))*(abs(c.x)<1.9?1:.75);c.g.position.set(c.x+Math.sign(c.x)*push+(pr>.7&&bl?.012*sin(t*55+c.x*9):0),(T0+B0)/2,-.05);const wd=(CW-.06)*(1+(bl?.02:0));c.g.scale.set(wd-(push>.05?.06:0),h,1);const L=bl?sat(d*E(c.x)*(c.r?.5:1)*(rp>.5?.35:1)+(pr>.75?.35:0)):0;c.m.color.set(0xcfea62).lerp(C(0xff8a5a),L*.8);c.m.emissive.set(0x7a9a20).lerp(C(0x9a2a10),L);const st_=!bl?0:rp>.5?1:L>.62?2:L>.06||(t>30.3&&c.r<1)||t>32.4?1:0;c.f.material.map=FT[st_];const q=min(1.15,max(.55,h*.95));c.f.scale.set(q/wd,q/h,1);c.hi.scale.set(1.3,.7*1.4/h,.3)}}
function goz(t){const hit=st(t,39.42,39.55),hl=hit*(1-st(t,41.6,42.4)),sqz=win(t,39.44,39.54,39.95,40.3);const bl=win(t,38.35,38.42,38.46,38.56);const op=.92-.70*sqz-.80*bl-.12*hl+(t>38.7&&t<39.4?.14:0)+.02*sin(t*30)*hl;LDU.rotation.x=-op;LDD.rotation.set(op*.86,0,PI);EYB.material.color.set(0xffffff).lerp(C(0xff8a80),.85*hl);const gx=key(t,[[37.45,-.30],[38.1,-.30],[38.8,.30],[39.4,.30],[40.5,0],[42,0]]),gy=key(t,[[37.45,.28],[38.7,.18],[39.4,.10],[40.6,.22],[42,.05]]);IRI.rotation.set(gy,gx,0);EYB.rotation.set(gy,gx,0);BRW.position.y=6.0+.35*(t>38.7&&t<39.4?1:0)-.25*hl;BRW.rotation.z=.06*sin(t*20)*hl;const w=st(t,40.35,41.9);SEL.visible=w>.01;SEL.scale.set(1,max(.01,w*5.2),1);SEL.position.y=1.98+.05*sin(t*8);SEL.children.forEach((q,i)=>{q.scale.y=1+.08*sin(t*7+i*2)})}
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c);smokes(t);parts(t);FM.visible=s===13;sti=0;STARS.forEach(m=>m.visible=false);rgi=0;RNGS.forEach(m=>m.visible=false);
 const vv=VILS(s);SQ.visible=vv;MAC.visible=s===1||s===9;ONX.visible=s===10||s===12;EYW.visible=s===11;
 if(vv){CRD.up(t,s===5||s===6||s===7||s===8?(s===5?(_,i)=>t>15.9+rng(i*5)*.35?1:2:1):s===3?(t>12.6?2:0):s===4?2:s===16?2:s===14||s===15&&t>52.1?2:0,tint);PUD.visible=s>4&&s<9||s===17;const pk=s===5?.5:s===17?st(t,56.2,57.6):1;PUD.scale.set(pk,1,pk);RNB.visible=s===17&&t>56.6;RNB.scale.setScalar(max(.01,st(t,56.6,57.3)));HST.visible=s===6&&t>18.4;CRW.rotation.z=-t*13;RNB.children.forEach(q=>q.material.opacity=.85)}
 if(ONX.visible)kesit(t,s);if(s===11)goz(t);
 if(s===7)star(TZ+.32,2.86,.9,.42,win(t,22.85,22.98,23.3,23.6),t);if(s===14)star(CX+.32,2.86,.9,.42,win(t,49.75,49.88,50.2,50.45),t);if(s===13)star(-4.62,1.72,4.5,.5,win(t,47.7,47.85,48.2,48.45),t);if(s===15&&t<52.1)star(.55,2.15,2.1,.5,.6+.4*sin(t*6),t);if(s===17)star(1.42,3.0,2.4,.5,.6+.4*sin(t*6),t);
 if(s===10&&t>32.5&&t<RUP)for(let k=0;k<4;k++){const e=(t*1.5+k/4)%1;rng3(OX,1.3,1.2,.4+e*2.2,0,0,.55*(1-e),0xff6a3a)}
 const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.28)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).map(a=>[a,.24]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,NIGHT(seg(a-.01)));pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),NIGHT(seg(t)));if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
