import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);const T=26.4;camAt=()=>[1.35,.5,8.6,1.1,.75,0,58];const oa=actors;actors=t=>{const r=oa(t);r.A=r.A.filter(a=>a.who!='riza'&&a.who!='goat');const x=-1.05;r.A.push({t,who:'riza',x,y:onD(x,t),z:.5,fs:1,eye:'wide',mouth:'o',sweat:1,look:[.8,0],L:[-.24,-1.38],R:[.24,-1.38],s:1.12});return r};light.r=14;const op=parts;parts=()=>op(100);const ol=light;light=(t,f)=>{const r=ol(5,f);return r};setFrame(T,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,760);gr.addColorStop(0,'rgba(10,20,50,.55)');gr.addColorStop(1,'rgba(10,20,50,0)');g.fillStyle=gr;g.fillRect(0,0,1080,760);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('YÜRÜYEREK',210,146,'#fff');tx('KÖPRÜ YIKTI!',385,132,'#ffc93c');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/kopru_kapak.png','wb').write(base64.b64decode(d))
