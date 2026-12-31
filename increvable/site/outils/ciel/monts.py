# Fabrique nos montagnes enneigées, la forêt et les collines. python3 outils/ciel/monts.py [graine]
# Des calques sans couleur : chaque page met les siennes.
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
from volcan import bruit, crete, pluie, rendre, sauve, ajuste, G
def monts(g=7):
    r = np.random.default_rng(g); e = 5. / G; z, x = np.mgrid[0:G, 0:G] * e; x -= 2.5; wx, wz = x + .22 * bruit(G, 5, r), z + .22 * bruit(G, 5, r)
    mur = np.exp(-((wz - 2.5) / .95) ** 2); P = np.zeros((G, G))
    for px, h, l in ((-1.55, .30, .75), (-.80, .42, .70), (.30, .62, .85), (1.15, .40, .70), (1.9, .28, .7)): P = np.maximum(P, h * (1 - np.hypot((wx - px) / l, (wz - 2.5 - .3 * np.sin(px * 5)) / 1.1)).clip(0) ** 1.12)
    c = crete(G, 4, 7, r, 2.05); H = mur * (.12 + .20 * c) + P * (.70 + .42 * c); H = pluie(gaussian_filter(H, 1.), r, lots=45, force=.25); H = H + .007 * crete(G, 40, 3, r) * mur
    w = (z / 1.7).clip(0, 1); H = gaussian_filter((H * w * w * (3 - 2 * w) - .03).clip(0), .7); return rendre(H, e, 1400, 640, .16, 600, 3300, 0, 4.6, 9.4)
def sapins(g=4, W=1400, Ht=190):
    r, S = np.random.default_rng(g), 3; I = Image.new('L', (W * S, Ht * S), 0); d = ImageDraw.Draw(I); T = np.arange(W); sol = 118 + 16 * np.sin(T / 190 + 1) + 9 * np.sin(T / 71) + 5 * np.sin(T / 33); d.polygon([(0, Ht * S)] + [(t * S, sol[t] * S) for t in T] + [(W * S, Ht * S)], fill=255); x = -5.
    while x < W + 5:
        h = r.uniform(30, 62) * (1.55 if r.random() < .13 else 1); l = h * r.uniform(.14, .21); b = sol[int(min(max(x, 0), W - 1))] + 8; n = int(h / 5); P = []; Q = []
        for k in range(n + 1): t = k / n; w = l * t ** .85; y = b - h + h * t; a = r.uniform(.8, 1.2, 2); P += [(x - w * a[0], y + 1.5), (x - w * .45, y + .2)]; Q += [(x + w * a[1], y + 1.5), (x + w * .45, y + .2)]
        d.polygon([((X) * S, Y * S) for X, Y in [(x, b - h - 2)] + P + Q[::-1]], fill=255); x += r.uniform(3.5, 9)
    return np.asarray(I.resize((W, Ht), Image.LANCZOS)) / 255.
def collines(W=1400, Ht=420):
    T = np.arange(W); lg = np.arange(Ht)[:, None]; A = np.zeros((Ht, W)); L = np.zeros((Ht, W))
    for y0, a, p, f, l in ((150, 34, 230, .4, 1.), (215, 26, 170, 2.2, .62), (285, 20, 260, 4.1, .30)):
        c = y0 + a * np.sin(T / p + f) + a * .45 * np.sin(T / (p * .43) + f * 2) + 2.5 * np.sin(T / 19 + f); m = (lg - c + .5).clip(0, 1); A = np.maximum(A, m); q = l * (1 - .45 * ((lg - c) / 110).clip(0, 1)); L = L * (1 - m) + q * m
    return A, L
if __name__ == '__main__':
    A, C, _ = monts(int(sys.argv[1]) if len(sys.argv) > 1 else 11); A, C = A[250:630], C[250:630]; L = ajuste(C, A) ** 1.35; sauve(A, 'monts', 80); sauve(L, 'monts-jour', 84); F = sapins(); sauve(F, 'sapins', 84); B, D = collines(); sauve(B, 'collines', 80); sauve(D, 'collines-jour', 80)
    I = np.zeros((760, 1400, 3)); I[:] = (.55, .42, .75); h = A.shape[0]; q = I[:h]; q[:] = q * (1 - A[..., None]) + np.array((.20, .19, .36)) * A[..., None]; q[:] = q * (1 - L[..., None]) + np.array((.97, .93, 1)) * L[..., None]; q = I[330:520]; q[:] = q * (1 - F[..., None]) + np.array((.08, .07, .2)) * F[..., None]; Image.fromarray((I.clip(0, 1) * 255).astype('uint8')).save('tmp/monts.png')
