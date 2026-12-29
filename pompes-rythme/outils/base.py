import os, json, numpy as np
R=os.environ['MH']+'/'   # dossier contenant npm1/ (npm pack makehuman-data) et mh/x/ (wheel PyPI makehuman 1.3.2)
P=R+'npm1/package/'
def load():
    m=json.load(open(P+'public/data/models/human_full_size.json'))
    d=json.load(open(P+'src/json/rigs/default.json'))
    v=np.array(m['vertices'],float).reshape(-1,3)
    F=np.array(m['faces']).reshape(-1,10) if len(m['faces'])==18486*10 else None
    faces=F[:,1:5]; mats=F[:,5]
    z=np.load(R+'mh/x/makehuman/data/targets.npz')
    def T(n,w=1.):
        v[z['targets/%s.index'%n].astype(int)]+=z['targets/%s.vector'%n]*1e-3*w
    T('macrodetails/caucasian-male-young',.5);T('macrodetails/african-male-young',.5)
    T('macrodetails/universal-male-young-maxmuscle-averageweight')
    T('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions',.9)
    T('torso/torso-vshape-incr',.5);T('torso/torso-muscle-pectoral-incr',.6);T('torso/torso-muscle-dorsi-incr',.4)
    for s in 'lr':
        T(f'armslegs/{s}-upperarm-shoulder-muscle-incr',.6);T(f'armslegs/{s}-upperarm-muscle-incr',.5);T(f'armslegs/{s}-lowerarm-muscle-incr',.5)
    J={k:v[ix].mean(0) for k,ix in d['joints'].items()}
    names=[b['name'].replace('____head','') for b in m['bones']]
    si=np.array(m['skinIndices']).reshape(-1,4);sw=np.array(m['skinWeights'],float).reshape(-1,4)
    return v,faces[mats==0],J,d['bones'],names,si,sw
