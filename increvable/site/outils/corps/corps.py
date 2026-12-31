"""Athlète complet du site : corps CC0 officiel de MakeHuman + muscles sculptés, jambes comprises.
   Le 1er nombre de `det` est le GROUPE du muscle (voir GROUPES dans src/corps.js).
   MH=/chemin/makehuman NIVEAU=2 python3 corps.py <sortie>"""
from base import *
import json, sys, os
from scipy.sparse import coo_matrix, vstack, diags
NIV=int(os.environ.get('NIVEAU','3'))   # finesse du buste : 3 pour la vidéo, 2 pour le site
OUT=sys.argv[1] if len(sys.argv)>1 else '.'
v,f,J,B,poids=load()
n0=13380; FEMME=os.environ.get('SEXE')=='femme'
if FEMME: vF,JF=load_femme(J,B,poids); vF=vF[:n0]
v=v[:n0]; f=f.astype(np.int64)   # l'homme sert de patron : mêmes points, donc les muscles tombent au même endroit sur la femme
# ---------- os utiles ----------
keep=['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','neck03','head']
for s in 'LR': 
    keep+=[f'{b}.{s}' for b in ['clavicle','shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02','wrist','upperleg01','upperleg02','lowerleg01','lowerleg02','foot','pelvis',
      'metacarpal1','metacarpal2','metacarpal3','metacarpal4']+[f'finger{i}-{j}' for i in range(1,6) for j in (1,2,3)]]
idx={b:i for i,b in enumerate(keep)}
def red(b):
    while b not in idx: b=B[b]['parent']
    return idx[b]
W=np.zeros((n0,len(keep)))
for b,L in poids.items():
    for i,w in L:
        if i<n0: W[i,red(b)]+=w
W/=W.sum(1,keepdims=True)
# coude : poids adoucis pour un pli propre à 90 degrés
_e=np.concatenate([f[(f<n0).all(1)][:,[a,b]] for a,b in((0,1),(1,2),(2,3),(3,0))]);_e=np.concatenate([_e,_e[:,::-1]])
_A=coo_matrix((np.ones(len(_e)),(_e[:,0],_e[:,1])),(n0,n0)).tocsr();_s=np.asarray(_A.sum(1)).ravel();_s[_s==0]=1;_A=diags(1/_s)@_A
_k=np.max([np.exp(-(np.linalg.norm(v-J[f'lowerarm01.{s}____head'],axis=1)/.62)**4) for s in 'LR'],0)[:,None]
for _ in range(5): W=W*(1-.6*_k)+.6*_k*(_A@W)
# aisselle et haut des pectoraux : la peau ne doit pas se replier quand le bras avance
_c=np.stack([np.abs(v[:n0,0]),v[:n0,1],v[:n0,2]],1)
_k=np.exp(-(np.linalg.norm((_c-[1.55,5.85,.7])/[1.15,.95,.9],axis=1))**4)[:,None]
for _ in range(14): W=W*(1-.6*_k)+.6*_k*(_A@W)
# dessus des épaules : pas de pointe quand les bras pendent
_k=np.exp(-(np.linalg.norm((_c-[1.75,6.55,.05])/[1.0,.75,1.0],axis=1))**4)[:,None]
for _ in range(16): W=W*(1-.6*_k)+.6*_k*(_A@W)
W/=W.sum(1,keepdims=True)
# ---------- volume musculaire : gonfle bras et avant-bras autour de l'os ----------
for S_ in 'LR':
    for os_,A,Bb,k in [(('shoulder01','upperarm01','upperarm02'),'upperarm01','lowerarm01',.12),(('lowerarm01','lowerarm02'),'lowerarm01','wrist',.20)]:
        a0=J[f'{A}.{S_}____head'];b0=J[f'{Bb}.{S_}____head'];ab=b0-a0
        t=np.clip(((v-a0)@ab)/(ab@ab),0,1); q=v-(a0+t[:,None]*ab)
        forme=np.sin(np.pi*np.clip(.16+t*.80,0,1))**.7 if A=='upperarm01' else np.interp(t,[0,.12,.35,.65,.85,1],[.4,.7,1.1,1.9,2.2,1.6])
        v=v+q*(k*float(os.environ.get('MUSCLE','1'))*forme*sum(W[:,idx[f'{o}.{S_}']] for o in os_))[:,None]
