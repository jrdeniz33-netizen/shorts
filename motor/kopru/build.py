import json
P=[(0,4.22,"Bu köprüyü yıkmak için bomba gerekmez, aynı anda yürümen yeter!"),(4.63,7.33,"Bekçi Rıza, bu köprüye gözü gibi bakar."),(7.5,9.73,"Koşmak yasak, zıplamak yasak."),(9.94,12.24,"Derken karşı köyün bandosu gelir."),(12.48,15.04,"Şef, herkesin adımı aynı olsun ister."),(15.19,15.79,"Sol,"),(15.96,16.41,"sağ!"),(16.61,17.09,"Sol,"),(17.23,17.73,"sağ!"),(18.08,20.15,"Köprü hafifçe sallanmaya başlar."),(20.31,24.4,"Rıza “durun” diye bağırır, ama şef davula daha sert vurdurur."),(24.6,28.7,"Köprü yılan gibi kıvrılır, keçi bile korkudan Rıza’ya sarılır."),(28.87,30.3,"Ve halatlar kopar!"),(30.47,32.4,"Bütün bando nehre uçar."),(32.91,36.01,"Peki sadece yürüyerek bir köprü nasıl yıkılır?"),(36.37,37.79,"Buna rezonans denir."),(38.08,39.6,"Salıncakta bir çocuk düşün."),(39.84,44.14,"Tam zamanında hafifçe itersen, her seferinde daha yükseğe çıkar."),(44.43,45.45,"Köprünün de"),(45.58,47.13,"kendi sallanma ritmi vardır."),(47.36,51.6,"Adımlar o ritme denk gelince, her adım köprüyü biraz daha iter."),(51.83,55.04,"Bu yüzden askerler köprüde uygun adım yürümez."),(55.28,58.07,"Yeni köprüde bando artık karışık yürüyor."),(58.36,60.25,"Ama kimse keçiye söylemedi!")]
C=[]
for i,(a,b,s) in enumerate(P):
    w=s.split();g=[]
    for x in w:
        if g and len(g[-1])+len(x)<11 and g[-1][-1] not in ',!?.' :g[-1]+=' '+x
        else:g.append(x)
    n=sum(len(x)+1.5 for x in g);t=a
    for j,x in enumerate(g):
        d=(b-a)*(len(x)+1.5)/n;e=t+d
        if j==len(g)-1:e=min(P[i+1][0] if i+1<len(P) else 61.4,b+.35)
        C.append([round(t,3),round(e,3),x]);t+=d
m=open('main.js').read().replace('__CAP__',json.dumps(C,ensure_ascii=False))
open('p.html','w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas><canvas id="o" width="1080" height="1920"></canvas><script src="../lib/three.min.js"></script><script>'+open('world.js').read()+m+'</script>')
