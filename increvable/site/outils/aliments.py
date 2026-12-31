# Fabrique src/vitamines.js avec la table USDA (domaine public). python3 -I outils/aliments.py usda.json
import json,sys,os,re
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); F=json.load(open(sys.argv[1])); V=['fe','ca','mg','po','zn','vc','vd','b12']
A,N,neuf=[],[],False
for l in open(os.path.join(R,'outils/aliments-table.txt'),encoding='utf8'):
    l=l.strip()
    if l.startswith('# NOUVEAUX'): neuf=True
    if not l or l[0]=='#': continue
    p=l.split('|'); (N if neuf else A).append(p)
n=lambda x,d=1:(int(x) if float(round(x,d)).is_integer() else round(x,d))
micro=lambda i: [n(F[i].get(k,0),2 if k in('b12',) else 1) for k in V] if i!='-' else 0
src=open(os.path.join(R,'src/aliments.js'),encoding='utf8').read(); noms=re.findall(r"\['([^']+)', '[^']+', \d+, \d+, \d, \d+",src)
assert noms[:len(A)]==[a[0] for a in A] and len(noms)==len(A),(len(noms),len(A),[x for x in zip(noms,A) if x[0]!=x[1][0]][:3])
L=[]
for nom,q,g,cat,i,*r in N:
    f=F[i]; k=lambda c:round(f.get(c,0)*int(g)/100); L.append([nom,q,k('k'),k('p'),int(cat),k('c'),k('l'),k('fi'),k('su'),int(g)])
M=[micro(a[1]) for a in A]+[0 if len(r)>5 else micro(r[4]) for r in N]
o='// Fait par outils/aliments.py, ne pas modifier à la main. Valeurs : USDA FoodData Central, SR Legacy 2018, domaine public.\n// PLUS : nom, portion, calories, protéines, rayon, glucides, lipides, fibres, sucres, grammes\nexport const PLUS = '+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n// MICRO : pour 100 g, dans l’ordre des aliments. fer, calcium, magnésium, potassium, zinc (mg), vitamine C (mg), vitamine D, vitamine B12 (µg). 0 : pas de valeur sûre\nexport const MICRO = '+json.dumps(M,separators=(',',':'))+';\n'
open(os.path.join(R,'src/vitamines.js'),'w',encoding='utf8').write(o); print(len(A),len(N),len(o))
for x in L: print(x[0],x[1],x[2],'kcal p',x[3],'c',x[5],'l',x[6], end=' ; ')
