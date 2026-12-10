"""Fabrique une vidéo de révision à partir d'un script JSON (scripts/NNNN.json).

Usage : python3 production/fabrique.py scripts/0001.json [scripts/0002.json ...]
Sortie : videos/NNNN/ (video_16x9.mp4, video_9x16.mp4, miniature.png, metadonnees.txt)
"""
import json, math, random, subprocess, sys, wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

RACINE = Path(__file__).resolve().parent.parent
VOIX = RACINE / "production/voix/fr_FR-siwis-medium.onnx"
F = "/usr/share/fonts/truetype/"
POLICES = {
    "sans": F + "dejavu/DejaVuSans-Bold.ttf", "sansr": F + "dejavu/DejaVuSans.ttf",
    "serif": F + "dejavu/DejaVuSerif-Bold.ttf", "mono": F + "jetbrains-mono/JetBrainsMono-Bold.ttf",
    "free": F + "freefont/FreeSansBold.ttf", "carlito": F + "crosextra/Carlito-Bold.ttf",
}

# fond, texte, accent, police, décor
THEMES = {
    "Tableau noir à la craie": ("#1f3a2e", "#f2f2ea", "#ffd84d", "serif", "craie"),
    "Carnet dessiné à la main": ("#fbf8ef", "#23324a", "#e2553f", "carlito", "carnet"),
    "Néon futuriste": ("#0b0820", "#e9f6ff", "#ff2fd1", "sans", "neon"),
    "Papier découpé": ("#f6c770", "#2b1d0e", "#c0392b", "free", "papier"),
    "Style manga": ("#ffffff", "#111111", "#e0115f", "sans", "manga"),
    "Infographie minimaliste": ("#f4f6f8", "#1b2430", "#1f7ae0", "sans", "aucun"),
    "Pixel art rétro": ("#22223b", "#f2e9e4", "#7bd389", "mono", "pixel"),
    "Aquarelle douce": ("#fdf6f0", "#3b3054", "#6c8ebf", "serif", "aquarelle"),
    "Bureau d'étudiant vu de haut": ("#c49a6c", "#1d1d1d", "#2e86de", "carlito", "bureau"),
    "Blueprint technique": ("#0f4c81", "#eaf4ff", "#ffe066", "mono", "blueprint"),
}


def police(nom, taille):
    return ImageFont.truetype(POLICES[nom], taille)


def decor(img, style, accent, graine):
    rnd = random.Random(graine)
    d = ImageDraw.Draw(img, "RGBA")
    w, h = img.size
    if style == "craie":
        for _ in range(900):
            x, y = rnd.randrange(w), rnd.randrange(h)
            d.point((x, y), fill=(255, 255, 255, rnd.randint(10, 40)))
        d.rectangle([0, h - 40, w, h], fill=(110, 80, 50, 255))
    elif style == "carnet":
        for y in range(120, h, 54):
            d.line([(0, y), (w, y)], fill=(120, 160, 220, 90), width=2)
        d.line([(110, 0), (110, h)], fill=(226, 85, 63, 140), width=3)
    elif style == "neon":
        for x in range(0, w, 80):
            d.line([(x, 0), (x, h)], fill=(80, 60, 200, 40))
        for y in range(0, h, 80):
            d.line([(0, y), (w, y)], fill=(80, 60, 200, 40))
    elif style == "papier":
        for i in range(6):
            r = rnd.randint(120, 320)
            x, y = rnd.randrange(w), rnd.randrange(h)
            c = rnd.choice([(231, 111, 81, 110), (42, 157, 143, 110), (233, 196, 106, 140)])
            d.ellipse([x - r, y - r, x + r, y + r], fill=c)
    elif style == "manga":
        cx, cy = w // 2, h // 2
        for i in range(90):
            a = i * 2 * math.pi / 90
            d.line([(cx + math.cos(a) * w * .45, cy + math.sin(a) * h * .45),
                    (cx + math.cos(a) * w, cy + math.sin(a) * h)], fill=(0, 0, 0, 50), width=3)
    elif style == "pixel":
        s = 24
        for _ in range(160):
            x, y = rnd.randrange(0, w, s), rnd.randrange(0, h, s)
            d.rectangle([x, y, x + s, y + s], fill=(154, 140, 152, rnd.randint(30, 80)))
    elif style == "aquarelle":
        tache = Image.new("RGBA", img.size, (0, 0, 0, 0))
        td = ImageDraw.Draw(tache)
        for _ in range(7):
            r = rnd.randint(150, 380)
            x, y = rnd.randrange(w), rnd.randrange(h)
            c = rnd.choice([(108, 142, 191, 60), (230, 160, 180, 60), (150, 200, 170, 60)])
            td.ellipse([x - r, y - r, x + r, y + r], fill=c)
        img.alpha_composite(tache.filter(ImageFilter.GaussianBlur(60)))
    elif style == "bureau":
        for y in range(0, h, 7):
            d.line([(0, y), (w, y + rnd.randint(-3, 3))], fill=(90, 60, 30, rnd.randint(10, 35)))
        m = 60
        d.rectangle([m, m, w - m, h - m], fill=(255, 255, 255, 235))
    elif style == "blueprint":
        for x in range(0, w, 40):
            d.line([(x, 0), (x, h)], fill=(255, 255, 255, 45 if x % 200 else 90))
        for y in range(0, h, 40):
            d.line([(0, y), (w, y)], fill=(255, 255, 255, 45 if y % 200 else 90))


