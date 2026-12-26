import numpy as np, json, base64
from skimage.measure import marching_cubes
from concurrent.futures import ProcessPoolExecutor
A=np.array
s40,c40=np.sin(np.radians(38)),np.cos(np.radians(38))
J={'hips':(0,.98,0),'spine':(0,1.10,0),'chest':(0,1.28,-.005),'neck':(0,1.50,-.012),'head':(0,1.575,.0)}
for s,n in((1,'L'),(-1,'R')):
    J['sh'+n]=(s*.185,1.435,-.005); J['el'+n]=(s*(.185+.285*s40),1.435-.285*c40,-.005); J['wr'+n]=(s*(.185+.54*s40),1.435-.54*c40,-.005)
    J['hp'+n]=(s*.092,.93,0); J['kn'+n]=(s*.098,.51,.004); J['an'+n]=(s*.102,.09,-.01)
J={k:A(v,float) for k,v in J.items()}
names=['hips','spine','chest','neck','head','shL','elL','wrL','shR','elR','wrR','hpL','knL','anL','hpR','knR','anR']
D=A([s40,-c40,0])
seg={'hips':((0,.90,0),(0,1.03,0)),'spine':((0,1.08,0),(0,1.2,0)),'chest':((0,1.26,0),(0,1.44,0)),'neck':((0,1.49,-.01),(0,1.56,0)),'head':((0,1.6,0),(0,1.78,0))}
for n,s in(('L',1),('R',-1)):
    d=D*A([s,1,1]); seg['sh'+n]=(J['sh'+n]+d*.03,J['el'+n]);seg['el'+n]=(J['el'+n],J['wr'+n]);seg['wr'+n]=(J['wr'+n],J['wr'+n]+d*.16)
    seg['hp'+n]=(J['hp'+n]-A([0,.04,0]),J['kn'+n]);seg['kn'+n]=(J['kn'+n],J['an'+n]);seg['an'+n]=(J['an'+n]-A([0,.04,0]),J['an'+n]+A([0,-.05,.15]))
def ln(P): return np.sqrt((P**2).sum(-1))
def cap(P,a,b,r0,r1=None,sq=(1,1,1)):
    r1=r0 if r1 is None else r1; a,b,q=A(a,float),A(b,float),A(sq,float)
    p=(P-a)/q; d=(b-a)/q; h=np.clip((p@d)/(d@d),0,1); return (ln(p-h[...,None]*d)-(r0+(r1-r0)*h))*q.min()
def ell(P,c,r):
    r=A(r,float);p=P-A(c,float);k0=ln(p/r);k1=ln(p/r**2)+1e-9;return k0*(k0-1)/k1
