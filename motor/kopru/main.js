const INK='#15120f';
const WHOS={riza:{b:'#e07a22',b2:'#b85c12',hat:'cap',hc:'#2d5f8f',hair:'#5a3a22',st:1,vest:1},chief:{b:'#c22f2f',b2:'#8f1f22',hat:'shako',hc:'#c22f2f',hair:'#1d1612',st:2,gold:1,epo:1},
 m1:{b:'#2f7f86',b2:'#20595e',hat:'pill',hc:'#2f7f86',hair:'#7a4a22',gold:1},m2:{b:'#2f7f86',b2:'#20595e',hat:'pill',hc:'#2f7f86',hair:'#1d1612',gold:1,prop:'horn',st:1},m3:{b:'#2f7f86',b2:'#20595e',hat:'pill',hc:'#2f7f86',hair:'#c98a35',gold:1,prop:'flute'},m4:{b:'#2f7f86',b2:'#20595e',hat:'pill',hc:'#2f7f86',hair:'#8a3a22',gold:1,prop:'cym'},
 s0:{b:'#5f7a3a',b2:'#465c29',hat:'helm',hc:'#5f7a3a',hair:'#3a2a1c'},s1:{b:'#5f7a3a',b2:'#465c29',hat:'helm',hc:'#5f7a3a',hair:'#3a2a1c',st:1},s2:{b:'#5f7a3a',b2:'#465c29',hat:'helm',hc:'#5f7a3a',hair:'#c98a35'},s3:{b:'#5f7a3a',b2:'#465c29',hat:'helm',hc:'#5f7a3a',hair:'#1d1612'},
 kid:{b:'#e9b93a',b2:'#bd8f1f',hat:'mop',hair:'#8a5026'},girl:{b:'#c25a8a',b2:'#94406a',hat:'bun',hair:'#4a2a1c'}};
const S0=640,U=S0/2.9;
class Bill{constructor(n){this.c=document.createElement('canvas');this.c.width=this.c.height=n;this.g=this.c.getContext('2d');this.n=n;this.t=new THREE.CanvasTexture(this.c);this.t.colorSpace=THREE.SRGBColorSpace;this.t.generateMipmaps=true;this.t.anisotropy=4;
  const m=new THREE.MeshBasicMaterial({map:this.t,transparent:true,alphaTest:.04,side:THREE.DoubleSide,toneMapped:false,fog:false});this.m=new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.9).translate(0,1.45-.18,0),m);this.m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:this.t,alphaTest:.5,side:THREE.DoubleSide});this.m.castShadow=true;this.m.visible=false;scene.add(this.m)}
 show(p,tint,f){const g=this.g,k=this.n/2.9;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.n,this.n);g.setTransform(k*f,0,0,k,this.n/2,this.n*(1-.18/2.9));p.who==='goat'?goat(g,p):person(g,WHOS[p.who],p);this.t.needsUpdate=true;this.m.visible=true;this.m.material.color.copy(tint);this.m.position.set(p.x,p.y,p.z);this.m.scale.setScalar(p.s||1);const d=camera.position;this.m.rotation.set(0,0,0);this.m.rotation.order='YXZ';this.m.rotation.y=atan2(d.x-p.x,d.z-p.z);this.m.rotation.z=(p.rot||0);if(p.piv){const r=this.m.rotation.z;this.m.position.x+=sin(r)*p.piv*cos(this.m.rotation.y);this.m.position.y+=p.piv*(1-cos(r))}}}
