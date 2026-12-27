import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[51.6,1.9,5.6,51.35,1.75,-1,50];const A0=actors;actors=t=>[{t,who:'tahsin',x:50.55,y:0,z:-1.2,s:1.08,eye:'wide',mouth:'yell',look:[.8,.7],sweat:1,red:.35,tilt:.06,L:[-.46,-1.85],R:[.46,-1.85]}];const F2=f2;const at=BO.at;BO.at=function(x,y,z,r,a,b,c){at.call(BO,52.0,.67,.35,.62,0,.3,0)};setFrame(24.2,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(8,20,70,.62)');gr.addColorStop(1,'rgba(8,20,70,0)');g.fillStyle=gr;g.fillRect(0,0,1080,640);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('ESKİ TOP NEDEN',185,100,'#fff');tx('KAZANDI?',345,170,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
