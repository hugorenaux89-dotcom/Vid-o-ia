"""python3 composer.py <dossier des athlètes a1..a10.png> : anneau, lumière, exports."""
import sys,os,numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageFont,ImageChops
A=sys.argv[1]; ICI=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(ICI,'..'); SITE=os.path.join(ICI,'../../site/public/logos'); S=1536
NOMS=['Débutant','Motivé','Régulier','Solide','Costaud','Athlète','Guerrier','Machine','Titan','Increvable']
AN=[(150,146,140),(255,112,40),(200,170,150),(150,200,255),(255,120,70),(255,170,70),(255,40,30),(255,140,30),(255,60,10),(255,176,60)]
y,x=np.mgrid[0:S,0:S]/S; CX,CY,RA=.5,.475,.335
def g(cx,cy,rx,ry,p): return (np.clip(1-np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2),0,1)**p)[...,None]
def anneau(n):
    c=np.array(AN[n-1],float); d=np.abs(np.hypot(x-CX,y-CY)-RA); an=(np.arctan2(x-CX,-(y-CY))/(2*np.pi))%1; f=n/10
    plein=np.ones_like(x) if n==10 else np.clip((f-an)*2*np.pi*RA/.004,0,1)
    if n<10:   # bout arrondi et lueur qui ne déborde pas
        e=np.minimum(np.abs(an-f),1-np.abs(an-f)); e2=np.minimum(an,1-an); hors=np.where(an>f,np.minimum(e,e2),0)*2*np.pi*RA; dd=np.hypot(d,hors)
    else: dd=d
    w=.0075+.0035*f; k=.35+.75*f
    if n==10:  # flammes
        t=an*2*np.pi; fl=sum(np.sin(t*m+p)*a for m,p,a in((7,1,.4),(13,2,.3),(23,.5,.2),(41,3,.15))); r=np.hypot(x-CX,y-CY)-RA
        dd=np.where(r>0,r*(.62-.22*fl),d)
    coeur=np.exp(-(dd/w)**4); L=coeur[...,None]*(c*.45+255*.55)+np.exp(-dd/.022)[...,None]*c*.85*k+np.exp(-dd/.085)[...,None]*c*.34*k
    piste=np.exp(-(d/.0035)**4)[...,None]*c*.17
    return L+piste
def etincelles(n):
    if n<8: return Image.new('RGB',(S,S))
    q=np.random.default_rng(n); im=Image.new('RGB',(S,S)); d=ImageDraw.Draw(im); c=AN[n-1]
    for _ in range({8:26,9:70,10:190}[n]):
        a=q.random()*6.283; r=RA+abs(q.normal(0,.075)); px,py=(CX+r*np.cos(a))*S,(CY+r*np.sin(a))*S-q.random()*60; s=q.random()**2*4.2+.8; l=q.random()
        v=tuple(int(min(255,k*.6+255*.4)*(.35+.65*l)) for k in c); d.line((px,py,px+q.normal(0,3),py-s*3.2*l),fill=v,width=max(1,int(s)))
    b=im.filter(ImageFilter.GaussianBlur(7)); return ImageChops.add(im,b.point(lambda v:min(255,v*2)))
def faire(n):
    f=n/10; c=np.array(AN[n-1],float); L=anneau(n)
    B=np.zeros((S,S,3))+[7,7,8]; B+=g(.5,.45,.72,.62,1.7)*c*(.10+.40*f)+g(.5,.83,.62,.10,1.4)*c*(.12+.45*f); B+=L; B*=(1-.75*np.clip((y-.82)/.18,0,1))[...,None]; B+=np.random.default_rng(1).normal(0,1.,(S,S,1))
    ath=Image.open(f'{A}/a{n}.png').convert('RGBA').resize((S,S),Image.LANCZOS)
    bas=ath.split()[3].getbbox(); dy=int(S*.835-bas[3])
    P=Image.new('RGBA',(S,S)); P.paste(ath,(0,dy)); al=P.split()[3]
    noir=Image.composite(P.convert('RGB'),Image.new('RGB',(S,S)),al); hi=noir.point(lambda v:max(0,int((v-185)*3))).filter(ImageFilter.GaussianBlur(20)).point(lambda v:int(v*.4)); et=etincelles(n)
    im=Image.fromarray(np.clip(B,0,255).astype('uint8')).convert('RGBA'); om=Image.new('RGBA',(S,S)); om.putalpha(al.filter(ImageFilter.GaussianBlur(28)).point(lambda v:int(v*.5))); im.alpha_composite(om); im.alpha_composite(P)
    im=ImageChops.add(ImageChops.add(im.convert('RGB'),hi),et)
    # version transparente : la lumière devient alpha
    lum=np.clip(L+np.asarray(et,float),0,255); a=lum.max(-1); rgb=np.where(a[...,None]>0,lum/np.maximum(a,1)[...,None]*255,0); T=Image.fromarray(np.dstack([rgb,a]).astype('uint8'),'RGBA'); T.alpha_composite(P)
    im.resize((1024,1024),Image.LANCZOS).save(f'{OUT}/{n:02d}-{slug(n)}.png',optimize=True); T.resize((1024,1024),Image.LANCZOS).save(f'{OUT}/{n:02d}-{slug(n)}-transparent.png',optimize=True)
    os.makedirs(SITE,exist_ok=True); im.resize((720,720),Image.LANCZOS).save(f'{SITE}/{n}.webp',quality=84,method=6); im.resize((192,192),Image.LANCZOS).save(f'{SITE}/{n}-p.webp',quality=82,method=6)
    return n,im.resize((480,480),Image.LANCZOS)
def slug(n): return NOMS[n-1].lower().replace('é','e').replace('è','e')
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(4) as p: R=p.map(faire,range(1,11))
    F=lambda s:ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf',s)
    P=Image.new('RGB',(2600,1420),(5,5,6)); d=ImageDraw.Draw(P)
    for n,im in R:
        i=n-1; px,py=20+(i%5)*516,30+(i//5)*620; m=Image.new('L',(480*2,480*2)); ImageDraw.Draw(m).rounded_rectangle((0,0,960,960),200,fill=255); P.paste(im,(px,py),m.resize((480,480)))
        d.text((px+240,py+525),f'{n}. {NOMS[i].upper()}',font=F(38),fill=tuple(AN[i]),anchor='mm'); k=im.resize((48,48),Image.LANCZOS); P.paste(k,(40+i*70,1300))
    d.text((770,1324),'en tout petit (48 pixels)',font=F(26),fill=(130,130,130),anchor='lm'); P.save(f'{OUT}/planche.png',optimize=True)
