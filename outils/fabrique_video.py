#!/usr/bin/env python3
"""Fabrique une vidéo verticale animée (1080x1920, 30 i/s) à partir d'un script JSON.

Usage : python3 outils/fabrique_video.py scripts/001.json [scripts/002.json ...]
Besoin : ffmpeg, Pillow, numpy, piper-tts, une voix Piper française (variable VOIX_PIPER)
et la police Noto Color Emoji pour les images.

Chaque scène du script peut avoir :
  "ecran"    : lignes affichées au tableau ({b} bleu, {o} orange, {v} vert, {r} rouge, {/} blanc)
  "voix"     : texte lu par la voix off
  "image"    : un ou plusieurs emojis affichés en grand au-dessus du tableau
  "chapitre" : nom du chapitre YouTube qui commence à cette scène
"""
import json, math, os, random, re, subprocess, sys, tempfile, textwrap, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
SR = 22050
COULEURS = {"b": (90, 175, 255), "o": (255, 165, 70), "v": (60, 220, 130),
            "r": (255, 90, 90), "/": (245, 245, 250)}
JAUNE = (255, 214, 10)
POLICE = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
POLICE_GRAS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
POLICE_EMOJI = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
VOIX = os.environ.get("VOIX_PIPER", "fr_FR-siwis-medium.onnx")
LOCUTEUR = os.environ.get("VOIX_LOCUTEUR")  # pour les voix à plusieurs locuteurs
PAUSE = 0.30
MUSIQUE = float(os.environ.get("VOLUME_MUSIQUE", "0.05"))

_polices = {}
def police(taille, gras=True):
    cle = (taille, gras)
    if cle not in _polices:
        _polices[cle] = ImageFont.truetype(POLICE_GRAS if gras else POLICE, taille)
    return _polices[cle]


