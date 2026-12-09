"""Générateur de vidéos « texte animé » 1080x1920.

Mots qui apparaissent un par un avec un effet pop, mots-clés (*entre astérisques*) en couleur
avec halo, fond sombre animé (lueurs + particules), étiquette du thème + barre de progression,
punchline finale + encart de partage. Musique synthétisée : intro calme, drop au 2e écran,
whoosh à chaque changement d'écran, impact sur la punchline.
"""
import math
import os
import random
import re
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

from engine import music as M
from engine.themes import theme

W, H, FPS = 1080, 1920, 30
FONT_DIR = os.path.join(os.path.dirname(__file__), "fonts")
SHARE_TEXT = "Envoie ça à quelqu'un qui doit le voir"
TEXT_W = 860          # largeur max du bloc de texte
TEXT_CY = 900         # centre vertical du texte (zone sûre TikTok)
HEADER_Y = 250


_fonts = {}


def font(name, size):
    k = (name, int(size))
    if k not in _fonts:
        _fonts[k] = ImageFont.truetype(os.path.join(FONT_DIR, name), int(size))
    return _fonts[k]


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


# ------------------------------------------------------------------ parsing
def parse_line(line):
    """'Écran 1 / Écran 2' -> liste d'écrans ; chaque écran = liste de (mot, mot_clé?)."""
    screens = []
    for sc in line.split(" / "):
        words, inside = [], False
        for raw in sc.strip().split():
            kw = False
            clean = ""
            for ch in raw:
                if ch == "*":
                    inside = not inside
                    continue
                if inside:
                    kw = True
                clean += ch
            if clean:
                words.append([clean, kw])
        # colle la ponctuation isolée (« ? », « ! », « : », « » ») au mot voisin (espace insécable)
        merged = []
        for w, k in words:
            if merged and re.fullmatch(r"[?!:;»…]+[.,]?", w):
                merged[-1][0] += "\u00a0" + w
            elif merged and merged[-1][0] == "«":
                merged[-1][0] += "\u00a0" + w
                merged[-1][1] = merged[-1][1] or k
            else:
                merged.append([w, k])
        screens.append([(w, k) for w, k in merged])
    return screens


def read_scripts(path):
    out, cur = [], None
    for l in open(path, encoding="utf-8"):
        l = l.rstrip("\n")
        if not l.strip():
            continue
        if l.startswith("## "):
            key, title = [x.strip() for x in l[3:].split("|", 1)]
            cur = (key, title)
            idx = 0
            continue
        idx += 1
        out.append(dict(theme=cur[0], title=cur[1], index=idx, text=l))
    return out


# ------------------------------------------------------------------ mise en page
def layout_screen(words, last=False):
    """Choisit la taille de police et place les mots. Renvoie (size, [(mot, kw, x, y, w)])."""
    maxsize = 118 if last else 108
    n = len(words)
    for size in range(maxsize, 50, -4):
        f = font("InterDisplay-Black.otf", size)
        space = f.getlength(" ")
        lines, cur, curw = [], [], 0
        for w, k in words:
            ww = f.getlength(w)
            add = ww if not cur else curw + space + ww
            if cur and add > TEXT_W:
                lines.append((cur, curw))
                cur, curw = [(w, k, ww)], ww
            else:
                cur.append((w, k, ww))
                curw = add
        if cur:
            lines.append((cur, curw))
        maxlines = 4 if n <= 10 else 6
        if len(lines) <= maxlines and all(lw <= TEXT_W for _, lw in lines):
            break
    lh = size * 1.16
    y0 = TEXT_CY - lh * (len(lines) - 1) / 2
    placed = []
    for i, (ln, lw) in enumerate(lines):
        x = W / 2 - lw / 2
        for w, k, ww in ln:
            placed.append((w, k, x + ww / 2, y0 + i * lh, ww))
            x += ww + space
    return size, placed


