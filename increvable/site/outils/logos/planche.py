# Range les 55 petites images de mouvements dans une seule planche (8 colonnes × 7 lignes), pour l'homme et la femme : moins de fichiers, chargement plus rapide.
# À lancer après images.mjs. L'ordre est alphabétique : c'est la liste MVT de src/qui.js.
from PIL import Image; import glob, os, re
os.chdir(os.path.join(os.path.dirname(__file__), '../..')); mvt = re.search(r"const MVT = '([^']+)'", open('src/qui.js').read()).group(1).split()
for g in ('public/prog', 'public/f/prog'):
    F = sorted(f for f in glob.glob(g + '/*.webp') if not re.search(r'logo-|mouvements', f)); noms = [os.path.basename(f)[:-5] for f in F]
    if not F: continue
    assert noms == mvt, set(noms) ^ set(mvt)
    P = Image.new('RGB', (8 * 240, 7 * 240), (255, 255, 255))
    for i, f in enumerate(F): P.paste(Image.open(f).convert('RGB'), (i % 8 * 240, i // 8 * 240))
    P.save(g + '/mouvements.webp', quality=84, method=6); print(g, len(F), os.path.getsize(g + '/mouvements.webp') // 1000, 'Ko')
    for f in F: os.remove(f)
