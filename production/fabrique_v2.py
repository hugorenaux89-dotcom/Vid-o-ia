"""Fabrique v2 : vidéos verticales 1080x1920 animées.

- illustrations dessinées (triangle, Thalès, fractions, frise...) et emojis en couleur
- textes qui apparaissent en « pop », illustration qui flotte, particules en fond
- sous-titres style TikTok, mot actif surligné
- musique de fond et bruitages générés par le programme (aucun droit d'auteur)

Usage : python3 production/fabrique_v2.py scripts/0001.json [...]
Sortie : videos/NNNN/short.mp4, miniature.png, metadonnees.txt
"""
import json, math, random, re, subprocess, sys, warnings
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

warnings.filterwarnings("ignore")
from piper import PiperVoice, SynthesisConfig  # noqa: E402

sys.path.insert(0, str(Path(__file__).parent))
from fabrique import THEMES, POLICES, decor, lignes  # noqa: E402

RACINE = Path(__file__).resolve().parent.parent
VOIX = RACINE / "production/voix/fr_FR-siwis-medium.onnx"
EMOJI = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
W, H, FPS, SR = 1080, 1920, 30, 44100
EMOJI_MATIERE = {"Maths": "📐", "Physique-Chimie": "⚗️", "SVT": "🧬", "Histoire": "🏛️", "Géographie": "🌍",
                 "Français": "📖", "Philosophie": "🤔", "Anglais": "🇬🇧", "SES": "📊"}

_polices = {}


def pol(nom, t):
    k = (nom, int(t))
    if k not in _polices:
        _polices[k] = ImageFont.truetype(POLICES.get(nom, nom), int(t))
    return _polices[k]


def hexa(c, a=255):
    return (int(c[1:3], 16), int(c[3:5], 16), int(c[5:7], 16), a)


def clair(c):
    r, g, b, _ = hexa(c)
    return 0.299 * r + 0.587 * g + 0.114 * b > 150


# ---------------------------------------------------------------- emojis
def emoji(car, taille):
    f = ImageFont.truetype(EMOJI, 109)
    im = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((80, 80), car, font=f, embedded_color=True, anchor="mm")
    bb = im.getbbox()
    if bb is None:  # caractère absent de la police emoji
        return emoji("💡", taille)
    im = im.crop(bb)
    k = taille / max(im.size)
    return im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)


# ---------------------------------------------------------------- illustrations
def carte(w, h, th):
    fond, txt, acc = th[0], th[1], th[2]
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    om = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(om).rounded_rectangle([20, 30, w - 10, h - 4], 48, fill=(0, 0, 0, 70))
    im.alpha_composite(om.filter(ImageFilter.GaussianBlur(14)))
    ImageDraw.Draw(im).rounded_rectangle([10, 10, w - 20, h - 24], 44, fill=(255, 255, 255, 240), outline=hexa(acc), width=6)
    return im


def acc_carte(th):
    r, g, b, a = hexa(th[2])
    if 0.299 * r + 0.587 * g + 0.114 * b > 140:
        r, g, b = int(r * 0.55), int(g * 0.55), int(b * 0.55)
    return (r, g, b, 255)


