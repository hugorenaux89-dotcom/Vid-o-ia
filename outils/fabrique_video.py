#!/usr/bin/env python3
"""Fabrique une vidéo verticale (1080x1920) à partir d'un script JSON.

Usage : python3 outils/fabrique_video.py scripts/001.json
Besoin : ffmpeg, Pillow, piper-tts et une voix Piper française (variable VOIX_PIPER).
"""
import json, os, re, subprocess, sys, tempfile, textwrap, wave
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
FOND = (20, 22, 28)
COULEURS = {"b": (77, 163, 255), "o": (255, 159, 67), "v": (46, 204, 113),
            "r": (255, 82, 82), "/": (240, 240, 240)}
POLICE = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
POLICE_GRAS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
VOIX = os.environ.get("VOIX_PIPER", "fr_FR-siwis-medium.onnx")
PAUSE = 0.35  # secondes de silence après chaque phrase


def police(taille, gras=False):
    return ImageFont.truetype(POLICE_GRAS if gras else POLICE, taille)


def segments(ligne):
    """'{b}12{/} + 3' -> [((77,163,255),'12'), ((240,240,240),' + 3')]"""
    out, coul = [], COULEURS["/"]
    for morceau in re.split(r"(\{[bovr/]\})", ligne):
        m = re.fullmatch(r"\{([bovr/])\}", morceau)
        if m:
            coul = COULEURS[m.group(1)]
        elif morceau:
            out.append((coul, morceau))
    return out


def ligne_couleur(d, y, ligne, taille):
    f = police(taille, gras=True)
    segs = segments(ligne)
    larg = sum(d.textlength(t, font=f) for _, t in segs)
    while larg > W - 100 and taille > 30:  # réduit si trop large
        taille -= 4
        f = police(taille, gras=True)
        larg = sum(d.textlength(t, font=f) for _, t in segs)
    x = (W - larg) / 2
    for c, t in segs:
        d.text((x, y), t, font=f, fill=c)
        x += d.textlength(t, font=f)
    return taille


