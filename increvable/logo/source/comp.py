import numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageChops
S=2048
def icone(f,dy=0,k=1.,anneau=None):
    y,x=np.mgrid[0:S,0:S]/S
    def g(cx,cy,rx,ry,p=1.):return np.clip(1-np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2),0,1)**p
    B=np.zeros((S,S,3))+np.array([9,7,8])
    B+=g(.5,.42,.72,.62,1.7)[...,None]*np.array([120,50,6])+g(.5,.40,.40,.36,1.8)[...,None]*np.array([70,46,14])
    sol=g(.5,.845,.62,.10,1.4)[...,None]*np.array([150,84,18]); B+=sol
    if anneau:
        d=np.abs(np.hypot(x-.5,y-anneau[0])-anneau[1])
        B+=(np.exp(-(d/.0085)**4))[...,None]*np.array([255,205,110])+np.exp(-d/.028)[...,None]*np.array([200,96,14])+np.exp(-d/.09)[...,None]*np.array([80,34,4])
    B*=(1-.75*np.clip((y-.80)/.2,0,1))[...,None]
    B+=np.random.default_rng(1).normal(0,1.1,(S,S,1))
    im=Image.fromarray(np.clip(B,0,255).astype('uint8')).convert('RGBA')
    m=Image.open(f).convert('RGBA'); n=int(S*k); m=m.resize((n,n),Image.LANCZOS); L=Image.new('RGBA',(S,S)); L.paste(m,((S-n)//2,(S-n)//2+dy))
    a=L.split()[3]
    om=Image.new('RGBA',(S,S),(0,0,0,0)); om.putalpha(a.filter(ImageFilter.GaussianBlur(40)).point(lambda v:int(v*.55))); im.alpha_composite(om)
    im.alpha_composite(L)
    rgb=Image.composite(L.convert('RGB'),Image.new('RGB',(S,S)),a); hi=rgb.point(lambda v:max(0,int((v-185)*3))).filter(ImageFilter.GaussianBlur(26))
    return ImageChops.add(im.convert('RGB'),hi.point(lambda v:int(v*.45)))
if __name__=='__main__':
    m=Image.new('RGB',(1500,800),(40,40,44))
    for i,f in enumerate(['p1.png','p2.png']):
        q=icone(f,anneau=[(.45,.33),None][i]); q.save(f'i{i+1}.png')
        xx=20+i*750
        for s,px,py in((520,xx,20),(150,xx+540,20),(80,xx+540,200),(40,xx+540,310)):
            r=q.resize((s,s),Image.LANCZOS); k=Image.new('L',(s*4,s*4)); ImageDraw.Draw(k).rounded_rectangle((0,0,s*4,s*4),s*.9,fill=255); m.paste(r,(px,py),k.resize((s,s)))
    m.save('m.png')