def lignes(texte, fnt, largeur, d):
    mots, out, cur = texte.split(), [], ""
    for m in mots:
        essai = (cur + " " + m).strip()
        if d.textlength(essai, font=fnt) <= largeur:
            cur = essai
        else:
            if cur:
                out.append(cur)
            cur = m
    if cur:
        out.append(cur)
    return out


def bloc(d, texte, fnt, centre_x, y, largeur, couleur, interligne=1.2, contour=None):
    ls = lignes(texte, fnt, largeur, d)
    hl = fnt.size * interligne
    for i, l in enumerate(ls):
        tw = d.textlength(l, font=fnt)
        kw = {}
        if contour:
            kw = dict(stroke_width=max(2, fnt.size // 14), stroke_fill=contour)
        d.text((centre_x - tw / 2, y + i * hl), l, font=fnt, fill=couleur, **kw)
    return len(ls) * hl


def taille_ajustee(d, texte, nom, taille, largeur, hmax):
    while taille > 28:
        fnt = police(nom, taille)
        if len(lignes(texte, fnt, largeur, d)) * taille * 1.2 <= hmax:
            return fnt
        taille -= 4
    return police(nom, taille)


def image(meta, scene, sous_titre, w, h, progres, numero_scene, compte=None):
    fond, txt, acc, pol, style = THEMES[meta["ambiance"]]
    img = Image.new("RGBA", (w, h), fond)
    decor(img, style, acc, meta["numero"] * 100 + numero_scene)
    d = ImageDraw.Draw(img, "RGBA")
    if style == "bureau":
        txt = "#1d1d1d"
    vertical = h > w
    marge = int(w * 0.08)
    lu = w - 2 * marge

    # bandeau du haut
    entete = f"{meta['matiere']} · {meta['niveau']}  |  {meta['notion']}"
    fh = police("sansr", int(min(w, h) * 0.028))
    ye = int(h * 0.045)
    d.rounded_rectangle([marge - 14, ye - 8, marge + d.textlength(entete, font=fh) + 14, ye + fh.size * 1.3],
                        radius=12, fill=fond)
    d.text((marge, ye), entete, font=fh, fill=acc)

    # zone principale
    typ = scene.get("type", "texte")
    zone_haut = int(h * (0.16 if vertical else 0.14))
    zone_bas = int(h * (0.62 if vertical else 0.70))
    hdispo = zone_bas - zone_haut
    if compte is not None:
        f = police(pol, int(min(w, h) * 0.30))
        bloc(d, str(compte), f, w / 2, zone_haut + hdispo * 0.15, lu, acc)
        f2 = police(pol, int(min(w, h) * 0.05))
        bloc(d, "Mets pause et réponds !", f2, w / 2, zone_bas - f2.size * 1.5, lu, txt)
    elif typ == "liste":
        items = scene.get("items", [])
        titre = scene.get("ecran", "")
        ft = taille_ajustee(d, titre, pol, int(min(w, h) * 0.075), lu, hdispo * 0.3)
        y = zone_haut + bloc(d, titre, ft, w / 2, zone_haut, lu, acc) + 20
        fi = taille_ajustee(d, "\n".join(items), pol, int(min(w, h) * 0.05),
                            lu - 80, (zone_bas - y) / max(1, len(items)))
        for i, it in enumerate(items):
            d.ellipse([marge, y + fi.size * .25, marge + fi.size * .5, y + fi.size * .75], fill=acc)
            hb = 0
            for j, l in enumerate(lignes(it, fi, lu - 80, d)):
                d.text((marge + fi.size, y + j * fi.size * 1.2), l, font=fi, fill=txt)
                hb += fi.size * 1.2
            y += hb + fi.size * 0.4
    else:
        texte = scene.get("ecran", "")
        taille = int(min(w, h) * (0.12 if typ in ("titre", "formule") else 0.085))
        if typ == "formule":
            nomf = "sans"
            fnt = police(nomf, taille)
            while taille > 28 and d.textlength(texte, font=fnt) > lu:
                taille -= 4
                fnt = police(nomf, taille)
        else:
            fnt = taille_ajustee(d, texte, pol, taille, lu, hdispo)
        hb = len(lignes(texte, fnt, lu, d)) * fnt.size * 1.2
        y0 = zone_haut + (hdispo - hb) / 2
        if typ == "formule":
            d.rounded_rectangle([marge - 30, y0 - 30, w - marge + 30, y0 + hb + 30],
                                radius=30, outline=acc, width=6)
        coul = acc if typ in ("titre", "piege") else txt
        if typ == "piege":
            fp = police("sans", int(min(w, h) * 0.045))
            bloc(d, "⚠ PIÈGE", fp, w / 2, y0 - fp.size * 1.8, lu, acc)
            coul = txt
        bloc(d, texte, fnt, w / 2, y0, lu, coul,
             contour=("#000000" if style == "manga" and typ == "titre" else None))

    # sous-titres
    if sous_titre:
        fs = police("sans", int(min(w, h) * (0.052 if vertical else 0.045)))
        ys = int(h * (0.70 if vertical else 0.77))
        ls = lignes(sous_titre, fs, lu, d)
        hb = len(ls) * fs.size * 1.25
        d.rounded_rectangle([marge - 20, ys - 15, w - marge + 20, ys + hb + 10],
                            radius=18, fill=(0, 0, 0, 165))
        bloc(d, sous_titre, fs, w / 2, ys, lu, "#ffffff", interligne=1.25)

    # barre de progression
    d.rectangle([0, h - 12, int(w * progres), h], fill=acc)
    return img.convert("RGB")


def tts(texte, sortie):
    subprocess.run([sys.executable, "-m", "piper", "-m", str(VOIX), "-f", str(sortie),
                    "--length-scale", "0.95", "--sentence-silence", "0.25"],
                   input=texte.encode(), check=True, capture_output=True)
    with wave.open(str(sortie)) as wv:
        return wv.getnframes() / wv.getframerate()


def morceaux(texte, n=8):
    mots = texte.split()
    out, cur = [], []
    for m in mots:
        cur.append(m)
        if len(cur) >= n or (m[-1] in ".!?;:" and len(cur) >= 4):
            out.append(" ".join(cur))
            cur = []
    if cur:
        out.append(" ".join(cur))
    return out


def silence(sortie, duree):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
                    "anullsrc=r=22050:cl=mono", "-t", str(duree), str(sortie)], check=True)