def texte_c(d, xy, t, f, coul, ancre="mm", contour=None):
    kw = dict(stroke_width=max(3, f.size // 12), stroke_fill=contour) if contour else {}
    d.text(xy, t, font=f, fill=coul, anchor=ancre, **kw)


def illu_triangle(p, th):
    S = 2
    w, h = 860, 720
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    A, B, C = (200 * S, 560 * S), (680 * S, 560 * S), (200 * S, 130 * S)
    d.line([A, B], fill=enc, width=10 * S)
    d.line([A, C], fill=enc, width=10 * S)
    d.line([C, B], fill=acc, width=14 * S)
    q = 50 * S
    d.line([(A[0], A[1] - q), (A[0] + q, A[1] - q), (A[0] + q, A[1])], fill=enc, width=5 * S)
    f = pol("sans", 58 * S)
    texte_c(d, ((A[0] + B[0]) / 2, A[1] + 60 * S), p.get("bas", "4 cm"), f, enc)
    texte_c(d, (A[0] - 95 * S, (A[1] + C[1]) / 2), p.get("gauche", "3 cm"), f, enc)
    texte_c(d, ((C[0] + B[0]) / 2 + 80 * S, (C[1] + B[1]) / 2 - 40 * S), p.get("hyp", "?"), f, acc)
    fp = pol("sansr", 34 * S)
    texte_c(d, ((C[0] + B[0]) / 2 + 80 * S, (C[1] + B[1]) / 2 + 30 * S), "hypoténuse", fp, acc)
    return im.resize((w, h), Image.LANCZOS)


def illu_thales(p, th):
    S = 2
    w, h = 860, 760
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    A, B, C = (430 * S, 110 * S), (130 * S, 640 * S), (730 * S, 640 * S)
    t = 0.45
    M = (A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)
    N = (A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t)
    d.polygon([A, M, N], fill=acc[:3] + (60,))
    d.line([A, B], fill=enc, width=9 * S)
    d.line([A, C], fill=enc, width=9 * S)
    d.line([B, C], fill=enc, width=11 * S)
    d.line([M, N], fill=acc, width=11 * S)
    f = pol("sans", 52 * S)
    for nom, pt, dx, dy in (("A", A, 0, -45), ("B", B, -45, 25), ("C", C, 45, 25), ("M", M, -55, 0), ("N", N, 55, 0)):
        texte_c(d, (pt[0] + dx * S, pt[1] + dy * S), nom, f, enc)
    fp = pol("sansr", 34 * S)
    texte_c(d, (60 * S, 60 * S), p.get("info", "(MN) // (BC)"), fp, acc, ancre="lm")
    return im.resize((w, h), Image.LANCZOS)


def camembert(d, cx, cy, r, parts, pris, coul, enc, S):
    for i in range(parts):
        a0, a1 = -90 + 360 * i / parts, -90 + 360 * (i + 1) / parts
        d.pieslice([cx - r, cy - r, cx + r, cy + r], a0, a1,
                   fill=coul if i < pris else (240, 236, 226, 255), outline=enc, width=5 * S)


def illu_fractions(p, th):
    S = 2
    w, h = 900, 640
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    fr = p.get("fractions", [[1, 2], [1, 3]])
    ops = p.get("ops", ["+"] * (len(fr) - 1))
    n = len(fr)
    pas = (w * S - 120 * S) / n
    r = min(170 * S, int(pas * 0.33))
    f = pol("sans", 64 * S)
    for i, (num, den) in enumerate(fr):
        cx = 60 * S + pas * (i + 0.5)
        camembert(d, cx, 280 * S, r, den, num, acc, enc, S)
        texte_c(d, (cx, 280 * S + r + 70 * S), f"{num}/{den}", f, enc)
        if i < n - 1:
            texte_c(d, (60 * S + pas * (i + 1), 280 * S), ops[i], pol("sans", 70 * S), enc)
    return im.resize((w, h), Image.LANCZOS)


def illu_frise(p, th):
    S = 2
    w, h = 900, 700
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    ev = p.get("evenements", [])
    y = 350 * S
    d.line([(70 * S, y), (830 * S, y)], fill=enc, width=8 * S)
    d.polygon([(830 * S, y - 22 * S), (870 * S, y), (830 * S, y + 22 * S)], fill=enc)
    fd, fl = pol("sans", 46 * S), pol("sansr", 30 * S)
    for i, (date, lib) in enumerate(ev):
        x = 120 * S + (660 * S) * i / max(1, len(ev) - 1)
        d.ellipse([x - 20 * S, y - 20 * S, x + 20 * S, y + 20 * S], fill=acc, outline=enc, width=4 * S)
        hy = -1 if i % 2 == 0 else 1
        texte_c(d, (x, y + hy * 80 * S), str(date), fd, enc)
        for j, l in enumerate(lignes(lib, fl, 230 * S, d)[:3]):
            texte_c(d, (x, y + hy * (140 + 38 * j) * S), l, fl, enc)
    return im.resize((w, h), Image.LANCZOS)


def illu_emoji(p, th):
    em = p.get("emoji", "💡").split()
    if len(em) == 1:
        return emoji(em[0], 520)
    t = 380 if len(em) == 2 else 280
    ims = [emoji(e, t) for e in em]
    sep = 40
    out = Image.new("RGBA", (sum(i.width for i in ims) + sep * (len(ims) - 1), max(i.height for i in ims)))
    x = 0
    for i in ims:
        out.alpha_composite(i, (x, (out.height - i.height) // 2))
        x += i.width + sep
    return out


def illu_vs(p, th):
    a, b = emoji(p.get("gauche", "🅰️"), 330), emoji(p.get("droite", "🅱️"), 330)
    out = Image.new("RGBA", (900, 520), (0, 0, 0, 0))
    out.alpha_composite(a, (20, (520 - a.height) // 2))
    out.alpha_composite(b, (880 - b.width, (520 - b.height) // 2))
    d = ImageDraw.Draw(out)
    texte_c(d, (450, 260), "VS", pol("sans", 120), hexa(th[2]), contour=(0, 0, 0, 255))
    return out


def illu_courbe(p, th):
    """{"type":"courbe","f":"x**2-4*x+1","xmin":-1,"xmax":5,"aire":[0,3],"points":[[2,-3,"min"]]}"""
    S = 2
    w, h = 880, 740
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    ns = {"exp": np.exp, "log": np.log, "ln": np.log, "sqrt": np.sqrt, "sin": np.sin, "cos": np.cos, "tanh": np.tanh}
    x0, x1 = p.get("xmin", -3), p.get("xmax", 3)
    xs = np.linspace(x0, x1, 600)
    with np.errstate(all="ignore"):
        ys = eval(p["f"], {"__builtins__": {}}, {**ns, "x": xs})
    ok = np.isfinite(ys)
    y0, y1 = p.get("ymin", float(np.nanmin(ys[ok]))), p.get("ymax", float(np.nanmax(ys[ok])))
    y0, y1 = min(y0, 0), max(y1, 0)
    pad = (y1 - y0) * 0.08 or 1
    y0, y1 = y0 - pad, y1 + pad
    L, R, T, B = 80 * S, (w - 70) * S, 70 * S, (h - 80) * S
    X = lambda x: L + (x - x0) / (x1 - x0) * (R - L)
    Y = lambda y: B - (y - y0) / (y1 - y0) * (B - T)
    if "aire" in p:
        a, b = p["aire"]
        m = (xs >= a) & (xs <= b) & ok
        poly = [(X(a), Y(0))] + [(X(x), Y(y)) for x, y in zip(xs[m], ys[m])] + [(X(b), Y(0))]
        d.polygon(poly, fill=acc[:3] + (90,))
    d.line([(L, Y(0)), (R, Y(0))], fill=enc, width=4 * S)
    if x0 <= 0 <= x1:
        d.line([(X(0), T), (X(0), B)], fill=enc, width=4 * S)
    seg = []
    for x, y, k in zip(xs, ys, ok):
        if k and y0 <= y <= y1:
            seg.append((X(x), Y(y)))
        elif seg:
            if len(seg) > 1:
                d.line(seg, fill=acc, width=9 * S, joint="curve")
            seg = []
    if len(seg) > 1:
        d.line(seg, fill=acc, width=9 * S, joint="curve")
    f = pol("sans", 44 * S)
    for px, py, lib in p.get("points", []):
        d.ellipse([X(px) - 14 * S, Y(py) - 14 * S, X(px) + 14 * S, Y(py) + 14 * S], fill=enc)
        texte_c(d, (X(px), Y(py) + (55 if py <= (y0 + y1) / 2 else -55) * S), lib, f, enc)
    if p.get("nom"):
        texte_c(d, (R - 20 * S, T + 10 * S), p["nom"], f, acc, ancre="rm")
    return im.resize((w, h), Image.LANCZOS)


def illu_barres(p, th):
    """{"type":"barres","valeurs":[5,7,8,9,21],"ligne":[10,"moyenne"]}"""
    S = 2
    w, h = 880, 700
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    acc, enc = acc_carte(th), (35, 40, 55, 255)
    vals = p["valeurs"]
    vmax = max(vals + [p.get("ligne", [0])[0]]) * 1.15
    L, R, T, B = 70 * S, (w - 70) * S, 70 * S, (h - 110) * S
    n = len(vals)
    pas = (R - L) / n
    f = pol("sans", 40 * S)
    for i, v in enumerate(vals):
        x = L + pas * i + pas * 0.18
        y = B - v / vmax * (B - T)
        d.rounded_rectangle([x, y, x + pas * 0.64, B], 12 * S, fill=acc)
        texte_c(d, (x + pas * 0.32, y - 30 * S), str(v), f, enc)
    d.line([(L, B), (R, B)], fill=enc, width=5 * S)
    if "ligne" in p:
        v, lib = p["ligne"]
        y = B - v / vmax * (B - T)
        for x in range(int(L), int(R), 40 * S):
            d.line([(x, y), (x + 22 * S, y)], fill=(200, 30, 60, 255), width=5 * S)
        texte_c(d, (L + 10 * S, y - 30 * S), f"{lib} = {v}", pol("sans", 36 * S), (200, 30, 60, 255), ancre="lm")
    for i, lib in enumerate(p.get("etiquettes", [])):
        texte_c(d, (L + pas * (i + 0.5), B + 45 * S), lib, pol("sansr", 32 * S), enc)
    return im.resize((w, h), Image.LANCZOS)


def illu_echelle(p, th):
    """{"type":"echelle","min":0,"max":14,"marques":[[2,"citron"],[7,"eau"]],"couleurs":["#e53935","#43a047","#5e35b1"]}"""
    S = 2
    w, h = 880, 560
    im = carte(w * S, h * S, th)
    d = ImageDraw.Draw(im)
    enc = (35, 40, 55, 255)
    a, b = p.get("min", 0), p.get("max", 14)
    cols = [hexa(c) for c in p.get("couleurs", ["#e53935", "#fdd835", "#43a047", "#1e88e5", "#5e35b1"])]
    L, R, Y0, Y1 = 70 * S, (w - 70) * S, 230 * S, 300 * S
    for x in range(int(L), int(R)):
        t = (x - L) / (R - L) * (len(cols) - 1)
        i = min(int(t), len(cols) - 2)
        f = t - i
        c = tuple(int(cols[i][k] * (1 - f) + cols[i + 1][k] * f) for k in range(3))
        d.line([(x, Y0), (x, Y1)], fill=c)
    d.rectangle([L, Y0, R, Y1], outline=enc, width=4 * S)
    X = lambda v: L + (v - a) / (b - a) * (R - L)
    fg = pol("sansr", 30 * S)
    pas = p.get("pas", 1 if b - a <= 14 else (b - a) // 10)
    v = a
    while v <= b:
        d.line([(X(v), Y1), (X(v), Y1 + 14 * S)], fill=enc, width=3 * S)
        texte_c(d, (X(v), Y1 + 40 * S), str(v), fg, enc)
        v += pas
    f = pol("sans", 36 * S)
    for i, (v, lib) in enumerate(p.get("marques", [])):
        y = Y0 - (60 + 70 * (i % 2)) * S
        d.line([(X(v), y + 25 * S), (X(v), Y0)], fill=enc, width=4 * S)
        texte_c(d, (X(v), y), lib, f, enc)
    if p.get("titre"):
        texte_c(d, (w * S / 2, 440 * S), p["titre"], pol("sans", 40 * S), acc_carte(th))
    return im.resize((w, h), Image.LANCZOS)


ILLUS = {"echelle": illu_echelle, "courbe": illu_courbe, "barres": illu_barres, "triangle": illu_triangle, "thales": illu_thales, "fractions": illu_fractions,
         "frise": illu_frise, "emoji": illu_emoji, "vs": illu_vs}


def illustration(sc, meta, th):
    p = sc.get("illu")
    if not p:
        typ = sc.get("type")
        car = {"piege": "⚠️", "liste": "📝", "formule": "✏️"}.get(typ, EMOJI_MATIERE.get(meta["matiere"], "💡"))
        p = {"type": "emoji", "emoji": car}
    im = ILLUS[p["type"]](p, th)
    k = min(1, 900 / im.width, 760 / im.height)
    if k < 1:
        im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
    return im


# ---------------------------------------------------------------- calques texte
def calque_ecran(sc, th):
    fond, txt, acc, nompol, style = th
    texte = sc.get("ecran", "")
    typ = sc.get("type", "texte")
    im = Image.new("RGBA", (W, 420), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lu = W - 140
    if typ == "liste":
        items = sc.get("items", [])
        coul = "#1d1d1d" if clair(fond) else txt
        t = 54
        while True:  # réduit la police jusqu'à ce que la liste tienne dans le cadre
            f = pol(nompol, t)
            blocs = [lignes(it, f, lu - 80, d) for it in items]
            h = 10 + sum(len(b) * t * 1.22 + 14 for b in blocs)
            if h <= 410 or t <= 34:
                break
            t -= 4
        coche = emoji("✅", int(t * 0.93))
        y = 10
        for ls in blocs:
            im.alpha_composite(coche, (70, int(y + t * 0.15)))
            for l in ls:
                d.text((140, y), l, font=f, fill=coul)
                y += t * 1.22
            y += 14
        return im.crop((0, 0, W, min(420, int(y + 10))))
    nom = "sans" if typ == "formule" else nompol
    t = 104 if typ in ("titre", "formule") else 82
    while t > 40:
        f = pol(nom, t)
        ls = lignes(texte, f, lu, d)
        if (typ != "formule" or len(ls) == 1) and len(ls) * t * 1.18 <= 400:
            break
        t -= 4
    hb = len(ls) * t * 1.18
    y0 = (420 - hb) / 2
    if typ == "formule":
        larg = max(d.textlength(l, font=f) for l in ls) + 90
        d.rounded_rectangle([(W - larg) / 2, y0 - 30, (W + larg) / 2, y0 + hb + 24], 30,
                            fill=hexa(acc), outline=(0, 0, 0, 255), width=5)
        coul = "#111111" if clair(acc) else "#ffffff"
        cont = None
    elif typ == "piege":
        coul, cont = ("#c0392b", "#ffffff") if clair(fond) else ("#ffffff", "#c0392b")
    elif typ == "titre":
        coul, cont = acc, "#000000"
    else:
        coul = "#1d1d1d" if style == "bureau" else txt
        cont = "#000000" if clair(coul) else "#ffffff"
    for i, l in enumerate(ls):
        texte_c(d, (W / 2, y0 + i * t * 1.18 + t * 0.55), l, f, coul, contour=cont)
    bb = im.getbbox() or (0, 0, W, 10)
    return im.crop((0, max(0, bb[1] - 10), W, min(420, bb[3] + 10)))


def groupes_mots(mots, n=3):
    out, cur = [], []
    for i, m in enumerate(mots):
        cur.append(i)
        if len(cur) >= n or m["mot"][-1] in ".!?,;:":
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


_cache_st = {}


def calque_st(mots, groupe, actif, acc):
    k = (tuple(groupe), actif)
    if k in _cache_st:
        return _cache_st[k]
    f = pol("sans", 74)
    fa = pol("sans", 82)
    im = Image.new("RGBA", (W, 260), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lu = W - 120
    # disposition sur 1 ou 2 lignes
    morceaux, ligne, larg = [], [], 0
    esp = d.textlength(" ", font=f)
    for i in groupe:
        lw = d.textlength(mots[i]["mot"], font=fa if i == actif else f)
        if ligne and larg + esp + lw > lu:
            morceaux.append(ligne)
            ligne, larg = [], 0
        ligne.append((i, lw))
        larg += lw + (esp if len(ligne) > 1 else 0)
    if ligne:
        morceaux.append(ligne)
    lmax = max(sum(lw for _, lw in l) + esp * (len(l) - 1) for l in morceaux[:2])
    nl = len(morceaux[:2])
    d.rounded_rectangle([(W - lmax) / 2 - 40, 40, (W + lmax) / 2 + 40, 60 + nl * 100 + 20], 34, fill=(0, 0, 0, 150))
    for li, ligne in enumerate(morceaux[:2]):
        tot = sum(lw for _, lw in ligne) + esp * (len(ligne) - 1)
        x = (W - tot) / 2
        y = 60 + li * 100
        for i, lw in ligne:
            ff = fa if i == actif else f
            coul = "#ffe14d" if i == actif else "#ffffff"
            d.text((x, y), mots[i]["mot"], font=ff, fill=coul, stroke_width=8, stroke_fill="#000000")
            x += lw + esp
    _cache_st[k] = im
    return im


# ---------------------------------------------------------------- audio
def phrases(texte):
    morceaux = re.split(r"(?<=[.!?;:])\s+|(?<=,)\s+", texte.strip())
    return [m for m in morceaux if m]


def synth(voix, texte):
    a = np.concatenate([c.audio_float_array for c in voix.synthesize(texte, SynthesisConfig(length_scale=0.93))])
    return np.interp(np.arange(0, len(a) * 2) / 2, np.arange(len(a)), a).astype(np.float32)  # 22,05 -> 44,1 kHz


def musique(duree, graine):
    rnd = np.random.default_rng(graine)
    n = int(duree * SR)
    t = np.arange(n) / SR
    out = np.zeros(n, np.float32)
    progressions = [[57, 53, 48, 55], [50, 57, 53, 48], [48, 55, 57, 53], [45, 53, 48, 55]]
    prog = progressions[graine % len(progressions)]
    bpm = 84 + graine % 4 * 4
    mesure = 4 * 60 / bpm
    def hz(m): return 440 * 2 ** ((m - 69) / 12)
    for k in range(int(duree / mesure) + 1):
        base = prog[k % 4]
        i0, i1 = int(k * mesure * SR), min(n, int((k + 1) * mesure * SR))
        if i0 >= n:
            break
        tt = t[i0:i1] - t[i0]
        env = np.minimum(1, tt / 0.4) * np.exp(-tt * 0.35)
        for m in (base, base + 3 + (base % 2 == 0), base + 7, base + 12):
            out[i0:i1] += 0.05 * env * np.sin(2 * np.pi * hz(m) * tt)
        for b in range(8):  # arpège doux
            j0 = i0 + int(b * mesure / 8 * SR)
            if j0 >= i1:
                break
            m = base + [12, 15, 19, 24, 19, 15, 12, 7][b]
            ln = min(int(0.35 * SR), n - j0)
            ta = np.arange(ln) / SR
            out[j0:j0 + ln] += 0.035 * np.exp(-ta * 9) * np.sin(2 * np.pi * hz(m) * ta)
        for b in range(4):  # kick + charleston discrets
            j0 = i0 + int(b * mesure / 4 * SR)
            ln = min(int(0.18 * SR), n - j0)
            if ln <= 0:
                continue
            ta = np.arange(ln) / SR
            out[j0:j0 + ln] += 0.10 * np.exp(-ta * 25) * np.sin(2 * np.pi * (55 + 60 * np.exp(-ta * 40)) * ta)
            j1 = j0 + int(mesure / 8 * SR)
            ln = min(int(0.04 * SR), n - j1)
            if ln > 0:
                out[j1:j1 + ln] += 0.02 * rnd.standard_normal(ln) * np.exp(-np.arange(ln) / SR * 120)
    return out


def bruit_whoosh():
    n = int(0.35 * SR)
    rnd = np.random.default_rng(1)
    x = rnd.standard_normal(n).astype(np.float32)
    x = np.convolve(x, np.ones(8) / 8, "same")
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    return 0.10 * x * env


def bruit_ding():
    t = np.arange(int(0.8 * SR)) / SR
    return (0.18 * np.exp(-t * 5) * (np.sin(2 * np.pi * 1318 * t) + 0.5 * np.sin(2 * np.pi * 1976 * t))).astype(np.float32)


def bruit_tic():
    t = np.arange(int(0.08 * SR)) / SR
    return (0.25 * np.exp(-t * 60) * np.sin(2 * np.pi * 1000 * t)).astype(np.float32)


def ajoute(piste, son, debut):
    i = int(debut * SR)
    j = min(len(piste), i + len(son))
    if i < len(piste):
        piste[i:j] += son[:j - i]


# ---------------------------------------------------------------- montage
def ease_back(x):
    x = min(1, max(0, x))
    c1 = 1.70158
    c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def fond_video(meta, th):
    fond, txt, acc, _, style = th
    im = Image.new("RGBA", (W, H), fond)
    decor(im, style, acc, meta["numero"])
    # vignette douce pour la profondeur
    v = Image.new("L", (W, H), 0)
    ImageDraw.Draw(v).ellipse([-300, -200, W + 300, H + 200], fill=255)
    v = v.filter(ImageFilter.GaussianBlur(220))
    sombre = Image.new("RGBA", (W, H), (0, 0, 0, 110))
    sombre.putalpha(Image.eval(v, lambda p: 110 - p * 110 // 255))
    im.alpha_composite(sombre)
    d = ImageDraw.Draw(im)
    f = pol("sans", 40)
    etiquette = f"{meta['matiere'].upper()} · {meta['niveau'].upper()}"
    lw = d.textlength(etiquette, font=f) + 60
    x0 = (W - lw) / 2 - 30
    d.rounded_rectangle([x0, 60, (W + lw) / 2 + 30, 130], 35, fill=hexa(acc))
    im.alpha_composite(emoji(EMOJI_MATIERE.get(meta["matiere"], "💡"), 46), (int(x0 + 22), 72))
    d.text((W / 2 + 30, 95), etiquette, font=f, fill="#111111" if clair(acc) else "#ffffff", anchor="mm")
    f2 = pol("sansr", 36)
    coul = (30, 30, 30, 230) if clair(fond) else (255, 255, 255, 230)
    nw = d.textlength(meta["notion"], font=f2)
    d.rounded_rectangle([(W - nw) / 2 - 20, 145, (W + nw) / 2 + 20, 197], 20, fill=hexa(fond, 230))
    d.text((W / 2, 170), meta["notion"], font=f2, fill=coul, anchor="mm")
    return im


def fabriquer(chemin, voix):
    meta = json.loads(Path(chemin).read_text(encoding="utf-8"))
    th = THEMES[meta["ambiance"]]
    fond, txt, acc, _, style = th
    dossier = RACINE / "videos" / f"{meta['numero']:04d}"
    dossier.mkdir(parents=True, exist_ok=True)

    # 1. voix, phrase par phrase, et horaires des mots
    voix_piste, mots, scenes, t = [], [], [], 0.6
    voix_piste.append(np.zeros(int(0.6 * SR), np.float32))
    for i, sc in enumerate(meta["scenes"]):
        debut = t
        if sc.get("type") == "pause":
            voix_piste.append(np.zeros(3 * SR, np.float32))
            t += 3.0
            scenes.append({"sc": sc, "debut": debut, "fin": t, "mots": []})
            continue
        idx = []
        for ph in phrases(sc["voix"]):
            a = synth(voix, ph)
            du = len(a) / SR
            ws = ph.split()
            poids = np.array([len(w) + 2 for w in ws], float)
            bornes = np.concatenate([[0], np.cumsum(poids)]) / poids.sum() * du
            for k, w_ in enumerate(ws):
                idx.append(len(mots))
                mots.append({"mot": w_, "t0": t + bornes[k], "t1": t + bornes[k + 1]})
            voix_piste.append(a)
            pause = 0.12
            voix_piste.append(np.zeros(int(pause * SR), np.float32))
            t += du + pause
        voix_piste.append(np.zeros(int(0.25 * SR), np.float32))
        t += 0.25
        scenes.append({"sc": sc, "debut": debut, "fin": t, "mots": idx})
    duree = t + 0.5
    n = int(duree * SR)
    piste_voix = np.zeros(n, np.float32)
    v = np.concatenate(voix_piste)
    piste_voix[:len(v)] = v[:n]

    # 2. musique + bruitages
    mus = musique(duree, meta["numero"])
    env_voix = np.convolve(np.abs(piste_voix), np.ones(4410) / 4410, "same")
    ducking = 1 - 0.55 * np.clip(env_voix * 12, 0, 1)
    sfx = np.zeros(n, np.float32)
    for k, s in enumerate(scenes):
        if k > 0:
            ajoute(sfx, bruit_whoosh(), s["debut"] - 0.12)
        if s["sc"].get("type") == "pause":
            for c in range(3):
                ajoute(sfx, bruit_tic(), s["debut"] + c)
            ajoute(sfx, bruit_ding(), s["fin"])
    fade = np.minimum(1, np.minimum(np.arange(n) / SR / 1.0, (n - np.arange(n)) / SR / 1.5))
    mix = piste_voix * 1.0 + mus * ducking * fade * 0.55 + sfx
    mix = mix / max(1e-6, np.abs(mix).max()) * 0.92
    wav = dossier / "mix.wav"
    import wave
    with wave.open(str(wav), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes((mix * 32767).astype(np.int16).tobytes())

    # 3. calques
    base = fond_video(meta, th)
    for s in scenes:
        s["illu"] = illustration(s["sc"], meta, th) if s["sc"].get("type") != "pause" else None
        s["ecran"] = calque_ecran(s["sc"], th) if s["sc"].get("type") != "pause" else None
    groupes = groupes_mots(mots)
    g_de_mot = {i: g for g in groupes for i in g}
    rnd = random.Random(meta["numero"])
    particules = [(rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(6, 18), rnd.uniform(15, 45),
                   rnd.uniform(0, 6.28)) for _ in range(14)]
    acc_rgba = hexa(acc, 55)

    # 4. images -> ffmpeg
    sortie = dossier / "short.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-i", str(wav), "-c:v", "libx264", "-preset", "medium",
                           "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                           "-movflags", "+faststart", str(sortie)], stdin=subprocess.PIPE)
    nb = int(duree * FPS)
    k = 0
    for fi in range(nb):
        tt = fi / FPS
        while k < len(scenes) - 1 and tt >= scenes[k + 1]["debut"]:
            k += 1
        s = scenes[k]
        loc = tt - s["debut"]
        im = base.copy()
        d = ImageDraw.Draw(im, "RGBA")
        for (px, py, r, vit, ph) in particules:
            y = (py - tt * vit) % H
            x = px + 25 * math.sin(tt * 0.6 + ph)
            d.ellipse([x - r, y - r, x + r, y + r], fill=acc_rgba)
        if s["sc"].get("type") == "pause":
            c = 3 - int(loc)
            fr = loc - int(loc)
            cx, cy, R = W / 2, 760, 300
            d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=(0, 0, 0, 120))
            d.arc([cx - R, cy - R, cx + R, cy + R], -90, -90 + 360 * (1 - fr), fill=hexa(acc), width=34)
            f = pol("sans", int(300 * (1.15 - 0.15 * ease_back(fr * 3))))
            d.text((cx, cy), str(max(1, c)), font=f, fill="#ffffff", anchor="mm", stroke_width=8, stroke_fill="#000")
            texte_c(d, (W / 2, 1230), "Mets pause et réponds !", pol("sans", 64), "#ffffff", contour="#000000")
        else:
            il = s["illu"]
            e = ease_back(loc / 0.45)
            sc_ = 0.5 + 0.5 * e
            flot = 10 * math.sin(tt * 2.2)
            w2, h2 = max(1, int(il.width * sc_)), max(1, int(il.height * sc_))
            ili = il if (w2, h2) == il.size else il.resize((w2, h2), Image.BILINEAR)
            im.alpha_composite(ili, (int((W - w2) / 2), int(630 - h2 / 2 + flot)))
            ec = s["ecran"]
            e2 = ease_back((loc - 0.15) / 0.4)
            if e2 > 0:
                w3, h3 = max(1, int(ec.width * (0.7 + 0.3 * e2))), max(1, int(ec.height * (0.7 + 0.3 * e2)))
                eci = ec if (w3, h3) == ec.size else ec.resize((w3, h3), Image.BILINEAR)
                im.alpha_composite(eci, (int((W - w3) / 2), int(1200 - h3 / 2)))
            # sous-titres
            actif = None
            for i in s["mots"]:
                if mots[i]["t0"] <= tt < mots[i]["t1"] + 0.05:
                    actif = i
                    break
            if actif is None and s["mots"]:
                passes = [i for i in s["mots"] if mots[i]["t0"] <= tt]
                actif = passes[-1] if passes else None
            if actif is not None:
                st = calque_st(mots, g_de_mot[actif], actif, acc)
                im.alpha_composite(st, (0, 1400))
        d = ImageDraw.Draw(im)
        d.rectangle([0, 0, int(W * tt / duree), 14], fill=hexa(acc))
        ff.stdin.write(im.convert("RGB").tobytes())
    ff.stdin.close()
    ff.wait()
    wav.unlink()
    _cache_st.clear()

    # 5. miniature verticale + métadonnées
    mini = fond_video(meta, th)
    il = scenes[0]["illu"]
    mini.alpha_composite(il, ((W - il.width) // 2, 650 - il.height // 2))
    dm = ImageDraw.Draw(mini)
    t = 150
    while t > 60 and len(lignes(meta["miniature"], pol("sans", t), W - 100, dm)) > 3:
        t -= 6
    for i, l in enumerate(lignes(meta["miniature"], pol("sans", t), W - 100, dm)):
        texte_c(dm, (W / 2, 1250 + i * t * 1.1), l, pol("sans", t), acc, contour="#000000")
    mini.convert("RGB").save(dossier / "miniature.png")
    m_, s_ = divmod(round(duree), 60)
    texte = [f"DURÉE : {m_} min {s_:02d} s", "", "TITRES :", *[f"- {x}" for x in meta["titres"]], "",
             "DESCRIPTION :", meta["description"], "",
             "Voix de synthèse : Piper, voix « siwis » (corpus SIWIS, licence CC-BY 4.0).",
             "Emojis : Noto Color Emoji (licence SIL OFL). Musique générée par programme.",
             "Voix et visuels créés avec l'aide d'outils d'IA.", "",
             "TAGS : " + ", ".join(meta["tags"]), "", "HASHTAGS : " + " ".join(meta["hashtags"]), "",
             "COMMENTAIRE ÉPINGLÉ : " + meta["commentaire"], "",
             "À VÉRIFIER AVANT PUBLICATION :", *[f"- {x}" for x in meta["verification"]]]
    (dossier / "metadonnees.txt").write_text("\n".join(texte), encoding="utf-8")
    print(f"{dossier.name} : {m_} min {s_:02d} s")


if __name__ == "__main__":
    v = PiperVoice.load(str(VOIX))
    for c in sys.argv[1:]:
        fabriquer(c, v)
