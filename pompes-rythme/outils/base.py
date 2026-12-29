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
    T('macrodetails/universal-male-young-maxmuscle-averageweight')
    T('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions',.9)
    T('torso/torso-vshape-incr',.7);T('torso/torso-muscle-pectoral-incr',1.3);T('torso/torso-muscle-dorsi-incr',1.2)
    for s in 'lr':
        T(f'armslegs/{s}-upperarm-shoulder-muscle-incr',1.4);T(f'armslegs/{s}-upperarm-muscle-incr',1.1);T(f'armslegs/{s}-lowerarm-muscle-incr',1.0)
    T('neck/neck-scale-horiz-incr',.6);T('neck/neck-scale-depth-incr',.3)
    d=json.load(open(D+'rigs/default.mhskel')); J={k:v[ix].mean(0) for k,ix in d['joints'].items()}
    return v,f,J,d['bones'],json.load(open(D+'rigs/default_weights.mhw'))['weights']
