#!/usr/bin/env python3
"""
Générateur de shorts verticaux (1080x1920, 30 i/s) de motivation.

  python3 generator/make_videos.py                 # rend toutes les vidéos
  python3 generator/make_videos.py --only sport    # un seul thème
  python3 generator/make_videos.py --limit 3       # les 3 premières de chaque thème
  python3 generator/make_videos.py --jobs 4        # nombre de processus

Entrée : scripts/videos.txt   Sortie : output/<thème>/<id>_<slug>.mp4 + output/legendes.csv
Dépendances : Python 3, Pillow, numpy, ffmpeg.
"""
import argparse, csv, math, os, random, re, subprocess, sys, unicodedata, wave
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIR = os.path.join(ROOT, "generator", "fonts")
F_BLACK = os.path.join(FONT_DIR, "InterDisplay-Black.otf")
F_XBOLD = os.path.join(FONT_DIR, "InterDisplay-ExtraBold.otf")
F_SEMI = os.path.join(FONT_DIR, "Inter-SemiBold.otf")

W, H, FPS = 1080, 1920, 30
LW, LH = 270, 480          # résolution du fond animé (upscalé)
SR = 44100
NBSP = " "

# ---------------------------------------------------------------- thèmes
# fond sombre (haut, bas), deux lueurs, couleur d'accent, tempo, tonalité (demi-tons depuis La)
THEMES = {
    "sport":      dict(top=(18, 6, 8),   bot=(4, 4, 10),  g1=(220, 40, 40),  g2=(255, 120, 30), acc=(255, 196, 40),  bpm=100, key=0,  tags="#motivation #sport #discipline #mindset"),
    "ecole":      dict(top=(6, 12, 30),  bot=(3, 4, 12),  g1=(40, 90, 230),  g2=(90, 60, 220),  acc=(110, 220, 255), bpm=88,  key=3,  tags="#ecole #college #lycee #motivation"),
    "notes":      dict(top=(8, 18, 14),  bot=(3, 6, 6),   g1=(30, 180, 110), g2=(20, 120, 160), acc=(120, 255, 170), bpm=90,  key=5,  tags="#notes #bulletin #ecole #motivation"),
    "permis":     dict(top=(20, 12, 4),  bot=(6, 4, 4),   g1=(255, 140, 20), g2=(220, 60, 60),  acc=(255, 210, 60),  bpm=94,  key=-2, tags="#permis #code #permisdeconduire #motivation"),
    "transfo":    dict(top=(20, 6, 18),  bot=(5, 3, 8),   g1=(200, 40, 160), g2=(255, 90, 60),  acc=(255, 120, 200), bpm=98,  key=2,  tags="#transformation #perteDePoids #salle #motivation"),
    "muscu":      dict(top=(16, 16, 18), bot=(4, 4, 5),   g1=(200, 30, 30),  g2=(140, 140, 160), acc=(255, 70, 70),   bpm=102, key=-3, tags="#muscu #musculation #gym #fitness"),
    "discipline": dict(top=(10, 10, 14), bot=(3, 3, 5),   g1=(180, 150, 90), g2=(90, 80, 70),   acc=(240, 200, 120), bpm=86,  key=-5, tags="#discipline #habitudes #mindset #motivation"),
    "bac":        dict(top=(6, 10, 26),  bot=(3, 3, 10),  g1=(60, 110, 255), g2=(30, 200, 200), acc=(255, 230, 90),  bpm=92,  key=4,  tags="#bac #brevet #revisions #examens"),
    "confiance":  dict(top=(22, 10, 6),  bot=(6, 4, 4),   g1=(255, 110, 60), g2=(255, 60, 120), acc=(255, 200, 150), bpm=90,  key=1,  tags="#confianceensoi #mindset #motivation #ado"),
    "argent":     dict(top=(10, 14, 8),  bot=(3, 4, 3),   g1=(60, 170, 70),  g2=(200, 170, 50), acc=(250, 215, 90),  bpm=96,  key=-1, tags="#argent #ambition #business #entrepreneur"),
    "phone":      dict(top=(12, 6, 24),  bot=(3, 3, 8),   g1=(130, 50, 255), g2=(0, 190, 255),  acc=(80, 230, 255),  bpm=95,  key=6,  tags="#telephone #reseauxsociaux #tempsdecran #mindset"),
    "matin":      dict(top=(26, 14, 8),  bot=(6, 6, 14),  g1=(255, 160, 60), g2=(255, 90, 120), acc=(255, 220, 130), bpm=84,  key=7,  tags="#routinedumatin #sommeil #habitudes #motivation"),
    "echec":      dict(top=(12, 10, 16), bot=(3, 3, 5),   g1=(120, 60, 200), g2=(200, 50, 80),  acc=(255, 140, 90),  bpm=82,  key=-4, tags="#echec #rebondir #mindset #motivation"),
    "famille":    dict(top=(20, 12, 8),  bot=(5, 4, 4),   g1=(230, 150, 70), g2=(170, 70, 60),  acc=(255, 205, 140), bpm=80,  key=-7, tags="#famille #parents #fierte #motivation"),
    "mental":     dict(top=(6, 10, 14),  bot=(2, 3, 4),   g1=(40, 140, 200), g2=(70, 70, 110),  acc=(140, 225, 255), bpm=88,  key=-6, tags="#mental #mindset #forcementale #motivation"),
}

