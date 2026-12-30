// ==== dunya: karli koy (x=0), dev kafa kesiti (HX), kulak zari tuneli (DX), kapi (KX), hucre bahcesi (GX), yatak odasi (BX)
const HX=300,DX=420,KX=540,GX=660,BX=780;
const DD=new THREE.Object3D();const grp=(p=scene)=>{const g=new THREE.Group();p.add(g);return g};
const T_=(t,a,b)=>{const m=t.clone();m.wrapS=m.wrapT=THREE.RepeatWrapping;m.repeat.set(a,b);m.needsUpdate=true;return m};
const bas=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:c,toneMapped:false},o));
const inkM=bas(0x15120f);
const INS=(g,m,n,p=scene)=>{const q=new THREE.InstancedMesh(g,m,n);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;p.add(q);let k=0;return {q,b(){k=0},add(x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,c){if(k>=n)return;DD.position.set(x,y,z);DD.rotation.set(rx,ry,rz);DD.scale.set(sx,sy,sz);DD.updateMatrix();q.setMatrixAt(k,DD.matrix);if(c)q.setColorAt(k,c);k++},e(){q.count=k;q.instanceMatrix.needsUpdate=true;if(q.instanceColor)q.instanceColor.needsUpdate=true}}};
// ---- snow
const snT=cv(512,512,(g,w,h)=>{g.fillStyle='#f4f8ff';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const x=rng(i*3)*w,y=rng(i*5)*h,r=1+rng(i*7)*5;g.fillStyle=rng(i*11)<.5?'rgba(150,180,230,.16)':'rgba(255,255,255,.7)';g.beginPath();g.ellipse(x,y,r*2.2,r,0,0,7);g.fill()}});
const snowM=std(0xf2f6ff,{map:T_(snT,1,1),roughness:.75,emissive:0x8fa8e0,emissiveIntensity:.20}),snowP=std(0xf6f9ff,{roughness:.7,emissive:0x8fa8e0,emissiveIntensity:.20});
const VIL=grp();
const gh=(x,z)=>{const r=hypot(x*.8,z<0?z+2:z*1.1),f=st(r,9,40);return f*(9*fb2(x*.03+3,z*.035+8)-2.2)*(z>0?.35:1)+st(r,60,220)*34*fb2(x*.012+5,z*.012+2)+.10*fb2(x*.9,z*.9)*st(hypot(x,z),2,5)};
{const g=new THREE.PlaneGeometry(2,2,150,150).rotateX(-PI/2),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++){const q=v=>Math.sign(v)*(abs(v)*36+Math.pow(abs(v),3.2)*260);const x=q(a.getX(i)),z=q(a.getZ(i));a.setXYZ(i,x,gh(x,z)-.04,z);u.setXY(i,x/6,z/6)}g.computeVertexNormals();const m=new THREE.Mesh(g,snowM);m.receiveShadow=true;m.frustumCulled=false;VIL.add(m)}
// far mountains
for(let i=0;i<11;i++){const a=-2.75+i*.235,r=215+40*rng(i),h=48+44*rng(i*3);const g=new THREE.ConeGeometry(48+20*rng(i*5),h,26,14),p=g.attributes.position,c=[];for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),n=(fb2(x*.09+i*7,z*.09+y*.06)-.5)*22*(1-(y/h+.5)*.6);p.setXYZ(k,x+n,y+n*.4,z+n*.6);const s=y/h+.5+n*.012>.42?1:0;const q=C(s?0xf4f6ff:0x5a78b4);c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();const m=new THREE.Mesh(g,std(0xffffff,{vertexColors:true}));m.position.set(cos(a)*r,h*.32,sin(a)*r);VIL.add(m)}
// pines
{const cone=new THREE.ConeGeometry(1,1,11,1),PN=INS(cone,std(0xffffff,{roughness:.9}),700,VIL),TK=INS(new THREE.CylinderGeometry(.16,.2,1,8),std(0x5a3a26),140,VIL);const G=[0x1f6a58,0x2a7a5a,0x185a54].map(C),S=C(0xf4f8ff);PN.b();TK.b();let k=0;for(let i=0;i<400&&k<130;i++){const x=(rng(i*3)-.5)*110,z=-7-rng(i*5)*62;if(abs(x)<9&&z>-13)continue;const h=3.4+3.2*rng(i*7),y=gh(x,z)-.1;TK.add(x,y+.5,z,1,1.2,1);for(let j=0;j<3;j++){const r=(1.45-.38*j)*h*.26,Y=y+h*(.30+.235*j);PN.add(x,Y,z,r,h*.42,r,0,j+i,0,G[i%3]);PN.add(x,Y+h*.10,z,r*.70,h*.26,r*.70,.05,j+i,0,S)}k++}PN.e();TK.e()}
// ---- houses
const RA=atan2(1.75,2.35),HZ=-2,RY=4.72;
const winL=new THREE.MeshStandardMaterial({color:0xffd890,emissive:0xffa63a,emissiveIntensity:.75,roughness:.2});
const tileT=cv(512,512,(g,w,h)=>{g.fillStyle='#b8452e';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<9;i++){const x=i*64+(j%2)*32,y=j*64;g.fillStyle=['#c8553a','#b04028','#d0623f','#a83a26'][floor(rng(i*7+j*13)*4)];g.beginPath();g.moveTo(x+3,y);g.lineTo(x+3,y+40);g.arc(x+32,y+40,29,PI,0,true);g.lineTo(x+61,y);g.fill();g.strokeStyle='rgba(50,15,10,.7)';g.lineWidth=5;g.stroke()}});
const stT=T_(rockT,.5,.2);
function win3(p,x,y,z,w,h,sh){const g=grp(p);g.position.set(x,y,z);box(w+.24,h+.24,.10,woodW,0,0,0,g);const gl=box(w,h,.06,winL,0,0,.05,g);box(.06,h,.05,woodW,0,0,.10,g);box(w,.06,.05,woodW,0,.05,.10,g);box(w+.40,.10,.26,woodW,0,-h/2-.14,.08,g);const s=rbox(w+.36,.12,.24,.05,snowP,0,-h/2-.04,.10,g);for(const k of [-1,1]){const q=box(w*.48,h+.2,.07,std(sh,{map:woodT}),k*(w*.5+w*.24+.14),0,.03,g);for(let i=-3;i<4;i++)box(w*.38,.035,.03,std(C(sh).multiplyScalar(.6)),k*(w*.5+w*.24+.14),i*h*.14,.08,g)}return g}
function house(x,o){const G=grp(VIL);G.position.set(x,0,HZ);const wal=std(o.c,{roughness:.9}),W=4.4;
 box(W+.16,.8,3.76,std(0xd8d4d0,{map:stT}),0,.36,0,G);box(W,2.3,3.6,wal,0,1.85,0,G);
 for(const k of [-1,-.02,1])box(.16,2.3,.10,wood,k*(W/2-.08),1.85,1.82,G);box(W,.16,.12,wood,0,2.92,1.82,G);box(W,.14,.10,wood,0,.80,1.84,G);
 const gs=new THREE.Shape();gs.moveTo(-1.8,0);gs.lineTo(1.8,0);gs.lineTo(0,1.42);const gg=new THREE.ExtrudeGeometry(gs,{depth:W,bevelEnabled:false});const gm=new THREE.Mesh(gg,wal);gm.rotation.y=PI/2;gm.position.set(-W/2,2.98,0);gm.castShadow=true;G.add(gm);
 for(const s of [-1,1]){const r=box(5.1,.14,2.98,std(0xffffff,{map:T_(tileT,3,1.6)}),0,3.60,s*1.19,G);r.rotation.x=s*RA;if(s<0){const q=rbox(4.95,2.8,.30,.14,snowP,0,3.60+.18,-1.19-.12,G);q.rotation.x=PI/2-RA}}
 box(5.16,.16,.10,woodD,0,2.76,2.36,G);
 const slab=grp(G),q=rbox(4.95,2.75,.30,.14,snowP,0,0,0,slab);q.rotation.x=-(PI/2-RA);for(let i=0;i<9;i++){const b=sph(.24+.06*rng(i+x),snowP,-2.2+i*.55,-.80,1.09,slab);b.scale.set(1.3,.75,.8)}slab.position.set(0,3.60+.18,1.19+.12);G.userData.slab=slab;
 const rd=cyl(.20,.20,5.0,snowP,0,4.50,0,G,16);rd.rotation.z=PI/2;for(const s of [-1,1])sph(.20,snowP,s*2.5,4.50,0,G);
 for(let i=0;i<13;i++){const l=.16+.32*rng(i*3+x),c=new THREE.Mesh(new THREE.ConeGeometry(.05,l,7).rotateX(PI),refl(0xc8e8ff,.05,.1,{transparent:true,opacity:.85}));c.position.set(-2.35+i*.39,2.70-l/2,2.36);G.add(c)}
 // chimney
 const cx=o.ch;box(.62,1.7,.62,std(0xd8a890,{map:stT}),cx,4.75,-.85,G);box(.78,.14,.78,std(0x8a5a48),cx,5.62,-.85,G);rbox(.80,.80,.16,.12,snowP,cx,5.75,-.85,G).rotation.x=-PI/2;
 // door
 const dx=o.dx;box(1.16,2.12,.12,woodW,dx,1.12,1.86,G);box(.96,1.96,.14,refl(o.d,.45,.05),dx,1.06,1.90,G);for(const y of [.62,1.5])rbox(.66,.62,.06,.08,refl(C(o.d).multiplyScalar(.72),.5,.05),dx,y,1.98,G);sph(.055,refl(0xffd24a,.2,.8),dx+.36,1.05,2.02,G);
 const wr=new THREE.Mesh(new THREE.TorusGeometry(.20,.065,10,24),std(0x1f7a4a));wr.position.set(dx,1.56,2.05);G.add(wr);for(let i=0;i<6;i++)sph(.035,refl(0xe8202a,.2,.1),dx+cos(i)*.2,1.56+sin(i)*.2,2.12,G);
 box(1.5,.16,.6,std(0xb8b4b0,{map:stT}),dx,.06,2.15,G);
 const s=sign(o.s,o.sw||1.9,.52,{p:G,bg:o.sb,bd:'#fff6e0',c:'#fff6e0',c2:'#ffd84a'});s.position.set(dx,2.50,1.98);
 const ws=o.w.map(a=>win3(G,a,1.75,1.86,.92,1.05,o.sh));const wS=win3(G,0,1.8,0,.9,1.0,o.sh);wS.rotation.y=o.side*PI/2;wS.position.x=o.side*(W/2+.04);
 G.userData.w=ws;return G}
