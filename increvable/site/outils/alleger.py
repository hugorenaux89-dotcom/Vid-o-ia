"""python3 alleger.py <dossier de corps.bin/json en NIVEAU=2> <sortie> [nom : athlete ou femme] : compresse l'athlète (entiers 16/8 bits)."""
import sys,json,numpy as np
A,O=sys.argv[1:3]; NOM=sys.argv[3] if len(sys.argv)>3 else 'athlete'; m=json.load(open(A+'/corps.json')); b=open(A+'/corps.bin','rb').read(); G=lambda p,k,n,t='<f4':np.frombuffer(b,t,p['nv']*n,p[k]).reshape(-1,n)
P=np.concatenate([G(p,'p',3) for p in m['parts']]); E=float(np.abs(P).max()); F=float(max(np.abs(G(p,'a',4)[:,1]).max() for p in m['parts'])); buf=b''; parts=[]
for p in m['parts']:
    a=G(p,'a',4).copy(); a[:,1]/=F; w=G(p,'sw',4); q=np.floor(w*255).astype(int); q[:,0]+=255-q.sum(1)
    d=dict(nom=p['name'],nv=p['nv'],nt=p['nt'])
    for k,v,t in(('p',np.concatenate([np.round(G(p,'p',3)/E*32767),G(p,'g',1)],1),'<i2'),('n',np.concatenate([np.round(G(p,'n',3)*127),np.full((p['nv'],1),127*(p['name'] in('cheveux','chignon')))],1),'i1'),('a',np.round(np.clip(a,-1,1)*32767),'<i2'),('si',G(p,'si',4,'u1'),'u1'),('sw',q,'u1'),('tri',np.frombuffer(b,'<u4',p['nt']*3,p['tri']),'<u2')):
        assert k!='tri' or p['nv']<65536; buf+=b'\0'*(-len(buf)%4); d[k]=len(buf); buf+=v.astype(t).tobytes()
    parts.append(d)
import base64; json.dump({'b64':base64.b64encode(bytes(buf)).decode()},open(O+f'/{NOM}-texte.json','w')); json.dump(dict(echelle=E,phase=F,parts=parts,os=m['os'],ep=m['ep'],tete=m['tete'],large=m['large'],hanche=m['hanche']),open(O+f'/{NOM}.json','w'),separators=(',',':')); print(len(buf)/1e6,'Mo')
