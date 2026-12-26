import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[3.2,1.6,18.5,1.6,9.0,0,66];kule=t=>({x:0,y:.05,th:.24,bend:k=>BND[k]*.6});actors=t=>[{t,who:'beppe',x:4.0,y:.0,z:7.2,s:2.0,eye:'wide',mouth:'yell',sweat:1,red:.35,tilt:.10,lean:-.12,look:[-.4,-.5],L:[-.55,-1.95],R:[.50,-1.9]}];SOFT.scale.setScalar(.001);setFrame(2.95,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(10,14,50,.62)');gr.addColorStop(1,'rgba(10,14,50,0)');g.fillStyle=gr;g.fillRect(0,0,1080,640);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('DEPREM BİLE',185,118,'#fff');tx('YIKAMADI!',345,158,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
