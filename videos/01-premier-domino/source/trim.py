import json,re,numpy as np,subprocess
from scipy.io import wavfile
sr,x=wavfile.read('vC.wav');x=x.astype(np.float32)/32768
h=480;n=len(x)//h
rms=np.array([np.sqrt((x[i*h:(i+1)*h]**2).mean()) for i in range(n)]);db=20*np.log10(rms+1e-7)
q=db<-40
a=json.load(open('vC.json'));t=''.join(a['characters']);S=a['character_start_times_seconds'];E=a['character_end_times_seconds']
# caps: longer micro-pause before shock words
shock=[t.find(k) for k in ["Rien !","C'est faux","t'as peur","Stop","Une ! ","Juste cinq","Ton monstre","T'avais juste","et souffle","Aujourd'hui"]]
st=[S[i] for i in shock]
segs=[];i=0;keep=np.ones(len(x),bool);cuts=[]
while i<n:
    if q[i]:
        j=i
        while j<n and q[j]: j+=1
        d=(j-i)/100
        e=j/100
        cap=.34 if any(-.15<s-e<.25 for s in st) else .15
        if i==0: cap=.05
        if j==n: cap=.3
        if d>cap:
            m0=i/100+cap*.6; m1=j/100-cap*.4
            cuts.append((m0,m1))
        i=j
    else:i+=1
out=[];p=0;f=int(.006*sr)
for a0,b0 in cuts+[(len(x)/sr,)*2]:
    s=x[int(p*sr):int(a0*sr)].copy()
    if len(s)>2*f: s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
    out.append(s);p=b0
y=np.concatenate(out)
def mp(u): 
    r=u
    for a0,b0 in cuts:
        if u>=b0:r-=b0-a0
        elif u>a0:r-=u-a0
    return r
L=.15 # lead-in
y=np.concatenate([np.zeros(int(L*sr),np.float32),y])
wavfile.write('voice.wav',sr,(y*32767).astype(np.int16))
W=[]
for m in re.finditer(r"\S+",t):
    w=m.group()
    if not re.search(r"\w",w):
        if W: W[-1]['w']+='\u00a0'+w
        continue
    W.append(dict(w=w,s=round(mp(S[m.start()])+L,3),e=round(mp(E[m.end()-1])+L,3)))
json.dump(W,open('words.json','w'),ensure_ascii=False)
print(len(y)/sr,len(W))
print(' '.join(f"{w['s']:.2f}:{w['w']}" for w in W))
