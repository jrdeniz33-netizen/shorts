import base64,os
from playwright.sync_api import sync_playwright
os.makedirs('/mnt/user-data/outputs',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[.4,3.3,10.6,.12,2.75,.5,43];const A0=actors;actors=t=>{const A=A0(t);Object.assign(A[0],{x:-.5,s:1.2,eye:'wide',mouth:'grin',red:.25,sq:.2,bob:0,tilt:-.08});return A};setFrame(46.02,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,600);gr.addColorStop(0,'rgba(20,10,40,.6)');gr.addColorStop(1,'rgba(20,10,40,0)');g.fillStyle=gr;g.fillRect(0,0,1080,600);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('KAKASI NEDEN',210,112,'#fff');tx('KÜP?',400,190,'#ffcf2e');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/vombat_kapak.png','wb').write(base64.b64decode(d))
