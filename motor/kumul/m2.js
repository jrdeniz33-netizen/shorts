const DUR=54.5;
__POST__
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
// 0 singing dune by day 1 evening tea 2 sleep, rumble 3 run up, avalanche 4 ten km 5 magnifier 6 grains 7 grandstand 8 speaker 9 choir 10 lullaby
const CUT=[0,4.85,7.0,10.95,19.7,24.6,27.1,35.0,38.3,41.9,46.75];const seg=t=>{let i=0;while(i<CUT.length-1&&t>=CUT[i+1])i++;return i};
const NIGHT=s=>s===1||s===2||s===10;const TERS=s=>s<6||s===8||s===10;
const BT=.52,BT0=33.04; // beat of the grains
const sing=t=>.5+.5*sin(t*7.2)*(.6+.4*sin(t*2.3));
// ---- cast
function handW(p,h){const a=atan2(camera.position.x-p.x,camera.position.z-p.z),s=p.s||1;return V(p.x+h[0]*s*cos(a)+.12*sin(a),p.y-h[1]*s,p.z-h[0]*s*sin(a)+.12*cos(a))}
const RUN0=12.3,RUN1=13.85,SL1=17.1;
const hz=t=>t<RUN0?5.6:t<RUN1?mix(5.6,-6.5,(t-RUN0)/(RUN1-RUN0)):mix(-6.5,6.6,Math.pow(sat((t-14.0)/(SL1-14.0)),1.35));
const cz=t=>t<17.25?mix(12,-19,sat((t-12.4)/3.6)):mix(-19,5.2,Math.pow(sat((t-17.25)/1.5),1.3));
const MATX=4.7,MATZ=14.9;
function actors(t){const A=[],s=seg(t),talk=.5+.5*sin(t*19);const add=o=>{A.push(Object.assign({t,s:1,y:0},o));return A.at(-1)};const G=hgt;
 if(s===0){const b=.24*max(0,sin(t*9));add({who:'hilmi',x:2.0,y:G(2.0,13.6)+b,z:13.6,eye:'wide',mouth:'yell',look:[-.3,-.6],L:[-.40,-1.86],R:[.40,-1.86],tilt:.08*sin(t*14),feet:b>.06?[[-.17,-.06],[.17,-.10]]:undefined,capx:.12*sin(t*22),sweat:1});add({draw:camel,s:1.25,fx:-1,x:-2.4,y:G(-2.4,12.4)+.16*max(0,sin(t*9+2)),z:12.4,eye:'wide',mouth:'open',talk,tilt:.10*sin(t*13)})}
 if(s===1){add({who:'hilmi',x:2.5,y:G(2.5,12.9),z:12.9,eye:t<6.0?'dot':'happy',mouth:'smile',look:[-.3,.2],tilt:.05*sin(t*2),L:[-.42,-1.12],R:[.34,-1.40+.10*sin(t*2.2)],hand:(g,h)=>{pth(g,q=>{q.moveTo(h[0]-.09,h[1]-.20);q.lineTo(h[0]+.11,h[1]-.20);q.lineTo(h[0]+.08,h[1]+.03);q.lineTo(h[0]-.06,h[1]+.03)},'#f6f3ea',.028);for(const k of [0,1])cur(g,[h[0]-.02+k*.07,h[1]-.26],[h[0]+.03+k*.07+.03*sin(t*5+k),h[1]-.33],[h[0]-.02+k*.07,h[1]-.42],'rgba(255,255,255,.6)',.022)}});add({draw:camel,lie:1,s:1.25,x:-2.4,y:G(-2.4,12.2),z:12.2,eye:'dot',mouth:'flat',tilt:.04*sin(t*2)})}
 if(s===2||s===10){const up=s===2?t>9.5:t<49.7,m=G(MATX-1.2,MATZ)+.14;
  if(!up){const wk=s===2&&t>8.75;add({who:'hilmi',x:MATX,y:m+.31,z:MATZ,rot:PI/2,eye:wk?(t>9.1?'wide':'half'):'shut',mouth:wk?'flat':s===10?'smile':'o',look:wk?[.2,-.6]:[0,0],tilt:s===2?.02*sin(t*2.4):.05*sin(t*2.2),L:[-.24,-1.0],R:[.24,-1.0],capx:.05*sin(t*2)})}
  else{const e=s===2?t-9.5:9,j=.35*exp(-e*5)*abs(sin(e*9)),an=s===10&&t<48.9;add({who:'hilmi',x:MATX-.95,y:m-.74+j,z:MATZ,eye:s===2?'wide':an?'angry':'half',mouth:s===2?(t<10.2?'o':'yell'):an?'sad':t>49.2?'smile':'flat',red:an?.55*(1-st(t,48.4,48.9)):0,look:s===2?[-.4,-.8]:[-.2,-.6],tilt:s===2?.04*sin(t*30):an?.08*sin(t*6):-.12,sweat:s===2,L:an?[-.40,-1.82]:[-.44,-1.0],R:an?[.40,-1.82]:s===2?[.46,-1.6]:[.40,-1.0]})}
  const cw=s===2?t>9.0:t<49.2;add({draw:camel,lie:1,cap:s===10,s:1.25,x:s===10?-1.5:-2.4,y:G(-2.4,12.2),z:12.2,eye:cw?(s===2?'wide':'dot'):'shut',mouth:s===2&&cw?'open':s===10&&t>51.4?'open':'flat',talk:s===10?.5*sing(t):talk,tilt:cw?.05*sin(t*(s===2?20:3)):.10+.05*sin(t*2),ny:cw?0:.12,nx:0})}
 if(s===3){const z=hz(t),x=2.2,y=G(x,z);if(t<RUN0)add({who:'hilmi',x,y,z,eye:'angry',mouth:sin(t*9)>-.6?'yell':'sad',red:.7,look:[.3,-.5],tilt:-.05+.05*sin(t*9),L:[-.44,-1.0],R:[.52,-1.95+.14*sin(t*13)]});
  else if(t<RUN1)add({who:'hilmi',x,y:y+.02,z,ph:(t-RUN0)*7.5,A:.42,H:.30,lean:.24,eye:'angry',mouth:'yell',red:.6,look:[.9,0],L:[-.42,-1.5],R:[.46,-1.65]});
  else if(t<17.25){const u=st(t,RUN1,14.25);add({who:'hilmi',x,y:y+mix(.05,.40,u),z,rot:mix(0,-1.02,u),eye:'wide',mouth:t<14.3?'o':'yell',look:[-.6,.3],tilt:.12*sin(t*15),sweat:1,L:[-.46,-1.72+.18*sin(t*17)],R:[.46,-1.72+.18*sin(t*15+1)],feet:[[-.20+.10*sin(t*13),-.10],[.20,-.16+.08*sin(t*14)]]})}
  else{const u=st(t,17.25,17.6),bu=t>18.80;add({who:'hilmi',x:bu?1.35:x,y:bu?G(1.3,5.9)-.30+.10*exp(-(t-18.80)*5):y+.40*(1-u),z:bu?5.9:z,rot:mix(-1.02,0,u),eye:bu?'half':t>17.9?'wide':'half',mouth:bu?'flat':t>17.9?'yell':'flat',look:bu?[0,0]:t>17.9?[.9,-.5]:[0,0],tilt:bu?-.10:.10*sin(t*8),L:t>17.9&&!bu?[-.50,-1.85]:[-.34,-.85],R:t>17.9&&!bu?[.50,-1.85]:[.34,-.85]})}
  const c=cz(t),cy=G(-1.0,c),roll=t>17.25&&t<18.80,bu=t>=18.80;if(roll){const u=(t-17.25)/1.5;add({draw:camel,s:1.2,x:-1.0,y:cy+.15+.9*abs(sin(u*PI*3)),z:c,rot:u*4*PI,piv:1.45,eye:'wide',mouth:'open',talk,fl:1})}else if(bu)add({draw:camel,s:1.2,x:-1.0,y:G(-1.0,7.4)-.62+.12*exp(-(t-18.80)*5),z:7.4,eye:'wide',mouth:'flat',tilt:.12});else{const w=t>12.4&&t<16.0;add({draw:camel,s:1.2,x:-1.0,y:cy,z:c,...(w?{ph:(t-12.4)*4.2,bob:-.05*abs(sin(t*13))}:{}),eye:t>16.4?'wide':'dot',mouth:t>16.9?'open':'flat',talk,tilt:t>16&&t<17.25?.15*sin(t*7):0})}}
 if(s===4&&t>20.6){const d=t>22.45,sw=sin(t*8.2),x=KSX+.15,z=KSZ+2.0;add({who:'saziye',x,y:hgt(x,z)+.03+(d?.10*abs(sin(t*8.2)):0),z,mouth:d?'grin':t<21.9?'flat':'o',look:[.5,.2],brow:t>21.4&&!d?-.05:0,tilt:d?.14*sw:.05*sin(t*3),lean:d?.06*sw:0,L:d?[-.52,-1.75-.22*sw]:[-.42,-1.05],R:d?[.52,-1.75+.22*sw]:[.44,mix(-1.0,-1.80,st(t,21.3,21.6))],feet:d?[[-.16,-.09*max(0,sw)],[.16,-.09*max(0,-sw)]]:undefined})}
 if(s===5){const p=add({who:'hilmi',x:1.4,y:G(1.4,15.5),z:15.5,eye:t<25.3?'half':'wide',mouth:t<25.3?'flat':t<26.2?'open':'o',talk,look:[-.25,.55],tilt:-.08+.05*sin(t*3),L:[-.30,-.92],R:[.18,-.84+.02*sin(t*3)],handL:(g,h)=>{el(g,h[0]+.02,h[1]-.06,.20,.10,'#f0a552',.03)},hand:lens});A.h=p;add({draw:camel,s:1.2,x:-1.9,y:G(-1.9,13.4),z:13.4,eye:'wide',mouth:'flat',tilt:.18+.05*sin(t*2.5),nx:.04,ny:.10})}
 if(s===8){const x=-3.4,z=10.2;add({who:'hilmi',x,y:G(x,z),z,rot:.16+.05*sin(t*31),eye:'shut',mouth:'sad',tilt:.05*sin(t*34),L:[-.40,-1.84],R:[.40,-1.84],capx:.2+.12*sin(t*30)})}
 return A}