# trapèzes
hx=np.abs(v[:,0]); v[:,1]+=.20*np.exp(-((hx-1.15)/.50)**2)*np.clip((v[:,1]-6.3)/.5,0,1)*np.clip((7.9-v[:,1])/.5,0,1)*np.clip((.7-v[:,2])/.7,0,1)
# ---------- régions ----------
arm=sum(W[:,idx[f'{b}.{s}']] for s in 'LR' for b in ['shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02'])
armo=sum(W[:,idx[f'{b}.{s}']] for s in 'LR' for b in ['upperarm01','upperarm02','lowerarm01','lowerarm02'])
hand=sum(W[:,i] for b,i in idx.items() if b[:5] in('wrist','metac','finge'))
c=v[f].mean(1); fh=hand[f].mean(1)>.45
headf=(c[:,1]>7.33+.5*np.clip(.95-c[:,2],0,.8))&(abs(c[:,0])<1.2)
legf=(c[:,1]<1.6)&~fh&(abs(c[:,0])<3)
legf=legf&(c[:,1]<-6.9)   # ne reste que les pieds
fine=~headf&~legf&~fh
print('faces fines',fine.sum(),'mains',fh.sum(),'jambes',legf.sum())
# ---------- subdivision Catmull-Clark ----------
def cc(f,n):
    m=len(f); E=np.sort(np.stack([f,np.roll(f,-1,1)],2).reshape(-1,2),1)
    e,inv,cnt=np.unique(E,axis=0,return_inverse=True,return_counts=True); inv=inv.reshape(-1); ne=len(e); fi=np.repeat(np.arange(m),4)
    Fp=coo_matrix((np.full(4*m,.25),(fi,f.ravel())),(m,n)).tocsr()
    mid=coo_matrix((np.full(2*ne,.5),(np.repeat(np.arange(ne),2),e.ravel())),(ne,n)).tocsr()
    ef=coo_matrix((1/cnt[inv],(inv,fi)),(ne,m)).tocsr()
    bd=cnt!=2
    Ep=diags((~bd)*.5+bd*1.)@mid+diags((~bd)*.5)@(ef@Fp)
    val=np.bincount(f.ravel(),minlength=n).astype(float); val[val==0]=1
    vf=coo_matrix((1/val[f.ravel()],(f.ravel(),fi)),(n,m)).tocsr()
    ev=np.bincount(e.ravel(),minlength=n).astype(float); ev[ev==0]=1
    ve=coo_matrix((1/ev[e.ravel()],(e.ravel(),np.repeat(np.arange(ne),2))),(n,ne)).tocsr()
    bv=np.zeros(n,bool); bv[e[bd].ravel()]=True
    I=diags(np.ones(n))
    V=diags((~bv)/val)@(vf@Fp)+diags((~bv)*2/val)@(ve@mid)+diags((~bv)*(val-3)/val+bv*1.)@I
    S=vstack([V,Fp,Ep]).tocsr()
    a=n+m+inv.reshape(m,4); q=n+np.arange(m)
    nf=np.stack([np.stack([f[:,k],a[:,k],q,a[:,k-1]],1) for k in range(4)],1).reshape(-1,4)
    return S,nf
VF=[vF if FEMME else v];V=[v];FF=[f];WW=[W];lab=[np.arange(len(f))]
for l in range(3):
    S,nf=cc(FF[-1],len(V[-1])); V.append(S@V[-1]);VF.append(S@VF[-1]);WW.append(S@WW[-1]);FF.append(nf);lab.append(np.repeat(lab[-1],4))
def part(l,mask):
    F=FF[l][mask[lab[l]]]; u,i=np.unique(F,return_inverse=True); return V[l][u],WW[l][u],i.reshape(-1,4),VF[l][u]