def word_sprite(word, kw, size, accent):
    f = font("InterDisplay-Black.otf", size)
    bb = f.getbbox(word)
    pad = int(size * 0.55)
    w = int(bb[2] - bb[0] + 2 * pad)
    h = int(size * 1.4 + 2 * pad)
    ox, oy = pad - bb[0], pad + int(size * 0.2)
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    # ombre portée douce pour la lisibilité
    sh = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((ox, oy + size * 0.05), word, font=f, fill=(0, 0, 0, 170))
    sh = sh.filter(ImageFilter.GaussianBlur(size * 0.08))
    img = Image.alpha_composite(img, sh)
    if kw:
        glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(glow).text((ox, oy), word, font=f, fill=accent + (255,))
        g1 = glow.filter(ImageFilter.GaussianBlur(size * 0.28))
        g2 = glow.filter(ImageFilter.GaussianBlur(size * 0.10))
        img = Image.alpha_composite(img, g1)
        img = Image.alpha_composite(img, g2)
        col = accent + (255,)
    else:
        col = (255, 255, 255, 255)
    ImageDraw.Draw(img).text((ox, oy), word, font=f, fill=col)
    # point d'ancrage : centre horizontal du mot, ligne de base approx.
    anchor = (ox + (bb[0] + bb[2]) / 2, oy + size * 0.62)
    return img, anchor


def scaled_alpha(img, a):
    if a >= 0.999:
        return img
    r, g, b, al = img.split()
    al = al.point(lambda v: int(v * a))
    return Image.merge("RGBA", (r, g, b, al))


# ------------------------------------------------------------------ timing
def plan_timing(screens, beat):
    n = len(screens)
    durs = []
    for i, sc in enumerate(screens):
        nw = len(sc)
        d = clamp(1.0 + 0.27 * nw, 1.7, 3.8)
        durs.append(d)
    hold = 2.8  # punchline + encart de partage
    total = sum(durs) + hold
    if total < 10.5:
        k = min(1.6, (10.5 - hold) / sum(durs))
        durs = [d * k for d in durs]
        total = sum(durs) + hold
        if total < 10.5:
            hold += 10.5 - total
    if total > 19.5:
        k = (19.5 - hold) / sum(durs)
        durs = [d * k for d in durs]
    starts = [0.0]
    for d in durs[:-1]:
        starts.append(starts[-1] + d)
    # aligne les changements d'écran sur la grille rythmique (ancrée sur le drop = écran 2)
    if n >= 3:
        t2 = starts[1]
        for i in range(2, n):
            q = t2 + round((starts[i] - t2) / beat) * beat
            while q < starts[i - 1] + 1.5:
                q += beat
            starts[i] = q
    end = starts[-1] + durs[-1] + hold
    return starts, end