const HA=house(-3.15,{c:0xf6e6c4,d:0x2a6fb0,s:'MUHTARLIK',sb:'#b02a24',ch:-1.55,dx:.85,w:[-1.05],sh:0x2f8f78,side:1});
const HB=house(3.15,{c:0xa8d4e8,d:0xc8402e,s:'YUMURTACI|RIZA',sb:'#5a2a80',ch:1.55,dx:-.85,w:[1.05],sh:0xe08a2a,side:-1});
// background houses
[[-11,-9,.5,0xf0b8a0],[-6,-13,-.2,0xd8e4a8],[1,-12.5,.15,0xf4d890],[8,-14,-.3,0xc8b8e8],[13,-9,-.5,0xf4e8d8],[-16,-15,.4,0xa8d0c8],[18,-17,-.4,0xf0c0b0],[3,-21,0,0xe8e0c0],[-9,-22,.2,0xc0d8f0]].forEach(([x,z,r,c],i)=>{const g=grp(VIL);g.position.set(x,gh(x,z)-.15,z);g.rotation.y=r;box(3.6,2.5,3.2,std(c),0,1.25,0,g);const gs=new THREE.Shape();gs.moveTo(-1.6,0);gs.lineTo(1.6,0);gs.lineTo(0,1.4);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(gs,{depth:3.6,bevelEnabled:false}),std(c));m.rotation.y=PI/2;m.position.set(-1.8,2.5,0);g.add(m);for(const s of [-1,1]){const q=rbox(4.2,2.6,.34,.16,snowP,0,3.24,s*.98,g);q.rotation.x=-s*(PI/2-.72)}for(const k of [-1,1]){box(.95,1.05,.08,woodW,k*.95,1.35,1.6,g);box(.75,.85,.08,winL,k*.95,1.35,1.63,g);box(.05,.85,.1,woodW,k*.95,1.35,1.65,g)}box(.7,1.5,.1,wood,0,.75,1.6,g);box(.5,1.4,.5,std(0xb07a68),1.1,4.0,-.5,g);box(.6,.14,.6,snowP,1.1,4.75,-.5,g)});
// yard: fence, snowman, wood pile, path, ladder, banner
for(const s of [-1,1])for(let i=0;i<9;i++){const x=s*(1.6+i*.72),z=4.6;box(.14,.9,.10,woodD,x,.45,z,VIL);rbox(.22,.16,.12,.05,snowP,x,.95,z,VIL);if(i<8)for(const y of [.35,.68])box(.74,.09,.06,wood,x+s*.36,y,z-.02,VIL)}
const SNM=grp(VIL);{SNM.position.set(6.35,0,1.4);sph(.68,snowP,0,.52,0,SNM);sph(.48,snowP,0,1.38,0,SNM);sph(.36,snowP,0,2.02,0,SNM);const n=new THREE.Mesh(new THREE.ConeGeometry(.075,.42,10).rotateX(PI/2),refl(0xff7a1a,.5,0));n.position.set(0,2.0,.5);SNM.add(n);for(const s of [-1,1]){sph(.045,inkM,s*.13,2.12,.32,SNM);tubeM([[s*.4,1.5,0],[s*.85,1.8,.1],[s*1.1,2.15,.1]],.035,woodD,SNM)}for(let i=0;i<3;i++)sph(.05,inkM,0,1.15+i*.2,.45-.03*i,SNM);cyl(.42,.42,.06,std(0x22252e),0,2.30,0,SNM,24);cyl(.27,.29,.42,std(0x22252e),0,2.52,0,SNM,24);cyl(.30,.30,.09,std(0xc8202a),0,2.38,0,SNM,24);const sc=new THREE.Mesh(new THREE.TorusGeometry(.33,.09,10,26).rotateX(PI/2),std(0x2a9a6a));sc.position.y=1.74;SNM.add(sc);box(.16,.6,.07,std(0x2a9a6a),.2,1.45,.42,SNM)}
for(let j=0;j<4;j++)for(let i=0;i<6-j;i++){const c=cyl(.15,.15,.9,std(0xc89a6a,{map:barkT}),-6.6+i*.31+j*.155,.16+j*.27,.55,VIL,12);c.rotation.x=PI/2;const e=cyl(.13,.13,.02,std(0xf0c890),-6.6+i*.31+j*.155,.16+j*.27,1.01,VIL,14);e.rotation.x=PI/2}rbox(1.9,.9,.16,.08,snowP,-5.8,1.22,.55,VIL).rotation.x=-PI/2;
const LADD=grp(VIL);{for(const s of [-1,1])box(.09,5.3,.09,woodW,s*.3,2.65,0,LADD);for(let i=0;i<13;i++)box(.6,.07,.07,wood,0,.35+i*.39,0,LADD);LADD.position.set(-5.32,0,1.75);LADD.rotation.x=-.48}
const BAN=sign('HOŞ GELDİN|YENİ YIL',2.6,1.0,{p:VIL,bg:'#c8202a',bd:'#ffd84a',c:'#ffffff',c2:'#ffd84a'});BAN.position.set(4.4,1.55,4.75);for(const k of [-1,1])box(.13,1.6,.13,wood,4.4+k*1.0,.6,4.68,VIL);rbox(2.7,.18,.24,.07,snowP,4.4,2.13,4.75,VIL);
// string lights between houses
const LGT=[];{const N=17;const P=[];for(let i=0;i<=N;i++){const u=i/N,x=mix(-1.0,1.0,u);P.push([x*1.0,3.0-.35*4*u*(1-u),.42])}tubeM(P,.02,inkM,VIL);}
{for(const [G,s] of [[HA,1],[HB,-1]])for(let i=0;i<12;i++){const m=bas([0xff4a4a,0xffd84a,0x5ad86a,0x5ab8ff][i%4]);const q=sph(.075,m,-2.35+i*.427,2.62,2.44,G);q.castShadow=false;LGT.push([m,i%4])}}
// pile that buries the muhtar
const PILE=grp(VIL);{for(let i=0;i<16;i++){const a=i*2.4,r=sqrt(i/16)*.95;const q=sph(.52-.12*rng(i),snowP,cos(a)*r,.30+.62*(1-r),sin(a)*r*.75+.10,PILE);q.scale.y=.9}const m=sph(1.0,snowP,0,.35,.05,PILE);m.scale.set(1.15,1.0,.85)}
// falling flakes
const FLK=INS(new THREE.IcosahedronGeometry(1,0),bas(0xffffff,{fog:false}),260);FLK.q.castShadow=false;
// sound rings (reused everywhere)
const RNGS=Array.from({length:14},()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.055,8,56),bas(0xffe04a,{transparent:true,fog:false,depthWrite:false}));m.visible=false;m.renderOrder=4;scene.add(m);return m});let rgi=0;
const rng3=(x,y,z,r,ry,rz,op,c,fl=1)=>{if(rgi>=14||op<=.01)return;const m=RNGS[rgi++];m.visible=true;m.position.set(x,y,z);m.rotation.set(0,ry,rz,'ZYX');m.scale.set(r*fl,r,r);m.material.opacity=op;m.material.color.set(c)};
// ==== giant head, profile to -x
const HEAD=grp();HEAD.position.x=HX;const PINK=refl(0xff8fa0,.35,0,{envMapIntensity:.5}),PNK2=refl(0xf0607a,.4,0,{envMapIntensity:.4}),FLESH=std(0x8a1830,{roughness:.7});let JAW,UPB,CUT_=[],CUB_=[];
{const cr=refl(0xfff4e0,.5,0,{envMapIntensity:.5}),red=refl(0xe8202c,.28,.05),ora=refl(0xffa81e,.25,.05);
 const h=sph(2.45,cr,0,4.1,0,HEAD);h.scale.z=.78;const no=new THREE.Mesh(new THREE.SphereGeometry(2.45,40,30),new THREE.MeshBasicMaterial({color:0x15120f,side:THREE.BackSide}));no.position.y=4.1;no.scale.set(1.025,1.025,.80);HEAD.add(no);
 // comb
 for(const [x,y,s] of [[-1.35,6.45,.62],[-.45,6.95,.80],[.55,6.85,.74],[1.35,6.25,.58]]){const q=sph(s,red,x,y,0,HEAD);q.scale.set(.85,1.25,.45)}
 // hackle feathers
 for(let j=0;j<8;j++)for(let i=0;i<13;i++){const x=-2.0+i*.33+(j%2)*.16,q=new THREE.Mesh(new THREE.SphereGeometry(1,14,12).scale(.27,.85,.30),refl([0xf0902a,0xffb83a,0xe0701e,0xffc85a][(i+j)%4],.45,.05));const e=x/2.3;q.position.set(x*1.05,2.0-j*.62,.95*sqrt(max(0,1-e*e))+.25+j*.10);q.rotation.x=-.18;q.castShadow=true;HEAD.add(q)}
 box(4.5,6,1.5,std(0xd0781e),0,-1.3,0,HEAD);
 // beak
 const cone=(l,r)=>{const g=new THREE.ConeGeometry(r,l,26);g.rotateZ(PI/2);g.translate(-l/2,0,0);return g};
 const up=new THREE.Mesh(cone(2.0,.80),ora);up.position.set(-2.0,4.35,.1);up.scale.set(1,.72,.72);up.rotation.z=.10;up.castShadow=true;HEAD.add(up);UPB=up;
 JAW=grp(HEAD);JAW.position.set(-1.95,4.05,.1);const lo=new THREE.Mesh(cone(1.65,.74),refl(0xf08a14,.3,.05));lo.scale.set(1,.55,.72);lo.position.y=-.18;lo.castShadow=true;JAW.add(lo);const tg=sph(.42,refl(0xff6a80,.3,0),-.55,.02,0,JAW);tg.scale.set(1.3,.3,.6);
 for(const [x,y,s] of [[-.25,-1.0,.48],[.2,-.95,.38]]){const q=sph(s,red,x,y,.25,JAW);q.scale.set(.8,1.5,.5)}
 const mo=sph(.75,FLESH,-1.75,4.05,.1,HEAD);mo.scale.z=.7;
 // eye
 const e=sph(.50,refl(0xffffff,.1,0),-1.05,4.95,1.40,HEAD);e.scale.z=.4;const e2=sph(.54,inkM,-1.05,4.95,1.36,HEAD);e2.scale.z=.36;sph(.20,inkM,-1.12,4.95,1.50,HEAD).scale.z=.5;sph(.06,bas(0xffffff),-1.18,5.03,1.61,HEAD);
 // cutaway: canal opens at right (outside), drum at left
 const P=grp(HEAD);P.position.set(1.02,3.75,1.93);rbox(3.25,2.5,.30,.5,inkM,0,0,-.06,P);rbox(3.10,2.35,.34,.45,FLESH,0,0,0,P);
 for(const s of [-1,1]){rbox(3.0,.62,.30,.25,PINK,.02,s*.84,.22,P);for(let i=0;i<6;i++)sph(.13,PNK2,-1.15+i*.46,s*.60,.33,P)}
 for(const s of [-1,1]){const q=grp(P);q.position.set(.55,s*.62,.30);const b=sph(.5,PNK2,0,0,0,q);b.scale.set(1.15,1,.62);const b2=sph(.3,PINK,.45,s*.1,.05,q);b2.scale.set(1,1,.6);const b3=sph(.3,PINK,-.45,s*.1,.05,q);b3.scale.set(1,1,.6);CUB_.push([q,s])}
 const dr=rbox(.16,1.15,.34,.07,refl(0xfff0b8,.3,0),-1.22,0,.28,P);HEAD.userData.dr=dr;const r=sign('KULAK',1.25,.42,{p:P,bg:'#ffd84a',bd:'#15120f',c:'#15120f'});r.position.set(.85,1.52,.30);
 const zr=sign('KULAK ZARI',1.5,.36,{p:P,bg:'#fff6e0',bd:'#15120f',c:'#b02a24'});zr.position.set(-1.02,1.50,.30)}