def box(P,c,b,r):
    q=np.abs(P-A(c,float))-A(b,float)+r;return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def su(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def sm(a,b,k): return -su(-a,-b,k)
def U(k,*L):
    r=L[0]
    for x in L[1:]: r=su(r,x,k)
    return r
def M(P): Q=P.copy();Q[...,0]=np.abs(Q[...,0]);return Q
def head(P,blow=0):
    Q=M(P)
    d=ell(P,(0,1.712,-.008),(.077,.092,.096))
    d=su(d,ell(P,(0,1.662,.032),(.060,.072,.060)),.04)
    d=su(d,cap(Q,(.02,1.612,.062),(.054,1.638,.005),.017,.016),.035)     # jaw
    d=su(d,ell(P,(0,1.603,.076),(.021,.014,.015)),.022)                 # chin
    d=su(d,ell(Q,(.046,1.672,.060),(.018,.014,.018)),.03)               # cheekbone
    d=su(d,cap(Q,(.012,1.718,.088),(.046,1.722,.066),.0085,.006),.016)  # brow
    d=sm(d,-ell(Q,(.031,1.700,.094),(.017,.0115,.014)),.014)            # socket
    if blow: d=su(d,ell(Q,(.044,1.640,.056),(.025,.024,.027)),.018)
    else: d=sm(d,-ell(Q,(.056,1.636,.074),(.009,.016,.008)),.03)
    d=su(d,cap(P,(0,1.708,.090),(0,1.672,.110),.0065,.0095),.013)
    d=su(d,ell(Q,(.0115,1.668,.100),(.0075,.0065,.009)),.007)
    d=sm(d,-ell(Q,(.006,1.6605,.107),(.0032,.003,.005)),.003)
    if blow:
        a=np.sqrt(P[...,0]**2+(P[...,1]-1.637)**2); lips=np.sqrt((a-.0085)**2+(P[...,2]-.103)**2)-.0052
        d=su(d,ell(P,(0,1.637,.088),(.019,.016,.018)),.014); d=su(d,lips,.006); d=sm(d,-cap(P,(0,1.637,.09),(0,1.637,.13),.0055),.004)
    else:
        d=su(d,cap(Q,(0,1.6445,.0965),(.020,1.6405,.082),.0045,.002),.006)
        d=su(d,cap(Q,(0,1.6335,.0955),(.018,1.637,.083),.0055,.002),.006)
        d=sm(d,-cap(Q,(0,1.6395,.1035),(.022,1.6385,.087),.0014),.003)
    lid=np.maximum(ell(Q,(.031,1.700,.0745),(.0155,.0155,.0155)),-np.maximum(np.abs(Q[...,1]-1.6995+.12*(Q[...,0]-.031)**2/.01)-.0058,-(Q[...,2]-.076)))
    lid=np.maximum(lid,-ell(Q,(.031,1.700,.0745),(.0135,.0135,.0135)))
    d=su(d,lid,.004)
    e=np.maximum(ell(Q,(.081,1.690,-.010),(.010,.031,.020)),-ell(Q,(.090,1.693,-.005),(.007,.020,.011)))
    d=su(d,e,.008)
    n=su(cap(P,(0,1.46,-.018),(0,1.62,-.012),.060,.054),cap(Q,(.02,1.47,.03),(.055,1.62,-.02),.012,.010),.03)
    d=su(d,n,.028)
    return d
def hair(P):
    Q=M(P)
    d=ell(P,(0,1.722,-.012),(.083,.098,.101))
    d=su(d,cap(P,(-.030,1.792,.045),(.035,1.80,.035),.018,.022),.05)
    x,y,z=P[...,0],P[...,1],P[...,2]
    d=d+.0017*np.sin(x*260+3.5*np.sin(z*26+y*12))*np.clip((y-1.68)/.06,0,1)+.0008*np.sin(x*520+z*60)
    line=1.757-.25*np.maximum(np.abs(x)-.045,0)*3-np.clip((.045-z)/.05,0,1)*.075-np.clip((-.02-z)/.05,0,1)*.045
    d=sm(d,-(y-line),.008)
    ear=ell(Q,(.084,1.690,-.006),(.014,.036,.026));return sm(d,-ear,.006)
def brows(P):
    Q=M(P); return cap(Q,(.013,1.7205,.0955),(.034,1.7265,.0865),.0036,.0034)
def brows2(P): Q=M(P); return su(brows(P),cap(Q,(.034,1.7265,.0865),(.050,1.720,.066),.0034,.0015),.003)
def fold(P,a,b,amp,fr,cen):
    a,b=A(a),A(b);d=b-a;L=np.sqrt(d@d);u=(P-a)@(d/L)
    side=P[...,2]*34
    return amp*np.exp(-((u-cen)/.075)**2)*np.sin(u*fr+1.3*np.sin(side)+P[...,0]*9)
def hoodie(P):
    Q=M(P)
    t=cap(P,(0,1.02,.0),(0,1.33,-.004),.150,.176,(1,1,.70))
    t=su(t,cap(Q,(.0,1.40,-.01),(.165,1.425,-.008),.088,.074,(1,1,.95)),.07)
    t=su(t,ell(Q,(.075,1.33,.055),(.085,.075,.06)),.06)
    sh,el,wr=J['shL'],J['elL'],J['wrL']
    arm=su(cap(Q,sh,el,.074,.057,(1,1,.95)),cap(Q,el,wr-D*.02,.057,.045),.03)
    arm=arm+fold(Q,sh,wr,.0052,95,.27)+fold(Q,sh,wr,.0045,120,.46)+fold(Q,sh,wr,.0035,70,.09)
    d=su(t,arm,.045)
    x,y,z=P[...,0],P[...,1],P[...,2]
    d=d+.0042*np.exp(-((y-1.05)/.06)**2)*np.sin(y*105+2*np.sin(x*16)+z*6)+.003*np.exp(-((y-1.24)/.10)**2)*np.sin(np.abs(x)*42+y*38+np.sin(z*20))
    d=np.maximum(d,.93-y)
    # pocket
    pk=np.maximum(box(P,(0,1.085,.105),(.105,.062,.05),.02),(np.abs(x)-.105+np.clip(y-1.08,0,1)*.75)*.8); front=np.maximum(d-.0075,-(z-.03)); d=su(d,np.maximum(pk,front),.004)
    band=su(cap(P,(0,.91,0),(0,.965,0),.158,.156,(1,1,.75)),d,.012); band=sm(band,.895-y,.012); d=np.where(y<1.0,np.minimum(d,band),d)
    cuff=cap(Q,wr-D*.045,wr+D*.006,.036,.035); d=su(d,cuff,.006)
    # hood
    c=A([0,1.487,-.012]); p=P-c; ca,sa=np.cos(.42),np.sin(.42); py=p[...,1]*ca+p[...,2]*sa*-1; pz=p[...,1]*sa+p[...,2]*ca
    R=np.sqrt((p[...,0]/1.05)**2+(pz/1.0)**2); tor=np.sqrt((R-.088)**2+(py/1.25)**2)-.026-.010*np.clip(-pz/.09,0,1)
    tor=tor+.0025*np.sin(np.arctan2(pz,p[...,0])*7+py*60)
    d=su(d,tor,.018)
    d=su(d,ell(P,(0,1.445,-.112),(.098,.080,.040)),.03)
    d=sm(d,-cap(P,(0,1.455,-.005),(0,1.62,.02),.060,.077),.012)
    return d
def strings(P):
    Q=M(P);return U(.002,cap(Q,(.036,1.452,.097),(.040,1.38,.1205),.0036),cap(Q,(.040,1.38,.1205),(.041,1.335,.1225),.0036),cap(Q,(.041,1.336,.1225),(.041,1.320,.1225),.0052))
def jeans(P):
    Q=M(P);x,y,z=P[...,0],P[...,1],P[...,2]
    h,k,a=J['hpL'],J['knL'],J['anL']
    d=su(cap(P,(0,.90,0),(0,.99,0),.140,.136,(1,1,.74)),cap(Q,h+A([0,-.03,0]),k,.088,.064),.035)
    d=su(d,ell(Q,(.06,.90,-.055),(.075,.08,.06)),.04)
    d=su(d,cap(Q,k,a+A([0,.0,0]),.063,.055),.03)
    d=d+fold(Q,h,a,.004,90,.40)+fold(Q,h,a,.0065,110,.80)+fold(Q,h,a,.004,60,.02)
    return np.maximum(d,.062-y)
def shoes(P):
    Q=M(P);a=J['anL'];x0=a[0]
    d=U(.03,ell(Q,(x0,.062,.03),(.044,.040,.10)),cap(Q,(x0,.10,-.03),(x0,.05,-.03),.036,.040),ell(Q,(x0+.003,.050,.105),(.046,.034,.060)))
    return np.maximum(d,.024-Q[...,1])
def soles(P):
    Q=M(P);x0=J['anL'][0];d=U(.03,ell(Q,(x0,.02,.03),(.050,.06,.112)),ell(Q,(x0+.003,.02,.10),(.052,.05,.075)))
    y=Q[...,1];return np.maximum(np.maximum(d,y-.034),.0-y)
def hands(P):
    Q=M(P);w=J['wrL'];d=D;n=A([c40,s40,0]) # n = outward (back of hand)
    z=A([0,0,1.])
    r=cap(Q,w-d*.02,w+d*.03,.026,.028)
    r=su(r,cap(Q,w+d*.035-z*.018,w+d*.080-z*.024,.017,.015),.02);r=su(r,cap(Q,w+d*.035+z*.018,w+d*.082+z*.024,.018,.015),.02);r=su(r,cap(Q,w+d*.05,w+d*.08,.018,.016),.02)
    for i,l in enumerate((.052,.060,.056,.044)):
        o=z*(.030-.0195*i); b=w+d*.088+o; m=b+d*l*.5-n*.006; t=m+d*l*.42-n*.020
        r=su(r,su(cap(Q,b,m,.0092,.0085),cap(Q,m,t,.0085,.0072),.004),.007)
    b=w+d*.035+z*.026-n*.006; m=b+d*.032+z*.022-n*.008; r=su(r,su(cap(Q,b,m,.0125,.0105),cap(Q,m,m+d*.032+z*.004-n*.004,.0105,.0085),.006),.012)
    return r
# neon guy : simple mannequin
def guyBody(P):
    Q=M(P);sh,el,wr=J['shL'],J['elL'],J['wrL'];h,k,a=J['hpL'],J['knL'],J['anL']
    d=cap(P,(0,.98,0),(0,1.34,0),.118,.150,(1,1,.72))
    d=su(d,cap(Q,(0,1.40,0),(.15,1.415,0),.075,.066),.05)
    d=su(d,su(cap(Q,sh,el,.060,.050),cap(Q,el,wr+D*.04,.050,.044),.02),.05)
    d=su(d,ell(Q,wr+D*.085,(.046,.056,.040)),.03)
    d=su(d,su(cap(Q,h,k,.080,.062),cap(Q,k,a,.062,.052),.02),.045)
    d=su(d,ell(Q,(a[0],.05,.035),(.056,.048,.105)),.03)
    d=su(d,cap(P,(0,1.42,0),(0,1.56,0),.050,.046),.04)
    return np.maximum(d,.0-P[...,1])
def guyHead(P): return ell(P,(0,1.70,.005),(.128,.140,.130))
parts={ # name:(fn, bounds, step, bones)
 'head':(lambda P:head(P,0),((-.1,1.44,-.115),(.1,1.82,.13)),.0022,['neck','head']),
 'headB':(lambda P:head(P,1),((-.1,1.44,-.115),(.1,1.82,.13)),.0022,['neck','head']),
 'hair':(hair,((-.11,1.56,-.13),(.11,1.84,.11)),.0024,['head']),
 'brows':(brows2,((-.06,1.70,.05),(.06,1.74,.105)),.0012,['head']),
 'hoodie':(hoodie,((-.60,.88,-.20),(.60,1.58,.20)),.0052,['hips','spine','chest','shL','elL','shR','elR']),
 'strings':(strings,((-.055,1.30,.08),(.055,1.47,.135)),.0016,['chest']),
 'jeans':(jeans,((-.21,.05,-.16),(.21,1.02,.16)),.0055,['hips','hpL','knL','hpR','knR']),
 'shoes':(shoes,((-.17,.01,-.10),(.17,.15,.19)),.0034,['anL','anR']),
 'soles':(soles,((-.17,-.01,-.11),(.17,.05,.20)),.0034,['anL','anR']),
 'hands':(hands,((-.68,.82,-.08),(.68,1.06,.09)),.0032,['wrL','wrR']),
 'gBody':(guyBody,((-.66,-.02,-.20),(.66,1.62,.20)),.0085,[n for n in names if n not in('head',)]),
 'gHead':(guyHead,((-.15,1.54,-.15),(.15,1.86,.15)),.007,['head']),
}
def ev(f,P,ch=400000):
    s=P.shape[:-1];p=P.reshape(-1,3);return np.concatenate([f(p[i:i+ch]) for i in range(0,len(p),ch)]).reshape(s)
def build(n):
    f,(lo,hi),h,bn=parts[n];lo,hi=A(lo),A(hi)
    ax=[np.arange(lo[i],hi[i]+h,h) for i in range(3)]
    V=ev(f,np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32))
    v,t,_,_=marching_cubes(V,0);v=v*h+lo
    e=.0012 if h<.004 else .003;g=np.stack([f(v+A(o)*e)-f(v-A(o)*e) for o in np.eye(3)],-1);g/=ln(g)[...,None]+1e-9
    ao=np.ones(len(v));sc=1.0
    for i,dd in enumerate((.006,.014,.03,.06)):
        ao-=sc*np.clip(dd-f(v+g*dd),0,1)/dd*.30;sc*=.72
    ao=np.clip(ao,.25,1)
    D_=np.stack([cap(v,seg[b][0],seg[b][1],0) for b in bn],-1)
    # side mask
    for i,b in enumerate(bn):
        if b[-1] in'LR': D_[:,i]+=np.where((v[:,0]>0)==(b[-1]=='L'),0,9)
        if n in('hoodie','gBody') and b[:2]in('sh','el','wr'):
            pass
    if n in('hoodie','gBody'):   # torso half width reduces torso distance
        for i,b in enumerate(bn):
            if b in('hips','spine','chest'): D_[:,i]=np.maximum(D_[:,i]-(.13 if b=='chest' else .11),0)
            elif b[:2] in('sh','el','wr','hp','kn','an'): D_[:,i]=np.maximum(D_[:,i]-.045,0)
            if b[:2] in('hp',): D_[:,i]+=np.clip(v[:,1]-.93,0,1)*1.2
    if n=='jeans':
        for i,b in enumerate(bn):
            if b=='hips': D_[:,i]=np.maximum(D_[:,i]-.10,0)
            else: D_[:,i]=np.maximum(D_[:,i]-.06,0)+(np.clip(v[:,1]-.90,0,1)*1.5 if b[:2]=='hp' else 0)
    tau=.016 if n not in('head','headB') else .012
    W=np.exp(-(D_-D_.min(1,keepdims=True))/tau)
    k=min(4,len(bn));ix=np.argsort(-W,1)[:,:k];w=np.take_along_axis(W,ix,1);w/=w.sum(1,keepdims=True)
    I=A([names.index(b) for b in bn])[ix]
    if k<4:I=np.pad(I,((0,0),(0,4-k)));w=np.pad(w,((0,0),(0,4-k)))
    b64=lambda a,ty:base64.b64encode(a.astype(ty).tobytes()).decode()
    # orient
    a_,b_,c_=v[t[:,0]],v[t[:,1]],v[t[:,2]];fn=np.cross(b_-a_,c_-a_)
    if (fn*g[t[:,0]]).sum()<0:t=t[:,::-1]
    print(n,len(v),len(t),flush=True)
    return n,dict(p=b64(v,'f4'),n=b64(g,'f4'),ao=b64(ao,'f4'),i=b64(t,'u4'),si=b64(I,'u2'),sw=b64(w,'f4'))
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: R=dict(ex.map(build,parts))
    json.dump(dict(names=names,J={k:list(v) for k,v in J.items()},parts=R),open('chars.json','w'))
