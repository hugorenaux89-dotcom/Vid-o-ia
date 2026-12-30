"""Corps de base : uniquement les fichiers officiels CC0 de MakeHuman.
   git clone https://github.com/makehumancommunity/makehuman ; export MH=<ce dossier>"""
import os, json, gzip, numpy as np
D=os.environ['MH']+'/makehuman/data/'
def load():
    v=[];f=[];g=''
    for l in open(D+'3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': v.append([float(x) for x in p[1:4]])
        elif p[0]=='g': g=p[1]
        elif p[0]=='f' and g=='body': f.append([int(x.split('/')[0])-1 for x in p[1:]])
    v=np.array(v); f=np.array(f)
    def T(n,w=1.):
        for l in open(D+f'targets/{n}.target',encoding='utf8'):
            p=l.split()
            if len(p)==4 and p[0].isdigit(): v[int(p[0])]+=w*np.array([float(x) for x in p[1:]])
    T('macrodetails/caucasian-male-young',.5);T('macrodetails/african-male-young',.5)
    # MUSCLE : 0 = athlète mince, 1 = corps de la vidéo, 1.3 = maximum
    M=float(os.environ.get('MUSCLE','1')); m=min(M,1)
    if m<1: T('macrodetails/universal-male-young-averagemuscle-averageweight',1-m); T('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions',.9*(1-m))
    T('macrodetails/universal-male-young-maxmuscle-averageweight',m)
    T('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions',.9*m)
    T('torso/torso-vshape-incr',.7*M);T('torso/torso-muscle-pectoral-incr',.8*M);T('torso/torso-muscle-dorsi-incr',.8*M)
    for s in 'lr':
        T(f'armslegs/{s}-upperarm-shoulder-muscle-incr',.9*M);T(f'armslegs/{s}-upperarm-muscle-incr',.8*M);T(f'armslegs/{s}-lowerarm-muscle-incr',.45*M)
    T('neck/neck-scale-horiz-incr',.6*M);T('neck/neck-scale-depth-incr',.3*M)
    d=json.load(open(D+'rigs/default.mhskel')); J={k:v[ix].mean(0) for k,ix in d['joints'].items()}
    return v,f,J,d['bones'],json.load(open(D+'rigs/default_weights.mhw'))['weights']

# ---------- la femme : vrai corps féminin officiel, sportif, ramené à la taille de l'athlète pour que les mêmes mouvements soient justes ----------
def T_(v,n,w=1.):
    for l in open(D+f'targets/{n}.target',encoding='utf8'):
        p=l.split()
        if len(p)==4 and p[0].isdigit(): v[int(p[0])]+=w*np.array([float(x) for x in p[1:]])
def load_femme(Jh,bones,poids):
    v=np.array([[float(x) for x in l.split()[1:4]] for l in open(D+'3dobjs/base.obj') if l.startswith('v ')])
    T_(v,'macrodetails/caucasian-female-young',.5);T_(v,'macrodetails/african-female-young',.5)
    m=float(os.environ.get('MUSCLE_F','.62'))
    for k,w in(('maxmuscle',m),('averagemuscle',1-m)):
        T_(v,f'macrodetails/universal-female-young-{k}-averageweight',w);T_(v,f'macrodetails/proportions/female-young-{k}-averageweight-idealproportions',.95*w)
        T_(v,f'breast/female-young-{k}-averageweight-mincup-maxfirmness',.55*w)
    T_(v,'torso/torso-vshape-incr',.35);T_(v,'torso/torso-muscle-dorsi-incr',.3);T_(v,'buttocks/buttocks-volume-decr',.45);T_(v,'stomach/stomach-tone-incr',.5)
    for s in 'lr': T_(v,f'armslegs/{s}-upperarm-shoulder-muscle-incr',.35);T_(v,f'armslegs/{s}-upperarm-muscle-incr',.2)
    d=json.load(open(D+'rigs/default.mhskel')); J={k:v[ix].mean(0) for k,ix in d['joints'].items()}
    # même taille, pieds au même endroit
    k=1.12; o=np.array([0,J['foot.L____head'][1],0]); d_=np.array([0,Jh['foot.L____head'][1],0]); v=(v-o)*k+d_; J={n:(p-o)*k+d_ for n,p in J.items()}
    # membres : mêmes longueurs que l'athlète (quelques pour cent), pour que mains, coudes et genoux tombent juste
    L=lambda J,a,b:np.linalg.norm(J[a+'____head']-J[b+'____head']); E={}
    for s in 'LR':
        bt=L(Jh,f'upperarm01.{s}',f'lowerarm01.{s}')+L(Jh,f'lowerarm01.{s}',f'wrist.{s}'); a,b=L(J,f'upperarm01.{s}',f'lowerarm01.{s}'),L(J,f'lowerarm01.{s}',f'wrist.{s}')
        for n in('upperarm01','upperarm02'): E[f'{n}.{s}']=bt*.512/a
        for n in('lowerarm01','lowerarm02'): E[f'{n}.{s}']=bt*.488/b
        c=L(Jh,f'upperleg01.{s}',f'lowerleg01.{s}')/L(J,f'upperleg01.{s}',f'lowerleg01.{s}'); m_=L(Jh,f'lowerleg01.{s}',f'foot.{s}')/L(J,f'lowerleg01.{s}',f'foot.{s}')
        for n in('upperleg01','upperleg02'): E[f'{n}.{s}']=c
        for n in('lowerleg01','lowerleg02'): E[f'{n}.{s}']=m_
        E[f'clavicle.{s}']=1.06
    for n in('neck01','neck02','neck03'): E[n]=.86
    print('membres ajustés',{n:round(float(e),3) for n,e in E.items() if n.endswith('.L') or 'neck' in n})
    axe={n:(J[n+'____tail']-J[n+'____head'])/(np.linalg.norm(J[n+'____tail']-J[n+'____head'])+1e-9) for n in bones}
    M={n:np.eye(3)+(E.get(n,1)-1)*np.outer(axe[n],axe[n]) for n in bones}; Jt,Jq={},{}
    def pose(n):
        if n in Jt: return
        q=bones[n]['parent']
        if q: pose(q)
        Jt[n]=J[n+'____head'] if not q else Jt[q]+M[q]@(J[n+'____head']-J[q+'____head']); Jq[n]=Jt[n]+M[n]@(J[n+'____tail']-J[n+'____head'])
    for n in bones: pose(n)
    out=np.zeros_like(v); tot=np.zeros(len(v))
    for n,Lw in poids.items():
        ix=np.array([i for i,_ in Lw]); w=np.array([x for _,x in Lw]); out[ix]+=w[:,None]*(Jt[n]+(v[ix]-J[n+'____head'])@M[n].T); tot[ix]+=w
    ok=tot>1e-6; v[ok]=out[ok]/tot[ok,None]
    dy=Jh['foot.L____head'][1]-Jt['foot.L'][1]; v[:,1]+=dy; JF={}
    for n in bones: JF[n+'____head']=Jt[n]+[0,dy,0]; JF[n+'____tail']=Jq[n]+[0,dy,0]
    return v,JF