CTA = "Envoie ça à quelqu'un qui doit le voir"

# ---------------------------------------------------------------- lecture des scripts
def load_videos(path):
    vids, theme, title, counters = [], None, None, {}
    with open(path, encoding="utf-8") as f:
        for raw in f:
            line = raw.strip()
            if line.startswith("## "):
                theme, title = [s.strip() for s in line[3:].split("|", 1)]
                continue
            if not line or line.startswith("#"):
                continue
            counters[theme] = counters.get(theme, 0) + 1
            cards = [c.strip() for c in line.split(" / ") if c.strip()]
            vids.append(dict(theme=theme, title=title, n=counters[theme], cards=cards))
    for i, v in enumerate(vids, 1):
        v["id"] = i
    return vids


def french_typo(s):
    s = s.replace("« ", "«" + NBSP).replace(" »", NBSP + "»")
    return re.sub(r" ([?!:;])", NBSP + r"\1", s)


def tokens(card):
    """-> liste de (mot, surligné)."""
    out, hl = [], False
    for w in french_typo(card).split(" "):
        if not w:
            continue
        start = w.startswith("*")
        if start:
            hl = True
        end = w.endswith("*") or w.rstrip(".,!?»" + NBSP).endswith("*")
        clean = w.replace("*", "")
        out.append((clean, hl))
        if end:
            hl = False
    return out


def slug(s, n=40):
    s = unicodedata.normalize("NFKD", s.replace("*", "")).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s[:n].rstrip("-")


# ---------------------------------------------------------------- texte
_font_cache = {}
def font(path, size):
    k = (path, size)
    if k not in _font_cache:
        _font_cache[k] = ImageFont.truetype(path, size)
    return _font_cache[k]


def word_sprite(text, f, color, glow=None):
    """Mot blanc/couleur avec ombre douce (et halo pour les mots surlignés)."""
    l, t, r, b = f.getbbox(text)
    pad = 28
    w, h = r - l + pad * 2, b - t + pad * 2
    base = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    # ombre
    sh = Image.new("L", (w, h), 0)
    ImageDraw.Draw(sh).text((pad - l + 4, pad - t + 7), text, font=f, fill=200)
    sh = sh.filter(ImageFilter.GaussianBlur(9))
    base.paste((0, 0, 0, 255), (0, 0), sh)
    if glow:
        gl = Image.new("L", (w, h), 0)
        ImageDraw.Draw(gl).text((pad - l, pad - t), text, font=f, fill=120)
        gl = gl.filter(ImageFilter.GaussianBlur(14))
        base.paste(glow + (255,), (0, 0), gl)
    d = ImageDraw.Draw(base)
    d.text((pad - l, pad - t), text, font=f, fill=color + (255,))
    return base, pad, -t + pad  # sprite, marge x, décalage de ligne de base


