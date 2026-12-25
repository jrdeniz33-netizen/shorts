import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{renderer.setSize(1080,1920,false);camAt=()=>[-1,2.5,18.0,-1,2.55,12.8,47];const A0=actors;actors=t=>{const A=A0(t);const o=A.find(a=>a.who==='nazmi');Object.assign(o,{s:1.15,eye:'wide',mouth:'yell',nose:.3,look:[0,-.2],sweat:1});A.push({t,s:.56,y:.42,fs:1,draw:harf,ch:'Ğ',c:LC[5],lt:1,x:-1.83,z:13.2,eye:'wide',mouth:'o',arm:.9,look:[.8,-.4]},{t,s:.56,y:.42,fs:1,draw:harf,ch:'A',c:LC[1],lt:1,x:-.17,z:13.2,eye:'sly',mouth:'grin',arm:.5,look:[-.8,-.3]});return A};setFrame(9.75,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,760);gr.addColorStop(0,'rgba(20,30,90,.70)');gr.addColorStop(1,'rgba(20,30,90,0)');g.fillStyle=gr;g.fillRect(0,0,1080,760);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('İLÇE ADLARI',215,132,'#fff');tx('YOK OLDU!',395,160,'#ffd83a');return document.getElementById('o').toDataURL('image/png').slice(22)}''')
    open('/mnt/user-data/outputs/ilce_kapak.png','wb').write(base64.b64decode(d))
