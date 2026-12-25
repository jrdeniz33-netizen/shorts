import sys,base64,os,subprocess,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':400,'height':400});g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('CON',m.text[:600]) if m.type=='error' else None)
    g.goto('file://'+os.path.abspath('p.html'));g.wait_for_function('window.ready===true',timeout=120000)
    J="(t)=>{setFrame(t);return document.getElementById('o').toDataURL('image/jpeg',%s).slice(23)}"
    if sys.argv[1]=='s':
        for t in sys.argv[2:]:
            q=time.time();d=g.evaluate(J%'.9',float(t));open('s_%05.2f.jpg'%float(t),'wb').write(base64.b64decode(d));print(t,round(time.time()-q,2),end=' ')
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-color_range','tv',o],stdin=subprocess.PIPE)
        for k in range(a,z):
            f.stdin.write(base64.b64decode(g.evaluate(J%'.93',k/30)))
            if k%60==0:print(k,time.strftime('%X'),flush=True)
        f.stdin.close();f.wait();print('BITTI',flush=True)