def normals(p,F):
    q=p[F]; n=np.cross(q[:,2]-q[:,0],q[:,3]-q[:,1]); o=np.zeros_like(p)
    for k in range(4): np.add.at(o,F[:,k],n)
    return o/(np.linalg.norm(o,axis=1,keepdims=True)+1e-12)
# ---------- muscles ----------
def sdpoly(P,poly):
    poly=np.array(poly,float); d=np.full(len(P),1e9); ins=np.zeros(len(P),bool)
    for a,b in zip(poly,np.roll(poly,-1,0)):
        ab=b-a; t=np.clip(((P-a)@ab)/(ab@ab),0,1); d=np.minimum(d,np.linalg.norm(P-a-t[:,None]*ab,axis=1))
        c=((a[1]>P[:,1])!=(b[1]>P[:,1])); 
        with np.errstate(divide='ignore',invalid='ignore'): ins^=c&(P[:,0]<(b[0]-a[0])*(P[:,1]-a[1])/(b[1]-a[1])+a[0])
    return np.where(ins,d,-d)
def muscles(p,W):
    """-> hauteur, rouge, phase des fibres, marge au bord"""
    N=len(p); ax=abs(p[:,0]); x=ax; y=p[:,1]; z=p[:,2]
    aw=sum(W[:,idx[f'{b}.{s}']] for s in 'LR' for b in ['upperarm01','upperarm02'])
    fw=sum(W[:,idx[f'{b}.{s}']] for s in 'LR' for b in ['lowerarm01','lowerarm02','wrist'])
    best=np.full(N,-1.);ph=np.zeros(N);rd=np.zeros(N);bg=np.zeros(N);gp=[0]
    def add(sd,phase,red,bulge,ok):
        k=ok&(sd>best); best[k]=sd[k]; ph[k]=phase[k]; rd[k]=gp[0]; bg[k]=bulge
    P=np.stack([ax,y],1); front=(z>.35)&(fw<.3)
    gp[0]=1
    # pectoraux : deux faisceaux convergeant vers l'humérus
    I=np.array([2.95,5.72]); an=np.arctan2(y-I[1],I[0]-ax); r=np.hypot(ax-I[0],y-I[1])
    tilt=an*16
    add(sdpoly(P,[(.05,6.36),(.05,5.72),(1.2,5.70),(2.45,5.60),(2.02,6.02),(1.50,6.50),(.9,6.56),(.35,6.52)]),tilt,1,.085,front)
    add(sdpoly(P,[(.05,5.70),(.05,4.95),(.28,4.68),(.8,4.56),(1.35,4.62),(1.9,5.0),(2.3,5.30),(2.55,5.48),(2.45,5.58),(1.2,5.68)]),tilt,1,.1,front)
    gp[0]=7
    # abdominaux
    for a,b in [(4.5,3.98),(3.94,3.38),(3.34,2.74),(2.7,1.5)]:
        add(sdpoly(P,[(.05,a),(.05,b),(.60,b),(.66,(a+b)/2),(.64,a)]),x*14,0,.07,front&(y<4.6))
    gp[0]=0
    # cou
    add(sdpoly(P,[(.05,6.5),(.22,6.46),(.62,7.4),(.7,7.9),(.4,7.9)]),(x-.45*y)*16,.0,.07,(z>.1)&(fw<.3))
    add(sdpoly(P,[(.34,6.62),(1.3,6.6),(.8,7.0),(.72,7.5)]),(x+y)*10,.0,.05,(z>.1)&(fw<.3))
    gp[0]=8
    # flancs : dentelés + obliques + grand dorsal
    th=np.degrees(np.arctan2(z-.1,ax)); Q=np.stack([th/60,y],1); side=(aw<.45)&(fw<.2)
    for i in range(5):
        y0=5.0-i*.42
        add(sdpoly(Q,[(.25,y0+.10),(.62,y0-.22),(.92,y0-.42),(.85,y0-.60),(.25,y0-.26)]),y*22+th*.12,0,.07,side&(z>0))
    for i in range(4):
        y0=3.0-i*.42
        add(sdpoly(Q,[(-.1,y0+.3),(.85,y0-.08),(.85,y0-.44),(-.1,y0-.08)]),y*18+th*.1,0,.05,side)
    gp[0]=5
    add(sdpoly(Q,[(.22,5.7),(.2,3.3),(-.3,2.4),(-1.4,2.4),(-1.4,5.6)]),th*.4+y*5,0,.07,side)
    # trapèze (dessus des épaules et dos)
    add(sdpoly(P,[(.02,7.7),(.5,7.6),(.72,7.05),(1.3,6.7),(2.0,6.62),(1.9,6.3),(.02,5.0)]),np.arctan2(y-5.9,2.6-ax)*18,.0,.06,(z<.35)&(aw<.5))
    gp[0]=3
    # bras
    S=J['upperarm01.L____head'];E_=J['lowerarm01.L____head'];H=J['wrist.L____head']; pm=np.stack([ax,y,z],1)
    def cyl(A,Bb,ref):
        a=Bb-A;L=np.linalg.norm(a);a=a/L; e1=ref-a*(ref@a);e1/=np.linalg.norm(e1);e2=np.cross(e1,a)
        if e2@np.array([1,1,0])<0: e2=-e2
        q=pm-A; return (q@a)/L, np.degrees(np.arctan2(q@e2,q@e1))
    t,th=cyl(S,E_,np.array([0,0,1.])); ok=(aw+W[:,idx['shoulder01.L']]+W[:,idx['shoulder01.R']]>.25)&(fw<.75)
    lig=np.where((z>-.1)&(y>5.2)&(fw<.2),((ax-1.50)*.92+(y-6.50)*1.05)/1.396-.02,9.)
    def arm(poly,phase,red,bulge,t,th,ok,sy=100.,sx=2.6):
        pp=np.array(poly,float); pp=pp*[sx,1/sy]
        for o in(-360,0,360): add(np.minimum(sdpoly(np.stack([t*sx,(th+o)/sy],1),pp),lig),phase(t,th+o),red,bulge,ok)
    fan=lambda t0,h0: (lambda t,h: np.arctan2((h-h0)/100,(t0-t)*2.6)*15)
    lon=lambda k:(lambda t,h:h*k)
    arm([(-.32,-75),(.12,-52),(.36,20),(.50,66),(.30,48),(-.05,30),(-.32,22)],fan(.62,75),0,.055,t,th,ok)
    arm([(-.32,24),(-.05,32),(.30,50),(.53,75),(.32,104),(-.05,122),(-.32,125)],fan(.66,78),0,.055,t,th,ok)
    arm([(-.32,127),(-.05,124),(.32,106),(.48,88),(.36,135),(.1,205),(-.3,215)],fan(.62,85),0,.05,t,th,ok)
    gp[0]=4
    arm([(.12,-52),(.36,18),(.60,42),(.80,38),(.99,5),(.99,-15),(.8,-48),(.5,-62)],lon(.11),0,.10,t,th,ok)
    arm([(.50,68),(.62,44),(.82,40),(.98,20),(.97,60),(.8,86),(.6,92)],lon(.12),0,.06,t,th,ok)
    gp[0]=2
    arm([(.34,108),(.52,90),(.72,92),(.86,120),(.90,150),(.80,166),(.45,172),(.32,160)],lon(.10),1,.12,t,th,ok)
    arm([(.14,206),(.34,163),(.48,174),(.80,170),(.86,200),(.7,238),(.45,262),(.16,258)],lon(.10),1,.10,t,th,ok)
    arm([(.48,264),(.70,240),(.88,202),(.97,220),(.96,270),(.78,290),(.55,296)],lon(.11),.85,.06,t,th,ok)
    gp[0]=6
    t2,th2=cyl(E_,H,np.array([1,1,0.])); ok2=(fw>.25)
    for i,(w0,w1,e) in enumerate([(-28,28,.8),(30,76,.72),(78,124,.75),(126,172,.68),(174,222,.72),(224,272,.75),(274,330,.7)]):
        m=(w0+w1)/2
        arm([(-.12,m-12),(.06,w0),(.42,w0+4),(e,m-9),(1.02,m-6),(1.02,m+6),(e,m+9),(.42,w1-4),(.06,w1),(-.12,m+12)],lon(.10),0,.055,t2,th2,ok2)
    # ---- jambes : coordonnées autour de l'os (0 = devant, 90 = dehors, 180 = derrière) ----
    HA=J['upperleg01.L____head'];KN=J['lowerleg01.L____head'];AN=J['foot.L____head']
    def cylj(A,Bb):
        a=Bb-A;L=np.linalg.norm(a);a=a/L; e1=np.array([0,0,1.]);e1=e1-a*(e1@a);e1/=np.linalg.norm(e1);e2=np.cross(e1,a)
        if e2[0]<0: e2=-e2
        q=pm-A; return (q@a)/L, np.degrees(np.arctan2(q@e2,q@e1))
    lg=(ax<4)&(y<2.6)&(aw+fw<.1); t,th=cylj(HA,KN); okt=lg&(t<1.02)
    def leg(poly,phase,bulge,t,th,ok,sy=62.,sx=4.3):
        pp=np.array(poly,float)*[sx,1/sy]
        for o in(-360,0,360): add(sdpoly(np.stack([t*sx,(th+o)/sy],1),pp),phase(t,th+o),0,bulge,ok)
    gp[0]=9
    leg([(.06,2),(.12,16),(.45,22),(.74,16),(.83,3),(.74,-10),(.40,-16),(.12,-8)],lambda t,h:h*.22,.12,t,th,okt)                       # droit fémoral
    leg([(.02,20),(.10,66),(.40,86),(.72,72),(.90,42),(.86,20),(.76,18),(.45,25),(.14,19)],lambda t,h:h*.14-t*16,.13,t,th,okt)           # vaste externe
    leg([(.42,-19),(.74,-13),(.88,-8),(.95,-28),(.90,-56),(.72,-58),(.55,-40)],lambda t,h:h*.14+t*16,.15,t,th,okt)                      # vaste interne
    leg([(.02,-6),(.10,-10),(.40,-19),(.70,-61),(.92,-70),(.92,-82),(.66,-74),(.36,-34),(.06,-24)],lambda t,h:h*.2+t*10,.06,t,th,okt)  # couturier
    gp[0]=13
    leg([(.10,-28),(.36,-38),(.62,-74),(.66,-92),(.40,-108),(.10,-108)],lambda t,h:h*.13+t*9,.09,t,th,okt)                             # adducteurs
    gp[0]=12
    leg([(.28,132),(.40,94),(.72,80),(.98,92),(1.0,120),(.86,142),(.60,168),(.32,172)],lambda t,h:h*.15,.13,t,th,okt)                   # biceps fémoral
    leg([(.30,176),(.60,172),(.86,150),(.98,170),(1.0,236),(.80,262),(.50,246),(.30,232)],lambda t,h:h*.15,.12,t,th,okt)                # demi-tendineux
    gp[0]=10
    leg([(-.34,60),(-.12,48),(.02,72),(.16,96),(.27,132),(.27,176),(.22,214),(.06,240),(-.20,245),(-.40,235),(-.42,140)],lambda t,h:h*.12+t*22,.10,t,th,lg&((z<.15)|(t<.05)))   # fessier
    leg([(-.36,40),(-.34,62),(-.10,46),(.0,68),(.10,62),(.0,24),(-.16,16)],lambda t,h:h*.2,.06,t,th,lg)                                # moyen fessier
    t3,th3=cylj(KN,AN); ok3=lg&(t3>.03); gp[0]=11
    leg([(.04,100),(.06,176),(.30,182),(.50,180),(.55,150),(.46,112),(.24,88)],lambda t,h:h*.14,.17,t3,th3,ok3)                       # jumeau externe
    leg([(.04,260),(.06,184),(.30,186),(.54,184),(.60,214),(.50,252),(.26,276)],lambda t,h:h*.14,.17,t3,th3,ok3)                      # jumeau interne
    leg([(.55,156),(.60,205),(.62,250),(.88,215),(.95,180),(.88,150),(.55,108),(.30,82),(.5,80)],lambda t,h:h*.14,.07,t3,th3,ok3)       # soléaire
    gp[0]=14
    leg([(.06,18),(.10,42),(.45,40),(.80,14),(.92,-6),(.78,-2),(.40,12)],lambda t,h:h*.2,.08,t3,th3,ok3)                               # tibial
    leg([(.08,48),(.12,80),(.45,78),(.82,72),(.82,50),(.45,46)],lambda t,h:h*.2,.07,t3,th3,ok3)                                         # péroniers
    leg([(.86,-18),(.86,22),(.985,28),(1.06,14),(1.06,-12),(.985,-26)],lambda t,h:h*0,.07,t,th,lg)                                     # rotule
    pec=front&(lig<.04)&(ax<2.6)&(y>4.5)&(y<6.62); ph[pec]=tilt[pec]
    g=np.clip(best,0,None); h=.85*(.45+.55*float(os.environ.get('MUSCLE','1')))*bg*(1-np.exp(-g/.09)); h[best<=0]=0
    sm=np.clip(best/.07,0,1); sm=sm*sm*(3-2*sm)
    return h,rd,ph,sm
