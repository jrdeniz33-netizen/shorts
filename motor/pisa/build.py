import json,sys
src=open('../mara/build.py').read().split('\n');exec('\n'.join(src[0:4]));mm=open('../mara/m2.js').read()
cars=open('../trafik/cars.js').read();cars=cars[:cars.index('// loft a body shell')]
world=w[:w.index('// ---- terrain')]+open('base.js').read()+cars+open('w2.js').read()+open('../oyun/smoke.js').read()+w[w.index('// particles\n'):]
world=world.replace('new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({roughness:1}),700','new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:1}),700')
p=mn[mn.index('const S0=640'):mn.index('function person(')]
def P(a,b):
    global p
    assert a in p,a[:70];p=p.replace(a,b,1)
P("p.who==='goat'?goat(g,p):person(g,WHOS[p.who],p)","p.draw?p.draw(g,p):human(g,GUY[p.who],p)")
P("this.m.rotation.y=atan2(d.x-p.x,d.z-p.z)","this.m.rotation.x=p.rx||0;this.m.rotation.y=p.yaw!==undefined?p.yaw:atan2(d.x-p.x,d.z-p.z)")
t='\n'.join(src);t2=t[t.index('# captions from'):t.index("m=open('m2.js')")].replace('60.4','57.0');exec(t2)
m=open('m2.js').read();world=world.replace('W=720,H=1280','W=1080,H=1920')
m=m.replace('//CAMAT',cut(mm,'function camAt(t)','const SHK=')).replace('__CAP__',json.dumps(C,ensure_ascii=False)).replace('__POST__',open('post.js').read())
js=world+"const INK='#15120f';\n"+p+open('people.js').read()+open('kadro.js').read()+m
def J(a,c):
    global js
    assert a in js,a[:60];js=js.replace(a,c,1)
J("const e=t-q.t0;if(e<0||e>q.l||k>=N)continue;","const e=t-q.t0;if(e<0||e>q.l||k>=N||(M===PM&&seg(q.t0)!==seg(t)))continue;")
J("const e=t-q.t0;if(e<0||e>q.l)continue;","const e=t-q.t0;if(e<0||e>q.l||seg(q.t0)!==seg(t))continue;")
open('x.js','w').write(js)
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+js+'</script>')
