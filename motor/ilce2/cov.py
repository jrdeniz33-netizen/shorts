import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);const [x,z]=P_('bursa');camAt=()=>[x-.22,2.0,z+5.15,x-.22,1.80,z+.1,49];const A0=actors;actors=t=>{const A=A0(t);const o=A.find(a=>a.who==='nazmi');Object.assign(o,{eye:'wide',mouth:'yell',nose:.3,look:[.9,-.4],sweat:1,s:.60,x:x-1.02});return A};RGS.length=0;setFrame(10.80,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,820);gr.addColorStop(0,'rgba(20,30,90,.78)');gr.addColorStop(1,'rgba(20,30,90,0)');g.fillStyle=gr;g.fillRect(0,0,1080,820);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('SİZ YAZDINIZ',345,122,'#fff');tx('BİZ ASTIK!',505,152,'#ffd83a');return document.getElementById('o').toDataURL('image/jpeg',.92).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
