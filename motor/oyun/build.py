import json
src=open('../mara/build.py').read().split('\n')
exec('\n'.join(src[0:4]));mm=open('../mara/m2.js').read()
bg=cut(w,'const bgU=','// woods on the plateaus').replace("q*=mix(vec3(.66,.86,.42),vec3(.92,.9,.36),wn);","q*=mix(vec3(.72,.9,.42),vec3(1.05,.98,.36),wn);")
world=w[:w.index('// ---- terrain')]+cut(w,'// ---- trees: bark limbs','tree(-15.5')+bg+open('w2.js').read()+open('smoke.js').read()+w[w.index('// particles\n'):]
world=world.replace('new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({roughness:1}),700','new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:1}),700')
t='\n'.join(src);exec(t[t.index('# person\n'):t.index('# captions from')])
P("this.m.scale.setScalar(p.s||1)","this.m.scale.set((p.s||1)*(p.sx||1),(p.s||1)*(p.sy||1),1)")
P("if(o.green){","if(w.skin){el(g,0,0,.41,.375,w.skin);el(g,-.13,-.15,.13,.09,'rgba(255,255,255,.35)')}if(o.green){")
P(" if(w.run){"," if(w.coat){ln(g,[[0,shY+.05],[0,hipY+.12]],'#8a93a0',.022);pth(g,q=>{q.moveTo(-.15,shY-.13);q.lineTo(0,shY+.12);q.lineTo(.15,shY-.13)},'#dfe8f2',.02);g.fillStyle='#e3e6ea';g.fillRect(.07,shY+.17,.13,.13);g.strokeStyle='#8a93a0';g.lineWidth=.014;g.strokeRect(.07,shY+.17,.13,.13);ln(g,[[.11,shY+.19],[.11,shY+.1]],'#2d6fb8',.022);ln(g,[[.15,shY+.19],[.15,shY+.11]],'#d2392c',.022)}\n if(w.over){g.fillStyle='#f0e2c0';g.fillRect(-.3,shY-.15,.6,.17);ln(g,[[-.13,shY-.1],[-.13,shY+.08]],w.b2,.05);ln(g,[[.13,shY-.1],[.13,shY+.08]],w.b2,.05);el(g,-.13,shY+.09,.025,.025,'#ffcf52');el(g,.13,shY+.09,.025,.025,'#ffcf52')}\n if(w.run){")
P(" const mx=lx,my=.17+ly"," if(w.gl){for(const s of [-1,1]){g.beginPath();g.ellipse(lx+s*ex,ey,.125,.13,0,0,7);g.strokeStyle=INK;g.lineWidth=.036;g.stroke()}ln(g,[[lx-.03,ey-.02],[lx+.03,ey-.02]],INK,.036);ln(g,[[lx-ex-.12,ey-.02],[-.4,ey-.05]],INK,.026);ln(g,[[lx+ex+.12,ey-.02],[.4,ey-.05]],INK,.026)}\n const mx=lx,my=.17+ly")
P(" if(w.hat==='band')",""" if(w.hat==='side'){pth(g,q=>{q.moveTo(-.44,.02);q.quadraticCurveTo(-.54,-.36,-.2,-.46);q.quadraticCurveTo(.12,-.6,.36,-.36);q.quadraticCurveTo(.5,-.2,.43,.02);q.quadraticCurveTo(.4,-.16,.3,-.21);q.quadraticCurveTo(.02,-.2,-.2,-.31);q.quadraticCurveTo(-.36,-.2,-.44,.02)},w.hair,LW);cur(g,[-.18,-.33],[-.02,-.46],[.2,-.42],'rgba(0,0,0,.35)',.022)}
 if(w.hat==='visor'){for(const s of [-1,1])el(g,s*.4,-.06,.08,.13,w.hair,.034);cur(g,[-.42,-.16],[0,-.32],[.42,-.16],INK,.12);cur(g,[-.42,-.16],[0,-.32],[.42,-.16],'#2a1c14',.07);pth(g,q=>{q.moveTo(-.4,-.18);q.quadraticCurveTo(0,-.32,.4,-.18);q.quadraticCurveTo(.46,-.0,.3,-.06);q.quadraticCurveTo(0,-.14,-.3,-.06);q.quadraticCurveTo(-.46,.0,-.4,-.18)},'rgba(60,190,120,.8)',.034)}
 if(w.hat==='ant'){for(const s of [-1,1]){const k=.05*sin((o.t||0)*7+s);cur(g,[s*.13,-.36],[s*.2,-.55],[s*.24+k,-.66],INK,.045);el(g,s*.24+k,-.7,.065,.065,'#ffcf52',.032)}}
 if(w.hat==='band')""")
P(" const R=o.R||[.3,-.72+bob];"," if(w.bow){const y=shY-.09;for(const s of [-1,1])pth(g,q=>{q.moveTo(0,y);q.lineTo(s*.13,y-.07);q.lineTo(s*.13,y+.07)},w.bow,.026);el(g,0,y,.03,.035,w.bow,.02)}\n const R=o.R||[.3,-.72+bob];")
t2=t[t.index('# captions from'):t.index("m=open('m2.js')")].replace('60.4','59.0');exec(t2)
m=open('m2.js').read()
m=m.replace('//PERSON',p).replace('//CROWD',cut(mm,'class Crowd{','const CR=')).replace('//CAMAT',cut(mm,'function camAt(t)','const SHK=')).replace('__CAP__',json.dumps(C,ensure_ascii=False))
js=world+"const INK='#15120f';\n"+m
open('x.js','w').write(js)
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+js+'</script>')