const el=(g,x,y,a,b,c,lw,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,2*PI);if(c){g.fillStyle=c;g.fill()}if(lw){g.strokeStyle=INK;g.lineWidth=lw;g.stroke()}};
const ln=(g,p,c,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke()};
const cur=(g,a,m,b,c,w)=>{g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,...b);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()};
const pth=(g,f,c,w)=>{g.beginPath();f(g);g.closePath();if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=INK;g.lineWidth=w;g.lineJoin='round';g.stroke()}};
const LW=.046;
// two-beat gait; ph counts steps
function feet(ph,A=.3,H=.2){return [0,1].map(i=>{let u=(ph+i)/2;u-=floor(u);return u<.5?[A-4*A*u,0]:[-A+4*A*(u-.5),-H*sin((u-.5)*2*PI)]})}
function person(g,w,o){const F=o.feet||(o.ph!==undefined?feet(o.ph,o.A,o.H):[[-.11,0],[.11,0]]),bob=(o.bob||0)+(o.ph!==undefined?-.035*abs(sin(o.ph*PI)):0),lean=o.lean||0;const hipY=-.62+bob,rc=o.sit?1:0;
 // far arm
 const shY=-1.17+bob,arm=(sx,h)=>{const bx=h[2]===undefined?.1*Math.sign(sx):h[2];cur(g,[sx,shY],[(sx+h[0])/2+bx,(shY+h[1])/2+.1],[h[0],h[1]],INK,o.armC?.125:.066);if(o.armC){cur(g,[sx,shY],[(sx+h[0])/2+bx,(shY+h[1])/2+.1],[h[0],h[1]],o.armC,.07);el(g,h[0],h[1],.075,.075,'#f7f7fa',.032)}else el(g,h[0],h[1],.05,.05,INK)};
 F.forEach(([x,y],i)=>{const hx=i?.09:-.09;const kx=(hx+x)/2+.05+(y<-.02?.07:0),ky=(hipY+y)/2+(y<0?-.05:0);cur(g,[hx,hipY-.05],[kx,ky],[x,y-.03],INK,.064);ln(g,[[x-.02,y-.03],[x+.1,y-.025]],INK,.07)});
 g.save();g.translate(0,hipY);g.rotate(lean);g.translate(0,-hipY);
 arm(-.2,o.L||[-.3,-.72+bob]);
 const bd=q=>{q.moveTo(-.17,shY-.12);q.bezierCurveTo(-.27,shY,-.3,hipY-.2,-.255,hipY-.02);q.quadraticCurveTo(-.2,hipY+.1,0,hipY+.1);q.quadraticCurveTo(.2,hipY+.1,.255,hipY-.02);q.bezierCurveTo(.3,hipY-.2,.27,shY,.17,shY-.12)};
 const lg=g.createLinearGradient(-.28,0,.3,0);lg.addColorStop(0,w.b2);lg.addColorStop(.3,w.b);lg.addColorStop(.8,w.b);lg.addColorStop(1,w.b2);pth(g,bd,lg);g.save();g.beginPath();bd(g);g.clip();
 for(let i=0;i<26;i++){g.fillStyle=`rgba(255,255,255,${.05*rng(i)})`;g.fillRect(-.3+rng(i*3)*.6,shY-.1+rng(i*5)*.8,.02+rng(i)*.1,.008)}
 if(w.vest){ln(g,[[-.13,shY-.15],[-.1,hipY+.15]],'#ffe25a',.055);ln(g,[[.13,shY-.15],[.1,hipY+.15]],'#ffe25a',.055);ln(g,[[-.3,hipY-.16],[.3,hipY-.16]],'#ffe25a',.055)}
 if(w.gold){for(let i=0;i<4;i++)ln(g,[[-.12,shY-.0+i*.13],[.12,shY-.0+i*.13]],'#ffcf52',.026);for(let i=0;i<4;i++){el(g,-.13,shY+i*.13,.022,.022,'#ffcf52');el(g,.13,shY+i*.13,.022,.022,'#ffcf52')}ln(g,[[-.3,hipY-.06],[.3,hipY-.06]],'#f7efdc',.075)}
 if(w.hat==='helm'){ln(g,[[-.3,hipY-.1],[.3,hipY-.1]],'#33261a',.075);el(g,0,hipY-.1,.04,.035,'#d8b04a');ln(g,[[-.12,shY+.1],[-.02,shY+.1]],w.b2,.1);ln(g,[[.06,shY+.1],[.14,shY+.1]],w.b2,.1)}
 g.restore();pth(g,bd,null,LW);if(w.epo)for(const s of [-1,1]){el(g,s*.2,shY-.08,.1,.05,'#ffcf52',.03,s*.3)}
 if(o.sash)0;
 if(o.back)o.back(g);
 // head
 g.save();g.translate((o.hx||0),shY-.47);g.rotate(o.tilt||0);const lx=(o.look||[0,0])[0]*.11,ly=(o.look||[0,0])[1]*.08;
 if(w.hat==='bun'){el(g,-.3,-.33,.17,.17,w.hair,LW)}
 const hg=g.createRadialGradient(-.12,-.14,.05,0,0,.5);hg.addColorStop(0,'#ffffff');hg.addColorStop(.72,'#f7f7fa');hg.addColorStop(1,o.red?'#ff9a8a':'#d9dce8');el(g,0,0,.43,.395,hg,LW);if(o.red){g.globalAlpha=.55*o.red;el(g,0,0,.41,.375,'#ff5a44');g.globalAlpha=1}
 const e=o.eye||'dot',ex=.145,ey=-.02+ly;for(const s of [-1,1]){const x=lx+s*ex;
  if(e==='dot')el(g,x,ey,.034,.052,INK);
  else if(e==='half'){el(g,x+lx*.1,ey+.012,.036,.046,INK);g.fillStyle='#f7f7fa';g.fillRect(x-.07,ey-.075,.14,.066);ln(g,[[x-.065,ey-.012],[x+.065,ey-.012]],INK,.026)}
  else if(e==='wide'){el(g,x,ey,.1,.112,'#fff',.03);el(g,x+lx*.25,ey+ly*.2,.028*(o.pup||1),.032*(o.pup||1),INK)}
  else if(e==='shut')cur(g,[x-.065,ey],[x,ey+.06],[x+.065,ey],INK,.03);
  else if(e==='happy')cur(g,[x-.065,ey+.02],[x,ey-.07],[x+.065,ey+.02],INK,.032);
  else if(e==='angry'){el(g,x,ey+.012,.036,.046,INK);pth(g,q=>{q.moveTo(x-.08,ey-.08);q.lineTo(x+.08,ey-.08);q.lineTo(x+(s<0?.08:-.08),ey+.015);q.lineTo(x+(s<0?-.08:.08),ey-.05)},o.red?'#ff8f80':'#f7f7fa')}
  const by=ey-(e==='wide'?.2:.125)+(o.brow||0),k=e==='angry'?.055:e==='wide'?-.03:e==='sad'?-.04:(o.sly?s*.03+.02:0);ln(g,[[x-s*.075,by+k],[x+s*.075,by-k]],w.hair,.042)}
 const mx=lx,my=.17+ly,M=o.mouth||'flat';
 if(w.st){const q=w.st===2?.17:.13;pth(g,p=>{p.moveTo(mx,my-.05);p.quadraticCurveTo(mx-q*.5,my-.1,mx-q,my-.005+(w.st===2?-.05:0));p.quadraticCurveTo(mx-q*.5,my+.04,mx,my+.005);p.quadraticCurveTo(mx+q*.5,my+.04,mx+q,my-.005+(w.st===2?-.05:0));p.quadraticCurveTo(mx+q*.5,my-.1,mx,my-.05)},w.hair)}
 const yy=my+(w.st?.065:0);
 if(M==='flat')ln(g,[[mx-.05,yy],[mx+.05,yy]],INK,.028);else if(M==='smile')cur(g,[mx-.09,yy-.02],[mx,yy+.06],[mx+.09,yy-.02],INK,.03);else if(M==='sad')cur(g,[mx-.07,yy+.04],[mx,yy-.03],[mx+.07,yy+.04],INK,.03);else if(M==='o')el(g,mx,yy+.015,.035,.045,INK);
 else if(M==='open'){const h=.075+.045*(o.talk||0);el(g,mx,yy+.045,.085,h,'#5a1a1c',.028);el(g,mx,yy+.045+h*.45,.05,h*.4,'#e0605c')}
 else if(M==='grin'){pth(g,q=>{q.moveTo(mx-.13,yy-.03);q.quadraticCurveTo(mx,yy+.14,mx+.13,yy-.03);q.quadraticCurveTo(mx,yy+.02,mx-.13,yy-.03)},'#fff',.026);ln(g,[[mx-.05,yy],[mx-.05,yy+.045]],INK,.012);ln(g,[[mx+.05,yy],[mx+.05,yy+.045]],INK,.012)}
 if(o.sweat){pth(g,q=>{q.moveTo(.3,-.2);q.quadraticCurveTo(.4,-.04,.31,-.02);q.quadraticCurveTo(.22,-.04,.3,-.2)},'#7fd0f5',.022)}
 // hats
 if(w.hat==='cap'){pth(g,q=>{q.moveTo(-.42,-.14);q.quadraticCurveTo(-.5,-.44,0,-.47);q.quadraticCurveTo(.5,-.44,.42,-.14);q.quadraticCurveTo(0,-.24,-.42,-.14)},w.hc,LW);cur(g,[-.4,-.17],[0,-.27],[.4,-.17],'#1d3f60',.05);pth(g,q=>{q.moveTo(-.34,-.16);q.quadraticCurveTo(0,-.26,.34,-.16);q.quadraticCurveTo(.3,-.03,0,-.07);q.quadraticCurveTo(-.3,-.03,-.34,-.16)},'#1b1d24',LW);el(g,0,-.33,.055,.055,'#ffcf52',.022)}
 if(w.hat==='shako'){pth(g,q=>{q.moveTo(-.36,-.16);q.lineTo(-.33,-.74);q.quadraticCurveTo(0,-.83,.33,-.74);q.lineTo(.36,-.16);q.quadraticCurveTo(0,-.28,-.36,-.16)},w.hc,LW);cur(g,[-.34,-.22],[0,-.34],[.34,-.22],'#ffcf52',.05);cur(g,[-.33,-.7],[0,-.79],[.33,-.7],'#ffcf52',.05);pth(g,q=>{q.moveTo(0,-.62);for(let i=0;i<5;i++){const a=-PI/2+i*2*PI/5;q.lineTo(cos(a)*.1,-.5+sin(a)*.1);q.lineTo(cos(a+PI/5)*.045,-.5+sin(a+PI/5)*.045)}},'#ffcf52',.02);const wv=.05*sin((o.t||0)*9);pth(g,q=>{q.moveTo(-.04,-.76);q.quadraticCurveTo(-.17+wv,-.92,wv,-1.0);q.quadraticCurveTo(.16+wv,-.92,.04,-.76)},'#fff',.035);pth(g,q=>{q.moveTo(-.33,-.17);q.quadraticCurveTo(0,-.27,.33,-.17);q.quadraticCurveTo(.28,-.05,0,-.09);q.quadraticCurveTo(-.28,-.05,-.33,-.17)},'#1b1d24',LW)}
 if(w.hat==='pill'){pth(g,q=>{q.moveTo(-.36,-.17);q.lineTo(-.33,-.44);q.quadraticCurveTo(0,-.53,.33,-.44);q.lineTo(.36,-.17);q.quadraticCurveTo(0,-.28,-.36,-.17)},w.hc,LW);cur(g,[-.35,-.21],[0,-.32],[.35,-.21],'#ffcf52',.045);const wv=.04*sin((o.t||0)*9+1);cur(g,[.2,-.46],[.26+wv,-.68],[.14+wv,-.74],INK,.1);cur(g,[.2,-.46],[.26+wv,-.68],[.14+wv,-.74],'#e24a3a',.055);pth(g,q=>{q.moveTo(-.3,-.18);q.quadraticCurveTo(0,-.27,.3,-.18);q.quadraticCurveTo(.25,-.08,0,-.11);q.quadraticCurveTo(-.25,-.08,-.3,-.18)},'#1b1d24',.036)}
 if(w.hat==='helm'){pth(g,q=>{q.moveTo(-.5,-.1);q.quadraticCurveTo(-.46,-.5,0,-.52);q.quadraticCurveTo(.46,-.5,.5,-.1);q.quadraticCurveTo(0,-.24,-.5,-.1)},w.hc,LW);cur(g,[-.36,-.3],[-.2,-.44],[.05,-.45],'rgba(255,255,255,.35)',.035);cur(g,[-.41,-.05],[-.3,.36],[0,.41],INK,.02)}
 if(w.hat==='mop'||w.hat==='bun'){pth(g,q=>{q.moveTo(-.44,0);q.quadraticCurveTo(-.5,-.42,-.1,-.45);q.quadraticCurveTo(.0,-.52,.14,-.44);q.quadraticCurveTo(.5,-.38,.44,-.02);q.quadraticCurveTo(.36,-.2,.24,-.2);q.quadraticCurveTo(.16,-.12,.06,-.22);q.quadraticCurveTo(-.06,-.1,-.16,-.21);q.quadraticCurveTo(-.34,-.2,-.44,0)},w.hair,LW)}
 g.restore();
 if(w.prop==='horn'&&!o.noprop){g.save();g.translate(.2,shY-.24);g.rotate(-.18+(o.pump||0)*.1);ln(g,[[0,0],[.5,0]],INK,.1);ln(g,[[0,0],[.5,0]],'#ffcf52',.055);pth(g,q=>{q.moveTo(.45,-.04);q.quadraticCurveTo(.62,-.05,.72,-.19);q.lineTo(.72,.19);q.quadraticCurveTo(.62,.05,.45,.04)},'#ffcf52',.036);el(g,.27,.1,.13,.07,null,.04);g.restore()}
 if(w.prop==='flute'&&!o.noprop){g.save();g.translate(.06,shY-.24);g.rotate(.12);ln(g,[[-.06,0],[.62,0]],INK,.085);ln(g,[[-.06,0],[.62,0]],'#d9dde6',.045);g.restore()}
 const R=o.R||[.3,-.72+bob];if(o.baton!==undefined){g.save();g.translate(R[0],R[1]);g.rotate(o.baton);ln(g,[[0,.25],[0,-.62]],INK,.075);ln(g,[[0,.25],[0,-.62]],'#f7efdc',.036);el(g,0,-.66,.075,.075,'#ffcf52',.03);g.restore()}
 arm(.2,R);
 if(o.stick){for(const [a,b] of [[o.L,-.4],[R,.4]]){g.save();g.translate(a[0],a[1]);g.rotate(b);ln(g,[[0,0],[0,.3]],INK,.05);ln(g,[[0,0],[0,.3]],'#e6c48a',.022);el(g,0,.31,.05,.05,'#f7efdc',.024);g.restore()}}
 if(w.prop==='cym'&&!o.noprop){for(const a of [o.L||[-.3,-1],R]){el(g,a[0],a[1],.07,.24,'#ffcf52',.036);el(g,a[0],a[1],.03,.07,'#c98f1f',.02)}}
 if(o.rag){el(g,R[0],R[1],.1,.075,'#8fd0e8',.03)}
 g.restore()}
