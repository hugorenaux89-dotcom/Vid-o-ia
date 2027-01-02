# Assemble les captures de la page d'arrivée (faites par outils/pub/captures-tout.mjs) en images légères, pour l'homme et pour la femme.
# python3 outils/vitrine.py <dossier des captures> <public/vitrine ou public/f/vitrine>
import sys, os
from PIL import Image
d, o = sys.argv[1:3]; os.makedirs(o, exist_ok=True); lire = lambda k, i=0: Image.open(f'{d}/{k}-{i:03d}.jpg').convert('RGB')
for k, n in dict(sommeil='sommeil', course='course', muscles='muscles', mal='mal', etire='etirer', humeur='humeur', calme='calme', question='question', recettes='recettes', cycle='cycle', bilan='bilan', nutri='journal').items():
    lire(k).resize((420, 909), Image.LANCZOS).save(f'{o}/{n}.webp', quality=80, method=6)
# films : [images gardées], image fixe quand les animations sont coupées
F = dict(seance=(list(range(45)), 25), photo=(list(range(5, 13)) + list(range(22, 64)), 45), booster=(list(range(4, 74)), 73))
for k, (L, fixe) in F.items():
    if not os.path.exists(f'{d}/{k}-{L[0]:03d}.jpg'): continue   # film pas refait : on garde l'ancien
    I = [lire(k, i).resize((380, 822), Image.LANCZOS) for i in L]; T = [100] * len(L); T[-1] = 1600 if k != 'seance' else 100
    I[0].save(f'{o}/{k}.webp', save_all=True, append_images=I[1:], duration=T, loop=0, quality=52, method=4); lire(k, fixe).resize((420, 909), Image.LANCZOS).save(f'{o}/{k}-fixe.webp', quality=80, method=6)
    print(k, os.path.getsize(f'{o}/{k}.webp') // 1000, 'Ko')
# un écran pareil pour les deux athlètes n'est gardé qu'une fois
if '/f/' in o:
    for n in os.listdir(o):
        h = os.path.join(o.replace('/f/', '/'), n)
        if os.path.exists(h) and open(h, 'rb').read() == open(os.path.join(o, n), 'rb').read(): os.remove(os.path.join(o, n))