def layout_card(card, is_hook, is_last, acc):
    toks = tokens(card)
    size = 124 if is_hook else (128 if is_last else 104)
    maxw = 930
    while True:
        f = font(F_BLACK, size)
        space = f.getlength(" ")
        lines, cur, curw = [], [], 0
        for w, hl in toks:
            ww = f.getlength(w)
            if cur and curw + space + ww > maxw:
                lines.append((cur, curw)); cur, curw = [], 0
            cur.append((w, hl, ww)); curw += (space if len(cur) > 1 else 0) + ww
        if cur:
            lines.append((cur, curw))
        widest = max(lw for _, lw in lines)
        if (len(lines) <= 5 and widest <= maxw) or size <= 60:
            break
        size -= 6
    lh = int(size * 1.2)
    total_h = lh * len(lines)
    cy = 900
    y0 = cy - total_h // 2
    words = []
    for li, (ws, lw) in enumerate(lines):
        x = (W - lw) / 2
        y = y0 + li * lh
        for w, hl, ww in ws:
            color = acc if hl else (255, 255, 255)
            spr, padx, pady = word_sprite(w, f, color, glow=acc if hl else None)
            words.append(dict(spr=spr, x=x - padx, y=y - pady + int(size * 0.0), hl=hl, w=ww))
            x += ww + space
    return dict(words=words, size=size)