CT=JF['head____head']-J['head____head']+[0,-.10,.02] if FEMME else np.zeros(3)   # la tête suit le cou
out=[];
def emit(name,p,W,F,g,det):   # p : patron (l'homme), g : le corps que l'on garde
    n=normals(g,F)
    if det:
        # lisse téton / nombril avant de sculpter
        m=((abs(abs(p[:,0])-1.02)<.35)&(abs(p[:,1]-4.88)<.35)|(abs(p[:,0])<.3)&(abs(p[:,1]-2.72)<.35))&(p[:,2]>.4)
        e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,3]],F[:,[3,0]]]);e=np.concatenate([e,e[:,::-1]])
        A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(p),)*2).tocsr(); D=diags(1/np.asarray(A.sum(1)).ravel()); A=D@A
        k=m.astype(float)
        for _ in range(12): k=np.maximum(k*.98,0)*.5+.5*(A@k)
        for _ in range(140): p=p+k[:,None]*(A@p-p)
        if FEMME:
            for _ in range(60): g=g+k[:,None]*(A@g-g)
        else: g=p
        n=normals(g,F)
        h,r,ph,sm=muscles(p,W)
        for _ in range(7 if NIV>2 else 2): h=.4*h+.6*(A@h)
        gr=r.astype(int); r=sm.copy()
        for _ in range(22 if NIV>2 else 5): r=.4*r+.6*(A@r)
        for _ in range(8):   # le groupe déborde un peu, pour que la couleur se fonde
            vide=gr==0; i_=e[:,0]; g_=np.zeros(len(p),int); np.maximum.at(g_,i_,gr[e[:,1]]); gr=np.where(vide,g_,gr)
        fade=np.clip((7.75-p[:,1])/.4,0,1)
        edge=np.clip((sum(W[:,idx[f'wrist.{s}']] for s in 'LR')),0,1); fade*=1-np.clip(edge*1.6,0,1)
        fade*=np.clip((p[:,1]+7.1)/.6,0,1)
        if FEMME:   # relief plus fin que chez l'homme, tissu lisse sous la brassière
            y_=p[:,1]; bra=np.clip((y_-3.95)/.25,0,1)*np.clip((6.0-y_)/.5,0,1)*(p[:,2]>-1.2)*np.clip(1-sum(W[:,idx[f'{b}.{s}']] for s in 'LR' for b in ['upperarm01','upperarm02'])*1.6,0,1)
            h=.045+(h-.045)*float(os.environ.get('RELIEF_F','.62'))*(1-.92*bra)
        g=g+n*((h-.045)*fade)[:,None]; n=normals(g,F); sm=sm*fade; cav=1-fade*(1-np.clip(h/.055,0,1))*np.where((sm<.02)&(np.abs(p[:,1]-6.8)<.45),.55,1)
    else: r=ph=np.zeros(len(p)); gr=np.zeros(len(p),int); sm=np.zeros(len(p)); cav=np.ones(len(p))
    if det:
        # referme le haut du cou à l'intérieur de la tête
        e=np.concatenate([F[:,[k,(k+1)%4]] for k in range(4)]); cle=set(map(tuple,e.tolist()))
        b=np.array([q for q in e.tolist() if (q[1],q[0]) not in cle and p[q[0],1]>7 and abs(p[q[0],0])<1.1])
        u=np.unique(b); pos={int(a):i for i,a in enumerate(u)}; ctr=np.array([0,8.35,.55])+CT; prec=u; N0=len(p); NF=len(F)
        for t in (.12,.28,.5,.8):
            q=g[u]*(1-t)+ctr*t; q[:,[0,2]]+=(g[u][:,[0,2]]-ctr[[0,2]])*.35*t*(1-t); base=len(p)
            i=np.array([pos[int(a)] for a in b[:,0]]); j=np.array([pos[int(a)] for a in b[:,1]]); cur=np.arange(len(u))+base
            F=np.concatenate([F,np.stack([prec[j],prec[i],cur[i],cur[j]],1)]); p=np.concatenate([p,q]); g=np.concatenate([g,q]); prec=cur
            W=np.concatenate([W,W[u]*(1-t)+t*np.eye(len(keep))[idx['head']]])
        z0=np.zeros(len(p)-N0); r=np.concatenate([r,z0]);gr=np.concatenate([gr,z0.astype(int)]);ph=np.concatenate([ph,z0]);sm=np.concatenate([sm,z0]);cav=np.concatenate([cav,z0+1]); cav[u]=1; n=normals(g[:N0],F[:NF]); nb=n[u]+[0,0,.25]; nb/=np.linalg.norm(nb,axis=1,keepdims=True); n[u]=nb; n=np.concatenate([n]+[nb]*4)
        print('bord du cou',len(u))
    if name in('buste','pieds'):   # chevilles : mêmes normales des deux côtés de la jonction, donc pas de trait
        e=np.concatenate([F[:,[k_,(k_+1)%4]] for k_ in range(4)]); cle=set(map(tuple,e.tolist())); bd=np.unique([q for q in e.tolist() if (q[1],q[0]) not in cle and p[q[0],1]<-6])
        for sg in(-1,1):
            c_=bd[np.sign(p[bd,0])==sg]
            if len(c_): d_=g[c_]-g[c_].mean(0); d_[:,1]=0; n[c_]=d_/np.linalg.norm(d_,axis=1,keepdims=True)
    o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w=w-np.sort(W,1)[:,-5][:,None]*.999; w/=w.sum(1,keepdims=True)
    tri=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]])
    # coupe en morceaux de moins de 65 536 points (normales communes : pas de couture)
    cy=p[tri].mean(1); bas=(cy[:,1]<1.6)&(abs(cy[:,0])<3)
    for nom,ch in ([(name,~bas),('cuisses',bas)] if det else [(name,np.ones(len(tri),bool))]):
        uu,iv=np.unique(tri[ch],return_inverse=True)
        out.append(dict(name=nom,p=g[uu],n=n[uu],a=np.stack([r,ph,sm,cav],1)[uu],g=gr[uu],si=o[uu],sw=w[uu],tri=iv.reshape(-1,3))); print(nom,len(uu),ch.sum())
