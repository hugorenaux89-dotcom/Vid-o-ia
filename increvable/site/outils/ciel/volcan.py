# Fabrique le paysage de l'appli (volcan en relief). python3 outils/ciel/volcan.py
# Chaque image est un calque : l'appli choisit les couleurs, donc le même volcan sert à toutes les pages.
import numpy as np, os
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/ciel'); G = 1100
def bruit(n, f, r): k = r.uniform(-1, 1, (f + 3, f + 3)); z = zoom(k, (n * (f + 3) / f + 2) / (f + 3), order=3); o = int(n / f); return z[o:o + n, o:o + n]
def crete(n, f, o, r, g=2.0):
    h = np.zeros((n, n)); a, p = 1., np.ones((n, n))
    for i in range(o): b = (1 - np.abs(bruit(n, f, r)) * 1.6).clip(0) ** 2; h += b * a * p; p = b.clip(.15, 1); a /= g; f *= 2
    return h
def rendre(H, eche, W, Ht, cam, horizon, foc, sol, zmin, zmax):
    n = H.shape[0]; gy, gx = np.gradient(H, eche); N = np.stack([-gx, np.ones_like(H), -gy], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
    L = np.array([.80, .46, -.38]); L /= np.linalg.norm(L); ec = (N @ L).clip(0)
    # ombres portées, vers la gauche
    om = np.ones_like(H); m = H.copy(); pas = 2
    for i in range(1, 130): m = np.roll(H, -i * pas, 1) - i * pas * eche * L[1] / L[0]; m[:, -i * pas:] = -9; om = np.minimum(om, 1 - ((m - H) / .05).clip(0, 1))
    creux = (H - gaussian_filter(H, 9)); lum = ec ** 1.15 * (.16 + .84 * om) * (1 + 3.0 * creux).clip(.35, 1.6) + .10 * N[..., 1] ** 3 + .05
    haut = np.full(W, float(Ht)); C = np.zeros((Ht, W)); Z = np.zeros((Ht, W)); bas = np.full(W, float(Ht)); u = (np.arange(W) - W / 2) / foc; lg = np.arange(Ht)[:, None]
    z = zmin
    while z < zmax:
        x = u * z + n * eche / 2; i, j = x / eche, (z - zmin) / eche; ok = (i >= 1) & (i < n - 2) & (j < n - 2); i0 = i.clip(0, n - 2).astype(int); f = i.clip(0, n - 2) - i0; j0 = int(min(j, n - 2)); g = min(max(j - j0, 0), 1)
        v = lambda M: (M[j0, i0] * (1 - f) + M[j0, i0 + 1] * f) * (1 - g) + (M[j0 + 1, i0] * (1 - f) + M[j0 + 1, i0 + 1] * f) * g
        h = v(H); y = np.where(ok & (h > .004), horizon - (h - cam) * foc / z, Ht); t = (lg >= np.floor(y)) & (lg < bas); C = np.where(t, v(lum), C); Z = np.where(t, z, Z); haut = np.minimum(haut, y); bas = np.minimum(bas, np.floor(y)); z += max(eche * .45, z * .0007)
    A = (lg + 1 - haut).clip(0, 1) * (haut < Ht - 1)
    return A, C, Z
def sauve(a, nom, q=82): a = (a.clip(0, 1) * 255).astype('uint8'); i = Image.new('RGBA', a.shape[::-1], (255, 255, 255, 0)); i.putalpha(Image.fromarray(a)); i.save(f'{D}/{nom}.webp', quality=q, alpha_quality=q, method=6); print(nom, i.size, os.path.getsize(f'{D}/{nom}.webp') // 1024, 'Ko')
def ajuste(C, A): v = C[A > .5]; a, b = np.percentile(v, [4, 99.2]); return ((C - a) / (b - a)).clip(0, 1) ** .92 * A
def pluie(H, r, lots=70, n=9000, pas=70, force=.30, inertie=.25):
    # la pluie creuse des ravines : des gouttes descendent, arrachent un peu de roche et la posent plus bas
    N = H.shape[0]; H = H.copy(); ech = 260.
    for _ in range(lots):
        p = r.uniform(3, N - 5, (n, 2)); d = np.zeros((n, 2)); v = np.ones(n); eau = np.ones(n); sed = np.zeros(n)
        for _ in range(pas):
            i = p.astype(int); f = p - i; a, b, c, e = H[i[:, 0], i[:, 1]], H[i[:, 0], i[:, 1] + 1], H[i[:, 0] + 1, i[:, 1]], H[i[:, 0] + 1, i[:, 1] + 1]
            gx = ((b - a) * (1 - f[:, 0]) + (e - c) * f[:, 0]); gy = ((c - a) * (1 - f[:, 1]) + (e - b) * f[:, 1]); h = a * (1 - f[:, 0]) * (1 - f[:, 1]) + b * (1 - f[:, 0]) * f[:, 1] + c * f[:, 0] * (1 - f[:, 1]) + e * f[:, 0] * f[:, 1]
            d = d * inertie - np.stack([gy, gx], 1) * ech * (1 - inertie); L = np.linalg.norm(d, axis=1, keepdims=True); d = d / np.maximum(L, 1e-6); q = (p + d).clip(2, N - 4)
            j = q.astype(int); g = q - j; h2 = H[j[:, 0], j[:, 1]] * (1 - g[:, 0]) * (1 - g[:, 1]) + H[j[:, 0], j[:, 1] + 1] * (1 - g[:, 0]) * g[:, 1] + H[j[:, 0] + 1, j[:, 1]] * g[:, 0] * (1 - g[:, 1]) + H[j[:, 0] + 1, j[:, 1] + 1] * g[:, 0] * g[:, 1]
            dh = h2 - h; cap = np.maximum(-dh, .00002) * v * eau * 5; dep = np.where(dh > 0, np.minimum(dh, sed), np.where(sed > cap, (sed - cap) * .25, -np.minimum((cap - sed) * force, np.maximum(-dh, 0)))); sed -= dep
            for y, x, w in ((0, 0, (1 - f[:, 0]) * (1 - f[:, 1])), (0, 1, (1 - f[:, 0]) * f[:, 1]), (1, 0, f[:, 0] * (1 - f[:, 1])), (1, 1, f[:, 0] * f[:, 1])): np.add.at(H, (i[:, 0] + y, i[:, 1] + x), dep * w)
            v = np.sqrt(np.maximum(v * v - dh * 60, .01)); eau *= .985; p = q
    return H
def volcan():
    r = np.random.default_rng(12); e = 4.6 / G; z, x = np.mgrid[0:G, 0:G] * e; x -= 2.3; cx, cz = 0, 2.3; b1, b2 = bruit(G, 4, r), bruit(G, 9, r); dx, dz = x - cx + .13 * b1 + .05 * b2, z - cz + .13 * bruit(G, 4, r); R = np.hypot(dx, dz); T = np.arctan2(dz, dx)
    prof = 2.05 * np.exp(-(R / .60) ** .95); bord = 1.20 + .06 * np.sin(T * 2 + 2.2) + .03 * np.sin(T * 5); cone = np.where(prof < bord, prof, bord - .55 * (prof - bord)); cone = np.where(R < .5, np.maximum(cone, np.minimum(bord - .26, prof)), prof)
    H = cone + (.045 * crete(G, 6, 6, r) + .05 * bruit(G, 22, r)) * np.exp(-((R - .7) / .8) ** 2) * (R > .27) + .045 * crete(G, 3, 6, r) * (1 - np.exp(-(R / 1.5) ** 3))
    H = pluie(gaussian_filter(H, 1), r); H = H + .012 * crete(G, 40, 3, r); w = (z / 1.5).clip(0, 1); H = (H * w * w * (3 - 2 * w) - .03).clip(0); H = gaussian_filter(H, .7)
    return rendre(H, e, 1100, 640, .16, 575, 2350, 0, 4.6, 9.2)
def chaine(g, ht=1.):
    r = np.random.default_rng(g); e = 5. / G; z, x = np.mgrid[0:G, 0:G] * e; x -= 2.5; m = crete(G, 4, 7, r, 2.1); k = np.exp(-((z - 2.6) / .85) ** 2); H = (.62 * m * k * (.55 + .45 * bruit(G, 3, r)) + .28 * k)
    H = pluie(gaussian_filter(H, 1.2), r, lots=50); w = (z / 1.6).clip(0, 1); H = gaussian_filter((H * w * w * (3 - 2 * w) - .04).clip(0), .7); H *= ht; return rendre(H, e, 1400, 420, .10, 395, 1250, 0, 2.0, 7.0)
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor as P
    with P(3) as p: V, C1, C2 = p.submit(volcan), p.submit(chaine, 5, .9), p.submit(chaine, 33, .34); V, C1, C2 = V.result(), C1.result(), C2.result()
    I = np.zeros((820, 1400, 3)); I[:] = (.98, .60, .55)
    def pose(A, C, y, x, s, l):
        global I; h, w = A.shape; a, b = max(0, x), min(1400, x + w); A, C = A[:, a - x:b - x, None], C[:, a - x:b - x, None]; q = I[y:y + h, a:b]; q[:] = q * (1 - A) + np.array(s) * A; q[:] = q * (1 - C) + np.array(l) * C
    for nom, (A, C, _), y, x, s, l in (('loin', C1, 250, 0, (.62, .36, .62), (.98, .66, .62)), ('volcan', V, 110, 150, (.28, .16, .45), (1, .74, .62)), ('pres', C2, 370, 0, (.17, .09, .33), (.45, .22, .48))): L = ajuste(C, A); sauve(A, nom, 90); sauve(L, nom + '-jour', 72); pose(A, L, y, x, s, l)
    Image.fromarray((I.clip(0, 1) * 255).astype('uint8')).save('tmp/vol.png')