def montage(meta, plan, dossier, w, h, nom):
    tmp = dossier / f"tmp_{w}x{h}"
    tmp.mkdir(exist_ok=True)
    total = sum(p["duree"] for p in plan)
    lst, t = [], 0.0
    for i, p in enumerate(plan):
        for k, (st, du, compte) in enumerate(p["segments"]):
            f = tmp / f"{i:03d}_{k:02d}.png"
            image(meta, p["scene"], st, w, h, min(1, (t + du) / total), i, compte).save(f)
            lst.append((f, du))
            t += du
    concat = tmp / "liste.txt"
    with open(concat, "w") as fh:
        for f, du in lst:
            fh.write(f"file '{f.name}'\nduration {du:.3f}\n")
        fh.write(f"file '{lst[-1][0].name}'\n")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(concat),
                    "-i", str(dossier / "voix.wav"), "-vf", "fps=30,format=yuv420p",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-c:a", "aac", "-b:a", "160k",
                    "-shortest", "-movflags", "+faststart", str(dossier / nom)], check=True)
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()


def miniature(meta, dossier):
    fond, txt, acc, pol, style = THEMES[meta["ambiance"]]
    w, h = 1280, 720
    img = Image.new("RGBA", (w, h), fond)
    decor(img, style, acc, meta["numero"])
    d = ImageDraw.Draw(img, "RGBA")
    if style == "bureau":
        txt = "#1d1d1d"
    d.rectangle([0, 0, w, 90], fill=acc)
    r, g, b = (int(acc[i:i + 2], 16) for i in (1, 3, 5))
    clair = 0.299 * r + 0.587 * g + 0.114 * b > 150
    bloc(d, f"{meta['matiere'].upper()} · {meta['niveau'].upper()}", police("sans", 48), w / 2, 18, w - 80,
         "#111111" if clair else "#ffffff")
    f = taille_ajustee(d, meta["miniature"], pol, 150, w - 140, 480)
    hb = len(lignes(meta["miniature"], f, w - 140, d)) * f.size * 1.2
    bloc(d, meta["miniature"], f, w / 2, 110 + (560 - hb) / 2, w - 140, txt, contour=acc)
    img.convert("RGB").save(dossier / "miniature.png")