function goat(g,o){const s=o.soot||0,c=s?'#3b3734':'#fbf8f2',c2=s?'#25221f':'#e2dccf',b=o.bob||0,F=o.f4||[[.33,0],[.2,0],[-.28,0],[-.42,0]];g.save();if(o.up){g.translate(-.35,0);g.rotate(-o.up);g.translate(.35,0)}
 for(const i of [1,3]){const [x,y]=F[i];cur(g,[x>0?.22:-.3,-.4+b],[x+.03,-.2+y],[x,y-.03],INK,.09)}
 cur(g,[-.42,-.72+b],[-.62,-.95+b],[-.55,-.98+b],INK,.14);cur(g,[-.42,-.72+b],[-.6,-.92+b],[-.55,-.97+b],c,.075);
 pth(g,q=>{const n=22;for(let i=0;i<=n;i++){const a=i/n*2*PI,r=1+.055*sin(i*PI);q.lineTo(cos(a)*.46*r,-.6+b+sin(a)*.275*r)}},c,LW);g.save();g.globalAlpha=.5;el(g,-.05,-.45+b,.36,.1,c2);g.restore();
 for(const i of [0,2]){const [x,y]=F[i];cur(g,[x>0?.27:-.25,-.42+b],[x+.05,-.2+y],[x,y-.03],INK,.09);ln(g,[[x-.03,y-.03],[x+.05,y-.03]],INK,.09)}
 g.translate(.42,-1.02+b+(o.nod||0));g.rotate(o.tilt||0);pth(g,q=>{q.moveTo(-.2,.1);q.quadraticCurveTo(-.26,.36,-.1,.42);q.lineTo(.06,.26)},c,LW);
 for(const k of [0,1]){cur(g,[-.04+k*.12,-.24],[-.2+k*.12,-.52],[-.36+k*.12,-.5],INK,.12);cur(g,[-.04+k*.12,-.24],[-.2+k*.12,-.52],[-.36+k*.12,-.5],'#b89a74',.06)}
 pth(g,q=>{q.moveTo(-.22,-.12);q.quadraticCurveTo(-.5,-.16,-.52,.02);q.quadraticCurveTo(-.36,.08,-.2,.02)},c2,.036);
 pth(g,q=>{q.moveTo(-.25,-.05);q.quadraticCurveTo(-.24,-.3,.02,-.3);q.quadraticCurveTo(.24,-.28,.3,-.05);q.quadraticCurveTo(.44,.08,.36,.2);q.quadraticCurveTo(.2,.32,-.02,.22);q.quadraticCurveTo(-.24,.16,-.25,-.05)},c,LW);
 pth(g,q=>{q.moveTo(.06,.26);q.quadraticCurveTo(.08,.5,.17,.52);q.quadraticCurveTo(.24,.4,.22,.27)},c2,.034);
 const e=o.eye||'half';for(const [x,k] of [[-.04,1],[.17,.92]]){if(e==='wide'){el(g,x,-.09,.085*k,.095*k,'#fff',.028);el(g,x+.015,-.08,.024,.028,INK)}else if(e==='happy')cur(g,[x-.055,-.06],[x,-.14],[x+.055,-.06],INK,.03);else{el(g,x,-.07,.032,.042,INK);g.fillStyle=c;g.fillRect(x-.06,-.15,.12,.066);ln(g,[[x-.06,-.085],[x+.06,-.085]],INK,.024)}}
 el(g,.33,.07,.022,.016,INK);const ch=o.chew?.035*sin(o.chew*11):0;cur(g,[.1,.17],[.22,.23+ch],[.35,.16],INK,.028);if(o.fuse){cur(g,[.32,.17],[.46,.24+ch],[.5,.12],INK,.05);cur(g,[.32,.17],[.46,.24+ch],[.5,.12],'#d9b778',.024)}
 if(o.phones){cur(g,[-.24,-.05],[-.03,-.55],[.12,-.24],INK,.09);cur(g,[-.24,-.05],[-.03,-.55],[.12,-.24],'#e24a3a',.045);el(g,-.2,-.02,.1,.13,'#e24a3a',.034)}
 g.restore();g.save();if(o.up){g.translate(-.35,0);g.rotate(-o.up);g.translate(.35,0)}el(g,.27,-.55+b,.075,.085,'#ffcf52',.03);g.restore()}
