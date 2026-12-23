#!/usr/bin/env python3
"""Bedava Turkce seslendirme (Supertonic 3) + kelime zamanlari.
kullanim:  python3 ../ses.py metin.txt [sid=6] [hiz=1.05]
yazar:     v.wav (mono 44.1k 16 bit), words.json ([{text,type,start,end}])
"""
import sys,os,re,json,wave,subprocess
import numpy as np
C=os.path.expanduser('~/.cache/supertonic');N='sherpa-onnx-supertonic-3-tts-int8-2026-05-11';D=f'{C}/{N}/'
try:import sherpa_onnx as s
except ImportError:
    subprocess.check_call([sys.executable,'-m','pip','install','--break-system-packages','-q','sherpa-onnx']);import sherpa_onnx as s
if not os.path.exists(D+'voice.bin'):
    os.makedirs(C,exist_ok=True)
    subprocess.check_call(['curl','-fsSL','-o',C+'/m.tar.bz2',f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{N}.tar.bz2']);subprocess.check_call(['tar','xjf',C+'/m.tar.bz2','-C',C])
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2)))
T=' '.join(open(sys.argv[1]).read().split());sid=int(sys.argv[2]) if len(sys.argv)>2 else 6;hiz=float(sys.argv[3]) if len(sys.argv)>3 else 1.05
V='aeıioöuüâîû';agir=lambda w:.35+sum(c in V for c in w.lower().replace('I','ı'))+.09*len(w)   # sozcuk suresi agirligi
out=[];W=[];pos=0
for cum in re.findall(r'[^.!?]+[.!?]+',T):
    cum=cum.strip();g=s.GenerationConfig();g.sid=sid;g.speed=hiz;g.num_steps=16;g.extra={'lang':'tr'}
    r=t.generate(cum,g);x=np.array(r.samples);R=r.sample_rate;assert R==44100
    e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same'));on=np.where(e>.012)[0];x=x[max(0,on[0]-900):on[-1]+1800];e=e[max(0,on[0]-900):on[-1]+1800]
    # cumle ici sessizlikler virgullere denk gelir
    q=e<.012;gap=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>3500 and i>2000 and j<len(q)-2500:gap.append((i,j))
            i=j
        else:i+=1
    ws=cum.split();cl=[[]]
    for w in ws:
        cl[-1].append(w)
        if w[-1] in ',;:':cl.append([])
    cl=[c for c in cl if c];n=len(cl)-1
    gap=sorted(sorted(gap,key=lambda z:z[0]-z[1])[:n])
    if len(gap)<n:cl=[ws];gap=[]
    sg=[];a=0
    for i_,j_ in gap:sg.append((a,i_));a=j_
    sg.append((a,len(x)))
    for c,(a,b) in zip(cl,sg):
        k=sum(map(agir,c));p=a
        for w in c:
            d=(b-a)*agir(w)/k;W.append({'text':w,'type':'word','start':round((pos+p)/R,3),'end':round((pos+p+d*.94)/R,3)});p+=d
    out.append(x);pos+=len(x);z=int(R*(.30 if cum[-1]=='?' else .20));out.append(np.zeros(z));pos+=z
x=np.concatenate(out);x*=.9/np.abs(x).max()
w=wave.open('v.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
json.dump(W,open('words.json','w'),ensure_ascii=False);print('sure',round(len(x)/R,2),'sn,',len(W),'kelime,',len(T),'harf')
