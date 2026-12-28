import json,sys
src=open('../mara/build.py').read().split('\n');exec('\n'.join(src[0:4]));mm=open('../mara/m2.js').read()
cars=open('../trafik/cars.js').read();cars=cars[:cars.index('function minibus()')]
rg=open('rings.js').read()
world=w[:w.index('// ---- terrain')]+open('base.js').read()+cars+rg+'\n'+open('geo.js').read()+open('w2.js').read()+open('w5.js').read()+open('../oyun/smoke.js').read()+w[w.index('// particles\n'):]
world=world.replace('new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({roughness:1}),700','new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:1}),500')
p=mn[mn.index('const S0=640'):mn.index('function person(')]
def P(a,b):
    global p
    assert a in p,a[:70];p=p.replace(a,b,1)
P("p.who==='goat'?goat(g,p):person(g,WHOS[p.who],p)","p.draw?p.draw(g,p):human(g,GUY[p.who],p)")
P("this.m.scale.setScalar(p.s||1)","this.m.scale.set((p.s||1)*(p.sx||1),(p.s||1)*(p.sy||1),1)")
t='\n'.join(src);t2=t[t.index('# captions from'):t.index("m=open('m2.js')")].replace('60.4','63.9');exec(t2)
m=open('m5.js').read()
m=m.replace('//CAMAT',cut(mm,'function camAt(t)','const SHK=')).replace('__CAP__',json.dumps(C,ensure_ascii=False)).replace('__POST__',open('post.js').read())
js='const DT='+open('d.json').read()+';\n'+world+"const INK='#15120f';\n"+p+open('people.js').read()+open('kadro.js').read()+open('kadro3.js').read()+open('kadro4.js').read()+open('kadro5.js').read()+m
open('x.js','w').write(js)
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+js+'</script>')
