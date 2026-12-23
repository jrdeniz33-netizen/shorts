import json,sys
src=open('../mara/build.py').read().split('\n');exec('\n'.join(src[0:4]));mm=open('../mara/m2.js').read()
bg=cut(w,'const bgU=','// woods on the plateaus').replace("q*=mix(vec3(.66,.86,.42),vec3(.92,.9,.36),wn);","q*=mix(vec3(.62,.92,.40),vec3(.95,1.0,.34),wn);").replace('.85*smoothstep(75.,290.','.72*smoothstep(150.,640.')
sheet=len(sys.argv)>1
world=w[:w.index('// ---- terrain')]+cut(w,'// ---- trees: bark limbs','tree(-15.5').replace('topH(abs(x),z)','topH(x,z)')+bg+"const topH=(x,z)=>hgt(x,z);\n"+open('base.js').read()+open('cars.js').read()+("const hgt=()=>0;" if sheet else open('w2.js').read())+open('../oyun/smoke.js').read()+w[w.index('// particles\n'):]
world=world.replace('new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({roughness:1}),700','new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:1}),700')
p=mn[mn.index('const S0=640'):mn.index('// two-beat gait')]+mn[mn.index('// two-beat gait'):mn.index('function person(')]
def P(a,b):
    global p
    assert a in p,a[:70];p=p.replace(a,b,1)
P("p.who==='goat'?goat(g,p):person(g,WHOS[p.who],p)","p.draw?p.draw(g,p):human(g,GUY[p.who],p)")
P("this.m.scale.setScalar(p.s||1)","this.m.scale.set((p.s||1)*(p.sx||1),(p.s||1)*(p.sy||1),1)")
t='\n'.join(src);t2=t[t.index('# captions from'):t.index("m=open('m2.js')")].replace('60.4','58.7');exec(t2)
PO=open('post.js').read()
m=open('sheet.js' if sheet else 'm2.js').read()
m=m.replace('//CROWD',cut(mm,'class Crowd{','const CR=')).replace('//CAMAT',cut(mm,'function camAt(t)','const SHK=')).replace('__CAP__',json.dumps(C,ensure_ascii=False))
m=m.replace('__POST__',PO)
js=world+"const INK='#15120f';\n"+p+open('people.js').read()+m
open('x.js','w').write(js)
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+js+'</script>')
