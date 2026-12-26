import numpy as np,json,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
sr=48000;D=69.0;N=int(D*sr);rg=np.random.default_rng(3)
def flt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=sr,output='sos'),x)
mus=np.zeros((2,N+sr*4));sfx=np.zeros((2,N+sr*4))
def put(b,x,t,g=1,p=0):
    i=int(t*sr)
    if i<0:x=x[-i:];i=0
    n=min(len(x),b.shape[1]-i)
    if n>0:b[0,i:i+n]+=x[:n]*g*np.cos((p+1)*np.pi/4)*1.414;b[1,i:i+n]+=x[:n]*g*np.sin((p+1)*np.pi/4)*1.414
T=lambda d:np.arange(int(d*sr))/sr
env=lambda t,a,d:np.minimum(t/a,1)*np.exp(-np.maximum(t-a,0)/d)
f=lambda m:440*2**((m-69)/12)
def saw(fr,d,det=.006,v=5):
    t=T(d);return sum(2*((fr*(1+det*(i-(v-1)/2)/v*2)*t+rg.random())%1)-1 for i in range(v))/v
def kick(): t=T(.5);return np.tanh(np.sin(2*np.pi*(46*t+22*(1-np.exp(-t*28))))*np.exp(-t*7)*1.6)
def sub(m,d): t=T(d);return np.tanh(np.sin(2*np.pi*f(m)*t)*1.5)*np.minimum(t/.01,1)*np.minimum((d-t)/.06,1)
def snare(): t=T(.35);return flt(rg.normal(size=len(t)),1400,'high')*np.exp(-t*16)*.5+np.sin(2*np.pi*190*t)*np.exp(-t*26)*.6
def hat(o=0): t=T(.25);return flt(rg.normal(size=len(t)),7500,'high')*np.exp(-t*(18 if o else 70))*.4
def pluck(m,d=.5): t=T(d);return flt(saw(f(m),d,.004,3),1700)*np.exp(-t*7)*np.minimum(t/.004,1)
K,SN,H,HO=kick(),snare(),hat(),hat(1)
bpm=140;b=60/bpm;bar=4*b
CH=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])]  # Dm Bb F C
CH2=CH
stop=27.62;t0=30.59
# drone & pads
def section(a,z,lev,drums,arp,cut):
    n=0;t=a
    while t<z-.02:
        root,tri=CH[n%4];d=min(bar,z-t)
        pad=flt(sum(saw(f(m),d+.25,.008,5) for m in tri+[tri[0]-12]),cut)*.22;tt=T(d+.25);pad*=np.minimum(tt/.12,1)*np.clip((d+.25-tt)/.25,0,1)
        put(mus,pad,t,lev,-.35);put(mus,np.roll(pad,400),t,lev,.35)
        put(mus,sub(root-12 if root>40 else root,d*.92),t,.42*lev+.1)
        for s in range(16):
            u=t+s*b/4
            if u>=z-.02:break
            if arp and s%2==0:put(mus,pluck(tri[[0,1,2,1,2,0,1,2][s//2]]+12,.4),u,.13*arp,.5*np.sin(s))
            if drums>0:
                if s in(0,10) or(drums>1 and s in(6,)):put(mus,K,u,.62)
                if s==8:put(mus,SN,u,.42)
                if s%2==0 or (drums>1 and s>11):put(mus,H,u,.15 if s%4 else .2,.25)
                if drums>1 and s==14:put(mus,HO,u,.16,-.3)
        t+=bar;n+=1
section(0,7.46,.55,0,.5,900);section(7.46,17.78,.62,.0,.8,650);section(17.78,stop,.7,.0,1.0,900)
for q in np.arange(7.5,stop-.1,b*2):put(mus,K,q,.30)
for q in np.arange(17.8,stop-.1,b*2):put(mus,H,q+b,.2)
section(t0,46.30,.8,1,1.0,1300);section(46.30,59.1,.92,2,1.25,1900)
section(61.24,64.38,1.0,2,1.3,2400);section(64.38,65.84,.7,0,.8,1200);section(65.84,67.98,.95,1,1.3,2200)
# end chord
tt=T(1.6);e=flt(sum(saw(f(m),1.6,.008,5) for m in(38,50,57,62,65,69)),2600)*.3*np.exp(-tt*1.7);put(mus,e,68.0,1)
# --- sfx
def whoosh(d=.34,lo=400,hi=5200,up=.6):
    t=T(d);x=rg.normal(size=len(t));o=np.zeros(len(t));n=len(t);w=1024
    X=np.arange(n)/n;c=lo+(hi-lo)*np.sin(np.pi*np.clip(X/up/2,0,1) if 0 else np.pi*X)
    lp=np.zeros(n);bp=np.zeros(n);l=ba=0.
    g=2*np.sin(np.pi*np.minimum(c,sr/7)/sr)
    for i in range(n):
        l+=g[i]*ba;h=x[i]-l-.8*ba;ba+=g[i]*h;bp[i]=ba
    e=np.where(X<up,(X/up)**2,((1-X)/(1-up))**1.5);return bp*e*.5
def boom(d=1.3,a=1): t=T(d);return np.tanh((np.sin(2*np.pi*(34*t+30*(1-np.exp(-t*14))/1.4))*np.exp(-t*3.2)*1.5+flt(rg.normal(size=len(t)),900)*np.exp(-t*12)*1.2)*a)
def click(p=1.): t=T(.09);return (np.sin(2*np.pi*1250/p*t)*np.exp(-t*85)+np.sin(2*np.pi*2900/p*t)*np.exp(-t*140)*.6+flt(rg.normal(size=len(t)),2500/p,'high')*np.exp(-t*260)*.6)*.8
def knock(p): t=T(.3);return np.sin(2*np.pi*(150/p)*t*(1+.15*np.exp(-t*40)))*np.exp(-t*16)+np.pad(click(p),(0,len(t)-4320))*.7
def breathn(d): t=T(d);return flt(flt(rg.normal(size=len(t)),900,'high'),4200)*np.minimum(t/.12,1)*np.minimum((d-t)/.18,1)*(.8+.2*np.sin(t*21))*.5
def ding(m,d=.7): t=T(d);return(np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*np.minimum(t/.002,1)*.4
def riser(d): 
    t=T(d);return (flt(rg.normal(size=len(t)),2500,'high')*.25+saw(1,d,.01,1)*0+np.sin(2*np.pi*np.cumsum(120*2**(3*t/d))/sr)*.12)*(t/d)**2.2
SH=json.load(open('shots.json'));W1=whoosh();W2=whoosh(.42,250,3200)
for i,(a,z,tr,big) in enumerate(SH):
    if i==0 or a>=59.1 and a<59.2:continue
    if tr=='whip':put(sfx,W1,a-.19,.42,(-1)**i*.4)
    if tr in('zoom','flash') and not big:put(sfx,W2,a-.24,.42)
    if big:put(sfx,W1,a-.2,.4);put(sfx,boom(),a+.04,.85)
put(sfx,boom(),0,.55);put(sfx,W2,-.1,.4)
for a,d in((.05,1.4),(1.5,1.2),(4.3,1.0),(5.35,1.3),(8.1,1.25)):put(sfx,breathn(d),a,.12)
put(sfx,boom(.9),1.45+.34,.7);put(sfx,knock(2.),1.79,.4)
for i,q in enumerate(np.cumsum(np.linspace(.16,.05,14))):put(sfx,click(.8),5.32+q,.22)
put(sfx,boom(.8),9.68,.55)
put(sfx,W1,10.5,.3);put(sfx,knock(1.6),11.77,.6)
for q in np.arange(12.3,12.72,.08):put(sfx,click(.55),q,.16)
put(sfx,W2,13.6,.25);put(sfx,ding(81),14.1,.3);put(sfx,ding(86),14.2,.25)
for q in(14.88,15.24,15.52):put(sfx,knock(1.3),q,.4)
for i in range(7):put(sfx,knock(1+.1*i),16.12+i*.16+.2,.18,.6*(-1)**i)
put(sfx,boom(.8),18.66,.6);[put(sfx,click(.4+.5*rg.random()),18.66+rg.random()*.35,.2,rg.random()*2-1) for _ in range(14)]
hb=lambda t:(put(sfx,K,t,.55),put(sfx,K,t+.17,.35));hb(19.14);hb(19.5)
put(sfx,boom(1.4),21.90,.95)
for i,q in enumerate([22.6,22.9,23.06,23.45,23.75,23.95]):put(sfx,knock(1+.35*i),q+.08,.35+.05*i)
for i in range(6):put(sfx,ding(84+[0,4,7][i%3],.3),24.25+i*.15,.16,rg.random()*1.6-.8)
for i in range(12):put(sfx,click(.7),25.25+i*.07,.16)
put(sfx,whoosh(.8,500,6000,.3),25.6,.3)
for q in np.arange(26.45,27.6,.29):put(sfx,knock(1.5),q,.16)
for q in np.arange(28.25,29.5,.34):put(sfx,flt(knock(2.4),700),q,.25)
put(sfx,boom(1.0),29.86,.85)
for i,q in enumerate((30.75,31.27,31.6)):put(sfx,ding(74+[0,3,7][i]),q+.08,.35);put(sfx,knock(1.4),q+.08,.35)
put(sfx,W1,33.25,.25);put(sfx,ding(86),33.7,.32)
put(sfx,knock(1),34.38,.4);put(sfx,knock(1.2),34.47,.4)
for i in range(4):put(sfx,whoosh(.12,2500,8500,.4),35.98+i*.1,.5);put(sfx,click(.5),36.02+i*.1,.35)
for i,q in enumerate([36.64,36.95,37.08,37.27,37.65]):put(sfx,click(1.2-.18*i),q,.4)
t=T(.62);put(sfx,flt(flt(rg.normal(size=len(t)),1800,'high'),6500)*(.5+.5*np.abs(np.sin(t*42)))*.35,38.36,.45)
put(sfx,flt(knock(2.),900),39.5,.4)
for q in(39.97,40.2,40.43):put(sfx,ding(88,.18),q,.24);put(sfx,ding(84,.18),q+.09,.24)
for q in(41.0,41.5):put(sfx,ding(69,.8),q,.12)
put(sfx,boom(.7),42.70,.6);put(sfx,click(1.3),42.72,.4)
for q in np.arange(43.1,46.2,.5):put(sfx,click(.7),q,.2)
for i in range(8):put(sfx,knock(.8),44.44+.18+i*.19,.2,rg.random()*1.6-.8)
put(sfx,knock(1.8),47.42,.6);put(sfx,boom(.9),48.40,.75)
put(sfx,ding(74),48.62,.25);put(sfx,ding(81),49.4,.35);put(sfx,W1,49.05,.25)
put(sfx,ding(93,.4),51.4,.25);put(sfx,breathn(.8),52.45,.22);put(sfx,breathn(.4),53.12,.15)
for tt_,p in((53.55,.5),(53.9,.55),(54.40,.6),(54.75,.65),(55.08,.7),(55.68,.8),(56.02,.88),(56.36,.95),(57.0,1.1),(57.33,1.2),(57.66,1.3)):put(sfx,click(p),tt_,.65);put(sfx,knock(p*1.3),tt_,.3)
for i in range(9):put(sfx,knock(1.2+.18*i),58.2+i*.155,.4+.04*i)
put(sfx,riser(2.6),58.18,.55)
put(sfx,boom(2.2,1.4),60.77,1.25);put(sfx,knock(3.2),60.77,.7);t=T(1.0);put(sfx,flt(rg.normal(size=len(t)),1500)*np.exp(-t*5)*.6,60.78,.4)
put(sfx,boom(.9),62.24,.7);put(sfx,click(1.5),62.26,.4);put(sfx,click(1.6),62.5,.25)
for i in range(6):put(sfx,ding(74+[0,3,7,12,15,19][i],.4),63.24+i*.08,.22)
put(sfx,breathn(.75),66.05,.22)
for i in range(15):put(sfx,knock(.5+.17*i),66.76+i*.085,.26+.02*i)
put(sfx,riser(1.4),66.6,.4);put(sfx,boom(2.0,1.3),68.02,1.1)
for i in range(4):put(sfx,ding(86+[0,3,7,12][i],.8),68.1+i*.06,.2)
# reverb
def rev(x,d=1.4,g=.16):
    t=T(d);o=[]
    for c in x:
        ir=rg.normal(size=len(t))*np.exp(-t*4.5);ir=flt(ir,5000);ir/=np.sqrt((ir**2).sum());o.append(c+g*fftconvolve(c,ir)[:len(c)])
    return np.array(o)
mus=rev(mus,1.6,.22)[:,:N];sfx=rev(sfx,1.2,.18)[:,:N]
_,v=wavfile.read('voice.wav');v=v/32768.;v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=flt(v,75,'high');v=v+.18*flt(v,3000,'high')
en=np.abs(v);k=int(.012*sr);en=np.convolve(en,np.ones(k)/k,'same');th=.10;gc=np.where(en>th,(en/th)**(-.45),1);v=v*gc   # compression
v/=np.sqrt((v[np.abs(v)>.01]**2).mean());v*=.14
slow=flt((np.abs(v)>.02).astype(float),3.0);duck=1-.42*np.clip(slow*1.5,0,1)
ramp=np.interp(np.arange(N)/sr,[0,7,28,46,61,69],[.8,.8,.9,1,1.15,1.2])
mus*=.13*duck*ramp;sfx*=.20*(1-.25*np.clip(slow*1.5,0,1))
fo=np.interp(np.arange(N)/sr,[0,.02,D-.35,D],[0,1,1,0])
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('voice',db(v),'mus',db(mus),'sfx',db(sfx))
mix=(mus+sfx+v[None])*fo;mix=np.tanh(mix*1.1)/1.1
wavfile.write('mix.wav',sr,(np.clip(mix.T,-1,1)*32767).astype(np.int16))