def ease_back(x):
    x = min(max(x, 0.0), 1.0)
    c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def ease_out(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 3


# ---------------------------------------------------------------- dessins fixes
def degrade(haut, bas, h):
    a = np.linspace(0, 1, h)[:, None]
    col = (np.array(haut)[None, :] * (1 - a) + np.array(bas)[None, :] * a).astype(np.uint8)
    return np.repeat(col[:, None, :], W, axis=1)


def fond_anime():
    """Grand dégradé (plus haut que l'écran) qu'on fait glisser lentement."""
    return Image.fromarray(degrade((18, 20, 48), (52, 18, 70), H + 400))


def sprites_symboles():
    rnd = random.Random(7)
    syms = list("+−×÷=√π%²<>∑Δ0123456789")
    out = []
    for _ in range(22):
        s = rnd.choice(syms)
        t = rnd.randint(50, 120)
        img = Image.new("RGBA", (t * 2, t * 2), (0, 0, 0, 0))
        ImageDraw.Draw(img).text((t // 2, t // 4), s, font=police(t), fill=(255, 255, 255, rnd.randint(18, 40)))
        img = img.crop(img.getbbox() or (0, 0, 1, 1))
        out.append({"img": img, "x": rnd.uniform(0, W), "y": rnd.uniform(0, H),
                    "v": rnd.uniform(25, 70), "a": rnd.uniform(0, 6.28)})
    return out


def entete(video):
    img = Image.new("RGBA", (W, 300), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pastille = f"N° {video['numero']} / 500   ·   {video['niveau'].replace('Niveau : ', '')}"
    f = police(34)
    lw = d.textlength(pastille, font=f)
    d.rounded_rectangle((60, 40, 60 + lw + 44, 96), radius=28, fill=(255, 165, 70, 255))
    d.text((82, 49), pastille, font=f, fill=(25, 20, 40))
    lignes = textwrap.wrap(video["titre"], 24)[:3]
    tf = 58 if len(lignes) <= 2 else 48
    for i, l in enumerate(lignes):
        d.text((60, 120 + i * (tf + 12)), l, font=police(tf), fill=(255, 255, 255),
               stroke_width=3, stroke_fill=(20, 10, 40))
    return img


def ligne_couleur(texte, taille=70, largeur_max=930):
    segs, coul = [], COULEURS["/"]
    for m in re.split(r"(\{[bovr/]\})", texte):
        mm = re.fullmatch(r"\{([bovr/])\}", m)
        if mm:
            coul = COULEURS[mm.group(1)]
        elif m:
            segs.append((coul, m))
    tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    while True:
        f = police(taille)
        larg = sum(tmp.textlength(t, font=f) for _, t in segs)
        if larg <= largeur_max or taille <= 32:
            break
        taille -= 3
    img = Image.new("RGBA", (int(larg) + 20, int(taille * 1.35) + 10), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x = 10
    for c, t in segs:
        d.text((x, 5), t, font=f, fill=c, stroke_width=2, stroke_fill=(10, 10, 25))
        x += d.textlength(t, font=f)
    return img


def tableau(n_lignes):
    h = 760
    img = Image.new("RGBA", (W - 60, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((8, 14, W - 60 - 8, h - 2), radius=44, fill=(0, 0, 0, 90))
    d.rounded_rectangle((0, 0, W - 60 - 16, h - 16), radius=44, fill=(28, 32, 58, 235),
                        outline=(120, 110, 200, 255), width=4)
    return img


_emojis = {}
def emoji(e, hauteur=250):
    if (e, hauteur) not in _emojis:
        f = ImageFont.truetype(POLICE_EMOJI, 109)
        im = Image.new("RGBA", (300, 200), (0, 0, 0, 0))
        ImageDraw.Draw(im).text((20, 20), e, font=f, embedded_color=True)
        im = im.crop(im.getbbox())
        r = hauteur / im.height
        _emojis[(e, hauteur)] = im.resize((max(1, int(im.width * r)), hauteur), Image.LANCZOS)
    return _emojis[(e, hauteur)]


def liste_emojis(s):
    """Découpe '👍🔔' ou '⚖️' en emojis (garde les sélecteurs de variante)."""
    out = []
    for ch in s:
        if out and (ch in "️⃣" or 0x1F3FB <= ord(ch) <= 0x1F3FF or ch == "‍"
                    or (out[-1].endswith("‍"))):
            out[-1] += ch
        elif ch.strip():
            out.append(ch)
    return out


# ---------------------------------------------------------------- texte et voix
def phrases(texte):
    return [p for p in re.split(r"(?<=[.!?])\s+", texte.strip()) if p]


def morceaux(mots, largeur=24):
    """Groupes de mots qui tiennent sur 2 lignes de sous-titres."""
    out, cur = [], []
    for i, m in enumerate(mots):
        essai = " ".join(mots[j] for j in cur + [i])
        if cur and len(textwrap.wrap(essai, largeur)) > 2:
            out.append(cur); cur = [i]
        else:
            cur.append(i)
    if cur:
        out.append(cur)
    return out


def lis_wav(chemin):
    with wave.open(chemin) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def voix_off(texte, chemin):
    cmd = [sys.executable, "-m", "piper", "-m", VOIX, "-f", chemin]
    if LOCUTEUR:
        cmd += ["-s", LOCUTEUR]
    subprocess.run(cmd, input=texte.encode(), check=True, capture_output=True)
    return lis_wav(chemin)


# ---------------------------------------------------------------- sons créés ici (libres de droits)
def son_whoosh():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    bruit = np.random.default_rng(1).standard_normal(n)
    k = np.ones(40) / 40
    bruit = np.convolve(bruit, k, mode="same")
    env = np.sin(np.pi * t / t[-1]) ** 2
    return 0.18 * bruit * env


def son_pop():
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    f = 900 - 3000 * t
    return 0.12 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45)


def son_ding():
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * 1318.5 * t) + 0.5 * np.sin(2 * np.pi * 1975.5 * t)
    return 0.12 * s * np.exp(-t * 6)


def musique(duree):
    """Petite boucle douce (accords La m – Fa – Do – Sol) générée ici."""
    n = int(duree * SR)
    t = np.arange(n) / SR
    accords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (196.0, 261.63, 329.63), (196.0, 246.94, 293.66)]
    out = np.zeros(n, dtype=np.float32)
    d = 2.4
    for i in range(int(duree / d) + 1):
        a = accords[i % 4]
        s0, s1 = int(i * d * SR), min(n, int((i + 1) * d * SR) + int(0.4 * SR))
        if s0 >= n:
            break
        tt = np.arange(s1 - s0) / SR
        env = np.minimum(1, tt / 0.3) * np.exp(-tt * 0.6)
        for f in a:
            out[s0:s1] += (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * env / 3
        # petite note d'arpège
        for j, f in enumerate(a + (a[0] * 2,)):
            p0 = s0 + int(j * d / 4 * SR)
            p1 = min(n, p0 + int(0.5 * SR))
            if p0 < n:
                tp = np.arange(p1 - p0) / SR
                out[p0:p1] += 0.35 * np.sin(2 * np.pi * f * 2 * tp) * np.exp(-tp * 7)
    fondu = np.minimum(1, np.minimum(t / 1.5, (duree - t) / 2.0))
    return out * fondu


def place(piste, son, debut):
    i = int(debut * SR)
    j = min(len(piste), i + len(son))
    if i < len(piste):
        piste[i:j] += son[: j - i]


# ---------------------------------------------------------------- fabrication
def fabrique(chemin_script, dossier_sortie="videos"):
    video = json.load(open(chemin_script, encoding="utf-8"))
    os.makedirs(dossier_sortie, exist_ok=True)
    nom = f"{video['numero']:03d}"
    tmp = tempfile.mkdtemp(prefix=f"video{nom}_")

    # 1. voix off, phrase par phrase, et chronologie
    voix, t = [], 0.0
    scenes = []
    k = 0
    for s_i, sc in enumerate(video["scenes"]):
        debut_scene = t
        ph = []
        for p in phrases(sc["voix"]):
            k += 1
            a = voix_off(p, f"{tmp}/{k:03d}.wav")
            d = len(a) / SR
            mots = p.split()
            poids = np.array([len(m) + 2 for m in mots], dtype=float)
            fins = np.cumsum(poids) / poids.sum() * d
            debuts = np.concatenate([[0], fins[:-1]])
            ph.append({"texte": p, "debut": t, "duree": d, "mots": mots,
                       "md": [t + x for x in debuts], "morceaux": morceaux(mots)})
            voix.append(a)
            voix.append(np.zeros(int(PAUSE * SR), dtype=np.float32))
            t += d + PAUSE
        scenes.append({"sc": sc, "debut": debut_scene, "fin": t, "phrases": ph})
    total = t + 0.6
    piste_voix = np.concatenate(voix + [np.zeros(int(0.6 * SR), dtype=np.float32)])

    # 2. éléments graphiques préparés
    fond = fond_anime()
    symboles = sprites_symboles()
    tete = entete(video)
    for s in scenes:
        sc = s["sc"]
        s["tab"] = tableau(len(sc["ecran"]))
        s["lignes"] = [ligne_couleur(l, 76 if len(sc["ecran"]) <= 3 else 64) for l in sc["ecran"]]
        s["emojis"] = [emoji(e, 230 if len(liste_emojis(sc.get("image", ""))) == 1 else 190)
                       for e in liste_emojis(sc.get("image", ""))]
        # les lignes apparaissent une par une pendant la première moitié de la scène
        L = len(s["lignes"])
        pas_t = min(1.6, 0.5 * (s["fin"] - s["debut"]) / max(L, 1))
        s["apparitions"] = [s["debut"] + 0.3 + li * pas_t for li in range(L)]
        s["rouge"] = ["{r}" in l for l in sc["ecran"]]
        s["cta"] = ["Abonne" in l for l in sc["ecran"]]

    # 3. bruitages + musique
    sfx = np.zeros(len(piste_voix), dtype=np.float32)
    wh, po, di = son_whoosh(), son_pop(), son_ding()
    for i, s in enumerate(scenes):
        if i:
            place(sfx, wh, max(0, s["debut"] - 0.15))
        for a in s["apparitions"]:
            place(sfx, po, a)
        if s["sc"].get("chapitre") == "Correction" or s["sc"]["ecran"][0].startswith("Correction"):
            place(sfx, di, s["debut"] + 0.1)
    mus = musique(len(piste_voix) / SR)
    mus = np.pad(mus, (0, max(0, len(piste_voix) - len(mus))))[:len(piste_voix)]
    mix = piste_voix + sfx + MUSIQUE * mus
    mix = mix / max(1.0, np.abs(mix).max() / 0.95)
    wav = f"{tmp}/mix.wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((mix * 32767).astype(np.int16).tobytes())

    # 4. images, envoyées directement à ffmpeg
    sortie = f"{dossier_sortie}/{nom}.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", wav,
                           "-vf", "format=yuv420p,setsar=1", "-c:v", "libx264", "-preset", "medium",
                           "-crf", "21", "-c:a", "aac", "-b:a", "160k", "-ar", "44100",
                           "-shortest", "-movflags", "+faststart", sortie], stdin=subprocess.PIPE)
    cache_st = {}
    nb = int(total * FPS)
    si = 0
    for fi in range(nb):
        t = fi / FPS
        while si + 1 < len(scenes) and t >= scenes[si + 1]["debut"]:
            si += 1
        s = scenes[si]
        ts = t - s["debut"]

        # fond qui glisse + symboles qui montent
        dec = int(200 + 200 * math.sin(t / 6))
        img = fond.crop((0, dec, W, dec + H))
        for sp in symboles:
            y = (sp["y"] - sp["v"] * t) % (H + 200) - 100
            x = sp["x"] + 30 * math.sin(t * 0.7 + sp["a"])
            img.paste(sp["img"], (int(x), int(y)), sp["img"])

        # barre de progression
        d = ImageDraw.Draw(img)
        d.rectangle((0, 0, W, 12), fill=(40, 40, 70))
        d.rectangle((0, 0, int(W * t / total), 12), fill=(255, 165, 70))
        img.paste(tete, (0, 10), tete)

        # images (emojis) : apparition qui rebondit puis flottement
        if s["emojis"]:
            e_sc = 0.2 + 0.8 * ease_back(ts / 0.45)
            larg = sum(e.width for e in s["emojis"]) + 30 * (len(s["emojis"]) - 1)
            x = (W - larg * e_sc) / 2
            for j, e in enumerate(s["emojis"]):
                ee = e.resize((max(1, int(e.width * e_sc)), max(1, int(e.height * e_sc))), Image.BILINEAR) if abs(e_sc - 1) > 0.01 else e
                y = 560 - ee.height / 2 + 14 * math.sin(t * 2.4 + j)
                rot = 6 * math.sin(t * 1.7 + j)
                ee = ee.rotate(rot, resample=Image.BICUBIC, expand=True)
                img.paste(ee, (int(x), int(y)), ee)
                x += (e.width + 30) * e_sc

        # tableau qui glisse depuis la droite
        tab = s["tab"]
        p = ease_out(ts / 0.35) if si else 1.0
        tx = int(30 + (1 - p) * 500)
        img.paste(tab, (tx, 730), tab)
        # lignes qui apparaissent une par une
        L = len(s["lignes"])
        pas = min(150, 660 // max(L, 1))
        y0 = 730 + (744 - pas * L) / 2
        for li, lg in enumerate(s["lignes"]):
            a = t - s["apparitions"][li]
            if a < 0:
                continue
            sc_l = 0.6 + 0.4 * ease_back(a / 0.35)
            if s["cta"][li]:
                sc_l *= 1 + 0.06 * math.sin(t * 7)
            lw, lh = max(1, int(lg.width * sc_l)), max(1, int(lg.height * sc_l))
            im_l = lg.resize((lw, lh), Image.BILINEAR) if abs(sc_l - 1) > 0.01 else lg
            dx = 14 * math.sin(a * 45) * math.exp(-a * 6) if s["rouge"][li] else 0
            cx = tx + (W - 60 - 16) / 2
            cy = y0 + li * pas + pas / 2
            img.paste(im_l, (int(cx - lw / 2 + dx), int(cy - lh / 2)), im_l)

        # sous-titres mot par mot
        ph_cour = None
        for ph in s["phrases"]:
            if ph["debut"] <= t < ph["debut"] + ph["duree"] + PAUSE:
                ph_cour = ph
        if ph_cour:
            mi = max(0, sum(1 for x in ph_cour["md"] if x <= t) - 1)
            ch = next(c for c in ph_cour["morceaux"] if mi <= c[-1])
            cle = (id(ph_cour), ch[0], mi)
            if cle not in cache_st:
                cache_st.clear()
                cache_st[cle] = sous_titre([ph_cour["mots"][i] for i in ch], mi - ch[0])
            st = cache_st[cle]
            img.paste(st, ((W - st.width) // 2, 1530), st)

        ff.stdin.write(img.tobytes())
    ff.stdin.close()
    ff.wait()

    ecris_publication(video, scenes, dossier_sortie, nom)
    mots = sum(len(s["sc"]["voix"].split()) for s in scenes)
    print(f"{sortie} : {total:.0f} s, {mots} mots", flush=True)


def sous_titre(mots, actif):
    f = police(62)
    lignes = textwrap.wrap(" ".join(mots), 24)
    img = Image.new("RGBA", (W, 190), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    idx = 0
    for li, ligne in enumerate(lignes):
        lm = ligne.split()
        larg = d.textlength(ligne, font=f)
        x = (W - larg) / 2
        for m in lm:
            coul = JAUNE if idx == actif else (255, 255, 255)
            d.text((x, li * 82), m, font=f, fill=coul, stroke_width=7, stroke_fill=(0, 0, 0))
            x += d.textlength(m + " ", font=f)
            idx += 1
    return img.crop(img.getbbox() or (0, 0, 1, 1))


def ecris_publication(video, scenes, dossier, nom):
    pub = video["publication"]
    desc = pub["description"]
    ch = [(s["debut"], s["sc"]["chapitre"]) for s in scenes if s["sc"].get("chapitre")]
    if ch:
        desc += "\n\n" + "\n".join(f"{int(t)//60:02d}:{int(t)%60:02d} {c}" for t, c in ch)
    with open(f"{dossier}/{nom}-publication.txt", "w", encoding="utf-8") as f:
        f.write("TITRES :\n- " + "\n- ".join(pub["titres"]) + "\n\n")
        f.write(f"DESCRIPTION YOUTUBE :\n{desc}\n\n")
        f.write(f"LÉGENDE TIKTOK :\n{pub['tiktok']}\n\n")
        f.write(f"HASHTAGS :\n{' '.join(pub['hashtags'])}\n\n")
        f.write(f"TEXTE MINIATURE :\n{pub['miniature']}\n\n")
        f.write(f"COMMENTAIRE ÉPINGLÉ :\n{pub['commentaire']}\n\n")
        f.write("CRÉDITS (à laisser dans la description) :\n"
                "Voix de synthèse : Piper, modèle fr_FR-siwis (licence CC BY 4.0, corpus SIWIS, Université d'Édimbourg).\n"
                "Images : emojis Noto Color Emoji (Google, licence SIL Open Font License).\n"
                "Musique et bruitages : créés pour cette vidéo.\n")


if __name__ == "__main__":
    for s in sys.argv[1:]:
        fabrique(s)