// ---- camera
const KK=[
[[0,.6,7.6,-1.2,0,11.0,-12,50],[.6,1.4,6.4,4.5,0,11.6,-13,56],[1.7,3.4,3.6,26.5,-.1,5.6,-6,57],[3.0,-.6,3.0,29.0,-.1,7.4,-6,60],[4.95,-4.0,3.3,27.5,0,5.6,-5,58]],
[[4.85,7.2,2.4,21.0,.4,2.6,11,48],[6.0,5.0,2.2,19.2,.9,1.9,12,46],[7.1,3.4,2.2,18.6,1.1,1.6,12.6,45]],
[[7.0,3.9,2.7,20.8,2.9,.15,14.5,43],[8.6,3.9,2.4,20.0,2.9,.25,14.5,42],[9.4,4.0,2.2,22.0,2.7,1.0,12,48],[10.1,3.2,2.6,25.0,1.0,3.6,2,57],[11.0,2.2,3.0,26.5,.5,4.8,-4,59]],
[[10.95,4.6,6.6,-.9,1.9,2.3,6.6,50],[12.25,4.0,6.3,-1.2,1.8,2.3,6.4,50],[13.0,9.6,7.4,1.4,1.6,4.2,.5,50],[13.9,11.2,9.6,-1.5,1.6,7.6,-6.8,50],[14.6,11.6,8.6,1.0,1.7,6.4,-6.0,51],[15.3,12.2,7.6,4.2,1.4,4.6,-3.2,52],[16.1,12.8,5.6,9.2,1.4,2.0,.6,53],[17.1,13.6,4.6,12.6,.9,2.4,4.6,55],[17.9,14.4,5.0,15.0,.0,3.2,2.4,59],[18.75,9.6,3.6,15.6,.5,1.4,5.6,50],[19.8,6.6,2.9,14.4,.6,1.0,6.0,46]],
[[19.7,5,9,30,0,9,-8,54],[20.35,14,26,70,3,5,0,54],[20.85,25,30,118,10,3,20,50],[21.35,35.0,6.2,144.5,32.5,2.4,120,50],[21.8,35.0,3.0,144.6,34.4,1.6,130,50],[23.2,33.2,2.5,143.6,34.3,1.7,130,50],[24.7,34.8,2.3,142.4,34.6,1.6,130,48]],
[[24.6,-.7,2.6,21.2,.6,1.75,15,45],[25.8,.9,2.2,19.6,1.0,1.6,15.4,42],[26.5,1.0,1.95,18.2,.97,1.72,15.6,36],[27.15,.98,1.80,16.75,.965,1.78,15.6,30]],
[[27.1,.9,3.0,13.0,.6,1.5,2,42],[28.1,1.6,5.2,19.0,.2,.6,2,50],[29.6,-1.5,5.6,20.0,.0,.6,2,51],[31.0,-2.8,5.0,17.0,-.4,1.0,2,49],[32.8,.4,6.4,21.0,0,.5,1,51],[34.0,2.2,6.8,21.5,0,.4,1,52],[35.1,1.0,4.8,16.5,.3,1.0,1,48]],
[[35.0,-1.4,4.2,8.4,-1.4,3.9,-3,42],[35.9,-.6,6.6,18.5,-.2,5.4,-6,50],[37.0,4.0,9.0,27,0,7.6,-8,52],[38.4,-2.5,8.6,29.5,0,8.0,-8,51]],
[[38.3,1.5,14.6,2.0,0,12.0,-11.5,56],[39.4,6.5,9.0,17.5,0,10.4,-12,56],[40.7,-1.5,4.6,25.5,-.4,9.2,-9,56],[42.0,-6.0,5.0,24.5,-.4,9.4,-9,55]],
[[41.9,-5.2,1.6,9.2,-4.9,1.1,0,42],[42.7,-2.6,2.1,11.0,-2.6,1.5,0,44],[43.5,1.2,2.9,13.6,1.4,2.2,0,48],[44.2,.4,4.4,20.5,-.6,3.0,0,50],[45.0,-.2,5.6,24.0,-.6,4.6,0,52],[46.0,.2,5.2,22.0,-.5,4.0,0,50],[46.85,.3,4.6,20.0,-.4,3.4,0,49]],
[[46.75,3.9,2.0,19.2,3.6,1.0,14.4,42],[48.3,3.6,2.1,20.0,3.4,1.1,14.2,43],[49.5,3.7,2.9,25.5,1.3,3.8,4,56],[50.6,4.1,3.4,28.0,.1,4.6,0,57],[52.4,3.9,3.8,29.0,0,5.0,-3,57],[54.6,3.4,4.2,30.4,0,5.6,-5,58]]];
//CAMAT
const SHK=[[0,.06,4.8],[8.75,.035,2.2],[13.9,.10,.6],[14.5,.035,2.6],[18.80,.16,.45],[38.4,.05,3.5]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);const l=V(c[3],c[4],c[5]);camera.position.x+=.03*sin(t*1.3);camera.position.y+=.03*sin(t*1.7+1);for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69)}}if(TERS(seg(t)))camera.position.y=max(camera.position.y,hgt(camera.position.x,camera.position.z)+.6);if(seg(t)===5){const p={x:1.4,y:hgt(1.4,15.5),z:15.5},q=handW(p,LENS([.18,-.84+.02*sin(t*3)])),u=ease((t-25.75)/1.3);l.lerp(q,u);camera.position.lerp(q.clone().add(V(0,.02,.95)),u*.97)}camera.near=.1;camera.far=1600;camera.fov=c[6];camera.up.set(0,1,0);camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld();return c}
// ---- light: [zenith, mid, horizon, sun, sunI, hemi, ground, hemiI, fog, fn, ff, dir, tint]
const DAY=[0x0a4cb0,0x3a92e4,0xffe6c0,0xfff0cf,3.5,0xbfdcff,0xc87a3a,1.15,0xf6d8ae,90,560,[-.62,.62,.42],0xffffff];
const NGT=[0x060b2c,0x162a66,0x4a4a8c,0x9db6ff,3.0,0x7a90ee,0x4a3870,1.55,0x3a3f78,60,420,[-.50,.62,.55],0xc6d0f6];
const DWN=[0x2a2f8a,0xb0508a,0xffa860,0xffc890,3.3,0xc8a8e8,0x9a4a40,1.35,0xf0986c,80,500,[.72,.50,.42],0xffece0];
const LG=[DAY,NGT,NGT,DWN,[0x1a56b8,0x5aa4e8,0xffdcae,0xffeccc,3.4,0xc4dcff,0xc87a3a,1.2,0xf4cfa4,110,620,[.5,.6,.55],0xffffff],DAY,
[0x1a0f3c,0x4a2470,0xb04a7a,0xffe2c0,3.3,0xb090ff,0x7a3040,1.35,0x6a2f6a,20,70,[.45,.75,.6],0xffffff],
[0x0a1040,0x243a8a,0x6a5ab0,0xfff2dc,3.0,0xa0b0ff,0x4a4060,1.4,0x3a4490,50,160,[.35,.75,.7],0xffffff],
[0x140c3a,0x4a2a80,0xe0709a,0xffd8b0,3.1,0xb8a0ff,0x8a4040,1.35,0x9a5a90,70,460,[-.45,.6,.62],0xf4e6f4],
[0x1a0820,0x2a1030,0x3a1838,0xffeed0,3.1,0xffd8c0,0x5a2030,1.35,0x2a1030,60,200,[.30,.75,.75],0xffffff],
NGT];
function light(t,c){const s=seg(t),L=LG[s],n=NIGHT(s),fx=V(c[3],c[4],c[5]);skyU.a.value.set(L[0]);skyU.b.value.set(L[1]);skyU.c.value.set(L[2]);sun.color.set(L[3]);sun.intensity=L[4];hemi.color.set(L[5]);hemi.groundColor.set(L[6]);hemi.intensity=L[7];scene.fog.color.set(L[8]);scene.fog.near=L[9];scene.fog.far=L[10];const d=V(...L[11]).normalize();skyU.sd.value.copy(d);if(n)skyU.sd.value.copy(V(-.42,.40,-1).normalize());skyU.sc.value.copy(sun.color).multiplyScalar(n?.25:.9);
 const dist=hypot(c[0]-c[3],c[2]-c[5],c[1]-c[4]);const q=min(80,max(6,dist*1.15)),sc=sun.shadow.camera;sc.left=-q;sc.right=q;sc.top=q;sc.bottom=-q;sc.near=1;sc.far=500;sc.updateProjectionMatrix();sun.position.copy(fx).addScaledVector(d,200);sun.target.position.copy(fx);
 clouds.forEach((m,i)=>{m.visible=(s===0||s===3||s===4||s===5||s===8)&&i%2===0;m.material.color.set(s===3?0xffb0a0:s===8?0xb070b0:0xffffff);const a=m.userData.a+t*.006;m.position.x=camera.position.x+cos(a)*m.userData.r;m.position.z=camera.position.z+sin(a)*m.userData.r;m.lookAt(camera.position.x,m.position.y*.9,camera.position.z)});sky.position.copy(camera.position);
 ENVM.forEach(m=>{if(!m.userData.k)m.userData.k=m.envMapIntensity;m.envMap=n?envN:envRT;m.envMapIntensity=m.userData.k*(n?1.1:s===6||s===7||s===9?.7:1)});LAMP.emissiveIntensity=n?4:0;FL.intensity=n?15*(1+.12*sin(t*17)+.08*sin(t*29)):0;
 MOON.visible=n;MOON.position.copy(camera.position).add(V(-.42,.40,-1).normalize().multiplyScalar(380));MOON.lookAt(camera.position);return C(L[12])}
