import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[RX+.56,2.05,RZ+3.40,RX+.46,2.12,RZ,49];SHK.length=0;
    actors=t=>[esne({t,who:'rasim',x:RX+.02,y:0,z:RZ,s:1.12,hd:1,L:[-.5,-1.5],R:[.5,-1.5]},1,0),{t,draw:esn,x:RX+.90,y:1.50,z:RZ+.55,s:.48,look:[-.6,.1],mouth:'grin',eye:'half',tl:.10,arms:[[-.78,-.10],[.74,-.28]]}];
    setFrame(11.2,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,620);gr.addColorStop(0,'rgba(10,10,60,.85)');gr.addColorStop(1,'rgba(10,10,60,0)');g.fillStyle=gr;g.fillRect(0,0,1080,620);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('ESNEMEK NEDEN',190,104,'#fff');tx('BULAŞICI?',335,136,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