// ---------------- timing
const BT=.68,B0=15.25,HB=2.45;const beat=t=>t<5.9?(t-HB)/BT:t<36.3?(t-B0)/BT:(t-47.4)/BT;
const KB=28.87,FIX=36.3;const broken=t=>t>=KB&&t<FIX;
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K.at(-1)[1]};
const amp=t=>t<6.5?key(t,[[1.0,.02],[1.12,.3],[1.9,.08],[2.4,.1],[3.0,.55],[3.5,1.15],[4.2,1.6],[4.7,1.0],[6.2,.02]]):t<36.3?key(t,[[15.2,.01],[18,.07],[20.2,.24],[22.5,.36],[24.6,.8],[25.6,1.35],[28.87,1.8]]):t<51.7?key(t,[[44,.12],[47.3,.16],[49.5,.6],[51.7,1.35]]):key(t,[[51.7,.025],[58.4,.03],[59.4,.2],[61.4,1.5]]);
function deck(x,t){const u=x/BX,A=amp(t),q=PI*beat(t);const yb=-1.05*(1-u*u),e=max(0,1-u*u);const y=yb+A*sin(q-4.1*u)*Math.pow(e,.7)*1.15+A*.12*cos(q*2)*e;const roll=A*.3*cos(q+.6)*cos(PI*u*.5)*(1+.4*sin(3*u));return {y,roll}}
function half(s,e){const P=[[s*BX,0]];const n=33,dl=BX/n;let x=s*BX,y=-.02;const an=[];for(let i=0;i<n;i++){const ee=max(0,e-i*.018),a=1.571*(1-exp(-1.25*ee)*cos(2.6*ee))*(1+.05*sin(i*.5+ee*4)*exp(-ee*.5))*sat(ee*3);x-=s*cos(a)*dl;y-=sin(a)*dl;P.push([x,y]);an.push(a)}return {P,an}}
let rk=0;const ra=V(0,0,0),rb=V(0,0,0),up=V(0,1,0);function seg(x,y,z,X,Y,Z,r){if(rk>=RN)return;ra.set(x,y,z);rb.set(X,Y,Z);const L=ra.distanceTo(rb);D.position.copy(ra).add(rb).multiplyScalar(.5);D.quaternion.setFromUnitVectors(up,rb.sub(ra).normalize());D.scale.set(r,L,r);D.updateMatrix();ropes.setMatrixAt(rk++,D.matrix)}
function bridge(t){rk=0;for(const s of [-1,1])for(const z of [-BW,BW])if(s>0||z<0)seg(s*BX,3.85,z,s*(BX+5.2),topH(16,4)+.05,z*3.4,.05);
 if(!broken(t)){for(let i=0;i<NP;i++){const x=-BX+(i+.5)*2*BX/NP,a=deck(x,t),b=deck(x+.05,t);D.position.set(x,a.y-.045,0);D.rotation.set(a.roll,0,atan2(b.y-a.y,.05));D.scale.setScalar(1);D.updateMatrix();planks.setMatrixAt(i,D.matrix)}
  for(const z of [-BW,BW]){const n=34;let pv;for(let i=0;i<=n;i++){const x=-BX+i*2*BX/n,u=x/BX,a=deck(x,t),dy=a.y-Math.sign(z)*a.roll*BW,cy=mix(1.0,3.85,Math.pow(abs(u),3))+dy*(1-u*u)*.9+(1-u*u)*key(t,[[2,.55],[2.7,-.12],[57.6,-.12],[58.4,.55],[59.6,.55],[60.3,-.12]]);const p=[x,cy,z,dy];if(pv){seg(pv[0],pv[1],z,x,cy,z,.05);seg(pv[0],pv[3]-.02,z*.9,x,dy-.02,z*.9,.035)}if(i>0&&i<n&&i%2===0)seg(x,cy,z,x,dy,z*.9,.014);pv=p}}}
 else{const e=t-KB;for(const s of [-1,1]){const {P,an}=half(s,e);for(let i=0;i<33;i++){const j=s<0?i:NP-1-i,[x,y]=P[i],[X,Y]=P[i+1];D.position.set((x+X)/2,(y+Y)/2,0);D.rotation.set(.25*sin(i*.4+e*3)*exp(-e*.4),0,atan2(Y-y,X-x));D.scale.setScalar(1);D.updateMatrix();planks.setMatrixAt(j,D.matrix);for(const z of [-BW,BW]){const nx=-(Y-y)*-s,ny=abs(X-x);const k=.95/hypot(nx,ny+1e-6);if(i%1===0){seg(x,y,z*.9,X,Y,z*.9,.035);if(i>1){const o=[x+s*(Y-y)*k*-1,y+ny*k];}}}}
   for(const z of [-BW,BW]){let px=s*BX,py=3.85;for(let i=1;i<=20;i++){const ee=max(0,e-i*.02),a=1.4*(1-exp(-1.6*ee)*cos(3.2*ee));const X=px-s*cos(a)*.42,Y=py-sin(a)*.42;seg(px,py,z,X,Y,z+.1*sin(i+e*5),.05);px=X;py=Y}}}}
 ropes.count=rk;ropes.instanceMatrix.needsUpdate=planks.instanceMatrix.needsUpdate=true}