const MOON=new THREE.Mesh(new THREE.CircleGeometry(24,48),new THREE.MeshBasicMaterial({fog:false,toneMapped:false,map:cv(256,256,(g)=>{g.fillStyle='#fff6d8';g.fillRect(0,0,256,256);for(let i=0;i<9;i++){g.fillStyle='rgba(214,196,150,.55)';g.beginPath();g.arc(40+rng(i*3)*180,40+rng(i*5)*180,8+rng(i*7)*20,0,7);g.fill()}})}));scene.add(MOON);
// ---- bedding
const MAT=grp();{const y=hgt(MATX-1.2,MATZ);rbox(2.9,.16,1.25,.07,refl(0xe0483a,.6,.02),MATX-1.25,y+.05,MATZ,MAT);const p=rbox(.62,.24,1.0,.1,std(0xffffff),MATX-2.05,y+.20,MATZ-.60,MAT)}
const BLKT=(()=>{const m=rbox(1.5,.72,1.1,.24,std(0xffffff,{map:strT('#3f7fd0','#ffe066',6)}),MATX-.62,0,MATZ,MAT);m.geometry.computeBoundingBox();const p=m.geometry.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(p.getX(i)/1.5+.5,p.getZ(i)/1.1+.5);m.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return m})();
// ---- particles
const sandC=0xf0b878;
for(let i=0;i<14;i++)smoke(.1+i*.32,[(rng(i)-.5)*8,9+rng(i*3)*3,-9],[(rng(i*5)-.5)*8,3,9],1.6,1.6,0xffe2b8,.35,1.5,.6);
for(let i=0;i<26;i++)note(.15+i*.19,[(i%2?1:-1)*(8+rng(i*3)*3),13+rng(i*5)*3,-9],[(rng(i*7)-.5)*9,3.4+rng(i*9)*2,6+rng(i*11)*4],1.9,1.9+rng(i)*1.0,[0xffe066,0xff8a5a,0x8fe0ff,0xffffff][i%4]);
{let k=0;const fr=(a,b)=>{for(let t=a;t<b;t+=.045){k++;const x=FIREP[0]+(rng(k)-.5)*.42,z=FIREP[2]+(rng(k*3)-.5)*.42;fire(t,[x,FIREP[1]-.05,z],[(FIREP[0]-x)*1.1,1.3+rng(k*5)*.8,(FIREP[2]-z)*1.1],.55,.17,[0xffd84a,0xff9a2a,0xff6a1a][k%3]);if(k%9===0)fire(t,[x,FIREP[1]+.4,z],[(rng(k*7)-.5)*.6,1.9,(rng(k*9)-.5)*.6],1.3,.03,0xffc040)}};fr(4.4,11);fr(46.3,54.5)}
for(let i=0;i<12;i++)note(9.6+i*.13,[(i%2?1:-1)*(8+rng(i*3)*2),13+rng(i*5)*2,-8],[(rng(i*7)-.5)*5,2.6,7],1.5,1.5,[0xffe066,0xb8c8ff][i%2]);
// run dust, avalanche billow following hilmi, camel tumble, landing
for(let i=0;i<9;i++){const T=RUN0+i*.17,z=hz(T);smoke(T,[2.2,hgt(2.2,z)+.15,z+.3],[.3,.9,2],.8,.45,sandC,.7,1.6,1.4)}
for(let i=0;i<54;i++){const T=13.95+i*.06,z=hz(T),x=2.2+(rng(i*3)-.5)*7;const zz=z-1.2+rng(i*5)*2.6;smoke(T,[x,hgt(x,zz)+.1,zz],[(rng(i*7)-.5)*1.5,1.2+rng(i*9),2.6],1.2,.55+.4*rng(i),sandC,.55,1.5,1.0);if(i%2)emit(T,[x,hgt(x,z)+.3,z],[(rng(i)-.5)*3,3+2*rng(i*11),2+3*rng(i*13)],.9,.09,0xe8944a,9)}
for(let i=0;i<30;i++){const T=17.3+i*.048,z=cz(T),x=-1+(rng(i*3)-.5)*4;smoke(T,[x,hgt(x,z)+.2,z],[(rng(i*7)-.5)*2,1.6,2.4],1.0,.7,sandC,.6,1.6,1.0)}
for(let i=0;i<46;i++){const a=rng(i)*6.283,r=3.2+rng(i*3)*3.4;smoke(18.78+rng(i*5)*.08,[.6+cos(a)*1.2,hgt(.6,6.2)+.5,6.2+sin(a)*1.0],[cos(a)*r,2.4+rng(i*7)*3,sin(a)*r],1.1,.8,sandC,.75,1.5,1.9);emit(18.78,[.6,1.2,6.2],[cos(a)*r,4+3*rng(i*9),sin(a)*r],1.0,.10,0xe8944a,11)}
for(let i=0;i<20;i++)note(20.9+i*.17,[KSX-7+rng(i*3)*14,4.5+rng(i*5)*4,KSZ-9],[(rng(i*7)-.5)*2,1.0,3.2],1.9,.9+rng(i)*.5,[0xffe066,0xff8a5a,0x8fe0ff,0xffffff][i%4]);
// micro dust, speaker sand, water, choir notes, lullaby
for(let i=0;i<30;i++)smoke(27+i*.27,[-9+rng(i*3)*12,3+rng(i*5)*3,-6-rng(i*7)*8],[2.4,-.8,0],1.8,1.4,0xe89a70,.22,.8,.3);
for(let k=0;k<7;k++)for(let i=0;i<9;i++){const a=rng(i+k*13)*6.283,T=38.35+k*BT;emit(T+rng(i)*.04,[cos(a)*6,11.6+sin(-a)*3,-11.5+sin(a)*5],[cos(a)*3,5+3*rng(i*3+k),4+3*rng(i*7+k)],1.2,.14,0xf0a552,9);if(i<4)smoke(T,[cos(a)*7,12,-10],[cos(a)*3,2.5,5],1.2,1.0,0xe8a8a0,.4,1.4,.8)}
const CR=[.6,.95,1.4,1.95],CX=[-5.2,-3.3,-.6,3.1],CX2=[-4.35,-2.83,-.52,2.8],CT=[42.0,42.5,43.0,43.52];
CT.forEach((T,i)=>{for(let k=0;k<3;k++)note(T+.05+k*.16,[CX[i]+CR[i]*.6,CR[i]*2+.2,1],[.7+.5*k,2.0,.4],1.1,.5+.38*i,[0x8fe0ff,0xb8f08a,0xffe066,0xff8a5a][i])});for(let k=0;k<6;k++)note(44.05+k*.1,[CX[k%4],CR[k%4]*2+.4,1],[(rng(k)-.5)*2,2.4,.3],.75,1,[0x8fe0ff,0xb8f08a,0xffe066,0xff8a5a][k%4]);
for(let i=0;i<165;i++){const T=44.82+i*.0055;emit(T,[-.35+(rng(i*3)-.5)*.6,8.7+(rng(i*5)-.5)*.3,1.3+(rng(i*7)-.5)*.6],[(rng(i*9)-.58)*7.0,-1.5,(rng(i*11)-.5)*1.8],1.12,.09,0x7fd0ff,9)}
for(let i=0;i<24;i++)smoke(45.5+i*.035,[-4+rng(i*3)*7,.5,2.2],[(rng(i*5)-.5)*2,1.2,.6],.5,.35,0xd8f0ff,.5,1.4,.8);
for(let i=0;i<26;i++)note(49.4+i*.2,[(i%2?1:-1)*(7.5+rng(i*3)*2),12+rng(i*5)*3,-8],[(rng(i*7)-.5)*3,2.2+rng(i*9),4.5],2.4,1.4+rng(i)*.6,[0xffe066,0xb8c8ff,0xffb0d0][i%3]);
for(let i=0;i<12;i++)note(50.4+i*.36,[3.1,1.9,15.0],[.3+.3*sin(i),.75,.2],1.4,.32,0xffffff);
// ---- frame
const slots=[];for(let i=0;i<3;i++)slots.push(new Bill(900));const big=new Bill(1280);
const CAP=__CAP__;const hideAll=[SGN,TER,JET,SPK,MND,MIC,STD,CHO,STR,MAT,CAMP,KIO];
const c1_=C(0),WET=C(0x8a4a20);
function render3(t){const s=seg(t);uT.value=t;const c=setCam(t),tint=light(t,c);hideAll.forEach(o=>o.visible=false);smokes(t);parts(t);notes(t);grBegin();hi_=0;FM.visible=NIGHT(s);
 TER.visible=TERS(s);CAMP.visible=s!==4&&s!==8;SGN.visible=s!==3;KIO.visible=s===4;STR.visible=NIGHT(s)||s===7||s===6;sandU.uF.value=0;sandU.uV.value=0;sandU.uRA.value=0;sandU.fO.value=0;sandU.fE.value=NIGHT(s)?.05:.0;
 POT.position.y=FIREP[1]+.66;POT.rotation.z=0;
 let f=null;
 if(s===0){f={mo:.55+.45*sing(t),wide:.7,lid:0,brow:.4+.4*sing(t),look:[-.5*sin(t*1.3),t>2.9&&t<4.5?-.6:.5]};sandU.uV.value=.05;sandU.uF.value=.35;JET.visible=t>2.2&&t<4.85;const u=(t-3.45);JET.position.set(u*52,27.5+1.2*sin(t*3),-9);JET.rotation.set(.12*sin(t*2),0,.04);JET.scale.setScalar(.95)}
 if(s===1)f={mo:0,lid:1,brow:-.2};
 if(s===2){const w=st(t,8.6,9.3);f={mo:w*(.35+.5*sing(t)),lid:1-.75*w,brow:w*.3,look:[.1,.7],wide:.2};sandU.uV.value=.03*w;MAT.visible=true;if(t>8.75){POT.position.y+=.07*abs(sin(t*31));POT.rotation.z=.10*sin(t*27)}}
 if(s===3){const u=st(t,13.8,14.4);f={mo:.5+.5*sing(t),wide:mix(.3,1,u),lid:mix(.35,0,u),ang:t<12.6?.0:0,brow:.2+.5*u,look:[.3,.8]};sandU.uF.value=.15+.85*u*(1-.5*st(t,19,19.6));sandU.uV.value=.05*u;MND.visible=t>18.70;if(MND.visible){const k=st(t,18.70,18.84);MND.position.set(.6,hgt(.6,6.8)-.15,6.8);MND.scale.set(3.5*k,1.55*k,1.9*k)}}
 if(s===4){f={mo:.6+.4*sing(t),wide:.9,lid:0,brow:.5,look:[.3,.4]};sandU.uR.value=(t-19.6)*78%1e4;sandU.uRA.value=1;sandU.uR.value=((t-19.6)*70);if(sandU.uR.value>70)sandU.uR.value=70+((sandU.uR.value-70)%13)+ (min(180,sandU.uR.value-70-((sandU.uR.value-70)%13)));sandU.uV.value=.05;const v=st(t,21.2,21.5);TEA.position.y=1.17+.035*v*abs(sin(t*37));TEA.rotation.z=.07*v*sin(t*41);const q=t<22.4?.3+(t-19.7)*.02:.35+7*ease((t-22.4)/1.9);HM.rotation.z=-q*2*PI;HH.rotation.z=-q*2*PI/12-1.2}
 if(s===5)f={mo:0,lid:.3,brow:.2,look:[.2,.8]};
 if(s===8){f={nomouth:1,lid:0,brow:.5+.4*sin(t*2*PI/BT),look:[0,.6]};SPK.visible=true;const p=Math.pow(abs(cos((t-BT0)*PI/BT)),3);CONE.position.y=.30*p+.05*sin(t*70);sandU.uV.value=.13;sandU.uF.value=.5}
 if(s===10){MAT.visible=true;const w=st(t,48.6,49.3);f={mo:t<51.5?mix(.10,.26,w)*(.6+.8*sing(t*.55)):t<53.2?.22+.16*sing(t*.55):0,wide:.05,lid:t<53.2?mix(.45,.6,w):.35,wink:t>53.45&&t<54.15,brow:.2,look:[.2,.8]}}
 if(f){duneFace(f);sandU.fO.value=1}
 if(s===2||s===10){const up=s===2?t>9.5:t<49.7;BLKT.scale.y=up?.62:1.0;BLKT.position.y=hgt(MATX-1.2,MATZ)+(up?.36:.50)}
 if(s===6){MIC.visible=true;const S=st(t,32.9,33.5),cs=cos(SLP),sn=sin(SLP);const P=(q,n)=>[q*cs+n*sn,-q*sn+n*cs];
  for(let r=0;r<12;r++){const z=7.6-r*2.05,of=(r&1)*GD/2;for(let i=-9;i<=9;i++){const [x,y]=P(i*GD+of,0);const k=i*31+r*7+400;grain(rng(k)<.75?0:3,x,y,z,.93+.05*rng(k*3),c1_.copy(GCOL[floor(rng(k*5)*7)]).multiplyScalar(.80),(rng(k*7)-.5)*.5,(rng(k*9)-.5)*.5)}
   for(let i=-5;i<=5;i++){const k=i*17+r*41+300,ph=(rng(k)-.5)*.72*(1-S);let q=((i*4+(t-BT0)*GD/BT+ph*GD+22+440)%44)-22;const hp=abs(sin(q/GD*PI)),am=mix(.40+1.5*rng(k*3),1.25,S);const [x,y]=P(q+of,1.50+am*hp);if(abs(x)>17)continue;const ex=S>.5?(hp>.35?2:1):[3,3,1,4,3,1][floor(rng(k*5)*6)];grain(ex,x,y,z,.84,GCOL[floor(rng(k*7)*7)],.1+(rng(k*9)-.5)*.5,(1-S)*.45*sin(t*(2+3*rng(k))+k)+S*.10*sin((t-BT0)*2*PI/BT),mix(.86,1.05,hp))}}}
 if(s===7){STD.visible=true;const ph=(t-BT0)/BT,cl=Math.pow(abs(cos(ph*PI)),.8),jp=abs(sin(ph*PI));let h=0;for(let i=0;i<8;i++)for(let j=-7;j<=7;j++){const k=i*37+j+200,x=j*2.72+(i&1)*.0,r=.93+.06*rng(k),y=i*SDY+r+.42*jp,z=-i*SDZ;const col=GCOL[floor(rng(k*7)*7)];grain(rng(k*3)<.6?2:1,x,y,z,r,col,-x*.008,.07*sin(ph*PI+k),1-.08*(1-jp));const g=mix(.13,.62,1-cl);for(const q of [-1,1])hand(x+q*(g+.02),y-.60,z+.98,.25,-q*.25);if(rng(k*11)<.5&&h<120){DD.position.set(x+.04,y+r*.86,z);DD.rotation.set(-.1,0,.12*sin(k));DD.scale.setScalar(.9);DD.updateMatrix();HATN.setMatrixAt(h,DD.matrix);HATN.setColorAt(h,gcol.set([0xe0483a,0x2f9a8f,0x3f7fd0,0xffffff][k%4]));h++}}HATN.count=h;HATN.instanceMatrix.needsUpdate=true;HATN.instanceColor.needsUpdate=true}
 if(s===9){CHO.visible=true;const w=st(t,45.0,45.6);CR.forEach((r,i)=>{const e=t-CT[i],on=(e>0&&e<.52)||(t>44.02&&t<45.2)||(i===3&&t>43.5&&t<45.2),b=on?.05*sin(t*(34-i*6)):0,wk=st(t,45.3,46.0),x=mix(CX[i],CX2[i],wk)+(w>.5?.02*sin(t*40+i):0),sq=(on?1.05+b:w>.5?.93:1);grain(w>.4?5:on?2:t>44.7&&t<45.3?4:1,x,r*.95*sq,(i%2)*.0,r,c1_.copy(GCOL[[2,0,1,3][i]]).lerp(WET,.62*w),-x*.03,on?.06*sin(t*9+i):0,sq)});
  const k=st(t,44.45,44.85)*(1-st(t,46.5,46.9));CAN.visible=k>.01;CAN.position.set(4.0,mix(19,10.1,k),1.3);CAN.rotation.z=.78*st(t,44.65,44.95)*(1-st(t,45.75,46.0));PUD.visible=t>45.2;const pw=st(t,45.2,46.3);PUD.scale.set(6.6*pw+.01,1,2.6*pw+.01);PUD.position.x=-.8}
 grEnd();HAND.count=HANDO.count=hi_;HAND.instanceMatrix.needsUpdate=HANDO.instanceMatrix.needsUpdate=true;
 const A=actors(t);
 slots.forEach(q=>q.m.visible=false);big.m.visible=false;const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)/(a.s||1)]).sort((p,q)=>p[1]-q[1]);let k=0,ub=false;for(const [a,d] of ds){if(!ub){big.show(a,tint,1);ub=true}else if(k<slots.length)slots[k++].show(a,tint,1)}
 renderer.render(scene,camera)}
function overlay(t){const g=ox;const v=g.createRadialGradient(540,900,720,540,960,1280);v.addColorStop(0,'rgba(8,6,20,0)');v.addColorStop(1,'rgba(8,6,20,.32)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
const DS=CUT.slice(1).map(a=>[a,.26]);
window.setFrame=(t,nocap)=>{let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);present(1,NIGHT(seg(a-.01)));pre=(t-a)/d}render3(t);present(pre===null?1:max(.02,ease(pre)),NIGHT(seg(t)));if(!nocap)overlay(t);return 1};
document.fonts.load('40px "Archivo Black"').then(()=>window.ready=true);