// ==== ear drum tunnel along -z
const TUN=grp();TUN.position.x=DX;let DRM,CURT;{const pr=[];for(let i=0;i<=70;i++)pr.push(new THREE.Vector2(2.75+.16*sin(i*.9)+.25*Math.pow(i/70,3),i*.17));const t=new THREE.Mesh(new THREE.LatheGeometry(pr,46).rotateX(PI/2),refl(0xf07890,.42,0,{side:THREE.BackSide,envMapIntensity:.5}));t.position.z=-4.4;t.receiveShadow=true;TUN.add(t);
 const bk=new THREE.Mesh(new THREE.CircleGeometry(3.3,40),FLESH);bk.position.z=-4.35;TUN.add(bk);const rim=new THREE.Mesh(new THREE.TorusGeometry(2.12,.20,14,60),refl(0xffc02a,.2,.6));rim.position.z=-3.9;rim.castShadow=true;TUN.add(rim);
 const dT=cv(512,512,(g)=>{const q=g.createRadialGradient(256,256,20,256,256,256);q.addColorStop(0,'#fff8dc');q.addColorStop(.8,'#ffe6b0');q.addColorStop(1,'#e8b070');g.fillStyle=q;g.fillRect(0,0,512,512);g.strokeStyle='rgba(200,90,70,.35)';g.lineWidth=4;for(let i=0;i<14;i++){const a=i*.449;g.beginPath();g.moveTo(256+cos(a)*60,256+sin(a)*60);g.quadraticCurveTo(256+cos(a+.15)*160,256+sin(a+.15)*160,256+cos(a)*250,256+sin(a)*250);g.stroke()}g.strokeStyle='rgba(180,80,60,.5)';g.lineWidth=7;for(const r of [70,140]){g.beginPath();g.arc(256,256,r,0,7);g.stroke()}});
 DRM=new THREE.Mesh(new THREE.SphereGeometry(2.05,40,20,0,2*PI,0,PI/2).rotateX(PI/2),std(0xffffff,{roughness:.5}));DRM.material.map=dT;{const a=DRM.geometry.attributes.position,u=DRM.geometry.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,a.getX(i)/4.1+.5,a.getY(i)/4.1+.5)}DRM.position.z=-3.9;DRM.scale.z=.14;DRM.receiveShadow=true;TUN.add(DRM);
 for(let i=0;i<12;i++){const a=i*PI/6,q=cyl(.09,.09,.3,CHR,cos(a)*2.12,sin(a)*2.12,-3.72,TUN,12);q.rotation.x=PI/2}
 CURT=grp(TUN);const s=new THREE.Shape();s.absarc(0,0,2.42,0,PI);for(let i=0;i<6;i++){const x0=-2.42+i*.8067;s.quadraticCurveTo(x0+.403,-.42,x0+.8067,0)}const cg=new THREE.ExtrudeGeometry(s,{depth:.35,bevelEnabled:true,bevelSize:.10,bevelThickness:.16,bevelSegments:4,curveSegments:26});const cm=new THREE.Mesh(cg,refl(0xff7a94,.3,0,{envMapIntensity:.6}));cm.castShadow=cm.receiveShadow=true;CURT.add(cm);for(let i=0;i<5;i++)for(let j=0;j<3;j++){if(abs(i-2)*.8>2.0-j*.5)continue;sph(.17,PINK,(i-2)*.8,.35+j*.65,.52,CURT).scale.z=.4}}