def image(chemin, video, ecran, sous_titre):
    img = Image.new("RGB", (W, H), FOND)
    d = ImageDraw.Draw(img)
    # bandeau du haut
    d.text((60, 70), f"Vidéo n° {video['numero']} / 500", font=police(38), fill=(150, 150, 160))
    d.text((60, 120), video["niveau"], font=police(38), fill=(150, 150, 160))
    titre = textwrap.wrap(video["titre"], 26)
    for i, l in enumerate(titre):
        d.text((60, 210 + i * 70), l, font=police(58, True), fill=COULEURS["o"])
    # tableau
    haut = 210 + len(titre) * 70 + 50
    d.rounded_rectangle((40, haut, W - 40, 1430), radius=36, fill=(30, 34, 42),
                        outline=(60, 66, 80), width=3)
    zone = 1430 - haut
    pas = min(150, zone // max(len(ecran), 1))
    y = haut + (zone - pas * len(ecran)) / 2 + 20
    for l in ecran:
        ligne_couleur(d, y, l, 72 if len(ecran) <= 3 else 62)
        y += pas
    # sous-titres
    f = police(50, True)
    lignes = textwrap.wrap(sous_titre, 34)[:4]
    hb = 40 + 66 * len(lignes)
    d.rounded_rectangle((40, 1500, W - 40, 1500 + hb), radius=24, fill=(0, 0, 0))
    for i, l in enumerate(lignes):
        d.text(((W - d.textlength(l, font=f)) / 2, 1520 + i * 66), l, font=f, fill=(255, 255, 255))
    img.save(chemin)


def phrases(texte):
    return [p for p in re.split(r"(?<=[.!?])\s+", texte.strip()) if p]


def sous_titres_morceaux(p):
    """Découpe une longue phrase en morceaux de 4 lignes max pour l'affichage."""
    mots, out, cur = p.split(), [], ""
    for m in mots:
        if len(textwrap.wrap(cur + " " + m, 34)) > 4:
            out.append(cur.strip()); cur = m
        else:
            cur += " " + m
    out.append(cur.strip())
    return out


def duree(wav):
    with wave.open(wav) as w:
        return w.getnframes() / w.getframerate()


def fabrique(chemin_script, dossier_sortie="videos"):
    video = json.load(open(chemin_script, encoding="utf-8"))
    os.makedirs(dossier_sortie, exist_ok=True)
    nom = f"{video['numero']:03d}"
    tmp = tempfile.mkdtemp(prefix=f"video{nom}_")
    morceaux, total = [], 0.0
    k = 0
    chapitres = []
    for scene in video["scenes"]:
        if scene.get("chapitre"):
            chapitres.append((total, scene["chapitre"]))
        for p in phrases(scene["voix"]):
            k += 1
            wav = f"{tmp}/{k:03d}.wav"
            subprocess.run([sys.executable, "-m", "piper", "-m", VOIX, "-f", wav],
                           input=p.encode(), check=True, capture_output=True)
            dp = duree(wav) + PAUSE
            parts = sous_titres_morceaux(p)
            # sous-titre réparti selon la longueur de chaque morceau
            lettres = sum(len(x) for x in parts)
            for j, st in enumerate(parts):
                png = f"{tmp}/{k:03d}_{j}.png"
                image(png, video, scene["ecran"], st)
                morceaux.append((png, dp * len(st) / lettres))
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav, "-af",
                            f"apad=pad_dur={PAUSE}", f"{tmp}/{k:03d}_p.wav"], check=True)
            total += dp
    # liste d'images avec durées + concat audio
    with open(f"{tmp}/images.txt", "w") as f:
        for png, dt in morceaux:
            f.write(f"file '{png}'\nduration {dt:.3f}\n")
        f.write(f"file '{morceaux[-1][0]}'\n")
    with open(f"{tmp}/sons.txt", "w") as f:
        for i in range(1, k + 1):
            f.write(f"file '{tmp}/{i:03d}_p.wav'\n")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{tmp}/sons.txt",
                    f"{tmp}/voix.wav"], check=True)
    sortie = f"{dossier_sortie}/{nom}.mp4"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{tmp}/images.txt",
                    "-i", f"{tmp}/voix.wav", "-vf", "fps=30,format=yuv420p,setsar=1", "-c:v", "libx264",
                    "-preset", "medium", "-crf", "20", "-c:a", "aac", "-b:a", "160k", "-shortest",
                    "-movflags", "+faststart", sortie], check=True)
    # fiche de publication
    pub = video["publication"]
    with open(f"{dossier_sortie}/{nom}-publication.txt", "w", encoding="utf-8") as f:
        f.write(f"TITRES :\n- " + "\n- ".join(pub["titres"]) + "\n\n")
        desc = pub["description"]
        if chapitres:
            desc += "\n\n" + "\n".join(f"{int(t)//60:02d}:{int(t)%60:02d} {c}" for t, c in chapitres)
        f.write(f"DESCRIPTION YOUTUBE :\n{desc}\n\n")
        f.write(f"LÉGENDE TIKTOK :\n{pub['tiktok']}\n\n")
        f.write(f"HASHTAGS :\n{' '.join(pub['hashtags'])}\n\n")
        f.write(f"TEXTE MINIATURE :\n{pub['miniature']}\n\n")
        f.write(f"COMMENTAIRE ÉPINGLÉ :\n{pub['commentaire']}\n\n")
        f.write("CRÉDIT VOIX (à laisser dans la description) :\n"
                "Voix de synthèse : Piper, modèle fr_FR-siwis (licence CC BY 4.0, "
                "corpus SIWIS, Université d'Édimbourg).\n")
    mots = sum(len(s["voix"].split()) for s in video["scenes"])
    print(f"{sortie} : {total:.0f} s, {mots} mots")


if __name__ == "__main__":
    for s in sys.argv[1:]:
        fabrique(s)
