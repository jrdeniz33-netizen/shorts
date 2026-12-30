const DUR=55.2;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 kanca 1 koy 2 dam 3 oda 4 riza 5 cam+cig 6 soru 7 kafa 8 zar 9 kapi 10 bahce 11 yastik 12 merdiven 13 final
const CUT=[0,4.5,7.62,12.7,15.8,22.2,26.65,29.5,33.85,37.0,41.65,46.7,50.92,51.88];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const VILS=s=>s<3||(s>3&&s<7)||s>10;const NIGHT=s=>false;
const env=(t,L)=>{let m=0;for(const [a,b,k] of L)m=max(m,(k||1)*win(t,a-.10,a+.12,b-.14,b+.06));return m};
const HC=[[10.55,12.62],[20.58,22.12],[22.25,25.7],[27.3,27.9,.8],[52.1,55.3]],RC=[[18.32,19.14],[19.5,20.5],[22.25,25.7],[52.2,55.3]];
const HAX=-2.55,RAX=2.45,HS=1.22,MX=-2.3;
const hop=(t,t0,t1,a,b,h)=>{const u=sat((t-t0)/(t1-t0));return [mix(a[0],b[0],u),mix(a[1],b[1],u)+4*h*u*(1-u),mix(a[2],b[2],u),u>0&&u<1]};
const slopeY=z=>4.74-(z+2)*.745;
const HOPS=[[-4.6,slopeY(.1),.1],[-3.9,slopeY(-.6),-.6],[-3.2,slopeY(-1.3),-1.3],[HAX,RY,HZ]];
const slD=t=>.30*st(t,23.4,24.7)+11*Math.pow(max(0,t-25.22),2);
const JP=t=>t<13.72?0:t<14.62?mix(0,2.30,1-Math.pow(1-(t-13.72)/.90,2)):2.30+.05*sin((t-14.62)*22)*exp(-(t-14.62)*3);
const EARO=t=>st(t,29.9,31.5);
const roost=(t,s)=>{let bk=env(t,HC),o={draw:roo,x:HAX,y:RY,z:HZ,s:HS,eye:'dot',look:[.3,0]};
 if(s===0){bk=t<1.05?.42+.10*sin(t*16):t<2.52?mix(.45,1,st(t,1.05,1.35)):0;if(t>2.4&&t<2.56)bk=1-st(t,2.4,2.55);const w=st(t,2.75,3.0);Object.assign(o,{nk:t<2.5?mix(.35,1,st(t,.9,1.4)):.35*(1-st(t,2.4,2.7)),eye:t<1.0?'wide':t<2.5?'shut':t<3.5?'wide':'happy',wg:w*(.55+.10*sin(t*17)),look:t>2.7?[-.6,.8]:[.5,0],ear:st(t,1.30,1.62)*(1-st(t,2.5,2.7)),es:1.75,bob:t>2.6?-.03*abs(sin(t*8)):0,tilt:t>2.7?.10*sin(t*5):0,bk});return o}
 if(s===2&&t<9.95){let p=HOPS[0];for(let i=0;i<3;i++){const a=8.15+i*.55;if(t>=a)p=hop(t,a,a+.42,HOPS[i],HOPS[i+1],.55)}Object.assign(o,{x:p[0],y:p[1],z:p[2],wg:p[3]?.8:.1,eye:'dot',ph:p[3]?undefined:t*3});return o}
 if(s===2&&t<10.5)Object.assign(o,{nk:-.25*st(t,10.0,10.35),eye:'happy',bob:.05*st(t,10.0,10.35)});
 if(bk>.05)Object.assign(o,{bk,nk:bk,eye:bk>.5?'shut':'dot',wg:.35*bk+(s>3?.3*bk:0),ear:st(bk,.55,.95),red:s===4||s===5?.8*bk:0,es:1.35});
 if(s===4&&bk<.05)Object.assign(o,{eye:t<16.5?'happy':'angry',look:[.8,0],tilt:t>19.5&&t<20.5?-.16+.03*sin(t*40):0,x:HAX-.12*win(t,19.5,19.7,20.3,20.5),bob:t<16.5?-.03*abs(sin(t*7)):0});
 if(s===6&&bk<.05)Object.assign(o,{eye:'happy',es:1.35,bob:-.04*abs(sin(t*6)),tilt:.05*sin(t*4)});
 return o};
const rizaA=(t,s)=>{const bk=env(t,RC),o={draw:roo,pal:RIZ,fx:-1,x:RAX,y:RY,z:HZ,s:HS*1.06,eye:'dot',look:[.4,0]};
 if(s===4){if(t<16.2)return null;if(t<17.45){const u=sat((t-16.2)/.6),p=t<17.1?[RAX,mix(RY-2.1,RY-.75,ease(u)),HZ-.75]:hop(t,17.1,17.42,[RAX,RY-.75,HZ-.75],[RAX,RY,HZ],.7);o.x=p[0];o.y=p[1];o.z=p[2];o.eye='angry';o.wg=t>17.1?.8:0}else Object.assign(o,{eye:'angry',wg:.55*win(t,17.6,17.8,18.1,18.3),bob:-.03*abs(sin(t*7)),tilt:-.05})}
 if(bk>.05)Object.assign(o,{bk,nk:bk,eye:bk>.5?'shut':'angry',wg:.6*bk,ear:st(bk,.55,.95),red:.6*bk,es:1.35});
 if(s===6)Object.assign(o,{eye:'happy',bob:-.04*abs(sin(t*6+1)),tilt:.05*sin(t*4+1)});
 return o};
