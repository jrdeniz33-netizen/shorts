import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[-2.65,6.9,4.1,-2.65,6.75,-2,50];SHK.length=0;
    actors=t=>[{t,draw:roo,x:-3.35,y:RY,z:-1.8,s:1.5,bk:1,nk:.8,ear:1,es:1.6,eye:'shut',wg:.5,red:.15},{t,who:'muhtar',x:-1.52,y:RY,z:-2.05,s:.95,pil:1,eye:'wide',mouth:'yell',look:[-.8,.1],sweat:1,tilt:.08,L:[-.5,-1.75],R:[.5,-1.75]}];
    setFrame(52.17,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,600);gr.addColorStop(0,'rgba(10,20,80,.62)');gr.addColorStop(1,'rgba(10,20,80,0)');g.fillStyle=gr;g.fillRect(0,0,1080,600);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('HOROZ NEDEN',185,112,'#fff');tx('SAĞIR OLMUYOR?',325,92,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
