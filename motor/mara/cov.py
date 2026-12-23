import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);const T=4.72;const cx=-66+6.6*(T-3.3);camAt=()=>[cx+1.0,2.35,6.2,cx-.55,2.0,.4,58];const oa=actors;actors=t=>{const r=oa(t).filter(a=>['lorz','drv'].includes(a.who));for(const a of r){if(a.who==='lorz'){a.eye='half';a.s=1.12}else{a.eye='dot'}}const add=(who,x,z,o)=>r.push(Object.assign({t,s:1,who,x,y:.03,z,dir:1,ph:.6,A:.5,H:.35,lean:.1,sweat:1,L:[-.5,-1.0],R:[.5,-.9]},o));add('r3',cx+2.75,-1.3,{eye:'wide',mouth:'open',talk:1,look:[-.9,0]});add('r5',cx-2.9,-1.5,{eye:'half',mouth:'tongue',red:.4});return r};setFrame(T,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,760);gr.addColorStop(0,'rgba(20,30,60,.5)');gr.addColorStop(1,'rgba(20,30,60,0)');g.fillStyle=gr;g.fillRect(0,0,1080,760);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('MARATONA',210,150,'#fff');tx('ARABAYLA!',390,154,'#ffc93c');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/maraton_kapak.png','wb').write(base64.b64decode(d))
