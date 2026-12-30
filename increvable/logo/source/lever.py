# Logo « lever de soleil » : python3 lever.py athlete-pompe.png <dossier increvable>
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
N = 2048
h = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], float) / 255
Y0, X0 = np.mgrid[0:N, 0:N] / N
def degrade(t, P): return np.stack([np.interp(t, [p[0] for p in P], [h(p[1])[k] for p in P]) for k in range(3)], -1)
def flou(a, r): return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255
def sur(bas, coul, a): return bas * (1 - a[..., None]) + coul * a[..., None]
def crete(g, base, amp, pics, z):
    r = np.random.default_rng(g); x = (np.linspace(0, 1, N) - .5) * z + .5; y = np.full(N, base)
    for c, haut, l in pics: y -= haut * np.maximum(0, 1 - np.abs(x - c) / l) ** 1.15
    for o in range(2, 8): y += amp / 2 ** (o - 2) * np.interp(x, np.linspace(0, 1, 2 ** o + 1), r.uniform(-1, 1, 2 ** o + 1))
    return y
# z : recul (plus de décor autour, pour les icônes que le téléphone découpe en rond)
def image(ath, fond_seul=False, ech=1.06, bas=.045, z=1):
    xx, yy = (X0 - .5) * z + .5, (Y0 - .5) * z + .5
    I = degrade(yy, [(0, '#5a2fd6'), (.24, '#9a3fe0'), (.46, '#ff5f9e'), (.64, '#ff9a5c'), (.8, '#ffc65a')])
    # soleil
    cx, cy, R = .5, .47, .325; d = np.hypot(xx - cx, yy - cy)
    I = I + (np.exp(-np.maximum(0, d - R) / .11) * .42)[..., None] * h('#ffb06a')
    s = np.clip((R - d) * N / 3, 0, 1); I = sur(I, degrade((yy - cy + R) / (2 * R), [(0, '#fffbe6'), (.35, '#fff0b0'), (.62, '#ffb45e'), (.85, '#ff6f7a'), (1, '#ff5a8c')]), s)
    # montagnes : lointaines puis proches, éclairées du côté du soleil
    for g, base, amp, pics, c1, c2 in [(4, .74, .018, [(.06, .17, .22), (.93, .20, .24), (.3, .05, .15), (.7, .05, .15)], '#d64a8c', '#ff8a78'), (9, .80, .02, [(-.02, .20, .24), (1.02, .17, .22)], '#8a2c9a', '#c23f98')]:
        y = crete(g, base, amp, pics, z); a = np.clip((yy - y[None]) * N / 2, 0, 1); I = sur(I, degrade((yy - y[None]) / .22, [(0, c2), (1, c1)]), a)
    # sol
    a = np.clip((yy - .80) * N / 2, 0, 1); I = sur(I, degrade(yy, [(.80, '#7a2a9c'), (.86, '#53208c'), (1, '#35156e')]), a)
    I = I + (np.exp(-((xx - .5) / .3) ** 2 - ((yy - .805) / .035) ** 2) * .75 * (yy > .80))[..., None] * h('#ff8a5a')
    if not fond_seul:
        A = Image.open(ath).convert('RGBA'); k = int(N * ech / z); A = A.resize((k, k), Image.LANCZOS); T = Image.new('RGBA', (N, N)); T.paste(A, ((N - k) // 2, int(N * bas / z) - (k - N) // 2)); q = np.asarray(T, float) / 255; al = q[..., 3]; c = q[..., :3]
        e = np.sqrt(((xx - .5) / .150) ** 2 + ((yy - .42) / .165) ** 2); f = np.clip((1.12 - e) / .30, 0, 1); f = f * f * (3 - 2 * f); al = al * np.where((np.abs(xx - .5) < .165) & (yy > .50), f, 1)   # le ventre se fond dans le soleil, pas de jambes
        om = flou(np.roll(al * (yy > .74), int(.012 * N / z), 0), 22); I = I * (1 - .75 * om[..., None])
        dedans = flou(al, 7); bord = np.clip(al - dedans, 0, 1) * 2.0                                      # contour lumineux du soleil
        c = np.clip(c, 0, 1) ** .74; c = (c - .5) * 1.12 + .56; c = c * np.array([1.12, 1.0, .80]); c = c + bord[..., None] * h('#ffd9a0') * .55
        I = I * (1 - .38 * flou(al, 26)[..., None] * (d < R)[..., None]); I = sur(I, np.clip(c, 0, 1), al)
    return Image.fromarray((np.clip(I, 0, 1) * 255).astype('uint8'))
if __name__ == '__main__':
    import os; from PIL import ImageFont
    ath, R = sys.argv[1], os.path.abspath(sys.argv[2]); q = image(ath); m = image(ath, z=1.46); a = image(ath, z=1.76)
    def ecrit(i, t, f): i.resize((t, t), Image.LANCZOS).save(os.path.join(R, f), optimize=True)
    ecrit(q, 1024, 'logo/icone.png')
    for t in (180, 192, 512): ecrit(q, t, f'site/public/icones/{t}.png')
    ecrit(m, 512, 'site/public/icones/512-masque.png'); ecrit(a, 432, 'android/app/src/main/res/drawable-nodpi/icone_devant.png')
    for d, t in (('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)): ecrit(q, t, f'android/app/src/main/res/mipmap-{d}/icone.png')
    def rond(s): k = Image.new('L', (s * 4, s * 4)); ImageDraw.Draw(k).rounded_rectangle((0, 0, s * 4, s * 4), s * .9, fill=255); r = q.resize((s, s), Image.LANCZOS).convert('RGBA'); r.putalpha(k.resize((s, s), Image.LANCZOS)); return r
    F = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf', 300)
    def nom(P):
        x0, y0, x1, y1 = F.getbbox('INCREVABLE'); w, hh = x1 - x0, y1 - y0; L = Image.new('RGBA', (512 + 90 + w + 60, 592)); r = rond(512); L.alpha_composite(r, (20, 40)); k = Image.new('L', (w + 20, hh + 10)); ImageDraw.Draw(k).text((-x0 + 6, -y0 + 4), 'INCREVABLE', font=F, fill=255)
        c = degrade(np.linspace(0, 1, k.width)[None].repeat(k.height, 0), P); T = Image.fromarray((c * 255).astype('uint8')).convert('RGBA'); T.putalpha(k); L.alpha_composite(T, (592, 296 - k.height // 2)); return L
    A, B = nom([(0, '#ff8ac0'), (.5, '#ffb27a'), (1, '#ffd36a')]), nom([(0, '#5a2fd6'), (.55, '#b52fae'), (1, '#e8385f')]); A.save(f'{R}/logo/logo-fond-sombre.png'); B.save(f'{R}/logo/logo-fond-clair.png')
    P = Image.new('RGB', (1500, 1500), '#efe9ff'); P.paste(Image.new('RGB', (1500, 370), '#2a1358'), (0, 760)); P.paste(Image.new('RGB', (1500, 370), '#ffffff'), (0, 1130)); x = 130
    for s in (600, 180, 120, 60, 40): r = rond(s); P.paste(r, (x, 380 - s // 2), r); x += s + 44
    for L, y in ((A, 945), (B, 1315)): k = L.resize((1240, int(L.height * 1240 / L.width)), Image.LANCZOS); P.paste(k, (130, y - k.height // 2), k)
    P.save(f'{R}/logo/presentation.png', optimize=True)
