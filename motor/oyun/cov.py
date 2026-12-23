import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);const T=1.5;camAt=()=>[TBX+.1,2.35,3.6,TBX+.05,2.0,-1.5,56];const oa=actors;actors=t=>{const r=oa(t);for(const a of r){if(a.who==='will'){a.x=TBX-.85;a.z=-.9;a.s=1.12}else{a.x=TBX+.98;a.z=-.9;a.eye='wide';a.mouth='open'}}return r};gscope.scale.setScalar(1.0);const od=gscope.position.set.bind(gscope.position);render3(T);gscope.position.set=(x,y,z)=>od(TBX+.04,1.06,-1.75);gscope.scale.setScalar=()=>gscope.scale.set(1.55,1.55,1.55);banner.position.y=-9;for(const s of [-1,1])banner.userData[s].visible=false;setFrame(T,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,760);gr.addColorStop(0,'rgba(10,40,30,.6)');gr.addColorStop(1,'rgba(10,40,30,0)');g.fillStyle=gr;g.fillRect(0,0,1080,760);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('İLK VİDEO',215,156,'#fff');tx('OYUNU?',400,176,'#7dffb0');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/ilk_oyun_kapak.png','wb').write(base64.b64decode(d))
