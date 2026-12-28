import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{CART.children.forEach(c=>{if(c.position.y>4)c.visible=false});camAt=()=>[.75,2.75,6.6,.62,2.35,0,50];setFrame(15.52,true);const A0=actors;actors=t=>[{t,who:'rifki',x:1.75,y:0,z:.9,s:1.15,eye:'wide',mouth:'yell',look:[-.5,-.3],sweat:1,red:.3,tilt:.06,L:[-.46,-1.85],R:[.46,-1.85]}];const at=H1.at;H1.at=(x,y,z,s,o)=>at(-.15,2.95,1.1,.62,{pop:1,leg:1,rz:-.38,mouth:'open',talk:1,look:[.3,-.1],brow:-.15,up:.05,arms:[[-1.1,1.0],[1.3,.7]]});setFrame(15.55,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(8,20,70,.62)');gr.addColorStop(1,'rgba(8,20,70,0)');g.fillStyle=gr;g.fillRect(0,0,1080,640);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('BU MISIRIN NEDEN',185,92,'#fff');tx('BACAĞI VAR?',335,138,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