// ---------------- actors
const chX=t=>11.6-.9*(t-15.25)+(t<15.25?0:0);const OFF=[0,1.75,3.25,4.6,5.9];const Y0=x=>abs(x)>BX?topH(abs(x),0)+.02:null;
const onD=(x,t)=>abs(x)>=BX?topH(abs(x),0)+.03:deck(x,t).y+.01;
const LAND=[[1.0,3.2],[2.9,.6],[4.5,-1.4],[5.7,1.4],[7.6,-.4]];
const fl=OFF.map((o,i)=>{const x=chX(KB)+o,y=deck(x,KB-.01).y,vy=[7.6,4.6,8.6,5.2,7.4][i],T=(vy+sqrt(vy*vy+2*9.8*(y-WY)))/9.8;return{x,y,vy,T,tl:KB+T}});
const NM=['chief','m1','m2','m3','m4'];
function actors(t){const A=[],bt=beat(t),talk=.5+.5*sin(t*19);const add=o=>A.push(Object.assign({t},o));let dr=null;
 // goat
 if(t<4.6){const x=-.35;add({who:'goat',x,y:onD(x,t)+(t>1.05&&t<1.75?2.0*sin((t-1.05)/.7*PI):0),z:.15,dir:-1,soot:t>1.05?1:0,eye:t<.7?'half':t<1.05?'wide':'half',chew:t<1.0?t:t*.6,fuse:t<1.05||t>1.7,rot:t>1.05&&t<1.75?(t-1.05)/.7*2*PI:0,piv:.6})}
 else if(t<12){const h=t>8.35&&t<9.4?abs(sin((t-8.35)*PI/.52))*.75:0;add({who:'goat',x:-16.1,y:topH(16.1,-1.2)+h,z:-1.2,dir:1,eye:h>0?'happy':'half',chew:t})}
 else if(t<26.9)add({who:'goat',x:-13.7,y:topH(13.7,1.5),z:1.5,fs:1,eye:t>18?'wide':'half',chew:t<18?t:0,bob:t>20?.02*sin(t*40):0});
 else if(t<29.6)add({who:'goat',x:-12.15,y:topH(13,.45)+.1*st(t,26.9,27.1),z:mix(1.2,.05,st(t,26.9,27.15)),fs:1,eye:'wide',up:st(t,26.85,27.15)*.8,f4:[[.42,-.1],[.3,-.05],[-.28,0],[-.42,0]],bob:.012*sin(t*50)});
 else if(t>58){const x=.6,ph=(t-58.36)/BT,k=max(0,sin(ph*PI));add({who:'goat',x,y:onD(x,t),z:.35,dir:1,eye:'happy',phones:1,nod:.07*abs(sin(ph*PI)),f4:[[.36,-.26*k],[.2,-.26*max(0,-sin(ph*PI))],[-.28,-.2*max(0,-sin(ph*PI))],[-.42,-.2*k]]})}
 // Riza
 if(t>4&&t<20){const sg=st(t,7.4,7.8)*(1-st(t,9.6,10));const r=t*7;add({who:'riza',x:-12.25,y:topH(12.2,1.75)+.02,z:1.85,dir:1,eye:sg>.5?'half':'happy',mouth:sg>.5?'flat':'smile',look:sg>.5?[-.9,0]:[.7,-.1],R:sg>.5?[.3,-.72]:[.42+.05*cos(r),-1.25+.17*sin(r)],L:sg>.5?[-.72,-1.25]:[-.28,-.75],rag:sg<.5,tilt:sg>.5?0:.08*sin(t*3),lean:sg>.5?0:.07})}
 else if(t<24.5){const j=abs(sin(t*9))*.07;add({who:'riza',x:-12.35,y:topH(12.3,.2)+j,z:.3,fs:1,eye:t<20.4?'wide':'angry',mouth:'open',talk,red:st(t,21,22.2)*.8,look:[.6,-.1],L:[-.5,-1.75+.08*sin(t*23)],R:[.55,-1.75+.08*sin(t*25+1)],lean:.08})}
 else if(t<31)add({who:'riza',x:-12.35,y:topH(12.3,.2)+.02,z:t>26.9?.1:.3,fs:1,eye:'wide',mouth:'o',sweat:1,look:[.8,0],L:t>26.9?[-.42,-1.0]:[-.24,-1.38],R:t>26.9?[-.3,-1.12]:[.24,-1.38],bob:.01*sin(t*45)});
 else if(t>57.5)add({who:'riza',x:-1.35,y:onD(-1.35,t),z:-.35,dir:1,eye:t>59.2?'wide':'half',mouth:t>59.2?'o':'flat',sweat:t>59.4,look:[.9,.2],L:t>59.6?[-.24,-1.38]:undefined,R:t>59.6?[.24,-1.38]:undefined});
 // hook marchers / soldiers
 if(t>2.1&&t<4.75)for(let i=0;i<3;i++){const x=5.0-.9*(t-HB)+i*1.15;add({who:'s'+i,x,y:onD(x,t),z:-.1+i*.05,dir:-1,ph:bt,H:.3,eye:'half',mouth:'flat',look:[.5,0],L:[-.2+.28*sin(bt*PI),-.8],R:[.2-.28*sin(bt*PI),-.8]})}
 if(t>=51.65&&t<56.4){const Q=[[.68,0,.24,'dot','smile'],[.5,.4,.36,'shut','flat'],[1.02,.7,.15,'half','flat'],[.8,1.3,.3,'wide','o']];for(let i=0;i<4;i++){const [p,o,A2,e,m]=Q[i],sp=4*A2/(2*p)*1,x=[-2.7,-.95,.75,2.6][i]-(t-51.83)*[.5,.45,.42,.5][i];const wig=i===2?.5*sin(t*3):0;add({who:'s'+i,x,y:onD(x,t)+(i===3?abs(sin(t*6))*.16:0),z:wig*.4+(i%2)*.2-.1,dir:-1,ph:(t+o)/p,A:[.5,.45,.42,.5][i]*p/2,H:[.12,.42,.08,.2][i],eye:e,mouth:m,look:[.5,0],L:i===1?[-.6,-1.3]:[-.2+.2*sin(t*5+i),-.8],R:i===1?[.6,-1.3]:[.2-.2*sin(t*5+i),-.8],tilt:i===2?.2*sin(t*3):0})}}
 // band
 const band=(t>9.3&&t<KB)||(t>=44.2&&t<51.7);if(band){const D2=t>40,cx=D2?5.7-.9*(t-47.4):chX(t);const sync=D2?1:st(t,12.9,13.4);for(let i=0;i<5;i++){const x=cx+OFF[i],w=NM[i],ph=bt+(1-sync)*[0,.45,1.2,.7,1.55][i],hd=t>22.2&&t<28.9||D2?1:0,o={who:w,x,y:onD(x,t),z:0,dir:-1,ph,H:.24+.1*hd,A:.306,eye:'dot',mouth:'flat',look:[.4,0]};
   if(i===0){const up2=t>12.4&&t<15.1;Object.assign(o,{eye:'half',sly:1,mouth:up2?'open':'smile',talk,look:up2?[-.4,-.1]:[.6,-.1],baton:-.25+.5*sin(ph*PI),R:[.46,-1.42+.16*sin(ph*PI*2)],L:up2?[-.55,-1.5]:[-.3,-.85]});if(hd)Object.assign(o,{eye:'angry',mouth:'grin',R:[.46,-1.55+.3*sin(ph*PI*2)]})}
   if(i===1){const h=sin(ph*PI);o.stick=1;o.L=[.12,-1.1-.42*max(0,h)*(1+.5*hd)];o.R=[.62,-1.1-.42*max(0,-h)*(1+.5*hd)];o.L[2]=.05;o.R[2]=.05;o.eye=hd?'shut':'half';dr={x:x-.62,y:o.y+.78,z:.04,r:0,rx:0}}
   if(i===2){o.L=[.32,-1.38];o.R=[.55,-1.34];o.pump=sin(ph*PI*2);o.eye='shut'}if(i===3){o.L=[.3,-1.36];o.R=[.6,-1.28];o.eye='happy'}if(i===4){const k=.12+.4*abs(sin(ph*PI/1));o.L=[-k+.12,-1.12];o.R=[k+.12,-1.12];o.L[2]=0;o.R[2]=0}
   if(t>18.3&&t<KB&&i&&t>24.6)o.eye='wide',o.mouth='o';if(D2&&t>49.5&&i)o.eye='wide';add(o)}}
 if(t>=55&&t<61.5){const Z=[-3.6,-5.6,3.2,4.9,6.5];for(let i=0;i<5;i++){const p=[.8,.62,1.0,.55,.74][i],v=[.42,.5,.34,.5,.4][i];const fr=st(t,59.2,59.6),tt=min(t,59.4);let x=[5.0,6.9,8.6,10.1,11.8][i]-(tt-55.28)*v;const o={who:NM[i],x,y:onD(x,t)+(i===3&&fr<.5?abs(sin(t*7))*.2:0),z:-.25+(i%2)*.4,dir:i===4?1:-1,ph:(tt+i)/p,A:v*p/2,H:[.1,.34,.12,.2,.2][i],eye:['shut','happy','half','happy','dot'][i],mouth:'smile',look:[.3,0]};if(i===0){o.baton=.8*sin(t*3);o.R=[.5,-1.3]}if(i===1){o.stick=1;o.L=[.12,-1.1-.3*abs(sin(t*4)),.05];o.R=[.62,-1.1-.3*abs(cos(t*5)),.05];dr={x:x-.62,y:o.y+.78,z:o.z+.04,r:0,rx:0}}if(fr>.5){o.eye='wide';o.mouth='o'}add(o)}}
 if(t>=KB&&t<FIX)for(let i=0;i<5;i++){const f=fl[i],e=t-KB,[lx,lz]=LAND[i];const u=sat(e/f.T);const x=mix(f.x,lx,u),z=lz*u;if(e<f.T){add({who:NM[i],x,y:f.y+f.vy*e-4.9*e*e,z,dir:-1,feet:[[-.2+.12*sin(e*14),-.12],[.24-.12*sin(e*14),-.05]],eye:'wide',mouth:'open',talk:1,L:[-.6,-1.6+.2*sin(e*20+i)],R:[.6,-1.55+.2*cos(e*20+i)],rot:i%2?.4*sin(e*7+i):[-1,0,1,0,1][i]*u*2*PI,piv:1,noprop:1});}
   else{const b=.09*sin(t*2.6+i*1.7);if(i===0)add({who:'chief',x:lx,y:WY+.18+b*.7,z:lz+.02,dir:-1,feet:[[-.26,-.38],[.26,-.38]],bob:.16,eye:t<32.6||t>34.2?'wide':'half',mouth:t<32.6?'o':'sad',look:[0,0],rot:.05*sin(t*2.1)*(1-st(t,33.6,34.4)),pup:1+2*st(t,34.4,35.7),L:[-.3,-.72],R:[.3,-.72]});else if(i>1||t>0)add({who:NM[i],x:lx,y:WY-.98+b,z:lz,dir:i%2?1:-1,eye:i%2?'half':'wide',mouth:'flat',look:[.3,-.3],L:[-.55,-1.3+.1*sin(t*5+i)],R:[.55,-1.3+.1*cos(t*5+i)],noprop:1,rot:.08*sin(t*2+i)})}}
 if(broken(t)&&t<30.35){const e=t-KB,u=e/1.48;dr={x:mix(fl[1].x-.62,1.0,u),y:fl[1].y+.78+(-9.8+.0-fl[1].y-.78)*u*u+2.2*sin(u*PI),z:3.2*u,r:u*2*PI,rx:0}}else if(broken(t))dr={x:1.0,y:WY+.2+.09*.7*sin(t*2.6),z:3.2,r:.05*sin(t*2.1),rx:PI/2*0,flat:1};
 // swing
 const sw=swA(t);if(t>=FIX&&t<47){const L=3.38,x=SWP.x+sin(sw)*L,y=SWP.y-cos(sw)*L;const hi=st(abs(sw),.75,1.1);add({who:'kid',x,y:y-.42,z:SWP.z+.06,s:.8,dir:1,rot:sw,feet:[[.22,-.42+.0],[.36,-.38]],bob:0,eye:hi>.4?'wide':'happy',mouth:hi>.4?'open':'smile',talk:1,L:[-.33,-1.3],R:[.36,-1.3],look:[.4,-.1]});
  const am=swA.a,ph=cos((t-SW0)/SWT*2*PI),near=max(0,ph),hop=.34*st(am,.3,.7)*Math.pow(near,3),gx=SWP.x-sin(am)*L-.98,gy=topH(26.4,SWP.z)+.02+hop;
  // hands chase the back edge of the seat; they touch it at the end of each back-swing
  const hand=(ox,oy,sx)=>{const wx=x+cos(sw)*ox-sin(sw)*oy,wy=y+sin(sw)*ox+cos(sw)*oy;let hx=(wx-gx)/.95-sx,hy=-(wy-gy)/.95+1.17;const l=hypot(hx,hy),k=min(1,1.02/l);return [sx+hx*k,-1.17+hy*k,.02]};
  add({who:'girl',armC:'#dd74a4',x:gx,y:gy,z:SWP.z+.3,s:.95,dir:1,fs:1,eye:hop>.12?'wide':'dot',mouth:hop>.12?'open':'smile',talk:1,look:[.7,-.5*st(am,.3,.8)],L:hand(-.3,mix(.75,.04,near),-.2),R:hand(-.27,mix(.95,.24,near),.2),feet:hop>.03?[[-.16,-.02-hop*.3],[.06,.0]]:undefined})}
 return {A,dr}}