// ==== door
const DOR=grp();DOR.position.x=KX;let LEAF_,HJ,SGA,SGK;{const wl=std(0xf4a0b0,{roughness:.8}),pad_=refl(0xff94a8,.4,0,{envMapIntensity:.4});const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,24).rotateX(-PI/2),std(0xc8485e,{map:T_(cv(256,256,(g)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#ffffff':'#d8c0c8';g.fillRect(i*128,j*128,128,128)}}),14,9),roughness:.35}));fl.receiveShadow=true;DOR.add(fl);
 box(14,9,.3,wl,-8.2,4.5,-1.6,DOR);box(14,9,.3,wl,8.2,4.5,-1.6,DOR);box(2.5,5.2,.3,wl,0,6.55,-1.6,DOR);for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=-5.4+i*1.8,y=.95+j*1.8;if(abs(x)<1.5&&y<4.4)continue;const q=rbox(1.7,1.7,.26,.35,pad_,x,y,-1.42,DOR);sph(.09,refl(0xffd24a,.2,.7),x,y,-1.26,DOR)}
 box(8,8,.2,std(0x4a1020),0,3,-6,DOR);const gl=new THREE.Mesh(new THREE.CircleGeometry(1.5,36),std(0xffe6b0,{emissive:0xffb050,emissiveIntensity:.6}));gl.position.set(0,2.0,-5.8);DOR.add(gl);
 for(const s of [-1,1])rbox(.26,4.1,.5,.08,refl(0xffc83a,.3,.3),s*1.33,2.0,-1.45,DOR);rbox(2.95,.28,.5,.08,refl(0xffc83a,.3,.3),0,4.05,-1.45,DOR);
 LEAF_=grp(DOR);LEAF_.position.set(-1.2,0,-1.45);const d=refl(0xd83a58,.3,.05);rbox(2.36,3.86,.18,.06,d,1.2,1.96,0,LEAF_);for(const y of [1.0,2.95])rbox(1.8,1.45,.10,.25,refl(0xff7a94,.35,0),1.2,y,.10,LEAF_);
 const hb=grp(LEAF_);hb.position.set(1.92,1.98,.30);cyl(.24,.24,.12,refl(0xffd24a,.2,.7),0,0,-.10,hb,24).rotation.x=PI/2;const ora=refl(0xffa81e,.22,.1);const cn=(l,r,o)=>{const g=new THREE.ConeGeometry(r,l,20);g.rotateZ(PI/2);g.translate(-l/2,0,0);const m=new THREE.Mesh(g,o);m.castShadow=true;return m};const u=cn(.95,.26,ora);u.position.set(.12,.08,.12);hb.add(u);HJ=grp(hb);HJ.position.set(.12,-.02,.12);const l=cn(.78,.20,refl(0xf08a14,.3,.05));l.position.y=-.06;HJ.add(l);const wt=sph(.16,refl(0xe8202c,.3,0),-.10,-.30,0,HJ);wt.scale.y=1.4;for(let i=0;i<3;i++)sph(.13,refl(0xe8202c,.3,0),.22-i*.16,.36+.06*(i%2),.06,hb).scale.z=.5;
 const s=sign('KULAK KANALI|GÜRÜLTÜ GİREMEZ',3.5,1.15,{p:DOR,bg:'#fff6e0',bd:'#c8202a',c:'#15120f',c2:'#c8202a'});s.position.set(0,5.05,-1.15);SGA=sign('AÇIK',1.3,.55,{p:DOR,bg:'#1f9a4a',bd:'#ffffff',c:'#ffffff',em:.6});SGK=sign('KAPALI',1.6,.55,{p:DOR,bg:'#d8202a',bd:'#ffffff',c:'#ffffff',em:.6});SGA.position.set(0,6.05,-1.1);SGK.position.set(0,6.05,-1.1)}
// ==== garden of hearing cells
const GAR=grp();GAR.position.x=GX;{const f=new THREE.Mesh(new THREE.PlaneGeometry(44,26).rotateX(-PI/2),std(0x3a7a9a,{roughness:.5}));f.receiveShadow=true;GAR.add(f);const w=new THREE.Mesh(new THREE.PlaneGeometry(44,18),std(0x2a4a9a));w.position.set(0,8,-6);GAR.add(w);
 // spiral (cochlea) relief on the wall
 for(const x of [-.2,6.2]){const P=[];for(let i=0;i<60;i++){const a=i*.21,r=.35+i*.034;P.push([x+cos(a)*r,5.4+sin(a)*r,-5.7])}const q=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(a=>V(...a))),160,.20,10),refl(x<1?0xffb0c8:0xb8b0c8,.4,0));q.castShadow=true;GAR.add(q)}
 const pl=(x,c,s,sb)=>{const g=grp(GAR);g.position.x=x;rbox(3.7,.95,1.5,.14,std(c,{map:woodT}),0,.5,0,g);box(3.4,.10,1.2,std(0x4a2a1c),0,.96,0,g);for(let i=0;i<26;i++)sph(.09+.05*rng(i),std(0x5a3624),-1.6+rng(i*3)*3.2,1.0,-.5+rng(i*5)*1.0,g);const q=sign(s,2.2,.56,{p:g,bg:sb,bd:'#fff6e0',c:'#ffffff'});q.position.set(0,.5,.80)};pl(0,0x7ac86a,'KUŞ KULAĞI','#1f8a4a');pl(6.0,0xb0a8a0,'İNSAN KULAĞI','#5a5a72');
}
// ==== bedroom
const ROOM=grp();ROOM.position.x=BX;let QUI,LMP;const CEI=4.75;{const f=new THREE.Mesh(new THREE.PlaneGeometry(14,12).rotateX(-PI/2),std(0xffffff,{map:T_(woodT,4,3)}));f.receiveShadow=true;ROOM.add(f);const wp=cv(512,512,(g)=>{g.fillStyle='#3f8f8a';g.fillRect(0,0,512,512);for(let i=0;i<8;i++){g.fillStyle=i%2?'#4a9c96':'#398580';g.fillRect(i*64,0,64,512)}for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=i*64+32,y=j*64+(i%2)*32+16;g.fillStyle='#ffd88a';for(let k=0;k<5;k++){g.beginPath();g.arc(x+cos(k*1.257)*7,y+sin(k*1.257)*7,5,0,7);g.fill()}g.fillStyle='#e8503a';g.beginPath();g.arc(x,y,4,0,7);g.fill()}});
 const w=new THREE.Mesh(new THREE.PlaneGeometry(14,CEI),std(0xffffff,{map:T_(wp,3.4,1.2)}));w.position.set(0,CEI/2,-3);w.receiveShadow=true;ROOM.add(w);for(let i=0;i<9;i++)box(1.5,.12,8,i%2?wood:woodW,-6+i*1.5,CEI+.06,0,ROOM);for(const x of [-3.2,3.2])box(.26,.26,8,woodD,x,CEI-.13,0,ROOM);box(14,.3,.12,woodW,0,.15,-2.93,ROOM);
 // bed along x: head at -x
 box(4.3,.34,1.9,wood,-.1,.62,-.9,ROOM);rbox(4.15,.34,1.8,.1,std(0xfff6ea),-.1,.94,-.9,ROOM);box(.16,2.0,2.1,wood,-2.3,1.1,-.9,ROOM);box(.16,1.3,2.1,wood,2.1,.85,-.9,ROOM);for(const x of [-2.3,2.1])for(const z of [-1.9,.1]){cyl(.10,.10,x<0?2.4:1.6,woodD,x,x<0?1.2:.8,z,ROOM,12);sph(.15,refl(0xffd24a,.25,.6),x,x<0?2.45:1.65,z,ROOM)}
 const pl=rbox(1.0,.75,.34,.2,std(0xffffff),-1.72,1.22,-1.05,ROOM);pl.rotation.x=-1.2;
 const qT=cv(512,512,(g)=>{const c=['#d8382f','#f0b83a','#2d6fb8','#f4ecd8','#2f8f5a','#e87a2a'];for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=c[(i*3+j*5+i*j)%6];g.fillRect(i*64,j*64,64,64);g.strokeStyle='rgba(255,255,255,.7)';g.setLineDash([8,6]);g.lineWidth=3;g.strokeRect(i*64+6,j*64+6,52,52)}});qT.wrapS=qT.wrapT=THREE.RepeatWrapping;qT.repeat.set(.32,.32);
 QUI=grp(ROOM);const q=rbox(2.55,.62,1.95,.26,std(0xffffff,{map:qT}),0,0,0,QUI);
 // stove
 const S=refl(0x3a3e48,.4,.4);rbox(1.0,1.2,.9,.12,S,4.2,.85,-1.9,ROOM);box(.56,.40,.06,std(0xff7a1a,{emissive:0xff5a0a,emissiveIntensity:1.6}),4.2,.85,-1.43,ROOM);for(let i=-2;i<3;i++)box(.05,.44,.05,S,4.2+i*.12,.85,-1.38,ROOM);cyl(.15,.15,3.4,S,4.2,3.1,-2.1,ROOM,16);for(const a of [-.4,.4])cyl(.05,.05,.3,S,4.2+a,.12,-1.9,ROOM,8);cyl(.2,.26,.3,refl(0xe8402a,.3,.2),4.1,1.62,-1.8,ROOM,20);
 // window with dawn
 const wT=cv(256,320,(g)=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#3a6ac8');q.addColorStop(.6,'#ffb890');q.addColorStop(1,'#ffe0b0');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(0,250);g.quadraticCurveTo(80,190,150,240);g.quadraticCurveTo(200,215,256,250);g.lineTo(256,320);g.lineTo(0,320);g.fill()});box(1.9,2.2,.12,woodW,.6,2.9,-2.92,ROOM);const wi=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.9),bas(0xffffff,{map:wT}));wi.position.set(.6,2.9,-2.84);ROOM.add(wi);box(.08,1.9,.08,woodW,.6,2.9,-2.80,ROOM);box(1.6,.08,.08,woodW,.6,2.9,-2.80,ROOM);for(const s of [-1,1]){const c=rbox(.62,2.4,.16,.1,std(0xe0503a),.6+s*1.05,2.85,-2.70,ROOM)}box(3.0,.09,.09,woodD,.6,4.1,-2.68,ROOM);
 const s=sign('MUHTAR|UYUYOR',1.5,.8,{p:ROOM,bg:'#fff6e0',bd:'#2d6fb8',c:'#2d6fb8',c2:'#c8202a'});s.position.set(-1.75,3.3,-2.9);
 LMP=grp(ROOM);LMP.position.set(1.75,CEI,-.6);box(.03,1.0,.03,inkM,0,-.5,0,LMP);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.16,.46,.36,24,1,true),std(0xffc83a,{side:THREE.DoubleSide,emissive:0xff9a2a,emissiveIntensity:.5}));sh.position.y=-1.1;LMP.add(sh);sph(.13,bas(0xfff2c0),0,-1.24,0,LMP).castShadow=false;
 const rg=new THREE.Mesh(new THREE.CircleGeometry(1.7,40).rotateX(-PI/2),std(0xffffff,{map:cv(256,256,(g)=>{['#c8302a','#f4e6c8','#2d6fb8','#f0b83a','#c8302a'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(128,128,128-i*24,0,7);g.fill()})})}));rg.position.set(.2,.02,1.5);rg.scale.z=.7;rg.receiveShadow=true;ROOM.add(rg)}