# ------------------------------------------------------------------ fond
class Background:
    def __init__(self, bg, glow, accent, seed):
        self.sw, self.sh = 135, 240
        y, x = np.mgrid[0 : self.sh, 0 : self.sw].astype(np.float32)
        self.x, self.y = x / self.sw, y / self.sh
        self.bg = np.array(bg, np.float32) / 255
        self.glow = np.array(glow, np.float32) / 255
        self.acc = np.array(accent, np.float32) / 255
        rng = random.Random(seed)
        self.blobs = []
        for i in range(4):
            col = self.glow if i < 3 else self.acc
            self.blobs.append(dict(
                cx=rng.uniform(0.15, 0.85), cy=rng.uniform(0.15, 0.9),
                ax=rng.uniform(0.12, 0.25), ay=rng.uniform(0.08, 0.18),
                fx=rng.uniform(0.05, 0.12), fy=rng.uniform(0.04, 0.1), ph=rng.uniform(0, 6.3),
                r=rng.uniform(0.18, 0.3), k=rng.uniform(0.22, 0.38) * (0.6 if i == 3 else 1), col=col))
        vign = 1 - 0.65 * (((self.x - 0.5) / 0.7) ** 2 + ((self.y - 0.5) / 0.75) ** 2)
        self.vign = np.clip(vign, 0.15, 1)[:, :, None]
        base = self.bg[None, None, :] * (1.0 + 0.6 * (1 - self.y))[:, :, None]
        self.base = base
        self.particles = [dict(x=rng.uniform(0, W), y=rng.uniform(0, H), sp=rng.uniform(25, 80),
                               r=rng.uniform(1.5, 4.5), tw=rng.uniform(0, 6.3), c=rng.random())
                          for _ in range(55)]

    def frame(self, t, boost=0.0):
        img = self.base.copy()
        for b in self.blobs:
            cx = b["cx"] + b["ax"] * math.sin(t * b["fx"] * 6.283 + b["ph"])
            cy = b["cy"] + b["ay"] * math.cos(t * b["fy"] * 6.283 + b["ph"] * 1.3)
            d2 = ((self.x - cx) * 0.5625) ** 2 + (self.y - cy) ** 2  # rapport 9:16
            img += np.exp(-d2 / (b["r"] ** 2 * 0.35))[:, :, None] * b["col"][None, None, :] * b["k"] * (1 + boost)
        img = img * self.vign + boost * 0.10 * self.glow
        small = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
        fr = small.resize((W, H), Image.BICUBIC)
        d = ImageDraw.Draw(fr)
        for p in self.particles:
            y = (p["y"] - t * p["sp"]) % (H + 40) - 20
            x = p["x"] + 14 * math.sin(t * 0.7 + p["tw"])
            a = 0.35 + 0.35 * math.sin(t * 2.2 + p["tw"])
            base = self.glow if p["c"] < 0.6 else np.array([1, 1, 1], np.float32)
            r = p["r"]
            c1 = tuple(int(v * 255 * a * 0.35) for v in base)
            c2 = tuple(int(min(255, v * 255 * a + 40 * a)) for v in base)
            d.ellipse([x - r * 2.6, y - r * 2.6, x + r * 2.6, y + r * 2.6], fill=c1)
            d.ellipse([x - r, y - r, x + r, y + r], fill=c2)
        return fr