const SW0=39.75,SWT=1.42;function swA(t){const a=key(t,[[36,.12],[39.6,.2],[41,.45],[42.4,.62],[44,.82],[47,.84]]);swA.a=a;return -a*cos((t-SW0)/SWT*2*PI)}
// ---------------- light
const LG=[{a:0x2277d6,b:0x92c9f4,c:0xeef5f2,s:0xfff0d2,si:3.3,h:1.75,f:0xcfe2ee,d:[.45,.8,.55],tn:0xffffff,cl:0xffffff,w:0xffffff,e:1.0},{a:0x2a2a6a,b:0xb0577a,c:0xffb36b,s:0xffa45a,si:3.0,h:1.35,f:0xd98a78,d:[-.75,.3,.62],tn:0xf0cfc8,cl:0xffb9a0,w:0xd89a9a,e:1.0},{a:0x3b4a66,b:0x7a8696,c:0xb9bfc4,s:0xe6ecff,si:1.9,h:1.5,f:0x9aa5ae,d:[.2,.8,.6],tn:0xe2e6ee,cl:0x9aa3b0,w:0xb8c4cc,e:1.0}];
function light(t,fx){const du=t>=FIX&&t<51.68?1:0,storm=t<FIX?st(t,24,26.4)*(1-st(t,30.4,32.4))*.8:0;const X=LG[du],Y=LG[2],lc=(k,o)=>o.copy(C(X[k])).lerp(C(Y[k]),storm);lc('a',skyU.a.value);lc('b',skyU.b.value);lc('c',skyU.c.value);lc('s',sun.color);lc('f',scene.fog.color);lc('w',water.material.uniforms.l.value);skyU.sc.value.copy(sun.color).multiplyScalar(1-storm);sun.intensity=mix(X.si,Y.si,storm);hemi.intensity=mix(X.h,Y.h,storm);const c=C(0);lc('cl',c);clouds.forEach((m,i)=>{m.material.color.copy(c);const a=m.userData.a+t*.0035;m.position.x=cos(a)*m.userData.r;m.position.z=sin(a)*m.userData.r;m.lookAt(camera.position.x,m.position.y*.9,camera.position.z)});const d=V(...X.d).normalize();skyU.sd.value.copy(d);sun.position.copy(fx).addScaledVector(d,60);sun.target.position.copy(fx);const s=sun.shadow.camera,q=light.r||13;s.left=-q;s.right=q;s.top=q;s.bottom=-q;s.near=1;s.far=130;s.updateProjectionMatrix();renderer.toneMappingExposure=1.0;bgUpdate(t,du,storm);const tn=C(0);lc('tn',tn);return tn}
// ---------------- camera: one continuous move per world, joined through the eye
const CM=[[0,-1.5,.0,2.5,-1.15,-.42,0,50],[.75,-1.6,-.05,2.7,-1.1,-.4,0,50],[1.2,-1.9,.9,7.5,-1,-.2,0,54],[2.4,1.6,1.3,11.5,2.2,-.2,0,54],[4.1,.2,1.7,13.5,.8,-.2,0,58],[5.1,-9.6,1.6,6.6,-12.0,1.35,1.4,46],[7.1,-10.9,1.5,5.4,-12.25,1.35,1.5,44],[8.0,-13.3,1.6,3.6,-14.9,1.35,-2,48],[9.3,-13.5,1.55,3.1,-15.0,1.3,-2,48],[10.4,-8.6,3.3,4.6,6,.8,0,56],[12.3,11.6,1.75,4.6,14.3,1.25,0,50],[14.7,10.4,1.45,4.7,12.7,1.15,0,48],[16.0,8.3,.35,3.7,11.4,.55,0,52],[17.7,6.6,.3,4.4,10.0,.35,0,54],[19.7,3.4,.6,10.5,6.6,-.1,0,54],[20.7,-9.0,1.8,.75,-12.5,1.3,.25,58],[21.9,-9.6,1.75,.6,-12.5,1.4,.25,54],[22.9,3.0,.6,4.8,5.3,.3,0,50],[24.4,1.4,.9,6.4,4.4,-.1,0,52],[25.6,-1.5,2.6,17.5,.3,-.5,0,56],[26.5,-5.6,2.9,7.5,-9.5,.6,0,54],[27.2,-8.6,1.9,.7,-12.7,1.1,.55,56],[28.45,-8.9,2.0,.7,-12.6,1.2,.45,54],[29.1,-2.5,1.2,14.5,-1.0,.0,0,60],[30.2,1.5,-1.5,16,1.4,-3.0,0,62],[31.3,2.4,-6.6,13.5,1.9,-8.6,1,56],[33.0,1.7,-8.2,8.9,1.3,-8.7,3,48],[34.5,1.1,-8.3,6.6,1.05,-8.4,3.2,42],[35.6,1.145,-8.33,4.35,1.145,-8.33,3.2,40],[36.3,1.145,-8.33,3.3,1.145,-8.33,3.2,40]];
const CB=[[36.3,-24.6,3.35,-1.9,-25.1,3.3,-4.6,46],[37.6,-22.9,2.7,1.2,-24.6,2.6,-4.5,50],[39.4,-22.6,1.9,4.4,-24.3,2.0,-4.2,50],[41.6,-23.6,1.7,5.4,-24.6,2.2,-4.2,55],[44.0,-22.8,2.0,7.0,-24.35,2.7,-4.2,63],[45.2,-9.5,3.6,12.5,-4,.6,0,56],[46.8,.5,1.8,12.2,1.5,-.3,0,54],[49.0,5.6,.8,9.0,6.6,.1,0,54],[51.7,1.0,1.3,14,.8,-.3,0,58]];
const CD=[[51.7,-2.6,1.0,8.4,-.5,.3,0,54],[53.4,-3.0,.8,7.4,-.8,.25,0,54],[54.9,-1.6,1.2,8.6,.2,.3,0,54],[56.4,5.6,1.5,8.6,6.2,.4,0,52],[57.7,4.6,1.0,6.6,4.8,.2,0,50],[58.6,1.2,-.2,3.7,.8,-.3,.2,48],[59.5,1.0,-.15,4.0,.7,-.3,.2,50],[61.4,.3,1.4,12.5,.3,-.2,0,56]];
function camAt(t){const K=t<36.3?CM:t<51.7?CB:CD;let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=sat((t-a[0])/h),o=[];const m=(k,c)=>{if(k<=0||k>=K.length-1)return 0;const d0=(K[k][c]-K[k-1][c])/(K[k][0]-K[k-1][0]),d1=(K[k+1][c]-K[k][c])/(K[k+1][0]-K[k][0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)};for(let c=1;c<8;c++){const m0=m(i,c),m1=m(i+1,c),u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*a[c]+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*b[c]+(u3-u2)*h*m1)}return o}
const SHK=[[1.05,.5,.7],[28.87,.45,.9],[30.9,.25,.5]];
function setCam(t){const c=camAt(t);camera.position.set(c[0],c[1],c[2]);let l=V(c[3],c[4],c[5]);if(t>34.7&&t<36.3){const b=.09*.7*sin(t*2.6);l.y+=b;camera.position.y+=b}
 camera.position.x+=.05*sin(t*1.3);camera.position.y+=.035*sin(t*1.7+1);for(const [a,g,d] of SHK){const e=t-a;if(e>0&&e<d){const k=g*(1-e/d);camera.position.x+=k*sin(t*77);camera.position.y+=k*cos(t*69);}}
 if(t>15.2&&t<17.9){const e=((t-B0)%BT);camera.position.y+=.035*exp(-e*12)*sin(e*60)}camera.fov=c[6];camera.updateProjectionMatrix();camera.lookAt(l);camera.updateMatrixWorld()}
