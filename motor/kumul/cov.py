import base64,os
from playwright.sync_api import sync_playwright
os.makedirs('/mnt/user-data/outputs',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);camAt=()=>[.7,3.0,25.5,.1,6.3,-8,59];const A0=actors;actors=t=>{const A=A0(t);Object.assign(A[0],{x:2.0,z:14.6,y:hgt(2,14.6),s:1.25});Object.assign(A[1],{x:-1.35,s:1.15,z:12.6});return A};SGN.scale.setScalar(.0001);NL.length=0;setFrame(1.09,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,560);gr.addColorStop(0,'rgba(10,20,60,.5)');gr.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=gr;g.fillRect(0,0,1080,560);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('BU KUM TEPESİ',200,104,'#fff');tx('ŞARKI SÖYLÜYOR!',340,92,'#ffc93c');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/kumul_kapak.png','wb').write(base64.b64decode(d))
