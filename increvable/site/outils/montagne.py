"""python3 montagne.py <sortie.webp> : la montagne du parcours, de nuit, éclairée au sommet (calculée, aucun fichier extérieur)."""
import numpy as np, sys
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
W,H=900,3000; r=np.random.default_rng(11)
def bruit(w,h,f,s):
    q=np.random.default_rng(s); g=q.random((int(h/f)+4,int(w/f)+4)); y,x=np.mgrid[0:h,0:w]/f; i,j=y.astype(int),x.astype(int); a,b=y-i,x-j; a=a*a*(3-2*a); b=b*b*(3-2*b)
    return (g[i,j]*(1-b)+g[i,j+1]*b)*(1-a)+(g[i+1,j]*(1-b)+g[i+1,j+1]*b)*a
def fbm(w,h,f,s,o=7,cr=True):
    t=np.zeros((h,w)); a=1; n=0; p=np.ones((h,w))
    for k in range(o):
        v=bruit(w,h,f/2**k,s+k); v=(1-np.abs(2*v-1))**2 if cr else v; t+=v*a*(p if cr else 1); p=np.clip(v*1.6,0,1); n+=a; a*=.52
    return t/n
y,x=np.mgrid[0:H,0:W]; u=(x/W-.5); v=y/H   # v : 0 sommet, 1 pied
# ciel
haut=np.array([20,13,9.]);bas=np.array([4,5,9.]); C=haut*(1-np.clip(v*3,0,1))[...,None]+bas*np.clip(v*3,0,1)[...,None]
halo=np.exp(-((u/.55)**2+((v-.045)/.10)**2)); C+=halo[...,None]*np.array([255,150,50])*.55
et=(r.random((H,W))>.9992)*r.random((H,W))*np.clip(1-v*3,0,1); C+=gaussian_filter(et,.8)[...,None]*900
nu=fbm(W,H,420,50,6,False); C+=(np.clip(nu-.5,0,1)*np.exp(-((v-.07)/.05)**2))[...,None]*np.array([255,170,90])*1.0
# vrai relief en 3 dimensions, vu de face et d'un peu haut : h(x, profondeur)
ND=2400; dd,xx=np.mgrid[0:ND,0:W]; dn=dd/ND; xn=xx/W-.5
def F(w,h,f,s,o): return fbm(w,h,f,s,o)
wx=(bruit(W,ND,260,200)-.5)*150+(bruit(W,ND,90,201)-.5)*46; wy=(bruit(W,ND,260,202)-.5)*150
R1=fbm(W+400,ND+400,360,203,9); xi=np.clip(xx+200+wx,0,W+399).astype(int); yi=np.clip(dd+200+wy,0,ND+399).astype(int); R1=R1[yi,xi]
pk=np.hypot((xn+.02)*1.5,(dn-.86)*1.35); cone=np.clip(1-pk/1.15,0,1)
hh=cone**1.55*1.55+R1*(.10+.42*cone*np.clip(pk*4.2,.12,1))+.03*fbm(W,ND,40,210,4)
hh=gaussian_filter(hh,.8)
E_=W*1.0; gx=np.gradient(hh*E_,axis=1); gd=np.gradient(hh*E_,axis=0)*ND/2400
n=np.stack([-gx,np.full_like(gx,1.0),gd],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)   # x, haut, vers nous
sol=np.array([-.62,.50,.42]);sol/=np.linalg.norm(sol); lun=np.array([.70,.45,.55]);lun/=np.linalg.norm(lun)
l1=np.clip(n@sol,0,1)**1.25; l2=np.clip(n@lun,0,1)**1.6; ao=np.clip(.5+(hh-gaussian_filter(hh,22))*7,.12,1.15)
ne=np.clip((n[...,1]-.36)*3.2+(R1-.45)*1.2,0,1)*np.clip((hh-.42)*2.6,0,1)
alb=np.array([46,42,42.])*(1-ne[...,None])+np.array([226,224,228.])*ne[...,None]
ht=np.clip(hh/1.6,0,1); chaud=np.clip((ht-.12)/.55,0,1)**1.2
K=alb*ao[...,None]*(l1[...,None]*np.array([3.1,1.8,.80])*(chaud[...,None]*.95+.04)+l2[...,None]*np.array([.34,.48,.76])*1.35+np.array([.09,.105,.145]))
sy=hh*.500+dn*.150; sy=(sy-sy[0].min())/(sy.max()-sy[0].min())*.965-.004; Mx=np.maximum.accumulate(sy,0); rang=1-(np.arange(H)+.5)/H
bra=np.zeros((H,W)); prof=np.zeros((H,W)); 
for c in range(W):
    k=np.searchsorted(Mx[:,c],rang); ok=k<ND; kk=k[ok]; C[ok,c]=K[kk,c]; prof[ok,c]=dn[kk,c]; bra[ok,c]=ht[kk,c]
sil=prof>0
# brume dans les creux et entre les plans
b1=fbm(W,H,460,90,5,False); f=np.clip(prof*.55*(b1*1.6-.35),0,.5)*sil; f+=np.clip(np.exp(-((v-.99)/.07)**2)*(.2+b1),0,.6)+np.clip(np.exp(-((v-.62)/.03)**2)*(b1*1.7-.5),0,.45)+np.clip(np.exp(-((v-.33)/.028)**2)*(b1*1.8-.55),0,.45)
t=np.clip(1-v*1.5,0,1)[...,None]; C=C*(1-f[...,None])+(np.array([190,122,66])*t+np.array([54,64,86])*(1-t))*f[...,None]
C=gaussian_filter(C,(.5,.5,0))
C*=(1-.35*np.clip(np.abs(u)*2-.55,0,1))[...,None]; C+=r.normal(0,1.6,(H,W,1))
C=np.clip(C,0,255); C=255*(C/255)**.96; Image.fromarray(C.astype('uint8')).save(sys.argv[1],quality=70,method=6); Image.fromarray(C.astype('uint8')).resize((450,1500)).save('tmp/mont.png')