// ---------------- effects
const y0=onD(-1.7,1);for(let i=0;i<46;i++){const a=rng(i)*6.28,b=rng(i*3)*1.4,v=2+rng(i*5)*7;fire(1.05+rng(i*7)*.08,[-1.7,y0+.6,0],[cos(a)*cos(b)*v,sin(b)*v*.9,sin(a)*cos(b)*v],.35+rng(i*9)*.35,.35+rng(i*11)*.55,[0xfff3b0,0xffc23a,0xff7a1c,0xff4a12][i%4],0,1.2,4)}
for(let i=0;i<42;i++){const a=rng(i*2)*6.28,v=1+rng(i*5)*4.5;emit(1.18+rng(i*7)*.2,[-1.7,y0+.6,0],[cos(a)*v,1.2+rng(i*3)*3.5,sin(a)*v],.8+rng(i*9)*.7,.3+rng(i*11)*.45,[0x4a4644,0x6b6562,0x8c8783][i%3],0,.5,2.6)}
for(let k=0;k<20;k++){const tb=B0+k*BT;if(tb>28.6)break;for(let i=0;i<5;i++){const x=chX(tb)+OFF[i]-.3,h=tb>22;for(let j=0;j<4;j++)emit(tb,[x+(rng(k*7+j)-.5)*.3,onD(x,tb)+.06,.3],[(rng(j+k)-.5)*1.4,.5+rng(j*3+k)*(h?1.6:.8),(rng(j*5+k)-.2)*1],.42,.035+.045*rng(j*7+k)*(h?1.6:1),0xd9c4a0,2,1.2,2)}}
for(let k=0;k<6;k++){const tb=47.4+k*BT;for(let i=0;i<5;i++){const x=5.7-.9*(tb-47.4)+OFF[i]-.3;for(let j=0;j<7;j++)fire(tb,[x+(rng(k+j)-.5)*.2,onD(x,tb)+.05,.35],[(rng(j+k*3)-.5)*3,1+rng(j*3+k)*2.4,(rng(j*5+k)-.2)*2],.4,.045+.04*rng(j),0xffd35a,7,0,1)}}
for(const [sx,sz] of [[-1,-1],[-1,1],[1,-1],[1,1]])for(let j=0;j<12;j++)emit(28.85,[sx*BX,3.8,sz*BW],[(rng(j+sx)-.5)*5,rng(j*3)*3,(rng(j*5+sz)-.5)*4],.8,.05+.06*rng(j*7),0xd9b778,9);
for(let i=0;i<26;i++)emit(28.87,[(rng(i)-.5)*9,-.4,0],[(rng(i*3)-.5)*5,1+rng(i*5)*6,(rng(i*7)-.3)*5],1.9,.1+.08*rng(i*9),0xa87a4a,9.8);
fl.forEach((f,i)=>{const [x,z]=LAND[i];for(let j=0;j<44;j++){const a=rng(j+i*50)*6.28,v=.6+rng(j*3+i)*2.6;emit(f.tl+rng(j)*.05,[x,WY,z],[cos(a)*v,3+rng(j*7+i)*5.5,sin(a)*v],1.15,.045+.08*rng(j*9),j%3?0xeaf8fb:0x9fd8e6,11)}});
for(const s of [-1,1])for(let j=0;j<40;j++)emit(KB+1.1+rng(j)*.4,[s*(BX-1.6+rng(j*3)),-5+rng(j*5)*3-4,(rng(j*7)-.5)*2.5],[-s*rng(j*9)*2.5,1+rng(j*2)*3,(rng(j)-.5)*3],1,.1+.16*rng(j*4),0xcdb8a2,3,.7,1.5);
// ---------------- frame
const slots=[];for(let i=0;i<9;i++)slots.push(new Bill(i<6?640:512));const big=new Bill(1024);
const comp=document.getElementById('o'),ox=comp.getContext('2d'),OW=1080,OH=1920;ox.imageSmoothingQuality='high';
const CAP=__CAP__;
function render3(t){uT.value=t;setCam(t);const c=camAt(t);const fx=V(c[3],c[4],c[5]);const wide=hypot(c[0]-c[3],c[2]-c[5]);light.r=min(16,max(6,wide*1.05));const tint=light(t,fx);bridge(t);parts(t);
 bomb.visible=t<1.05;if(t<1.05){bomb.position.set(-1.7,onD(-1.7,t)+.55,0);const k=1+.06*sin(t*34)*t;bomb.scale.setScalar(k)}
 swG.rotation.z=swA(t);const right=V(1,0,0).applyQuaternion(camera.quaternion);const {A,dr}=actors(t);slots.forEach(s=>s.m.visible=false);big.m.visible=false;
 const ds=A.map(a=>[a,hypot(a.x-camera.position.x,a.y+1-camera.position.y,a.z-camera.position.z)]).sort((p,q)=>p[1]-q[1]);const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));let k=0,ub=false;for(const [a,d] of ds){const vis=fr.intersectsSphere(new THREE.Sphere(V(a.x,a.y+1,a.z),1.6));if(!vis&&d>9)continue;const f=a.fs||(a.dir||1)*(right.x>=0?1:-1);if(!ub&&vis){big.show(a,tint,f);ub=true}else if(k<slots.length)slots[k++].show(a,tint,f)}
 drum.visible=!!dr;if(dr){drum.position.set(dr.x,dr.y,dr.z);drum.rotation.set(0,0,dr.r);if(t<2.2)drum.visible=false}
 s5.visible=t>34;renderer.render(scene,camera)}