function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};
 const sheep=(o={})=>add(Object.assign({draw:koyun,x:.35,z:2.3,s:.95},o));
 if(s===0)add(roost(t,s));
 if(s===1){sheep({ly:1,zz:1});add({draw:roo,x:HAX-2,y:slopeY(.1),z:.1,s:HS,eye:'happy',bob:-.03*abs(sin(t*6))})}
 if(s===2){add(roost(t,s));const w=t>10.62;sheep(w?{eye:'wide',mouth:'open',y:.45*abs(sin((t-10.62)*7))*exp(-(t-10.62)*1.2),look:[-.6,-1],tilt:.08*sin(t*30)}:{ly:1,zz:1})}
 if(s===3){const e=t-13.72;if(e<0){const w=t>13.15;add({who:'muhtar',x:BX+.38,y:1.46,z:-.50,s:1.05,rot:PI/2,eye:w?'wide':'shut',mouth:w?'o':'flat',look:[0,0],hx:0,tilt:w?.04*sin(t*50):.02*sin(t*3)})}
  else{const u=st(t,13.72,13.98),y=JP(t),k=t>14.62;add({who:'muhtar',x:BX+mix(.38,-.55,u),y:mix(1.46,0.10,u)*(1-0)+y,z:mix(-.50,-.25,u),s:1.05,rot:PI/2*(1-u),eye:'wide',mouth:'yell',look:[0,.4],tilt:k?0:.10*sin(t*20),L:k?[-.42,-1.0+.16*sin(t*24)]:[-.50,-1.85],R:k?[.42,-1.0-.16*sin(t*24)]:[.50,-1.85],feet:k?[[-.16+.10*sin(t*21),-.05],[.16-.10*sin(t*23),-.05]]:[[-.26,-.10],[.26,-.10]]})}}
 if(s===4){add(roost(t,s));const r=rizaA(t,s);if(r)add(r);sheep({eye:'wide',mouth:t>18.3?'open':'',look:[t<18?.8:sin(t*4)>0?.8:-.8,-1],tilt:t>19.5?.08*sin(t*30):0})}
 if(s===5){add(roost(t,s));add(rizaA(t,s));const h=t>25.88,see=t>25.15;add({who:'muhtar',x:mix(MX,MX,0),z:.62,s:1.08,y:h?-.04*win(t,25.88,25.95,26.0,26.2):0,kar:h?1:0,eye:h?'half':see?'wide':'angry',mouth:h?'flat':see?'o':'yell',red:h?0:see?.2:.7,look:h?[0,.1]:see?[0,-1]:[.1,-.8],tilt:h?0:.05*sin(t*20),L:h?[-.31,-.8]:see?[-.46,-1.75]:[-.36,-1.0],R:h?[.31,-.8]:see?[.46,-1.75]:[.46,-1.92+.10*sin(t*17)]});sheep({eye:'wide',mouth:'open',look:[-.8,-.4],tilt:.06*sin(t*30)})}
 if(s===6){add(roost(t,s));add(rizaA(t,s));add({who:'muhtar',x:MX,z:.62,s:1.08,kar:1,eye:'half',mouth:'sad',look:[.2,-1],tilt:.05*sin(t*3)});sheep({eye:'wide',look:[-.6,-1]})}
 if(s===7){if(t>31.4){const u=st(t,31.4,32.7),e=t-32.80;let x=mix(4.6,2.45,u),y=3.42;if(e>0){x=2.35+3.6*e;y=3.42+2.6*e-5.5*e*e}add({draw:gur,x:HX+x,y,z:2.75,s:.72,ph:e>0?undefined:t*6,sq:win(t,32.62,32.75,32.80,33.0),eye:e>0?'swirl':'angry',mouth:e>0?'sad':'yell',look:[-.8,0],rot:e>0?-e*5:0,arms:e>0?[[-.7,-.5],[.7,-.5]]:undefined})}}
 if(s===8){const c=t>35.3;for(const [x,q,d] of [[-1.15,0,0],[1.2,1,.35]]){const hit=abs(sin((t+d)*8));add({draw:gur,x:DX+x*(1+.12*st(t,36,36.5)),y:-2.0+(c?0:.35*hit),z:-2.35+(c?.5:0),s:.92,c:q?'#ff8a3a':'#ffd21e',c2:q?'#ffc08a':'#ffe878',eye:c?'wide':'angry',mouth:c?'flat':'yell',look:c?[-x*.3,-1]:[0,-.6],arms:c?[[-.62,.10],[.62,.10]]:[[-.55,-.72+.2*hit],[.55,-.72+.2*hit]]})}}
 if(s===9){const op=st(t,39.3,39.95),sl=40.68;add({draw:roo,fx:-1,x:KX+2.25,z:-.35,s:1.35,bk:op,nk:.55*op,ear:st(t,40.2,40.68),es:1.6,wg:t>41.0?.75+.1*sin(t*14):0,eye:t<39.2?'dot':t<40.8?'shut':'happy',look:[.7,.1],bob:-.03*abs(sin(t*6)),tilt:t<39.2?.06*sin(t*4):0});
  const e=t-sl;let x=-1.75,z=.9,o={eye:'angry',mouth:t>38.6?'yell':'smile',look:[.9,-.2],bob:-.06*abs(sin(t*9))};if(t>39.55&&e<0){const u=st(t,39.55,40.68);x=mix(-1.75,-.05,u);z=mix(.9,-.95,u);o={ph:t*7,eye:'angry',mouth:'yell',look:[.6,-.2],arms:[[-.7,-.6],[.7,-.6]]}}if(e>=0){const u=st(e,.18,.6);x=mix(-.05,-1.5,u);z=mix(-.95,.8,u);o={sq:1-st(e,.10,.35),eye:'swirl',mouth:'sad',stars:1,arms:[[-.66,.15],[.66,.15]],y:e>.18&&e<.6?.9*sin((e-.18)/.42*PI):0}}add(Object.assign({draw:gur,x:KX+x,z,s:1.25},o))}
 if(s===10){const w=st(t,42.45,42.95),gone=1-st(t,43.7,43.98),nu=t<44.08?0:1-exp(-(t-44.08)*7)*cos((t-44.08)*14);add({draw:(g,o)=>{const L=t>42.3&&t<44.1;hucre(g,-.88,{t,eye:L?'wide':'happy',lk:1});hucre(g,.88,{t,eye:L?'wide':'happy',lk:-1});if(nu<=0)hucre(g,0,{t,w,s:gone,eye:t>42.2?'wide':'happy',d:1});else hucre(g,0,{t,s:nu,eye:'happy',arms:[.50,-1.0]})},x:GX,y:.98,z:.10,s:1.18});
  add({draw:(g)=>hucre(g,0,{t:0,w:1,s:.95,d:-1}),x:GX+5.75,y:.98,z:.10,s:1.18});add({who:'muhtar',x:GX+8.05,z:.35,s:1.12,eye:t>46.0?'wet':'dot',mouth:t>45.9?'sad':'flat',look:[-.8,.3],tilt:-.05+.03*sin(t*3),L:[-.55,-1.50],Lf:1,handL:(g,h)=>{g.save();g.translate(2*h[0],0);g.scale(-1,1);can(.45+.05*sin(t*5))(g,h);g.restore()}})}
 if(s===11){const p=st(t,47.75,48.2)*.35+.65*st(t,49.85,50.1),ide=t>47.72;add({who:'muhtar',x:-.55,z:2.5,s:1.12,eye:!ide?'half':t<48.9?'happy':t<49.85?'dot':'happy',mouth:!ide?'flat':t>50.1?'grin':'smile',pil:ide?max(.02,p):0,look:ide?[0,0]:[-.3,-.8],bob:t>50.1?-.05*abs(sin(t*10)):0,tilt:!ide?.08:.03*sin(t*6),L:!ide?[-.31,-.85]:p>.95?[-.46,-1.1]:[-mix(.92,.60,p)+.0,-1.78],R:!ide?[.12,-1.62]:p>.95?[.40,-1.72]:[mix(.92,.60,p),-1.78]});sheep({x:1.35,z:2.2,fx:-1,eye:'wide',look:[.5,-.3]})}
 if(s===12){const u=sat((t-50.92)/.98),k=u*.95,y=mix(.35,3.9,k),z=1.75-(y)*.52+.12;add({who:'muhtar',x:-5.32,y,z,s:1.08,pil:1,eye:'happy',mouth:'grin',look:[.2,-.8],tilt:.08*sin(t*18),L:[-.30,-1.75+.22*sin(t*18)],R:[.30,-1.75-.22*sin(t*18)],feet:[[-.15,-.12+.12*sin(t*18)],[.15,-.12-.12*sin(t*18)]]});add(Object.assign(roost(t,s),{x:-2.6,fx:-1,eye:'wide',look:[.8,.6]}))}
 if(s===13){const y=env(t,[[52.6,55.3]]),f=.5+.5*sin(t*15);add(Object.assign(roost(t,s),{x:-5.05,s:1.15}));add(Object.assign(rizaA(t,s),{x:-1.15,s:1.2}));add({who:'muhtar',x:-3.12,y:RY,z:HZ-.02,s:1.12,pil:1,eye:y>.4?'shut':'happy',mouth:y>.3?'yell':'grin',red:.35*y,tilt:-.16*y*sin(t*3),bob:-.05*abs(sin(t*12)),look:[0,-.5],L:[-.50,mix(-1.35,-1.75,f),-1],R:[.50,mix(-1.35,-1.75,f),1]});sheep({x:-3.0,z:2.6,eye:'wide',mouth:'open',look:[0,-1],tilt:.08*sin(t*28)})}
 return A}
