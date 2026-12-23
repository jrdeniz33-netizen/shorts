import numpy as np,wave
sr=44100
w=np.load('bg.npy').astype(float)
# voice
import subprocess
v=np.frombuffer(open('v.wav','rb').read()[44:],'<i2').astype(float)/32768;v=np.pad(v,(0,max(0,len(w)-len(v))))[:len(w)]
rms=np.sqrt((v[np.abs(v)>.02]**2).mean());v*=.2/rms
e=np.sqrt(np.convolve(v[::50]**2,np.ones(180)/180,'same'));on=np.repeat(np.convolve((e>.02)*1.,np.hanning(260)/np.hanning(260).sum(),'same'),50)[:len(w)];on=np.pad(on,(0,len(w)-len(on)))
br=np.sqrt((w**2).mean());w*=.2*10**(-12/20)/br;w*=(10**(-6*on/20))[:,None]
x=np.tanh((v[:,None]+w)*1.25)
o=wave.open('mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes());o.close()
a=on>.95;print('konusurken fark dB',20*np.log10(np.sqrt((v[a]**2).mean())/np.sqrt((w[a]**2).sum(1).mean()/2)))