# ------------------------------------------------------------------ éléments fixes
def header_sprite(title, accent):
    f = font("Inter-SemiBold.otf", 34)
    track = 5
    tw = sum(f.getlength(c) for c in title) + track * (len(title) - 1)
    w, h = int(tw + 80), 70
    img = Image.new("RGBA", (w + 40, h + 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([20, 20, 20 + w, 20 + h], radius=h // 2, fill=(0, 0, 0, 110), outline=accent + (255,), width=3)
    x = 20 + 40
    for c in title:
        d.text((x, 20 + h / 2), c, font=f, fill=(255, 255, 255, 255), anchor="lm")
        x += f.getlength(c) + track
    glow = img.filter(ImageFilter.GaussianBlur(8))
    out = Image.alpha_composite(glow, img)
    return out


def share_sprite(accent):
    f = font("Inter-SemiBold.otf", 38)
    txt = SHARE_TEXT
    tw = f.getlength(txt)
    arrow_w = 60
    w, h = int(tw + arrow_w + 90), 96
    img = Image.new("RGBA", (w + 40, h + 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([20, 20, 20 + w, 20 + h], radius=28, fill=(255, 255, 255, 34), outline=accent + (230,), width=3)
    d.text((20 + 45, 20 + h / 2), txt, font=f, fill=(255, 255, 255, 255), anchor="lm")
    ax = 20 + 45 + tw + 25
    cy = 20 + h / 2
    d.ellipse([ax, cy - 26, ax + 52, cy + 26], fill=accent + (255,))
    d.line([(ax + 14, cy), (ax + 38, cy)], fill=(20, 20, 20, 255), width=6)
    d.line([(ax + 28, cy - 10), (ax + 38, cy), (ax + 28, cy + 10)], fill=(20, 20, 20, 255), width=6, joint="curve")
    return img


# ------------------------------------------------------------------ musique
PROGS = [
    [(0, "m"), (8, "M"), (3, "M"), (10, "M")],   # i VI III VII
    [(0, "m"), (5, "m"), (8, "M"), (7, "M")],    # i iv VI V
    [(0, "m"), (8, "M"), (5, "m"), (7, "M")],    # i VI iv V
    [(0, "m"), (10, "M"), (8, "M"), (7, "M")],   # i VII VI V
]


def chord_freqs(root_midi, quality):
    third = 3 if quality == "m" else 4
    return [440 * 2 ** ((root_midi + iv - 69) / 12) for iv in (0, third, 7)]


def hat(vel=0.3):
    n = int(0.06 * M.SR)
    t = np.arange(n) / M.SR
    rng = np.random.default_rng(5)
    nz = rng.normal(0, 1, n)
    nz = nz - M.lowpass_fast(nz, 6000)
    return nz * np.exp(-t * 60) * vel


def clap(vel=0.5):
    n = int(0.25 * M.SR)
    t = np.arange(n) / M.SR
    rng = np.random.default_rng(6)
    nz = rng.normal(0, 1, n)
    nz = nz - M.lowpass_fast(nz, 1200)
    env = np.exp(-t * 25) + 0.6 * np.exp(-np.maximum(0, t - 0.012) * 40) * (t > 0.012)
    return nz * env * vel * 0.6


def whoosh(dur=0.5, vel=0.5, seed=0):
    n = int(dur * M.SR)
    t = np.arange(n) / M.SR
    rng = np.random.default_rng(seed)
    nz = rng.normal(0, 1, n)
    x = t / dur
    out = np.zeros(n)
    zi = np.zeros(1)
    seg = M.SR // 50
    for i in range(0, n, seg):
        xx = x[i]
        cut = 400 + 6000 * math.sin(math.pi * xx) ** 2
        a = 1 - math.exp(-2 * math.pi * cut / M.SR)
        y, zi = M.lfilter([a], [1, -(1 - a)], nz[i : i + seg], zi=zi)
        out[i : i + seg] = y
    env = np.sin(np.pi * x) ** 2
    return out * env * vel * 2.2


def boom(vel=1.0):
    n = int(2.2 * M.SR)
    t = np.arange(n) / M.SR
    f = 28 + 70 * np.exp(-t * 9)
    ph = 2 * np.pi * np.cumsum(f) / M.SR
    rng = np.random.default_rng(9)
    nz = M.lowpass_fast(rng.normal(0, 1, n), 900) * np.exp(-t * 7) * 0.6
    return (np.sin(ph) * np.exp(-t * 2.2) + nz) * vel


def make_audio(screens_starts, punch_t, end, calm, seed, out_wav, bpm):
    rng = random.Random(seed + 1)
    beat = 60 / bpm
    root = rng.choice([45, 47, 48, 50, 52, 53])  # La2..Fa3
    prog = rng.choice(PROGS)
    t2 = screens_starts[1] if len(screens_starts) > 1 else 2.0
    tr = M.Track(end + 1)
    nbeats_before = int(math.ceil(t2 / beat)) + 4
    first = t2 - (nbeats_before // 4 + 1) * 4 * beat
    bar = 4 * beat
    k = 0
    t = first
    while t < end + bar:
        semis, q = prog[k % 4]
        fr = chord_freqs(root + semis, q)
        dur = bar
        if t + dur > 0:
            drop = t >= t2 - 1e-6
            # nappe
            tr.add(max(t, 0), M.pad([fr[0] / 2] + fr + [fr[0] * 2], dur + 0.8, 0.10 if not drop else 0.14,
                                    attack=0.4, release=0.8, cutoff=900 if not drop else 2200)[max(0, int(-t * M.SR)):])
            # arpège (croches)
            pat = [fr[0] * 2, fr[1] * 2, fr[2] * 2, fr[1] * 4 if drop else fr[1] * 2]
            for i in range(8):
                tt = t + i * beat / 2
                if 0 <= tt < end:
                    tr.add(tt, M.piano(pat[i % 4], 1.2, (0.22 if not drop else 0.28) * (1.0 if i % 2 == 0 else 0.7)),
                           pan=-0.25 if i % 2 else 0.25)
            if drop and t < end - 0.5:
                tr.add(t, M.piano(fr[0] / 2, bar, 0.55))  # basse
                for b in range(4):
                    tb = t + b * beat
                    if tb >= end - 0.3:
                        break
                    # silence d'un temps juste avant la punchline
                    if punch_t - beat * 0.98 <= tb < punch_t:
                        continue
                    if calm:
                        if b % 2 == 0:
                            tr.add(tb, M.kick(0.6, 90, 40, 0.5))
                        else:
                            tr.add(tb, clap(0.35))
                    else:
                        tr.add(tb, M.kick(0.95))
                        if b % 2 == 1:
                            tr.add(tb, clap(0.6))
                    for hh in range(2 if calm else 4):
                        th = tb + hh * beat / (2 if calm else 4)
                        if th < end - 0.3 and not (punch_t - beat * 0.98 <= th < punch_t):
                            tr.add(th, hat(0.16 if hh % 2 else 0.24), pan=0.3)
        t += bar
        k += 1
    mus = M.reverb(tr.buf, 2.0, 0.22, seed=seed % 97)
    fx = M.Track(end + 1)
    for i, s in enumerate(screens_starts[1:], start=1):
        fx.add(s - 0.32, whoosh(0.55, 0.45, seed + i))
    fx.add(punch_t, boom(1.0))
    fx.add(punch_t, M.kick(0.8, 120, 35, 0.9))
    fxr = M.reverb(fx.buf, 2.5, 0.25, seed=seed % 89 + 1)
    mix = mus * 0.8 + fxr * 0.9
    n = int(end * M.SR)
    mix = mix[:n]
    tt = np.arange(n) / M.SR
    mix *= np.clip((end - tt) / 1.2, 0, 1)[:, None]
    mix *= np.clip(tt / 0.05, 0, 1)[:, None]
    peak = np.max(np.abs(mix)) + 1e-9
    mix = np.tanh(mix / peak * 1.4) / np.tanh(1.4) * 0.9
    M.save_wav(out_wav, mix)
    return beat


# ------------------------------------------------------------------ rendu
def render_video(item, out_path, tmp_dir, preview_times=None):
    key, title, text = item["theme"], item["title"], item["text"]
    bg, glow, accent, calm = theme(key)
    seed = sum(ord(c) * (i + 1) for i, c in enumerate(text)) % (2**31)
    screens = parse_line(text)
    rng = random.Random(seed)
    bpm = rng.choice([84, 88, 92]) if calm else rng.choice([100, 105, 110, 115, 120])
    starts, end = plan_timing(screens, 60 / bpm)
    punch_t = starts[-1]

    if preview_times is None:
        os.makedirs(tmp_dir, exist_ok=True)
        wav = os.path.join(tmp_dir, f"{key}_{item['index']:03d}.wav")
        make_audio(starts, punch_t, end, calm, seed, wav, bpm)

    back = Background(bg, glow, accent, seed)
    head = header_sprite(title, accent)
    share = share_sprite(accent)

    # pré-calcul des écrans
    S = []
    for i, sc in enumerate(screens):
        last = i == len(screens) - 1
        size, placed = layout_screen(sc, last)
        n = len(placed)
        dur = (starts[i + 1] if not last else end) - starts[i]
        interval = min(0.17, (dur * 0.45) / max(1, n)) if not last else min(0.2, 1.2 / max(1, n))
        words = []
        for j, (w, k, cx, cy, ww) in enumerate(placed):
            spr, anc = word_sprite(w, k, size, accent)
            words.append(dict(spr=spr, anc=anc, cx=cx, cy=cy, t=starts[i] + 0.12 + j * interval))
        # bloc complet (état final) pour les phases statiques
        block = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        for wd in words:
            block.alpha_composite(wd["spr"], (int(wd["cx"] - wd["anc"][0]), int(wd["cy"] - wd["anc"][1])))
        bb = block.getbbox() or (0, 0, W, H)
        block = block.crop(bb)
        S.append(dict(words=words, block=block, bb=bb, start=starts[i],
                      end=starts[i + 1] if not last else end, last=last, settle=words[-1]["t"] + 0.25))

    def draw_frame(t):
        boost = 0.0
        if t >= punch_t:
            boost = 0.9 * math.exp(-(t - punch_t) * 4.5)
        fr = back.frame(t, boost)
        fr.paste(head, (int(W / 2 - head.width / 2), HEADER_Y - head.height // 2), head)
        d = ImageDraw.Draw(fr)
        bw, by = 560, HEADER_Y + 62
        d.rounded_rectangle([W / 2 - bw / 2, by, W / 2 + bw / 2, by + 8], radius=4, fill=(60, 60, 70))
        p = clamp(t / end)
        if p > 0.005:
            d.rounded_rectangle([W / 2 - bw / 2, by, W / 2 - bw / 2 + bw * p, by + 8], radius=4, fill=accent)
        for s in S:
            if not (s["start"] <= t < s["end"] + (0 if s["last"] else 0.0)):
                continue
            out_a = 1.0
            dy = 0
            if not s["last"]:
                u = smooth((t - (s["end"] - 0.2)) / 0.2)
                out_a, dy = 1 - u, -40 * u
            if t >= s["settle"]:
                blk = s["block"]
                sc = 1.0
                if s["last"]:
                    sc = 1 + 0.05 * math.exp(-(t - punch_t) * 3) * (t - punch_t < 1.5)
                if sc > 1.001:
                    blk = blk.resize((int(blk.width * sc), int(blk.height * sc)), Image.BILINEAR)
                cx = (s["bb"][0] + s["bb"][2]) / 2
                cy = (s["bb"][1] + s["bb"][3]) / 2 + dy
                blk = scaled_alpha(blk, out_a)
                fr.paste(blk, (int(cx - blk.width / 2), int(cy - blk.height / 2)), blk)
            else:
                for wd in s["words"]:
                    dt = t - wd["t"]
                    if dt < 0:
                        continue
                    if dt < 0.24:
                        x = dt / 0.24
                        sc = 0.55 + 0.6 * smooth(x / 0.5) if x < 0.5 else 1.15 - 0.15 * smooth((x - 0.5) / 0.5)
                        a = clamp(dt / 0.07)
                        lift = 26 * (1 - smooth(x))
                    else:
                        sc, a, lift = 1.0, 1.0, 0
                    spr = wd["spr"]
                    if abs(sc - 1) > 0.01:
                        spr = spr.resize((max(1, int(spr.width * sc)), max(1, int(spr.height * sc))), Image.BILINEAR)
                    spr = scaled_alpha(spr, a * out_a)
                    ax, ay = wd["anc"][0] * sc, wd["anc"][1] * sc
                    fr.paste(spr, (int(wd["cx"] - ax), int(wd["cy"] - ay + lift + dy)), spr)
        # encart de partage
        ts = punch_t + 0.9
        if t >= ts:
            u = smooth((t - ts) / 0.45)
            sp = scaled_alpha(share, u)
            sy = 1330 + 40 * (1 - u)
            fr.paste(sp, (int(W / 2 - sp.width / 2), int(sy - sp.height / 2)), sp)
        return fr

    if preview_times is not None:
        return [draw_frame(t) for t in preview_times]

    nframes = int(round(end * FPS))
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
           "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p",
           "-threads", "2", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "160k", "-ar", "44100",
           "-shortest", "-movflags", "+faststart", out_path]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(nframes):
        proc.stdin.write(draw_frame(f / FPS).tobytes())
    proc.stdin.close()
    proc.wait()
    os.remove(wav)
    return end