def fabriquer(chemin):
    meta = json.loads(Path(chemin).read_text(encoding="utf-8"))
    dossier = RACINE / "videos" / f"{meta['numero']:04d}"
    dossier.mkdir(parents=True, exist_ok=True)
    audio = dossier / "audio"
    audio.mkdir(exist_ok=True)
    plan, wavs = [], []
    for i, sc in enumerate(meta["scenes"]):
        if sc.get("type") == "pause":
            segs = []
            for c in (3, 2, 1):
                f = audio / f"{i:03d}_{c}.wav"
                silence(f, 1.0)
                wavs.append(f)
                segs.append(("", 1.0, c))
            plan.append({"scene": sc, "segments": segs, "duree": 3.0})
            continue
        f = audio / f"{i:03d}.wav"
        du = tts(sc["voix"], f)
        wavs.append(f)
        mx = morceaux(sc["voix"])
        poids = [len(m) for m in mx]
        segs = [(m, du * p / sum(poids), None) for m, p in zip(mx, poids)]
        plan.append({"scene": sc, "segments": segs, "duree": du})
    with open(audio / "liste.txt", "w") as fh:
        for f in wavs:
            fh.write(f"file '{f.name}'\n")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i",
                    str(audio / "liste.txt"), "-ar", "22050", "-ac", "1", str(dossier / "voix.wav")], check=True)
    for f in audio.iterdir():
        f.unlink()
    audio.rmdir()
    duree = sum(p["duree"] for p in plan)
    montage(meta, plan, dossier, 1920, 1080, "video_16x9.mp4")
    montage(meta, plan, dossier, 1080, 1920, "video_9x16.mp4")
    miniature(meta, dossier)
    (dossier / "voix.wav").unlink()
    m, s = divmod(round(duree), 60)
    texte = [f"DURÉE : {m} min {s:02d} s", "", "TITRES :", *[f"- {t}" for t in meta["titres"]], "",
             "DESCRIPTION :", meta["description"], "",
             "Voix de synthèse : Piper, voix « siwis » (corpus SIWIS, licence CC-BY 4.0).",
             "Voix et visuels créés avec l'aide d'outils d'IA.", "",
             "TAGS : " + ", ".join(meta["tags"]), "", "HASHTAGS : " + " ".join(meta["hashtags"]), "",
             "COMMENTAIRE ÉPINGLÉ : " + meta["commentaire"], "",
             "À VÉRIFIER AVANT PUBLICATION :", *[f"- {v}" for v in meta["verification"]]]
    (dossier / "metadonnees.txt").write_text("\n".join(texte), encoding="utf-8")
    print(f"{dossier.name} : {m} min {s:02d} s")


if __name__ == "__main__":
    for c in sys.argv[1:]:
        fabriquer(c)
