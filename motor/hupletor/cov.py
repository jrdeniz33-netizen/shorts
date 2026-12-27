import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[.2,2.0,22,.1,7.3,8,60];hup=t=>({x:.3,y:9.6,z:-1.5,s:1.42,a:.30,k:.4,ang:.55,ly:-.15,op:.6,yaw:-.05});LNS.length=0;
    actors=t=>[{t,who:'kralf',big:1,x:-.2,z:14.6,y:1.15,s:1.25,eye:'wide',mouth:'yell',sweat:1,red:.3,look:[0,-.1],tilt:.05,L:[-.62,-1.9],R:[.62,-1.9]}];
    const sp=sprites;sprites=t=>{SP_K[0].add(-2.15,1.2,12.6,1.05,.06,1);SP_L[0].add(1.95,1.2,13.6,1.05,-.06,1);SP_O[0].add(-1.0,1.2,10.4,1.0,-.04,1);SP_O[1].add(1.1,1.2,10.4,1.0,.05,-1)};SPOT.visible=false;SP.length=0;PS.length=0;setFrame(.9,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,560);gr.addColorStop(0,'rgba(20,6,50,.75)');gr.addColorStop(1,'rgba(20,6,50,0)');g.fillStyle=gr;g.fillRect(0,0,1080,560);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.22;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('HANGİ BÖLGEYİ',330,112,'#fff');tx('KORUYORSUN?',455,112,'#ffd21e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