// ---- camera
const HEY=RY+1.45*HS;
const KK=[
[[0,HAX+1.0,HEY+.05,.35,HAX+.72,HEY+.0,-2,44],[.8,HAX+.9,HEY-.15,1.55,HAX+.62,HEY-.05,-2,45],[1.45,HAX+.35,HEY+.10,1.0,HAX+.50,HEY+.12,-2,43],[2.2,HAX+.1,HEY+.05,1.35,HAX+.45,HEY+.08,-2,44],[2.9,HAX+.3,HEY-.3,2.7,HAX+.05,HEY-.45,-2,46],[4.6,HAX+.7,HEY+.2,3.9,HAX+.05,HEY-.35,-2,47]],
[[4.5,9,13,25,0,4.5,-8,50],[5.6,4,8.2,19,.2,3.4,-4,50],[6.7,.6,2.6,9.0,.2,1.25,1.5,48],[7.3,-1.2,2.6,8.6,-1.2,2.0,0,48],[7.7,-3.2,4.0,7.8,-3.9,3.5,-1,48]],
[[7.62,-3.2,4.0,7.8,-3.9,3.5,-1,48],[8.7,-2.9,5.0,6.2,-3.5,4.6,-1.4,47],[9.9,-2.2,5.9,4.4,-2.6,5.5,-2,46],[10.5,-2.0,5.9,2.6,-2.3,5.9,-2,45],[10.95,-1.6,5.5,5.4,-2.2,5.7,-2,48],[11.7,-.2,4.4,11.4,-1.2,3.6,-1,50],[12.8,.6,4.0,13.0,-1.0,3.3,-1,50]],
[[12.7,BX-1.3,2.9,3.2,BX-1.0,1.65,-1,46],[13.5,BX-1.1,3.1,3.6,BX-.9,1.75,-1,48],[14.0,BX-.5,1.9,6.2,BX-.5,2.3,-.5,50],[14.65,BX-.3,2.0,5.8,BX-.5,3.1,-.4,50],[15.9,BX+.3,2.5,4.6,BX-.5,3.5,-.4,48]],
[[15.8,-4.6,6.7,1.9,1.2,5.0,-2.2,50],[16.6,-3.4,6.4,3.2,2.0,5.0,-2.2,48],[17.5,1.3,5.6,4.0,2.4,5.6,-2,46],[18.4,1.5,6.0,2.3,2.0,5.95,-2,46],[19.1,1.2,5.9,2.4,2.0,5.9,-2,46],[19.65,.3,5.4,13.6,.0,4.9,-2,50],[20.6,-.4,5.6,12.6,-.05,5.2,-2,50],[21.2,-2.2,6.2,3.8,-2.0,6.1,-2,47],[22.3,-1.6,5.6,6.4,-1.5,5.4,-2,48]],
[[22.2,-4.3,1.9,3.2,-4.2,1.78,-.2,46],[23.1,-4.0,1.8,4.2,-4.05,1.85,-.2,48],[23.8,-2.6,2.2,7.8,-2.6,3.0,0,50],[24.8,-1.7,2.6,8.6,-2.2,3.2,0,50],[25.6,-1.9,2.3,7.6,-2.3,2.5,0,50],[26.1,-2.2,2.1,5.4,-2.3,1.75,.5,48],[26.7,-2.2,2.0,4.6,-2.3,1.85,.5,46]],
[[26.65,-.4,3.8,13.8,-.1,3.7,-1,50],[27.6,-.4,4.9,12.6,-.1,4.8,-2,50],[28.4,-2.0,6.1,3.4,-2.2,6.1,-2,46],[29.1,HAX+.20,RY+1.34*HS,-.4,HAX+.20,RY+1.335*HS,-2,42],[29.55,HAX+.22,RY+1.335*HS,-1.55,HAX+.22,RY+1.335*HS,-2,38]],
[[29.5,HX+.4,4.0,3.6,HX+1.0,3.8,1.9,44],[30.2,HX-2.2,4.8,14.6,HX-.95,4.0,0,50],[31.55,HX-1.6,4.4,14.2,HX-.95,3.9,0,50],[32.4,HX+2.0,4.0,10.0,HX+1.30,3.7,1,48],[33.2,HX+1.9,3.9,9.0,HX+1.35,3.65,1,47],[33.95,HX+.2,3.8,5.2,HX-.1,3.75,1.9,44]],
[[33.85,DX,0,5.8,DX,0,-4,50],[34.7,DX+.5,.2,4.6,DX,0,-4,54],[35.6,DX-.4,.1,4.0,DX,-.05,-4,56],[37.1,DX+.1,-.1,3.2,DX,-.2,-4,57]],
[[37.0,KX+.62,2.3,3.6,KX+.55,2.0,-1.6,46],[37.8,KX+.5,2.4,6.4,KX+.7,2.0,-1.2,48],[38.8,KX+.3,2.8,11.4,KX+.45,2.35,-1,50],[39.9,KX+.7,2.6,10.6,KX+.55,2.2,-1,50],[40.7,KX+.1,2.4,10.2,KX+.4,2.0,-1,50],[41.7,KX-.1,2.6,11.2,KX+.4,2.1,-1,50]],
[[41.65,GX-.4,2.3,5.6,GX,1.0,0,46],[42.5,GX+.2,2.3,7.2,GX,.95,0,48],[43.6,GX-.2,2.2,6.6,GX,.92,0,47],[44.6,GX+.1,2.3,7.2,GX,.95,0,48],[45.1,GX+.5,2.4,8.0,GX+.4,1.0,0,48],[45.7,GX+6.6,2.4,9.4,GX+7.05,1.25,0,49],[46.8,GX+6.8,2.2,8.4,GX+7.05,1.25,0,48]],
[[46.7,-.2,2.0,10.0,-.35,1.7,2.4,47],[47.6,-.5,2.2,9.2,-.5,1.75,2.4,47],[48.9,-.8,2.2,8.8,-.55,1.75,2.4,47],[50.1,-.4,2.2,7.6,-.55,1.85,2.4,46],[51,-.9,2.4,8.6,-.6,1.85,2.4,48]],
[[50.92,-4.2,2.6,8.4,-4.7,2.2,0,49],[51.95,-3.8,5.2,7.8,-4.3,4.9,-1,49]],
[[51.88,-3.1,6.6,6.0,-3.1,6.1,-2,50],[52.8,-3.0,6.2,8.0,-3.1,5.9,-2,50],[53.7,-2.9,5.6,9.6,-3.05,5.0,-1.8,50],[55.2,-1.9,5.4,14.0,-2.3,4.1,-1.5,51]]];
//CAMAT
const SHK=[[1.35,.05,1.1],[10.56,.09,1.6],[14.62,.16,.5],[17.42,.05,.2],[18.34,.06,.7],[19.5,.05,.9],[20.6,.08,1.3],[22.25,.03,1.2],[25.86,.18,.6],[32.74,.12,.4],[35.28,.10,.35],[40.68,.18,.5],[50.1,.04,.2],[52.62,.06,2.2]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);{camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1)}for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d&&seg(a)===seg(t)){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69)}}camera.near=.08;camera.far=900;camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- light
const DAWN=[0x1c3f9c,0x6a86dc,0xffb48c,0xffd8ac,3.2,0xb8caff,0x8a90c0,1.25,0xd8b8c8,45,300,[.50,.48,.62],0xfff0ea];
const HEDL=[0x2a1258,0x5a2a8a,0xc0508a,0xfff0dc,2.9,0xffe0f0,0x8a4a80,1.4,0x7a3a80,40,120,[.45,.65,.75],0xffffff];
const TUNL=[0x5a1030,0x8a2040,0xc04060,0xffe8d0,1.7,0xffd8d8,0xc04868,1.7,0xa03050,30,90,[.25,.55,.9],0xfff4ee];
const DORL=[0x4a1030,0x9a3a5a,0xf08aa0,0xfff0d8,2.5,0xffe8ec,0xb85a70,1.45,0xd88aa0,40,120,[-.40,.70,.75],0xffffff];
const GARL=[0x1a3a8a,0x3a6ac8,0x9ac8ff,0xfff2d8,2.7,0xe0ecff,0x4a7a9a,1.5,0x6a90d0,40,120,[-.40,.75,.65],0xffffff];
const ROML=[0x1a3a8a,0x3a6ac8,0xffb890,0xffd8a8,1.7,0xffe4cc,0x7a5a48,1.35,0x6a5a60,40,120,[.30,.60,.85],0xfff2e4];
const PLA=new THREE.PointLight(0xffb060,0,26,1.5),PLB=new THREE.PointLight(0xffc880,0,20,1.6);scene.add(PLA,PLB);
function light(t,c){const s=seg(t),L=s===3?ROML:s===7?HEDL:s===8?TUNL:s===9?DORL:s===10?GARL:DAWN,vv=VILS(s),fx=V(c[3],0,c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(vv?V(-.55,.10,-.8).normalize():d);skyU.sc.value.set(vv?0xffd090:0x000000);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(34,max(6,dist*1.3)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=260;sc.updateProjectionMatrix();if(vv)fx.y=2.5;if(s===3||s===8){sun.position.set(c[0]+1.5,s===3?4.3:1.4,s===3?5.5:4.5);sun.target.position.set(c[3],s===3?1.6:-.4,c[5]);sc.left=-7;sc.right=7;sc.top=7;sc.bottom=-7;sc.near=.2;sc.updateProjectionMatrix()}else{sun.position.copy(fx).addScaledVector(d,s===9||s===10?26:110);sun.target.position.copy(fx)}
 clouds.forEach(m=>{m.visible=vv;m.material.color.set(0xffd8d0)});sky.position.copy(camera.position);sky.visible=true;scene.background=null;
 ENVM.forEach(m=>{if(!m.userData.k)m.userData.k=m.envMapIntensity;m.envMap=envRT;m.envMapIntensity=m.userData.k*.9});
 PLA.intensity=PLB.intensity=0;if(s===3){PLA.color.set(0xffb060);PLA.position.set(BX+1.75,3.3,-.3);PLA.intensity=14;PLB.color.set(0xff7a2a);PLB.position.set(BX+3.9,1.0,-.6);PLB.intensity=10+3*sin(t*17)}else if(vv){PLA.color.set(0xffa850);PLA.position.set(-4.2,1.8,1.2);PLA.intensity=5;PLB.position.set(4.2,1.8,1.2);PLB.color.set(0xffa850);PLB.intensity=5}else if(s===8){PLA.color.set(0xffd0a0);PLA.position.set(DX,0,-1);PLA.intensity=8}
 return C(L[12])}
// ---- particles
const burst=(T,p,n,c,v,s,g=9,l=1)=>{for(let i=0;i<n;i++){const a=rng(i*3+T)*6.283,r=rng(i*5+T)*v;emit(T,p,[cos(a)*r,v*(.6+rng(i*7+T)),sin(a)*r*.8],l,s*(.5+rng(i*9)),c,g)}};
const puff=(T,p,n,v,s,c=0xffffff,l=.8,a=.7)=>{for(let i=0;i<n;i++){const q=rng(i*3+T)*6.283,e=rng(i*5+T);smoke(T+.02*rng(i),p,[cos(q)*v*(.5+e),v*(.3+rng(i*7+T)),sin(q)*v*.6*(.5+e)],l*(.7+.6*e),s,c,a,1.6,1.8)}};

for(const [x,y,z] of [[-4.7,5.9,-2.85],[4.7,5.9,-2.85],[1.9,4.6,-13],[-4.9,4.6,-13.5],[-10.0,4.6,-9.4]])for(let i=0;i<72;i++){const T=-1.6+i*.42;for(const o of [0,28])smoke(T+o+rng(i+x)*.1,[x,y,z],[.35+.2*rng(i),.75,.05],2.4,.34,0xf4eef6,.5,1.0,.35)}
const SNO=0xf6f9ff;
puff(.10,[HAX+.2,RY,HZ+.3],8,1.2,.2,SNO,.6);
for(let i=0;i<3;i++){const p=HOPS[i+1];puff(8.57+i*.55,[p[0],p[1],p[2]+.2],9,1.3,.22,SNO,.6);puff(8.15+i*.55,[HOPS[i][0],HOPS[i][1],HOPS[i][2]+.2],6,1.0,.18,SNO,.5)}
for(let i=0;i<30;i++){const T=10.6+i*.065;emit(T,[HAX-1+rng(i)*3.4,RY-.2-rng(i*3)*1.2,-1.2+rng(i*5)*.9],[(rng(i*7)-.5)*3,1.5+rng(i*9)*2,1+rng(i)*1.5],.9,.07,SNO,7)}
puff(13.74,[BX,1.3,-.6],12,2.2,.3,0xffffff,.6,.6);burst(13.74,[BX-1.6,1.3,-.6],18,0xffffff,2.6,.07,4,1.2);
puff(14.63,[BX-.55,4.55,.1],16,2.6,.32,0xe8d8c0,.8);burst(14.63,[BX-.55,4.5,-.9],26,0xc89a60,3.0,.07,9,.95);for(let i=0;i<18;i++)smoke(14.7+i*.06,[BX-.55+(rng(i)-.5)*1.2,4.55,.1],[(rng(i*3)-.5)*.4,-.9,.1],.9,.2,0xf0e0c8,.5,1,.6);
puff(17.12,[RAX,RY-.1,HZ],10,1.8,.26,SNO,.6);puff(17.42,[RAX,RY,HZ+.3],12,1.8,.26,SNO,.6);
for(let i=0;i<26;i++){const T=18.35+i*.13;emit(T,[RAX-1.6+rng(i)*3,RY-.2-rng(i*3)*1.2,-1.2+rng(i*5)],[(rng(i*7)-.5)*3,1.5+rng(i*9)*2,1+rng(i)*1.5],.9,.07,SNO,7);emit(T,[HAX-1.6+rng(i+9)*3,RY-.2-rng(i*3+9)*1.2,-1.2+rng(i*5+9)],[(rng(i*7)-.5)*3,1.5+rng(i*9)*2,1+rng(i)*1.5],.9,.07,SNO,7)}
for(let i=0;i<22;i++){emit(22.35+i*.05,[-5.1+rng(i)*1.8,2.7,.36],[(rng(i*3)-.5)*.6,-.2,.3],.8,.05,SNO,7);smoke(23.5+i*.075,[-5.4+rng(i*7)*4.5,2.85,.4],[(rng(i)-.5)*.6,-.4,.5],.8,.22,SNO,.6,1.2,1)}
for(let i=0;i<46;i++){const x=-5.4+rng(i*3)*4.6;smoke(25.5+rng(i)*.45,[x,mix(2.9,.5,rng(i*5)),.6],[(rng(i*7)-.5)*2.4,1.2*rng(i*9),1.6],1.0,.5,SNO,.85,1.6,1.5)}burst(25.88,[MX,1.6,.9],60,SNO,4.6,.12,9,1.1);puff(25.88,[MX,.8,1.1],26,3.6,.5,SNO,1.0,.8);
puff(32.76,[HX+2.1,3.8,2.5],14,2.6,.30,0xffd0dc,.6);burst(32.76,[HX+2.1,3.8,2.6],22,0xffd21e,3.6,.085,7,.8);
puff(35.28,[DX-1.2,0,-3.1],10,1.8,.3,0xffc0cc,.6);puff(35.28,[DX+1.2,0,-3.1],10,1.8,.3,0xffc0cc,.6);
puff(40.69,[KX-.05,1.6,-1.0],22,3.6,.4,0xffe0e6,.8);burst(40.69,[KX-.05,2.3,-1.05],20,0xffd21e,4.6,.075,8,.9);
puff(43.0,[GX+.8,1.2,.5],8,1.0,.2,0xc8b8b0,.6);puff(44.1,[GX,1.1,.5],10,1.4,.22,0xffe8c0,.6);for(let i=0;i<26;i++){const a=i*.7;emit(44.45,[GX,2.1,.4],[cos(a)*2.4*rng(i*3),1.2+2*rng(i*5),sin(a)*1.2],.9,.06,[0xffe04a,0xff8ab0,0x8af0a0][i%3],5)}
for(let i=0;i<90;i++){const T=45.0+i*.02;emit(T,[GX+6.74+(rng(i)-.5)*.1,1.56,.40],[-.5+(rng(i*3)-.5)*.3,-.2,0],.32,.035,0x8ad8ff,9)}
puff(47.75,[-.55,2.3,2.7],14,2.0,.26,0xffffff,.6);puff(50.1,[-.55,2.3,2.8],12,1.8,.2,0xffffff,.5);
for(let i=0;i<40;i++){const T=52.2+i*.07;emit(T,[-5.4+rng(i)*4.6,RY-.1,-2+rng(i*5)*.4],[(rng(i*7)-.5)*3,1.8+rng(i*9)*2,1+rng(i)*1.5],1.0,.07,SNO,7)}
for(let i=0;i<70;i++){const a=rng(i)*6.283;emit(52.7+rng(i*11)*1.2,[-3.1+(rng(i*3)-.5)*6,7.6+rng(i*5),-2.4],[cos(a)*2*rng(i*5),1+2*rng(i*7),sin(a)*1.6*rng(i*9)],2.4,.07,[0xffd84a,0xff4a6a,0x4ab0f0,0x8ae06a][i%4],2.4,0,.8)}
// sparkle stars
const STT=cv(128,128,(g)=>{g.translate(64,64);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?9:60,a=i*PI/4;g.lineTo(cos(a)*r,sin(a)*r)}g.closePath();g.fill()});const STARS=Array.from({length:8},()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:STT,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));m.renderOrder=9;scene.add(m);return m});let sti=0;const star=(x,y,z,s,k,t)=>{if(sti>=8||k<=0)return;const m=STARS[sti++];m.visible=true;m.position.set(x,y,z);m.quaternion.copy(camera.quaternion);m.rotateZ(t*1.4);m.scale.setScalar(s*k)};
// ---- frame
const slots=[];for(let i=0;i<4;i++)slots.push(new Bill(900));const big=new Bill(1280);const CAP=__CAP__;
const waves=(t,L,x,y,z,dx,c,s=1)=>{for(const [a,b] of L){for(let k=0;k<14;k++){const T=a+.05+k*.26;if(T>b-.1)break;const e=t-T;if(e<0||e>.8)continue;rng3(x+dx*(.55+e*4.2)*s,y+e*1.3*s,z+.1,(.18+e*1.35)*s,dx*1.05,dx*.30,.9*(1-e/.8),c)}}};
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c);smokes(t);parts(t);FM.visible=false;sti=0;STARS.forEach(m=>m.visible=false);rgi=0;RNGS.forEach(m=>m.visible=false);
 const vv=VILS(s);VIL.visible=vv;HEAD.visible=s===7;TUN.visible=s===8;DOR.visible=s===9;GAR.visible=s===10;ROOM.visible=s===3;
 FLK.b();if(vv){for(let i=0;i<240;i++){const R=11,f=(a,v)=>((a+v)%R+R)%R-R/2;const X=c[0]*.75+c[3]*.25,Z=c[2]*.6+c[5]*.4,Y=c[1];const x=X+f(rng(i*3)*R-X,.35*sin(t*.7+i)+t*.25),y=Y+f(rng(i*5)*R-Y,-t*(.75+.5*rng(i))),z=Z+f(rng(i*7)*R-Z,.2*t);if(hypot(x-c[0],y-c[1],z-c[2])<1.3)continue;const q=.018+.022*rng(i*9);FLK.add(x,y,z,q,q,q)}}FLK.e();
 if(vv){LGT.forEach(([m,i])=>{const b=.55+.7*max(0,sin(t*5-i*PI/2));m.color.set([0xff4a4a,0xffd84a,0x5ad86a,0x5ab8ff][i]).multiplyScalar(b)});
  const loud=max(env(t,HC),env(t,RC));const sA=HA.userData.slab,d=slD(t);sA.visible=t<25.96;const fall=max(0,d-2.5);sA.position.set(0,3.78-sin(RA)*min(d,3.4)-fall*1.05+.02*loud*sin(t*60)*(s===4||s===5?1:0),1.31+cos(RA)*min(d,2.9));sA.rotation.x=.28*sat(fall);
  for(const G of [HA,HB])G.userData.w.forEach((w,i)=>{const k=(s===5&&t<23.7?1:s===4||s===2||s===13?.4:0)*loud;w.rotation.z=.035*k*sin(t*74);w.position.x=(G===HA?-1.05:1.05)+.035*k*sin(t*91)});
  winL.emissiveIntensity=s<2||(s===2&&t<10.8)?.55:.95;PILE.visible=t>25.88&&s<7;PILE.position.set(MX,-.05,.75);PILE.scale.setScalar(mix(.6,1.12,st(t,25.88,25.98)));}
 if(s===0&&t<2.5)waves(t,[[.0,1.0],[1.3,2.5]],HAX+.45,RY+1.75,HZ,1,0xffe04a,.8);
 if(s===2)waves(t,HC,HAX+.45,RY+1.75,HZ,1,0xffe04a,1.25);if(s===4||s===5||s===6){waves(t,HC,HAX+.45,RY+1.75,HZ,1,0xffe04a,.62+.1*(s===4));waves(t,RC,RAX-.45,RY+1.75,HZ,-1,0xe08aff,.62)}
 if(s===5&&t>22.3&&t<23.6)for(let k=0;k<5;k++){const e=(t-22.3-k*.24);if(e>0&&e<.6)rng3(-4.2,1.75,.12,.35+e*1.6,0,0,.65*(1-e/.6),0xffffff)}
 if(s===13)for(let k=0;k<9;k++){const e=t-52.2-k*.36;if(e>0&&e<1.1)rng3(-3.12,RY+1.7,HZ-1.0,1.5+e*5,0,0,.55*(1-e/1.1),k%2?0xe08aff:0xffe04a)}
 if(s===3){const u=sat((t-13.72)/1.0);QUI.position.set(.62+1.5*Math.pow(u,.5),1.30+.04*sin(t*3)*(1-sat(u*9))+4*1.5*u*(1-u)*(t>13.72)-.78*u*0,-.80+1.6*u);QUI.rotation.set(.0+1.2*u*(1-u)*4,.2*u,.10*sin(t*60)*(t>13.1&&t<13.72)*.3-.5*u*(1-u)*4);if(u>=1){QUI.position.set(2.12,1.15,.8);QUI.rotation.set(-1.25,.2,0)}else if(u>.0)QUI.position.y=mix(1.30,1.15,u)+4*.9*u*(1-u);LMP.rotation.z=t>14.62?.5*exp(-(t-14.62)*.9)*sin((t-14.62)*7):0;LMP.rotation.x=0;if(t<13.7)for(let k=0;k<6;k++){const e=t-12.75-k*.17;if(e>0&&e<.6)rng3(BX+.6,2.9,-2.6+e*2,.4+e*2.2,0,0,.7*(1-e/.6),0xffe04a)}}
 if(s===7){const o=EARO(t)+.02*sin(t*50)*(t>31.8);JAW.rotation.z=1.0*o;UPB.rotation.z=.10-.30*o;const cl=st(t,31.9,32.72);CUB_.forEach(([q,k])=>{q.position.y=k*mix(.98,.36,cl);q.scale.set(1+.10*cl,mix(.62,1.02,cl),1)});HEAD.userData.dr.position.x=-1.22+(t<32.6?.03*sin(t*70)*st(t,30.6,31.4):0);for(let k=0;k<12;k++){const e=t-30.9-k*.24;if(e<0||e>.95)continue;rng3(HX-3.0-e*2.6,3.85-e*.2,.5,.35+e*1.6,1.05,0,.85*(1-e/.95),0xffe04a)}}
 if(s===8){const k=t<35.28?.11:.03;DRM.scale.z=.14+k*sin(t*44);CURT.position.set(0,t<34.45?5.2:t<35.28?mix(5.2,0,Math.pow((t-34.45)/.83,2)):.22*exp(-(t-35.28)*6)*abs(sin((t-35.28)*14)),-3.45);for(let i=0;i<4;i++){const e=(t*1.6+i/4)%1;rng3(DX,-.2,-3.55+e*1.2,.3+e*1.7,0,0,(t<35.3?.6:.22)*(1-e),0xffe04a)}}
 if(s===9){HJ.rotation.z=.75*st(t,39.3,39.95);const th=t<40.3?.80+.02*sin(t*3):t<40.68?.80*(1-Math.pow((t-40.3)/.38,2)):.05*exp(-(t-40.68)*7)*abs(sin((t-40.68)*22));LEAF_.rotation.y=th;const on=t>40.68;SGA.visible=!on;SGK.visible=on;if(on)SGK.rotation.z=.12*exp(-(t-40.68)*3)*sin((t-40.68)*20)}
 if(s===10&&t<43){for(let k=0;k<4;k++){const e=t-42.1-k*.14;if(e>0&&e<.7)rng3(GX+2.2-e*4,2.2,.3,.4+e*.8,1.0,0,.8*(1-e/.7),0xffd21e)}}
 if(s===10&&t>44.4)star(GX+.55,2.75,.5,.5,win(t,44.45,44.6,44.9,45.2),t);if(s===11)star(.25,3.15,2.6,.55,win(t,47.7,47.85,48.3,48.6),t);if(s===0)star(HAX+.05,HEY-.02,-1.6,.34,win(t,1.58,1.66,1.8,1.98),t);
 const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.28)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).filter(a=>a!==7.62).map(a=>[a,.24]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,NIGHT(seg(a-.01)));pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),NIGHT(seg(t)));if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