function overlay(t){const g=ox;if(t>35.2&&t<37.3){const fc=t<36.3;const q=fc?0:st(t,36.3,37.2);if(fc&&t>36.0){g.fillStyle=`rgba(21,18,15,${sat((t-36.0)/.25)})`;g.fillRect(0,0,OW,OH)}if(!fc){g.save();g.fillStyle='#15120f';g.beginPath();g.rect(0,0,OW,OH);g.ellipse(OW/2,OH*.42,1+q*1500*.9,1+q*1500,0,0,2*PI,true);g.fill('evenodd');g.restore()}}
 const v=g.createRadialGradient(540,900,650,540,960,1250);v.addColorStop(0,'rgba(10,6,20,0)');v.addColorStop(1,'rgba(10,6,20,.38)');g.fillStyle=v;g.fillRect(0,0,OW,OH);
 for(const [a,b,s] of CAP)if(t>=a&&t<b){g.font='66px "Archivo Black"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.strokeStyle='#0c0a09';g.lineWidth=15;g.strokeText(s,540,1345);g.shadowColor='transparent';g.shadowOffsetY=0;g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,540,1345)}}
window.setFrame=(t,nocap)=>{const DS=[[51.7,.3]];let pre=null;for(const [a,d] of DS)if(t>=a&&t<a+d){render3(a-.01);ox.globalAlpha=1;ox.drawImage(renderer.domElement,0,0,OW,OH);pre=(t-a)/d}render3(t);ox.globalAlpha=pre===null?1:max(.02,ease(pre));ox.drawImage(renderer.domElement,0,0,OW,OH);ox.globalAlpha=1;if(!nocap)overlay(t);return 1};
window.ready=true;