def pill_sprite(text, acc):
    f = font(F_XBOLD, 34)
    text = " ".join(text)  # espacement des lettres façon « tracking »
    tw = f.getlength(text)
    l, t, r, b = f.getbbox(text)
    w, h = int(tw + 110), 74
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=h // 2, fill=(255, 255, 255, 26), outline=acc + (150,), width=2)
    d.ellipse((30, h // 2 - 8, 46, h // 2 + 8), fill=acc + (255,))
    d.text((64, (h - (b - t)) / 2 - t), text, font=f, fill=(255, 255, 255, 235))
    return im


def cta_sprite(acc):
    f = font(F_SEMI, 40)
    l, t, r, b = f.getbbox(CTA)
    w, h = r - l + 120, 92
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=26, fill=(0, 0, 0, 120), outline=(255, 255, 255, 60), width=2)
    # petite flèche d'envoi dessinée
    cx, cy = 52, h // 2
    d.polygon([(cx - 16, cy - 14), (cx + 18, cy), (cx - 16, cy + 14), (cx - 8, cy)], fill=acc + (255,))
    d.text((84 - l, (h - (b - t)) / 2 - t), CTA, font=f, fill=(255, 255, 255, 240))
    return im


# ---------------------------------------------------------------- fond animé
def make_blob(r):
    s = r * 2
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    d2 = ((xx - r) ** 2 + (yy - r) ** 2) / (r * r)
    return (np.exp(-d2 * 3.0) * np.clip(1 - d2, 0, 1) ** 2).astype(np.float32)


class Background:
    def __init__(self, th, rng):
        top, bot = np.array(th["top"], np.float32), np.array(th["bot"], np.float32)
        t = np.linspace(0, 1, LH, dtype=np.float32)[:, None, None]
        self.base = top * (1 - t) + bot * t
        self.base = np.repeat(self.base, LW, axis=1)
        yy, xx = np.mgrid[0:LH, 0:LW].astype(np.float32)
        v = ((xx - LW / 2) / (LW * 0.75)) ** 2 + ((yy - LH / 2) / (LH * 0.7)) ** 2
        self.vig = np.clip(1.0 - v * 0.55, 0.35, 1.0)[..., None].astype(np.float32)
        self.blobs = [
            (make_blob(200), np.array(th["g1"], np.float32) * 0.42, rng.uniform(0, 6.28), rng.uniform(0.18, 0.28)),
            (make_blob(170), np.array(th["g2"], np.float32) * 0.34, rng.uniform(0, 6.28), rng.uniform(0.14, 0.24)),
            (make_blob(130), np.array(th["acc"], np.float32) * 0.16, rng.uniform(0, 6.28), rng.uniform(0.25, 0.35)),
        ]
        self.parts = [(rng.uniform(0, LW), rng.uniform(0, LH), rng.uniform(4, 14), rng.uniform(0.25, 0.9), rng.uniform(0, 6.28))
                      for _ in range(38)]
        self.dot = make_blob(3) * 255

    def frame(self, t, pulse):
        img = self.base.copy()
        for i, (b, col, ph, sp) in enumerate(self.blobs):
            r = b.shape[0] // 2
            cx = LW / 2 + math.sin(t * sp + ph) * LW * 0.38
            cy = LH * (0.32 + 0.36 * i / 2) + math.cos(t * sp * 0.8 + ph) * LH * 0.18
            x0, y0 = int(cx - r), int(cy - r)
            xs, ys = max(0, x0), max(0, y0)
            xe, ye = min(LW, x0 + 2 * r), min(LH, y0 + 2 * r)
            if xe > xs and ye > ys:
                img[ys:ye, xs:xe] += b[ys - y0:ye - y0, xs - x0:xe - x0, None] * col * (1 + 0.25 * pulse)
        # particules (poussière lumineuse qui monte)
        for (px, py, vy, a, ph) in self.parts:
            y = (py - t * vy) % LH
            x = (px + math.sin(t * 0.7 + ph) * 6) % LW
            xi, yi = int(x) - 3, int(y) - 3
            if 0 <= xi < LW - 6 and 0 <= yi < LH - 6:
                img[yi:yi + 6, xi:xi + 6] += (self.dot[:, :, None] * a * (0.6 + 0.4 * math.sin(t * 2 + ph)))
        img *= self.vig
        np.clip(img, 0, 255, out=img)
        return Image.fromarray(img.astype(np.uint8), "RGB").resize((W, H), Image.BILINEAR)


# ---------------------------------------------------------------- timeline
WORD_DT = 0.19
POP = 0.22
OUT = 0.28

def build_timeline(cards):
    t, tl = 0.35, []
    for i, c in enumerate(cards):
        n = len(c["words"])
        appear = n * WORD_DT
        last = i == len(cards) - 1
        hold = (1.9 if last else 1.05) + 0.11 * n
        tl.append(dict(start=t, end=t + appear + hold + OUT))
        t += appear + hold + OUT + 0.08
    total = t + 1.6  # durée totale (avec CTA final)
    tl[-1]["end"] = total + 10  # la punchline reste jusqu'à la fin
    return tl, total


def ease_out_back(x):
    c1, c3 = 1.70158, 2.70158
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def render_frames(v, cards, tl, dur, th, rng, pipe):
    acc = th["acc"]
    bg = Background(th, rng)
    pill = pill_sprite(v["title"], acc)
    cta = cta_sprite(acc)
    cta_t = tl[-1]["start"] + len(cards[-1]["words"]) * WORD_DT + 0.5
    nframes = int(round(dur * FPS))
    for fi in range(nframes):
        t = fi / FPS
        # pulsation à chaque changement d'écran
        pulse = 0.0
        for seg in tl:
            dtc = t - seg["start"]
            if 0 <= dtc < 0.6:
                pulse = max(pulse, 1 - dtc / 0.6)
        frame = bg.frame(t, pulse)
        d = ImageDraw.Draw(frame)
        # barre de progression
        d.rectangle((0, 0, W, 9), fill=(45, 45, 50))
        d.rectangle((0, 0, int(W * min(1, t / dur)), 9), fill=acc)
        # étiquette du thème
        pa = min(1.0, t / 0.5)
        if pa > 0:
            p = pill if pa >= 1 else _fade(pill, pa)
            frame.paste(p, ((W - pill.width) // 2, 230), p)
        # texte
        for ci, (card, seg) in enumerate(zip(cards, tl)):
            if not (seg["start"] <= t < seg["end"]):
                continue
            tout = seg["end"] - OUT
            card_a, dy_card = 1.0, 0.0
            if t > tout:
                k = (t - tout) / OUT
                card_a = 1 - k
                dy_card = -60 * k * k
            zoom = 1.0
            if ci == len(cards) - 1:
                zoom = 1.0 + 0.025 * (t - seg["start"])
            for wi, w in enumerate(card["words"]):
                wt = t - (seg["start"] + wi * WORD_DT)
                if wt < 0:
                    break
                k = min(1.0, wt / POP)
                s = 0.55 + 0.45 * ease_out_back(k) if k < 1 else 1.0
                a = min(1.0, k * 1.6) * card_a
                spr = w["spr"]
                s_tot = s * zoom
                if abs(s_tot - 1) > 0.004:
                    sw, sh = max(1, int(spr.width * s_tot)), max(1, int(spr.height * s_tot))
                    spr2 = spr.resize((sw, sh), Image.BILINEAR)
                else:
                    spr2 = spr
                if a < 0.995:
                    spr2 = _fade(spr2, a)
                cx = w["x"] + spr.width / 2
                cy = w["y"] + spr.height / 2 + (1 - k) * 26 + dy_card
                if zoom != 1.0:
                    cx = W / 2 + (cx - W / 2) * zoom
                    cy = 900 + (cy - 900) * zoom
                frame.paste(spr2, (int(cx - spr2.width / 2), int(cy - spr2.height / 2)), spr2)
        # appel à l'action
        if t >= cta_t:
            k = min(1.0, (t - cta_t) / 0.4)
            c = _fade(cta, k) if k < 1 else cta
            frame.paste(c, ((W - cta.width) // 2, int(1430 + (1 - k) * 30)), c)
        pipe.write(frame.tobytes())


def _fade(im, a):
    im = im.copy()
    alpha = im.getchannel("A").point(lambda p: int(p * a))
    im.putalpha(alpha)
    return im


# ---------------------------------------------------------------- musique
def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lowpass(x, cutoff):
    # filtre passe-bas un pôle, vectorisé par blocs via lfilter maison
    a = math.exp(-2 * math.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    # boucle en numpy par blocs pour rester rapide
    b = 1 - a
    for i in range(0, len(x), 4096):
        seg = x[i:i + 4096]
        n = len(seg)
        pw = a ** np.arange(1, n + 1)
        # y[n] = a^n*acc + b*sum_{k<=n} a^(n-k) x[k]
        conv = np.convolve(seg, b * a ** np.arange(n))[:n]
        y[i:i + n] = conv + pw * acc
        acc = y[i + n - 1]
    return y


def make_music(th, tl, dur, rng, path):
    n = int(dur * SR) + SR
    t = np.arange(n) / SR
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    bpm = th["bpm"] + rng.integers(-3, 4)
    beat = 60 / bpm
    bar = beat * 4
    root = 57 + th["key"]  # La3 + décalage
    prog = [[0, 8, 3, 10], [0, 5, 8, 7], [0, 10, 8, 7], [0, 8, 5, 10]][rng.integers(0, 4)]
    drop = tl[1]["start"] if len(tl) > 1 else 2.0
    last = tl[-1]["start"]

    # nappe
    nb = int(dur / bar) + 2
    for bi in range(nb):
        s0 = int(bi * bar * SR); s1 = min(n, int((bi + 1) * bar * SR) + int(0.4 * SR))
        if s0 >= n:
            break
        tt = np.arange(s1 - s0) / SR
        env = np.minimum(1, tt / 0.6) * np.minimum(1, (s1 - s0) / SR - tt + 0.01) ** 0.5
        env = np.minimum(env, 1)
        chord_root = root + prog[bi % 4]
        tri = [0, 3, 7, 12]
        for k, iv in enumerate(tri):
            f = midi_hz(chord_root + iv)
            for side, det in ((L, 0.997), (R, 1.003)):
                sig = np.zeros_like(tt)
                for h in range(1, 6):
                    sig += np.sin(2 * np.pi * f * det * h * tt + h) / (h ** 1.4)
                side[s0:s1] += (0.035 * env * sig).astype(np.float32)
        # basse
        fb = midi_hz(chord_root - 24)
        bass = np.sin(2 * np.pi * fb * tt) + 0.3 * np.sin(4 * np.pi * fb * tt)
        benv = np.minimum(1, tt / 0.05) * np.exp(-tt * 0.4)
        gain = 0.0 if s0 / SR < drop - 0.01 else 0.16
        L[s0:s1] += (gain * benv * bass).astype(np.float32)
        R[s0:s1] += (gain * benv * bass).astype(np.float32)

    # arpège pluck
    step = beat / 2
    pat = [0, 7, 12, 15, 12, 7, 3, 7]
    for i in range(int(dur / step)):
        st = i * step
        bi = int(st / bar)
        m = root + 12 + prog[bi % 4] + pat[i % 8]
        s0 = int(st * SR); ln = int(0.5 * SR)
        if s0 + ln > n:
            break
        tt = np.arange(ln) / SR
        f = midi_hz(m)
        sig = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 9)
        g = 0.05 if st < drop else 0.07
        pan = 0.5 + 0.3 * math.sin(i * 0.9)
        L[s0:s0 + ln] += (g * (1 - pan) * 2 * sig).astype(np.float32)
        R[s0:s0 + ln] += (g * pan * 2 * sig).astype(np.float32)

    # batterie (à partir du 2e écran)
    duck = np.ones(n, np.float32)
    kl = int(0.45 * SR); kt = np.arange(kl) / SR
    freq = 45 + 85 * np.exp(-kt * 28)
    kick = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-kt * 7.5)
    hl = int(0.06 * SR)
    hat = np.diff(rng.standard_normal(hl + 1)).astype(np.float32) * np.exp(-np.arange(hl) / SR * 70)
    sl = int(0.25 * SR)
    snr = (rng.standard_normal(sl) * 0.6 + np.sin(2 * np.pi * 190 * np.arange(sl) / SR)) * np.exp(-np.arange(sl) / SR * 16)
    first = math.ceil(drop / beat)
    for b in range(first, int(dur / beat) + 1):
        bt = b * beat
        s0 = int(bt * SR)
        if s0 + kl > n or bt > dur - 1.0:
            break
        L[s0:s0 + kl] += 0.42 * kick; R[s0:s0 + kl] += 0.42 * kick
        dk = 1 - 0.55 * np.exp(-kt * 9)
        duck[s0:s0 + kl] = np.minimum(duck[s0:s0 + kl], dk)
        if b % 2 == 1:
            L[s0:s0 + sl] += 0.11 * snr; R[s0:s0 + sl] += 0.11 * snr
        h0 = int((bt + beat / 2) * SR)
        if h0 + hl < n:
            L[h0:h0 + hl] += 0.05 * hat; R[h0:h0 + hl] += 0.07 * hat
    L *= duck; R *= duck

    # whoosh avant chaque écran + impact sur la punchline
    wl = int(0.45 * SR)
    noise = rng.standard_normal(wl).astype(np.float32)
    wenv = (np.linspace(0, 1, wl) ** 2.5).astype(np.float32)
    whoosh = lowpass(noise, 2500) * wenv
    for seg in tl[1:]:
        e = int(seg["start"] * SR); s0 = e - wl
        if s0 > 0:
            L[s0:e] += 0.13 * whoosh; R[s0:e] += 0.13 * whoosh
    il = int(1.6 * SR); it = np.arange(il) / SR
    boom = np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-it * 10)) / SR) * np.exp(-it * 2.2)
    s0 = int(last * SR)
    if s0 + il < n:
        L[s0:s0 + il] += 0.45 * boom; R[s0:s0 + il] += 0.45 * boom

    # fondu + normalisation
    n_out = int(dur * SR)
    L, R = L[:n_out], R[:n_out]
    fade = np.ones(n_out, np.float32)
    fl = int(1.3 * SR); fade[-fl:] = np.linspace(1, 0, fl)
    fi = int(0.3 * SR); fade[:fi] = np.linspace(0, 1, fi)
    L *= fade; R *= fade
    st = np.stack([L, R], 1)
    st = np.tanh(st * 1.2)
    st *= 0.89 / max(1e-6, np.abs(st).max())
    data = (st * 32767).astype("<i2")
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes(data.tobytes())


# ---------------------------------------------------------------- une vidéo
def render_video(args):
    v, outdir = args
    th = THEMES[v["theme"]]
    name = f"{v['id']:03d}_{slug(v['cards'][0])}"
    folder = os.path.join(outdir, v["theme"])
    os.makedirs(folder, exist_ok=True)
    out = os.path.join(folder, name + ".mp4")
    if os.path.exists(out) and os.path.getsize(out) > 10000:
        return v["id"], out, None
    rng = np.random.default_rng(v["id"] * 7919)
    prng = random.Random(v["id"])
    cards = [layout_card(c, i == 0, i == len(v["cards"]) - 1, th["acc"]) for i, c in enumerate(v["cards"])]
    tl, dur = build_timeline(cards)
    wav = out[:-4] + ".wav"
    make_music(th, tl, dur, rng, wav)
    tmp = out[:-4] + ".part.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-i", wav,
           "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-pix_fmt", "yuv420p",
           "-profile:v", "high", "-threads", "2",
           "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", tmp]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    render_frames(v, cards, tl, dur, th, prng, p.stdin)
    p.stdin.close()
    rc = p.wait()
    os.remove(wav)
    if rc != 0:
        return v["id"], out, f"ffmpeg a échoué ({rc})"
    os.replace(tmp, out)
    return v["id"], out, None


