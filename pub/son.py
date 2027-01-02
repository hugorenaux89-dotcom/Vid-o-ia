"""Musique et bruitages originaux, synthétisés ici (libres de droits). Usage : son.py sortie.wav"""
import sys,wave,numpy as np
R=44100;N=int(45*R);rng=np.random.default_rng(4);mu=np.zeros(N);fx=np.zeros(N)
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
for k in range(90):
    t=k*b
    if t<2.5 and k%2==0: add(mu,kick,t,.8);add(mu,kick,t+.17,.45)            # battement de coeur
    plein=12.5<=t<35 or 36<=t<41
    if 2.5<=t<12.5 or plein:
        add(mu,kick,t,.95 if plein else .7)
        if k%2: add(mu,clap,t,.4 if plein else .22)
        for h in range(4): add(mu,hat,t+h*.125,.16 if h%2 else .09)
        n=notes[(k//2)%8]
        for s in(0,.25,.375) if plein else (0,.25): add(mu,basse(la*2**(n/12),.24),t+s,.27 if plein else .2)
    if 7.5<=t<18 or 36.5<=t<41:
        for h,m in enumerate((12,15,19,24)): add(mu,cloche(la*4*2**(m/12),.3),t+h*.125,.12)
    if 2.5<=t<38.5 and k%4==1:
        for h,m in enumerate((24,27,31)): add(mu,cloche(la*2*2**(m/12),.9),t+h*.25,.1)
t=T(45);add(mu,np.sin(2*np.pi*55*t)*(.5+.5*np.sin(2*np.pi*.25*t))*.10,0)
t=T(2);add(mu,bruit(2,300,5000)*(t/2)**3,18.0,.20);add(mu,bruit(2,300,5000)*(t/2)**3,39.3,.16)      # montées
for m in(0,7,12,15): t=T(3.5);add(mu,np.sin(2*np.pi*la*2*2**(m/12)*t)*np.exp(-t*1.1)*np.minimum(1,t*60),41.42,.13)
def roue(debut,d,angle):                                                        # déclics calés sur la rotation
    tt=np.linspace(0,d,40000);a=angle*(1-(1-tt/d)**4)
    for x in range(36,int(angle),72): add(fx,bruit(.03,1500,6000)*np.exp(-T(.03)*130),debut+.05+tt[np.searchsorted(a,x)],.4)
roue(18,2.1,1440);roue(27.5,1.5,1368)
for i in range(5): add(fx,cloche(440*2**(i*2/12),.3),2.8+i*.25,.3)              # prénoms
for i in range(6): add(fx,hat,5.9+i*.2,.9)                                      # niveaux
for i in range(17): add(fx,cloche(1320,.08),24.7+i*.1,.16)                      # chrono
for m in(0,4,7,12): add(fx,cloche(880*2**(m/12),.8),26.5+m*.008,.2)             # +1
for x in(1.6,7.1,19.68,22.1,26.5,28.7,30.25,35.92,39.3,41.42): add(fx,impact(),x,.6)
for x in(2.3,4.8,17.8,20.8,22.95,27.3,29.3,30.95,36.8,38.4,40.9): add(fx,souffle(),x,.34)
t=T(.35);add(fx,np.sign(np.sin(2*np.pi*(150-130*t)*t))*np.exp(-t*7),35.92,.16)
for i in range(6):                                                              # un choc de plus en plus fort par niveau
    add(fx,impact(),7.6+i*1.75,.32+i*.06);add(fx,souffle(),7.3+i*1.75,.3);add(fx,cloche(330*2**(i*2/12),.5),7.6+i*1.75,.3)
mu=np.tanh(mu*.95)*.55
mix=mu*1.1+fx*.62
f=int(.5*R);mix[-f:]*=np.linspace(1,0,f);mix=np.tanh(mix/np.abs(mix).max()*1.25)*.92
w=wave.open(sys.argv[1],"wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
