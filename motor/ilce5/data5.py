import json,re
W=json.load(open('words0.json'));D=json.load(open('/home/claude/yorum/liste5.json'));O=json.load(open('../ilce4/d.json'));SC=[w['text'] for w in W]
n=lambda s:re.sub(r'[^a-zçğıöşü0-9]','',s.replace('I','ı').replace('İ','i').replace('â','a').lower())
t=lambda s,k=0:[w['start'] for w in W if n(w['text'])==n(s)][k]
FN={'Afyon':'Afyonkarahisar','Hakkari':'Hakkâri'}
SP='Tokat Kırıkkale Kütahya Zonguldak Bolu Adana Niğde Ordu Giresun'.split()
il=[]
for s in SP:
    q=[x for x in D['il'] if x['eski']==s][0];j=[i for i,w in enumerate(W) if n(w['text'])==n(s)][0]
    il.append(dict(n=s,e=s,y=q['yeni'],u=q['u'],a=W[j]['start'],f=W[j+1]['start']))
prev={q['n']:q['y'] for q in O['O3']};prev.update({q['n']:q['y'] for q in O['il']})
rest=[q for q in D['il'] if q['eski'] not in SP]
S={s:t(s) for s in('Akhisar','Keçiören','Bodrum','Tire')}
key=[q for q in D['ic'] if q['eski'] in S];oth=[q for q in D['ic'] if q['eski'] not in S]
mixl=[];a=rest[:];b=oth[:]
while a or b:
    if a:mixl.append(a.pop(0))
    if b:mixl.append(b.pop(0))
ld=D['ld'];LT=[9.40,13.08,15.80,18.20,21.96,25.40];LN=[t('Yaşlı'),t('Feride'),t('Poşof'),t('Yoğurtlu'),t('Kayakseri'),t('Niu')]
for q,x,y in zip(ld,LT,LN):q['t']=x;q['r']=round(y-.05,3)
yeni=[dict(n=FN.get(q['eski'],q['eski']),y=q['yeni']) for q in rest]+[dict(n='Nevşehir',y='NEWCITY'),dict(n='Kayseri',y='KAYAKSERİ'),dict(n='Mersin',y='YOĞURTLU TANTUNİ')]
d=dict(il=il,ic=key+mixl,S=S,A=45.68,B=55.72,O3=[dict(n=k,y=v) for k,v in prev.items()],yeni=yeni,ld=ld)
json.dump(d,open('d.json','w'),ensure_ascii=False)
for i,w in enumerate(W):
    r={'Niu':'New','Siti!':'City!','Siti':'City'}.get(w['text']);
    if r:w['text']=r
json.dump(W,open('words.json','w'),ensure_ascii=False);print(len(d['ic']),ld)
