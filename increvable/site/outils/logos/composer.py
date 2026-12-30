"""python3 composer.py <athlètes> : anneau (10 % de plus par niveau), lumière, exports webp et planche des 50 logos."""
import sys,os; ICI=os.path.dirname(os.path.abspath(__file__)); sys.argv,ARG=[sys.argv[0],'x'],sys.argv[1]
sys.path.insert(0,os.path.join(ICI,'../../../logos-niveaux/source')); from composer import *
MOI=os.path.dirname(os.path.abspath(__file__)); A2=ARG; DEST=os.path.join(MOI,'../../public/logos'); DS=['pompes','tractions','squats','abdos','dips']
def faire2(a):
    d,n=a
    if d=='pompes' and not os.path.exists(f'{A2}/pompes-{n}.png'):
        im=Image.open(f'{DEST}/{n}.webp').convert('RGB') if os.path.exists(f'{DEST}/{n}.webp') else Image.open(f'{DEST}/pompes-{n}.webp').convert('RGB')
    else:
        f=n/10; c=np.array(AN[n-1],float); L=anneau(n)
        B=np.zeros((S,S,3))+[7,7,8]; B+=g(.5,.45,.72,.62,1.7)*c*(.10+.40*f)+g(.5,.83,.62,.10,1.4)*c*(.08+.35*f); B+=L; B*=(1-.75*np.clip((y-.82)/.18,0,1))[...,None]; B+=np.random.default_rng(1).normal(0,1.,(S,S,1))
        P=Image.open(f'{A2}/{d}-{n}.png').convert('RGBA').resize((S,S),Image.LANCZOS); al=np.asarray(P.split()[3],float)
        if d=='tractions': al=al*np.clip((.95-y)/.20,0,1)*np.clip(1-(np.abs(x-.5)-.42)/.08,0,1)
        if d=='dips': al=al*np.clip((.97-y)/.12,0,1)*np.clip(1-(np.abs(x-.5)-.42)/.08,0,1)
        al=Image.fromarray(al.astype('uint8')); P.putalpha(al)
        noir=Image.composite(P.convert('RGB'),Image.new('RGB',(S,S)),al); hi=noir.point(lambda v:max(0,int((v-185)*3))).filter(ImageFilter.GaussianBlur(20)).point(lambda v:int(v*.4)); et=etincelles(n)
        im=Image.fromarray(np.clip(B,0,255).astype('uint8')).convert('RGBA'); om=Image.new('RGBA',(S,S)); om.putalpha(al.filter(ImageFilter.GaussianBlur(28)).point(lambda v:int(v*.55))); im.alpha_composite(om); im.alpha_composite(P)
        im=ImageChops.add(ImageChops.add(im.convert('RGB'),hi),et)
    im.resize((720,720),Image.LANCZOS).save(f'{DEST}/{d}-{n}.webp',quality=82,method=6); p=im.resize((192,192),Image.LANCZOS)
    if n<=5: k=[1.75,1.5,1.7,1.35,1.3][n-1]; p=p.point(lambda v:int(255*(v/255)**(1/k)) if v>14 else v)
    p.save(f'{DEST}/{d}-{n}-p.webp',quality=82,method=6); return d,n,im.resize((300,300),Image.LANCZOS),p.resize((48,48),Image.LANCZOS)
if __name__=='__main__':
    from multiprocessing import Pool
    with Pool(4) as p: R_=p.map(faire2,[(d,n) for d in DS for n in range(1,11)])
    W=Image.new('RGB',(3140,1960),(5,5,6)); m=Image.new('L',(600,600)); ImageDraw.Draw(m).rounded_rectangle((0,0,599,599),125,fill=255)
    for d,n,im,p in R_: i=DS.index(d); W.paste(im,(20+(n-1)*312,20+i*312),m.resize((300,300))); W.paste(p,(20+(n-1)*56,1590+i*56))
    W.save(os.path.join(MOI,'planche-50.png'))
    for n in range(1,11):
        for q in (f'{n}.webp',f'{n}-p.webp'):
            if os.path.exists(f'{DEST}/{q}'): os.remove(f'{DEST}/{q}')
