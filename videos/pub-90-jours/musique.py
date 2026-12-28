# Musique originale synthétisée, 120 BPM, 34 s, calée sur les plans du film
import numpy as np,wave,sys
R=44100;D=34;N=R*D;rng=np.random.default_rng(3)
L=np.zeros(N+R*3);Rr=L.copy()
def add(t,x,g=1,p=0):
    i=int(t*R)
    if i<0 or i>=N:return
    x=x[:len(L)-i];L[i:i+len(x)]+=x*g*(1-p)**.5;Rr[i:i+len(x)]+=x*g*(1+p)**.5
tt=lambda d:np.arange(int(d*R))/R
f=lambda m:440*2**((m-69)/12)
def lp(x,c):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(q/c)**4),len(x))
def hp(x,c):return x-lp(x,c)
k=tt(.35);kick=np.sin(2*np.pi*(48*k+110/28*(1-np.exp(-28*k))))*np.exp(-9*k)
c=tt(.25);clap=hp(rng.normal(size=len(c)),1200)*np.exp(-20*c)
h=tt(.06);hat=hp(rng.normal(size=len(h)),7000)*np.exp(-70*h)
def saw(m,d,cut):
    t=tt(d);x=sum(2*((f(m)*a*t)%1)-1 for a in(.996,1,1.004))/3;return lp(x,cut)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05)
CH=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]];BA=[33,29,36,31]
for b in range(17):
    t=b*2;i=b%4;intro=t<4;end=t>=30
    for j,m in enumerate(CH[i]):add(t,saw(m,2,500 if intro else 1500),.05,(j-1)*.5)
    if not intro:
        for e in range(8):
            if not end or e%4==0:add(t+e*.25,saw(BA[i]+(12 if e%4==3 else 0),.22,420),.33)
        for e in range(16):
            n=CH[i][e%3]+12+(12 if e%4==3 else 0);x=tt(.3);add(t+e*.125,np.sin(2*np.pi*f(n)*x+1.5*np.sin(4*np.pi*f(n)*x)*np.exp(-18*x))*np.exp(-13*x),.09,.6*(-1)**e)
    for e in range(4):
        if intro:
            if e%2==0:add(t+e*.5,kick,.35)
        elif t<32:
            add(t+e*.5,kick,.75);add(t+e*.5+.25,hat,.13,.2)
            if e%2:add(t+e*.5,clap,.16)
r=tt(1.4);add(2.6,hp(rng.normal(size=len(r)),2500)*(r/1.4)**3,.1)          # montée avant le titre
for t in(4,30):q=tt(2);add(t,hp(rng.normal(size=len(q)),3000)*np.exp(-3*q),.13)
for t in(5.7,10,13,17,21,26,29.8):q=tt(.45);add(t-.1,lp(hp(rng.normal(size=len(q)),500),3500)*np.sin(np.pi*q/.45)**2,.13)
for t in(7.9,8.4,8.85,9.6,12.3,13.2,15.1,18.4,20.1,22.4,24.5):q=tt(.05);add(t,np.sin(2*np.pi*1500*q)*np.exp(-90*q),.22)
x=np.stack([L,Rr],1)[:N];x[-int(1.2*R):]*=np.linspace(1,0,int(1.2*R))[:,None]
x=np.tanh(x*1.3);x*=.9/abs(x).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
