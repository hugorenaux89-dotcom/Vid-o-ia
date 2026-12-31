"""python3 composer.py <athlètes> : anneau (10 % de plus par niveau), lumière, exports webp et planche des 50 logos."""
import sys,os; ICI=os.path.dirname(os.path.abspath(__file__)); sys.argv,ARG=[sys.argv[0],'x'],sys.argv[1]
sys.path.insert(0,os.path.join(ICI,'../../../logos-niveaux/source')); from composer import *
MOI=os.path.dirname(os.path.abspath(__file__)); A2=ARG; DEST=os.path.join(MOI,'../../public/logos'); DS=['pompes','tractions','squats','abdos','dips']
def ciel(n):   # violet clair au centre, teinté par la couleur du niveau, plus profond sur les bords
    c=np.array(AN[n-1],float); f=n/10; v=1-y[...,None]; B=np.array([104,58,214.])*v+np.array([58,26,140.])*(1-v)
    h=g(CX,CY,.62,.62,1.25); B=B*(1-h*.62)+(np.array([172,126,255.])*(.72-.27*f)+c*(.28+.27*f))*h*.62+B*h*.22
    B+=g(.5,.86,.62,.13,1.3)*np.array([190,150,255.])*.30; B*=(1-.16*np.clip((np.hypot(x-.5,y-.5)-.42)/.3,0,1))[...,None]
    if n==10:   # rayons d'or
        a=np.arctan2(y-CY,x-CX); B+=(np.clip(np.sin(a*12),0,1)**3*np.clip(np.hypot(x-CX,y-CY)*1.7-.25,0,.6))[...,None]*np.array([150,110,40.])
    return B
def faire2(a):
    d,n=a; f=n/10; c=np.array(AN[n-1],float); et=etincelles(n); T3=f'{A2}/{d}-{n}.png'; B=ciel(n)+np.random.default_rng(1).normal(0,1.,(S,S,1)); im=Image.fromarray(np.clip(B,0,255).astype('uint8')).convert('RGBA')
    if d=='pompes' and not os.path.exists(T3): P=Image.open(os.path.join(MOI,f'../../../logos-niveaux/{n:02d}-{slug(n)}-transparent.png')).convert('RGBA').resize((S,S),Image.LANCZOS); al=P.split()[3]; seul=False
    else:
        P=Image.open(T3).convert('RGBA').resize((S,S),Image.LANCZOS); al=np.asarray(P.split()[3],float); seul=True
        if d=='pompes': P=P.transform((S,S),Image.AFFINE,(1,0,0,0,1,0))
        if d=='tractions': al=al*np.clip((.95-y)/.20,0,1)*np.clip(1-(np.abs(x-.5)-.42)/.08,0,1)
        if d=='dips': al=al*np.clip((.97-y)/.12,0,1)*np.clip(1-(np.abs(x-.5)-.42)/.08,0,1)
        al=Image.fromarray(al.astype('uint8')); P.putalpha(al)
    d0=np.abs(np.hypot(x-CX,y-CY)-RA); pi=Image.new('RGBA',(S,S),(255,255,255,0)); pi.putalpha(Image.fromarray((np.exp(-(d0/.0062)**4)*62).astype('uint8'))); im.alpha_composite(pi)   # piste de l'anneau, en verre
    lum=np.clip(anneau(n)+np.asarray(et,float),0,255); q=lum.max(-1); rgb=np.where(q[...,None]>0,lum/np.maximum(q,1)[...,None]*255,0); im.alpha_composite(Image.fromarray(np.dstack([rgb,q]).astype('uint8'),'RGBA'))
    if seul:
        om=Image.new('RGBA',(S,S),(34,10,92,0)); om.putalpha(al.filter(ImageFilter.GaussianBlur(24)).point(lambda v:int(v*.5))); im.alpha_composite(om)
        noir=Image.composite(P.convert('RGB'),Image.new('RGB',(S,S)),al); e=np.asarray(P.convert('RGB'),float)/255; k=[.80,.86,.94,.92,.94,.92,.95,.98,1.0,.97][n-1]; P=Image.merge('RGBA',(*Image.fromarray((255*e**k).astype('uint8')).split(),al))   # un peu plus clair : le fond n'est plus noir
    else: noir=None; r_,v_,b_,a_=P.split(); e=np.asarray(P.convert('RGB'),float)/255; k=[.62,.70,.86,.84,.88,.84,.9,.74,.8,.95][n-1]; P=Image.merge('RGBA',(*Image.fromarray((255*e**k).astype('uint8')).split(),a_))
    im.alpha_composite(P); im=im.convert('RGB')
    im.resize((720,720),Image.LANCZOS).save(f'{DEST}/{d}-{n}.webp',quality=84,method=6); p=im.resize((192,192),Image.LANCZOS); p.save(f'{DEST}/{d}-{n}-p.webp',quality=84,method=6); return d,n,im.resize((300,300),Image.LANCZOS),p.resize((48,48),Image.LANCZOS)
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(4) as p: R_=p.map(faire2,[(d,n) for d in DS for n in range(1,11)])
    W=Image.new('RGB',(3140,1960),(5,5,6)); m=Image.new('L',(600,600)); ImageDraw.Draw(m).rounded_rectangle((0,0,599,599),125,fill=255)
    for d,n,im,p in R_: i=DS.index(d); W.paste(im,(20+(n-1)*312,20+i*312),m.resize((300,300))); W.paste(p,(20+(n-1)*56,1590+i*56))
    W.save(os.path.join(MOI,'planche-50.png'))
    for n in range(1,11):
        for q in (f'{n}.webp',f'{n}-p.webp'):
            if os.path.exists(f'{DEST}/{q}'): os.remove(f'{DEST}/{q}')
