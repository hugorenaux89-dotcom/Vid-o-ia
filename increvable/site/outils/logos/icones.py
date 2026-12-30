# python3 outils/logos/icones.py : les icônes, à partir des deux logos rendus par paquet.mjs (tmp/logo-athlete.png, tmp/logo-femme.png)
from PIL import Image
for src, dos in (('tmp/logo-athlete.png', 'public/icones/'), ('tmp/logo-femme.png', 'public/f/icones/')):
    L = Image.open(src).convert('RGB')
    for t in (180, 192, 512): 
        if t != 180 or 'f/' not in dos: L.resize((t, t), Image.LANCZOS).save(f'{dos}{t}.png', optimize=True)
    if 'f/' in dos: continue
    S, l = 512, 400; p = L.resize((l, l), Image.LANCZOS); o = Image.new('RGB', (S, S)); m = (S - l) // 2
    for y in range(S):   # le fond continue autour du logo : Android peut le découper en rond
        o.paste(p.getpixel((1, min(l - 1, max(0, y - m)))), (0, y, S, y + 1))
    o.paste(p, (m, m)); o.save(dos + '512-masque.png', optimize=True)
