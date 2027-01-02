"""Musique et bruitages originaux, synthétisés ici (libres de droits). Usage : son.py sortie.wav [dossier_voix]"""
import sys,wave,subprocess,numpy as np
R=44100;N=int(23*R);rng=np.random.default_rng(4);mu=np.zeros(N);fx=np.zeros(N)
def add(b,s,t,g=1):
    i=int(t*R);n=min(len(s),N-i)
    if n>0:b[i:i+n]+=s[:n]*g
T=lambda d:np.arange(round(d*R))/R
def bruit(d,bas,haut):
    f=np.fft.rfft(rng.standard_normal(round(d*R)));q=np.fft.rfftfreq(round(d*R),1/R);f[(q<bas)|(q>haut)]=0;x=np.fft.irfft(f,round(d*R));return x/np.abs(x).max()
t=T(.34);kick=np.sin(2*np.pi*(46*t+22*(1-np.exp(-t*28))/4))*np.exp(-t*9)
t=T(.2);clap=bruit(.2,900,7000)*np.exp(-t*24);t=T(.05);hat=bruit(.05,7500,16000)*np.exp(-t*90)
def basse(f,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*k*t)/k**1.6 for k in range(1,9));return np.tanh(x*1.5)*np.minimum(1,t*200)*np.exp(-t*3.2)
def cloche(f,d=.5):
    t=T(d);return(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*8))*np.exp(-t*7)*np.minimum(1,t*400)
def impact():
    t=T(1.3);return np.sin(2*np.pi*(36*t+40*(1-np.exp(-t*12))/6))*np.exp(-t*3.4)+.35*bruit(1.3,60,2500)*np.exp(-t*9)
def souffle(d=.4):
    t=T(d);return bruit(d,500,6000)*np.sin(np.pi*t/d)**2
la=55.0;notes=[0,0,3,0,-2,-2,1,-4]
b=.5
for k in range(46):
    t=k*b
    if t<2.5 and k%2==0: add(mu,kick,t,.8);add(mu,kick,t+.17,.45)            # battement de coeur
    if 7.5<=t<11.5 or 12.5<=t<18.5:
        add(mu,kick,t,.95)
        if k%2: add(mu,clap,t,.4)
        for h in range(4): add(mu,hat,t+h*.125,.16 if h%2 else .09)
        n=notes[(k//2)%8]
        for s in(0,.25,.375): add(mu,basse(la*2**(n/12),.24),t+s,.27)
    if t>=15 and t<18.5:
        for h,m in enumerate((12,15,19,24)): add(mu,cloche(la*4*2**(m/12),.3),t+h*.125,.12)
    if 7.5<=t<15 and k%4==0:
        for h,m in enumerate((24,27,31)): add(mu,cloche(la*2*2**(m/12),.9),t+h*.25,.1)
t=T(23);add(mu,np.sin(2*np.pi*55*t)*(.5+.5*np.sin(2*np.pi*.25*t))*.10,0)
t=T(2.4);add(mu,bruit(2.4,300,5000)*(t/2.4)**3,2.55,.20)                       # montée pendant la roue
for m in(0,7,12,15): t=T(3.9);add(mu,np.sin(2*np.pi*la*2*2**(m/12)*t)*np.exp(-t*1.1)*np.minimum(1,t*60),18.92,.13)
# déclics de la roue, calés sur sa rotation
tt=np.linspace(0,2.35,40000);a=1440*(1-(1-tt/2.35)**4)
for d in range(36,1440,72): add(fx,bruit(.03,1500,6000)*np.exp(-T(.03)*130),2.6+tt[np.searchsorted(a,d)],.4)
for x in(1.95,4.95,5.5,12.47,15.1,16.2,17.45,18.92): add(fx,impact(),x,.62)
for x in(2.35,5.4,6.75,7.45,13.4,15.9,18.45): add(fx,souffle(),x,.34)
t=T(.35);add(fx,np.sign(np.sin(2*np.pi*(150-130*t)*t))*np.exp(-t*7),12.47,.16)
mu=np.tanh(mu*.95)*.55
if len(sys.argv)>2:
    vo=np.zeros(N)
    for i,d in enumerate((.1,2.6,5.6,7.9,11.6,15.1,18.95)):
        raw=subprocess.run(["ffmpeg","-v","error","-i",f"{sys.argv[2]}/v{i}.mp3","-f","f32le","-ac","1","-ar",str(R),"-"],capture_output=True).stdout
        x=np.frombuffer(raw,np.float32);add(vo,x/np.abs(x).max(),d,.95)
    k=int(.12*R);env=np.convolve(np.abs(vo),np.ones(k)/k,"same");g=1-.62*np.minimum(1,env*9);mix=mu*g+fx*.5*(.5+.5*g)+vo
else: mix=mu*1.1+fx*.62
f=int(.5*R);mix[-f:]*=np.linspace(1,0,f);mix=np.tanh(mix/np.abs(mix).max()*1.25)*.92
w=wave.open(sys.argv[1],"wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
