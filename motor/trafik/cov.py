import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);const T=9;camAt=()=>[...R3(1.4,11.0,1.75),...R3(.9,4.8,1.95),50];actors=t=>{const q=rp(1.35,6.7),r=rp(-.05,3.86);return [{t,s:1.0,y:.02,fs:1,x:q.x,z:q.z,who:'cemal',eye:'angry',mouth:'yell',red:.8,L:[-.52,-1.95],R:[.5,-1.98]},{t,s:.8,fs:1,x:rp(-.2,3.5).x,y:1.70,z:rp(-.2,3.5).z,draw:bird}]};vm.visible=false;setFrame(T,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,760);gr.addColorStop(0,'rgba(10,20,60,.55)');gr.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=gr;g.fillRect(0,0,1080,760);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('KAZA YOK',215,168,'#fff');tx('TRAFİK VAR!',400,140,'#ffc93c');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/trafik_kapak.png','wb').write(base64.b64decode(d))