emit('buste',*part(NIV,fine),True); emit('mains',*part(1,fh),False); emit('pieds',*part(1,legf),False)
# ---------- tête lisse ovoïde ----------
nu,nv=96,72; u,w=np.meshgrid(np.linspace(0,2*np.pi,nu,endpoint=False),np.linspace(0,np.pi,nv)); 
Y=np.cos(w); R=np.sin(w); k=1+.16*Y-.05*Y**2      # crâne plus large, menton plus fin
TT=(.62,1.16,.80) if FEMME else (.70,1.27,.90)
p=np.stack([TT[0]*R*k*np.sin(u),TT[1]*Y,TT[2]*R*k*np.cos(u)],-1).reshape(-1,3)
p[:,2]+=.12*np.clip(-p[:,1],0,None)
CTR=np.array([0,8.25,.66])+CT; p+=CTR
I=lambda a,b:a*nu+b%nu
F=np.array([[I(a,b),I(a+1,b),I(a+1,b+1),I(a,b+1)] for a in range(nv-1) for b in range(nu)])
WH=np.zeros((len(p),len(keep)));WH[:,idx['head']]=1
n0_=normals(p,F)
if (n0_*(p-CTR)).sum()<0: F=F[:,::-1]
emit('tete',p,WH,F,p,False)
if FEMME:   # cheveux tirés, chignon haut : une forme lisse et simple, posée sur la tête
    q=p-CTR; dn=q/np.array(TT); a=np.arctan2(dn[:,0],dn[:,2]); hh=dn[:,1]/np.linalg.norm(dn,axis=1)
    bord=np.interp(np.abs(a),[0,.55,1.15,1.6,2.3,np.pi],[.56,.50,.16,-.10,-.50,-.62]); m=np.clip((hh-bord)/.16,0,1); m=m*m*(3-2*m)
    n_=normals(p,F); n_=n_ if (n_*q).sum()>0 else -n_; strie=.010*np.sin(26*np.arctan2(dn[:,0],dn[:,1]*.6-dn[:,2]*.8))
    pc=p+n_*((m*.115-.03)+m*strie)[:,None]; garde=(m[F].max(1)>.02); emit('cheveux',pc,WH,F[garde],pc,False)
    def boule(c,ry,tours):
        t_=np.array([[I(a_,b_),I(a_+1,b_),I(a_+1,b_+1),I(a_,b_+1)] for a_ in range(nv-1) for b_ in range(nu)]); r_=1+.035*np.sin(tours*w+3*u); e=np.stack([ry[0]*R*r_*np.sin(u),ry[1]*Y*r_,ry[2]*R*r_*np.cos(u)],-1).reshape(-1,3)
        ax_=np.array([0,.62,-.78]); z_=np.cross([1,0,0],ax_); M_=np.stack([[1,0,0],ax_,z_],1); e=e@M_.T+CTR+np.array(c); nn=normals(e,t_)
        if (nn*(e-CTR-np.array(c))).sum()<0: t_=t_[:,::-1]
        emit('chignon',e,WH,t_,e,False)
    boule((0,1.02,-.86),(.40,.33,.40),9)
