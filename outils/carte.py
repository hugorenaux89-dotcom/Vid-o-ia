"""Fabrique les tuiles de la carte et la grille d'itinéraires.

Usage : python3 outils/carte.py Leonida_Map_Poster_Printable.jpg
L'image vient de https://www.rockstargames.com/VI/media/artwork-wallpapers
(Leonida Map & Cover Art Poster, version « Printable », 5775 x 7900).
Dépendances : opencv-python-headless, numpy, pillow.
"""
import math, pathlib, sys
import cv2, numpy as np
from PIL import Image

RACINE = pathlib.Path(__file__).resolve().parent.parent
im = cv2.imread(sys.argv[1])[200:7700, 200:5574]  # sans la marge blanche
H, W = im.shape[:2]  # 7500 x 5374, 600 px = 1 mile

# ---------- Tuiles : zoom 4 = pleine résolution ----------
T = 1024
rgb = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
for z in (2, 3, 4):
    k = 2 ** (4 - z)
    w, h = math.ceil(W / k), math.ceil(H / k)
    lv = rgb if k == 1 else rgb.resize((w, h), Image.LANCZOS)
    for x in range(math.ceil(w / T)):
        for y in range(math.ceil(h / T)):
            t = Image.new('RGB', (T, T), (51, 240, 214))
            t.paste(lv.crop((x * T, y * T, min(w, x * T + T), min(h, y * T + T))), (0, 0))
            p = RACINE / f'tuiles/{z}/{x}/{y}.webp'
            p.parent.mkdir(parents=True, exist_ok=True)
            t.save(p, quality=82, method=4)

# ---------- Terrain : 0 terre, 1 eau, 2 route, 3 voie rapide, 4 caché par un texte ----------
for c in range(587, W, 600):
    for i in range(-4, 5): im[:, c + i] = im[:, c - 6]
for c in range(446, H, 600):
    for i in range(-4, 5): im[c + i] = im[c - 6]
f = im.astype(np.int16); b, g, r = f[..., 0], f[..., 1], f[..., 2]
mn, mx = f.min(2), f.max(2)
water = (g > 225) & (r < 130) & (b > 185)
white = mn > 222
top = cv2.morphologyEx(cv2.GaussianBlur(im[..., 2], (3, 3), 0), cv2.MORPH_TOPHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25)))
road = (top > 22) & (r > 150) & (b > 165) & (r - b <= 25)
label = (r > 200) & (g > 235) & (b > 120) & (r - b > 25)  # noms vert pâle
dark = (mx < 100) | ((b > r + 50) & (b > g + 50) & (r < 90))

def text(mask):  # un texte est cerné d'un contour sombre, une route non
    n, lab, st, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), connectivity=8)
    out = np.zeros_like(mask); keep = np.zeros_like(mask)
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if w > 500 or h > 500: keep[y:y+h, x:x+w] |= lab[y:y+h, x:x+w] == i; continue
        x0, y0, x1, y1 = max(0, x - 4), max(0, y - 4), x + w + 4, y + h + 4
        m = (lab[y0:y1, x0:x1] == i).astype(np.uint8)
        ring = cv2.dilate(m, np.ones((7, 7), np.uint8)).astype(bool) & ~m.astype(bool)
        if dark[y0:y1, x0:x1][ring].mean() > .45: out[y0:y1, x0:x1] |= m.astype(bool)
        elif a >= 30: keep[y0:y1, x0:x1] |= m.astype(bool)
    return out, keep
tw, white = text(white); tr, road = text(road)
hide = cv2.dilate((tw | tr | label).astype(np.uint8), np.ones((15, 15), np.uint8)).astype(bool)
white &= ~tw; road &= ~(tw | label)
air = np.zeros((H, W), np.uint8)  # pistes de l'aéroport : pas une route
cv2.fillPoly(air, [np.array([(2700, 4110), (3320, 4110), (3320, 4300), (3290, 4640), (3130, 4640), (2700, 4380)])], 1)
white[air > 0] = road[air > 0] = False
g_ = np.zeros((H, W), np.uint8)
for m, v in ((water, 1), (hide & ~white & ~road, 4), (road, 2), (white, 3)): g_[m] = v
q = 4; h, w = H // q, W // q
b_ = g_[:h * q, :w * q].reshape(h, q, w, q).transpose(0, 2, 1, 3).reshape(h, w, -1)
cnt = lambda v: (b_ == v).sum(2)
out = np.zeros((h, w), np.uint8)
out[cnt(1) >= 8] = 1; out[cnt(4) >= 8] = 4; out[cnt(2) >= 3] = 2; out[cnt(3) >= 3] = 3
for x0, y0, x1, y1 in ((60, 50, 285, 330), (930, 1480, 1270, 1800), (130, 1260, 255, 1410)): out[y0:y1, x0:x1] = 1  # légende, sceau, rose des vents
Image.fromarray(out * 50).save(RACINE / 'donnees/terrain.png', optimize=True)
