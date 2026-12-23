import json,re
w=open('../kopru/world.js').read();mn=open('../kopru/main.js').read()
cut=lambda s,a,b:s[s.index(a):s.index(b,s.index(a))]
bg=cut(w,'const bgU=','// woods on the plateaus')
bg=bg.replace("q*=mix(vec3(.66,.86,.42),vec3(.92,.9,.36),wn);","q*=mix(vec3(.72,.9,.42),vec3(1.05,.98,.36),wn);")
world=w[:w.index('// ---- terrain')]+cut(w,'// ---- trees: bark limbs','tree(-15.5')+bg+cut(w,'const D=new THREE.Object3D();\nfunction parts','\n//END') if False else None
parts=w[w.index('// particles\n'):]
world=w[:w.index('// ---- terrain')]+cut(w,'// ---- trees: bark limbs','tree(-15.5')+bg+open('w2.js').read()+parts
world=world.replace('new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({roughness:1}),700)','new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:1}),700)')
# person
p=mn[mn.index('const S0=640'):mn.index('function goat(')]
def P(a,b,n=1):
    global p
    assert a in p,a[:70];p=p.replace(a,b,n)
P("p.who==='goat'?goat(g,p):person(g,WHOS[p.who],p)","p.who==='dog'?dog(g,p):person(g,WHO[p.who],p)")
P("k=this.n/2.9;g.setTransform","k=this.n/2.9;g.setTransform")
P(" if(w.gold){"," if(w.run){g.fillStyle=w.shorts||'#f7f2e6';g.fillRect(-.4,hipY-.13,.8,.4);ln(g,[[-.4,hipY-.13],[.4,hipY-.13]],INK,.03);g.fillStyle='#fffdf4';g.fillRect(-.135,shY+.02,.27,.23);g.strokeStyle='rgba(20,15,10,.55)';g.lineWidth=.014;g.strokeRect(-.135,shY+.02,.27,.23);g.save();g.scale(o._f||1,1);g.fillStyle=INK;g.font='.19px \"Archivo Black\"';g.textAlign='center';g.textBaseline='middle';g.fillText(w.run,0,shY+.145);g.restore()}\n if(w.tie){pth(g,q=>{q.moveTo(-.09,shY-.12);q.lineTo(.09,shY-.12);q.lineTo(0,shY+.12)},'#fff');pth(g,q=>{q.moveTo(-.035,shY-.06);q.lineTo(.035,shY-.06);q.lineTo(.05,shY+.2);q.lineTo(0,shY+.27);q.lineTo(-.05,shY+.2)},w.tie,.018);ln(g,[[0,shY+.27],[0,hipY+.1]],'rgba(0,0,0,.35)',.02)}\n if(w.scarf){ln(g,[[-.2,shY-.06],[.2,shY-.06]],w.scarf,.13)}\n if(w.gold){")
P("if(o.red){g.globalAlpha=.55*o.red;el(g,0,0,.41,.375,'#ff5a44');g.globalAlpha=1}","if(o.red){g.globalAlpha=.55*o.red;el(g,0,0,.41,.375,'#ff5a44');g.globalAlpha=1}if(o.green){g.globalAlpha=.6*o.green;el(g,0,0,.41,.375,'#7fc04a');g.globalAlpha=1}if(o.soot){g.globalAlpha=.55;el(g,.12,.06,.26,.22,'#3b3734');el(g,-.2,-.1,.16,.14,'#3b3734');g.globalAlpha=1}")
P("else if(e==='shut')","else if(e==='swirl'){el(g,x,ey,.095,.105,'#fff',.03);g.beginPath();for(let a=0;a<13;a+=.4)g.lineTo(x+cos(a+(o.t||0)*5*s)*a*.0066,ey+sin(a+(o.t||0)*5*s)*a*.0072);g.strokeStyle=INK;g.lineWidth=.02;g.stroke()}else if(e==='sadd'){el(g,x,ey+.01,.036,.05,INK);el(g,x+.045,ey+.085+.05*(((o.t||0)*1.6+s*.2)%1),.026,.036,'#7fd0f5',.014)}\n  else if(e==='shut')")
P("e==='sad'?-.04","e==='sadd'?-.05")
P(" if(M==='flat')"," if(o.cheek)el(g,mx+.2,my+.03,.09,.08,'#ffe9dc',.02);if(M==='yawn'){const y=o.yw||0;el(g,mx,yy+.045+.03*y,.085+.07*y,.1+.1*y,'#3c0e12',.03);el(g,mx,yy+.13+.1*y,.05+.05*y,.035+.03*y,'#e0605c')}else if(M==='tongue'){cur(g,[mx-.08,yy],[mx,yy+.03],[mx+.08,yy],INK,.03);pth(g,q=>{q.moveTo(mx-.01,yy+.015);q.lineTo(mx+.08,yy+.01);q.quadraticCurveTo(mx+.1,yy+.16,mx+.04,yy+.165);q.quadraticCurveTo(mx-.02,yy+.15,mx-.01,yy+.015)},'#f07a74',.024)}else if(M==='flat')")
P(" if(w.hat==='mop'||w.hat==='bun')",""" if(w.hat==='band'){pth(g,q=>{q.moveTo(-.43,-.03);q.quadraticCurveTo(-.5,-.4,-.16,-.45);q.lineTo(-.06,-.55);q.lineTo(.04,-.45);q.quadraticCurveTo(.5,-.42,.43,-.03);q.quadraticCurveTo(.36,-.2,0,-.23);q.quadraticCurveTo(-.36,-.2,-.43,-.03)},w.hair,LW);cur(g,[-.42,-.1],[0,-.3],[.42,-.1],INK,.14);cur(g,[-.42,-.1],[0,-.3],[.42,-.1],w.hc,.085)}
 if(w.hat==='bald'){for(const s of [-1,1])pth(g,q=>{q.moveTo(s*.44,.06);q.quadraticCurveTo(s*.53,-.2,s*.36,-.24);q.quadraticCurveTo(s*.4,-.08,s*.44,.06)},w.hair,.036);cur(g,[-.04,-.39],[.02,-.58],[.14,-.52],w.hair,.035)}
 if(w.hat==='tall'){pth(g,q=>{q.moveTo(-.42,-.08);q.quadraticCurveTo(-.5,-.36,-.36,-.5);q.lineTo(-.3,-.72);q.lineTo(-.18,-.58);q.lineTo(-.06,-.8);q.lineTo(.05,-.6);q.lineTo(.2,-.76);q.lineTo(.26,-.54);q.quadraticCurveTo(.5,-.4,.42,-.08);q.quadraticCurveTo(.3,-.24,0,-.23);q.quadraticCurveTo(-.3,-.24,-.42,-.08)},w.hair,LW)}
 if(w.hat==='beret'){pth(g,q=>{q.moveTo(-.4,-.18);q.quadraticCurveTo(-.66,-.34,-.4,-.48);q.quadraticCurveTo(0,-.64,.36,-.42);q.quadraticCurveTo(.46,-.26,.38,-.17);q.quadraticCurveTo(0,-.31,-.4,-.18)},w.hc,LW);ln(g,[[-.04,-.54],[-.02,-.63]],INK,.05)}
 if(w.hat==='bowl'||w.hat==='straw'){const S=w.hat==='straw';pth(g,q=>{q.moveTo(-.33,-.2);if(S){q.lineTo(-.31,-.5);q.quadraticCurveTo(0,-.55,.31,-.5)}else{q.quadraticCurveTo(-.36,-.62,0,-.62);q.quadraticCurveTo(.36,-.62,.33,-.2)}q.lineTo(.33,-.2)},w.hc,LW);cur(g,[-.33,-.26],[0,-.33],[.33,-.26],S?'#c22f2f':'#15120f',.08);el(g,0,-.2,.53,.085,w.hc,LW)}
 if(w.hat==='top'){pth(g,q=>{q.moveTo(-.3,-.22);q.lineTo(-.34,-.86);q.quadraticCurveTo(0,-.93,.34,-.86);q.lineTo(.3,-.22)},w.hc,LW);cur(g,[-.31,-.31],[0,-.38],[.31,-.31],'#ffcf52',.08);el(g,0,-.21,.52,.085,w.hc,LW)}
 if(w.hat==='gog'){pth(g,q=>{q.moveTo(-.43,-.06);q.quadraticCurveTo(-.5,-.47,0,-.47);q.quadraticCurveTo(.5,-.47,.43,-.06);q.quadraticCurveTo(0,-.26,-.43,-.06)},w.hc,LW);for(const s of [-1,1]){pth(g,q=>{q.moveTo(s*.4,-.12);q.quadraticCurveTo(s*.54,.1,s*.42,.24);q.quadraticCurveTo(s*.34,.06,s*.36,-.12)},w.hc,.036)}cur(g,[-.42,-.2],[0,-.36],[.42,-.2],INK,.075);for(const s of [-1,1]){el(g,s*.15,-.3,.13,.115,'#bfe6f2',.045);el(g,s*.15-.04,-.34,.035,.025,'#fff')}}
 if(w.hat==='hard'){pth(g,q=>{q.moveTo(-.42,-.17);q.quadraticCurveTo(-.42,-.53,0,-.54);q.quadraticCurveTo(.42,-.53,.42,-.17);q.quadraticCurveTo(0,-.27,-.42,-.17)},w.hc,LW);ln(g,[[0,-.53],[0,-.27]],'#e0a818',.09);cur(g,[-.5,-.15],[0,-.27],[.5,-.15],INK,.11);cur(g,[-.5,-.15],[0,-.27],[.5,-.15],w.hc,.055)}
 if(w.mono){const X=lx+.145;g.beginPath();g.arc(X,ey,.115,0,7);g.strokeStyle='#d8a838';g.lineWidth=.032;g.stroke();cur(g,[X+.1,ey+.06],[X+.17,ey+.3],[.2,.42],'#d8a838',.016)}
 if(w.hat==='mop'||w.hat==='bun')""")
P(" const R=o.R||[.3,-.72+bob];"," const R=o.R||[.3,-.72+bob];if(o.hand0)o.hand0(g,o);if(o.over)o.over(g);")
P(" arm(.2,R);"," arm(.2,R);if(o.hand){o.hand(g,R);el(g,R[0],R[1]+.02,.05,.05,INK)}")
# captions from word times
W=json.load(open('words.json'));C=[];g=None
for x in W:
    s=x['text']
    if g and len(g[2])+len(s)<11 and g[2][-1] not in ',!?.' and x['start']-g[1]<.3: g[2]+=' '+s;g[1]=x['end']
    else:
        g=[x['start'],x['end'],s];C.append(g)
for i,c in enumerate(C): c[1]=round(min(C[i+1][0] if i+1<len(C) else 60.4,c[1]+.4),3)
m=open('m2.js').read();m=m.replace('//PERSON',p).replace('__CAP__',json.dumps(C,ensure_ascii=False))
m=m.replace("run:'31'.slice(0,0)+'7'","run:'7'")
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+world+"const INK='#15120f';\n"+m+'</script>')
