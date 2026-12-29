import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[-30.6,3.2,6.4,-30.6,3.35,0,50];SHK.length=0;const rt=20.3;RAYS.forEach(m=>0);KY[5]=0;const sg=t=>5;
    actors=t=>[{t,draw:oct,x:-30.95,y:.95,z:1.4,s:1.16,pose:'jet',lim:.75,rz:.16,fr:-.2,pale:.55,eye:'wide',mouth:'o',look:[0,-.75],hv:1.12,hs:1,sweat:1,brow:-.03},{t,draw:kadir,x:-29.75,y:2.75,z:-2.2,s:1.35,rz:.05,eye:'happy',mouth:'grin',look:[.2,-.4]},{t,draw:balik,x:-29.35,y:.55,z:.6,s:.95,fc:'c',flip:1,eye:'wide',mouth:'open',talk:1,look:[.2,-.3]}];
    setFrame(16.0,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(4,20,70,.66)');gr.addColorStop(1,'rgba(4,20,70,0)');g.fillStyle=gr;g.fillRect(0,0,1080,640);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('YÜZÜNCE KALBİ',185,102,'#fff');tx('DURUYOR!',335,164,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