def caption(v):
    hook = v["cards"][0].replace("*", "")
    th = THEMES[v["theme"]]
    return f"{hook} 🔥 Envoie ça à quelqu'un qui en a besoin. {th['tags']} #fyp #pourtoi"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--scripts", default=os.path.join(ROOT, "scripts", "videos.txt"))
    ap.add_argument("--out", default=os.path.join(ROOT, "output"))
    ap.add_argument("--only", help="thème(s) séparés par des virgules")
    ap.add_argument("--ids", help="ids séparés par des virgules")
    ap.add_argument("--limit", type=int, help="nombre max par thème")
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 2)
    a = ap.parse_args()

    vids = load_videos(a.scripts)
    if a.only:
        keep = set(a.only.split(","))
        vids = [v for v in vids if v["theme"] in keep]
    if a.ids:
        keep = {int(x) for x in a.ids.split(",")}
        vids = [v for v in vids if v["id"] in keep]
    if a.limit:
        vids = [v for v in vids if v["n"] <= a.limit]
    os.makedirs(a.out, exist_ok=True)

    # légendes pour la publication
    allv = load_videos(a.scripts)
    with open(os.path.join(a.out, "legendes.csv"), "w", newline="", encoding="utf-8") as f:
        wr = csv.writer(f)
        wr.writerow(["id", "theme", "fichier", "legende"])
        for v in allv:
            wr.writerow([v["id"], v["theme"], f"{v['theme']}/{v['id']:03d}_{slug(v['cards'][0])}.mp4", caption(v)])

    print(f"{len(vids)} vidéo(s) à rendre avec {a.jobs} processus", flush=True)
    done = 0
    with Pool(a.jobs) as pool:
        for vid, out, err in pool.imap_unordered(render_video, [(v, a.out) for v in vids]):
            done += 1
            print(f"[{done}/{len(vids)}] #{vid} {'ERREUR ' + err if err else os.path.relpath(out, ROOT)}", flush=True)


if __name__ == "__main__":
    main()
