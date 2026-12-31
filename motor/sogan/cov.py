import base64,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    d=g.evaluate('''()=>{camAt=()=>[CX+.50,2.35,4.35,CX+.42,2.42,.1,47];SHK.length=0;
    actors=t=>[{t,who:'cafer',x:CX,y:STY,z:CZ,s:CS,hx:-.05,hy:.12,tilt:-.08,eye:'shut',mouth:'yell',red:.7,cry:.95,cg:1.2,L:[-.45,-1.5],R:[.40,-1.02],over:g=>{sog(g,1.0,CT-.36*.95,.36,{lw:.09,eye:'happy',mouth:'grin',tilt:.08})}}];
    setFrame(13.0,true);
    const g=ox;const gr=g.createLinearGradient(0,0,0,620);gr.addColorStop(0,'rgba(60,10,50,.72)');gr.addColorStop(1,'rgba(60,10,50,0)');g.fillStyle=gr;g.fillRect(0,0,1080,620);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const tx=(s,y,z,c)=>{g.font=z+'px "Archivo Black"';g.strokeStyle='#0c0a09';g.lineWidth=z*.24;g.strokeText(s,540,y);g.fillStyle=c;g.fillText(s,540,y)};tx('SOĞAN NEDEN',190,112,'#fff');tx('AĞLATIYOR?',335,122,'#ffcf2e');return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}''')
    open('kapak.jpg','wb').write(base64.b64decode(d))
