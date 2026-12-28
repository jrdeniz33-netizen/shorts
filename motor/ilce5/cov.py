import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{RGS.length=0;SP.length=0;LNS.length=0;camAt=()=>[.1,2.6,TZ+11.6,0,4.55,TZ,54];const T=LD[5].r+.9;const kr=kart;
    const ac=actors;actors=t=>{const L=ac(t).filter(q=>q.big);L[0].s=1.72;L[0].mouth='grin';[[0,-1.75,2.9],[1,-1.05,3.7],[2,1.15,3.7],[3,1.95,2.8],[4,2.5,1.6]].forEach(([i,x,z])=>L.push({t,draw:LDR[i],x,y:0,z:TZ+z,s:.72,fin:1,eye:'angry',mouth:'sad',look:[x<0?.7:-.7,-.7],L:i===2||i===3?[-.75,-1.35]:[-.42,-1.0],R:i===2||i===3?[.75,-1.35]:[.46,-1.05]}));return L};setFrame(T,true);
    KRT.forEach(K=>{});const g=ox;const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(60,10,20,.85)');gr.addColorStop(.6,'rgba(60,10,20,.5)');gr.addColorStop(1,'rgba(60,10,20,0)');g.fillStyle=gr;g.fillRect(0,0,1080,640);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.22;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('LİDER ŞEHİR',170,130,'#fff');tx('TAHTTA!',320,180,'#ffd21e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