if FEMME: J=JF
meta=dict(parts=[],ep=((J['upperarm01.L____head']+J['upperarm01.R____head'])/2).round(4).tolist(),tete=[0,round(8.25+float(CT[1]),4),round(.66+float(CT[2]),4)],large=round(float(J['upperarm01.L____head'][0]),4),hanche=((J['upperleg01.L____head']+J['upperleg01.R____head'])/2-J['root____head']).round(4).tolist())
def par(b):
    q=B[b]['parent']
    while q and q not in idx: q=B[q]['parent']
    return idx[q] if q else -1
meta['os']=[dict(nom=b,parent=par(b),tete=J[b+'____head'].round(5).tolist(),queue=J[b+'____tail'].round(5).tolist()) for b in keep]
buf=b''
for o in out:
    d=dict(name=o['name'],nv=len(o['p']),nt=len(o['tri']))
    for key,ty in(('p','f4'),('g','f4'),('n','f4'),('a','f4'),('si','u1'),('sw','f4'),('tri','u4')):
        buf+=b'\0'*(-len(buf)%4); d[key]=len(buf); buf+=o[key].astype('<'+ty).tobytes()
    meta['parts'].append(d)
open(OUT+'/corps.bin','wb').write(buf); json.dump(meta,open(OUT+'/corps.json','w')); print(len(buf)/1e6,'Mo',len(keep),'os')
