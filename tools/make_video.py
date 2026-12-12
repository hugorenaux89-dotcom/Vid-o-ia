#!/usr/bin/env python3
"""Génère une vidéo verticale 1080x1920 à partir d'un script JSON.

- Voix off : Piper (synthèse vocale hors ligne, voix française).
- Visuels : une image libre de droits par scène (dossier assets/NNN/), affichée nette
  au centre sur un fond flouté plein écran, avec un zoom lent (effet Ken Burns).
- Texte : grand titre optionnel en haut, sous-titres synchronisés par groupes de mots,
  légende de l'image, barre de progression.
- Fin : appel à s'abonner et à liker, ajouté automatiquement.

Usage : python3 tools/make_video.py scripts/001.json [...]
"""
import json
import os
import subprocess
import sys
import tempfile
import wave

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fr_nombres import lire  # noqa: E402
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE_NAME = os.environ.get("VOIX", "fr_FR-siwis-medium")
VOICE = os.path.join(ROOT, "tools", "voices", VOICE_NAME + ".onnx")
OUT_DIR = os.path.join(ROOT, "videos")
CHANNEL = ""  # nom de chaîne : à remplir quand il sera choisi
CTA = {"dit": "Abonne-toi pour voir les prochaines vidéos, et laisse un like si tu as appris quelque chose.",
       "ecran": "Abonne-toi", "sous": "et like pour la suite !"}
W, H = 1080, 1920
ZW, ZH = 1188, 2112  # canevas agrandi pour le zoom
FPS = 30
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_IT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
ACCENT = {"histoire": (245, 200, 120), "geo": (130, 230, 220), "guerre": (250, 150, 110),
          "nature": (170, 240, 180), "mystere": (210, 180, 255)}


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def tts(text, path):
    text = lire(text)  # nombres en toutes lettres pour la voix
    subprocess.run([sys.executable, "-m", "piper", "-m", VOICE, "-f", path,
                    "--sentence-silence", "0.2"],
                   input=text.encode("utf-8"), check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()


def wrap(draw, text, font, max_w):
    lines, cur = [], ""
    for word in text.split():
        test = (cur + " " + word).strip()
        if draw.textlength(test, font=font) <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def chunks(text, max_words=6):
    """Découpe le texte en groupes de mots courts pour les sous-titres."""
    words, out, cur = text.split(), [], []
    for w in words:
        cur.append(w)
        if len(cur) >= max_words or w[-1] in ".?!:;,…" and len(cur) >= 3:
            out.append(" ".join(cur))
            cur = []
    if cur:
        if out and len(cur) <= 2:
            out[-1] += " " + " ".join(cur)
        else:
            out.append(" ".join(cur))
    return out


def load_image(spec, seg):
    path = os.path.join(ROOT, "assets", f"{spec['id']:03d}", seg["image"])
    im = Image.open(path).convert("RGB")
    c = seg.get("crop")
    if c:
        im = im.crop((int(c[0] * im.width), int(c[1] * im.height),
                      int(c[2] * im.width), int(c[3] * im.height)))
    return im


def base_canvas(spec, seg):
    """Fond flouté + image nette, sur un canevas agrandi (pour le zoom)."""
    if not seg.get("image"):
        img = Image.new("RGB", (ZW, ZH), (15, 15, 20))
        return img
    im = load_image(spec, seg)
    # Fond : image en mode « cover », floutée et assombrie
    s = max(ZW / im.width, ZH / im.height)
    bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1))
    bg = bg.crop(((bg.width - ZW) // 2, (bg.height - ZH) // 2,
                  (bg.width - ZW) // 2 + ZW, (bg.height - ZH) // 2 + ZH))
    bg = bg.filter(ImageFilter.GaussianBlur(40))
    bg = ImageEnhance.Brightness(bg).enhance(0.45)
    # Premier plan : image entière, largeur maximale, zone centrale
    max_w, max_h = ZW, int(ZH * 0.62)
    s = min(max_w / im.width, max_h / im.height, 1.9)  # pas trop d'agrandissement (flou)
    if seg.get("plein"):  # image verticale : remplit tout l'écran
        s = max(ZW / im.width, ZH / im.height)
    fg = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    if seg.get("plein"):
        fg = fg.crop(((fg.width - ZW) // 2, (fg.height - ZH) // 2,
                      (fg.width - ZW) // 2 + ZW, (fg.height - ZH) // 2 + ZH))
    y = int(ZH * 0.47 - fg.height / 2)
    bg.paste(fg, ((ZW - fg.width) // 2, max(0, y)))
    return bg


def text_shadow(d, xy, text, font, fill, stroke=6):
    d.text(xy, text, font=font, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))


def overlay(spec, seg, idx, total, path):
    accent = ACCENT.get(spec.get("theme"), (245, 200, 120))
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # En-tête : dégradé sombre + série
    for y in range(0, 330):
        d.line([(0, y), (W, y)], fill=(0, 0, 0, int(170 * (1 - y / 330))))
    if CHANNEL:
        d.text((60, 70), CHANNEL, font=ImageFont.truetype(FONT_BOLD, 36), fill=accent)
    d.text((60, 120 if CHANNEL else 80), spec["serie"].upper(),
           font=ImageFont.truetype(FONT_REG, 30), fill=(255, 255, 255, 200))
    big = seg.get("ecran")
    if big:
        size = 120
        f = ImageFont.truetype(FONT_SERIF, size)
        while d.textlength(big, font=f) > W - 100 and size > 56:
            size -= 6
            f = ImageFont.truetype(FONT_SERIF, size)
        lines = wrap(d, big, f, W - 100)
        y = 170
        for line in lines:
            tw = d.textlength(line, font=f)
            text_shadow(d, ((W - tw) / 2, y), line, f, accent, 7)
            y += int(size * 1.08)
        if seg.get("sous"):
            f2 = ImageFont.truetype(FONT_BOLD, 40)
            for line in wrap(d, seg["sous"], f2, W - 140):
                tw = d.textlength(line, font=f2)
                text_shadow(d, ((W - tw) / 2, y + 10), line, f2, (255, 255, 255), 4)
                y += 52
    # Légende de l'image (honnêteté sur l'origine et l'époque)
    if seg.get("legende"):
        line = seg["legende"]
        taille = 26
        f = ImageFont.truetype(FONT_IT, taille)
        tw = d.textlength(line, font=f)
        while tw > W - 60 and taille > 16:  # légende trop longue : on réduit la police
            taille -= 1
            f = ImageFont.truetype(FONT_IT, taille)
            tw = d.textlength(line, font=f)
        d.rounded_rectangle([(W - tw) / 2 - 16, 1418, (W + tw) / 2 + 16, 1462], 12, fill=(0, 0, 0, 150))
        d.text(((W - tw) / 2, 1424), line, font=f, fill=(235, 235, 235, 230))
    # Barre de progression
    d.rectangle([0, H - 12, int(W * (idx + 1) / total), H], fill=accent + (255,))
    img.save(path)


def caption_png(text, path, accent):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT_BOLD, 64)
    lines = wrap(d, text, f, W - 140)
    y = max(1490, 1560 - len(lines) * 40)  # jamais sur la légende
    for line in lines:
        tw = d.textlength(line, font=f)
        text_shadow(d, ((W - tw) / 2, y), line, f, (255, 255, 255), 8)
        y += 82
    img.save(path)


def build(json_path):
    spec = json.load(open(json_path, encoding="utf-8"))
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"{spec['id']:03d}_{spec['slug']}.mp4")
    cta = dict(CTA, image=spec["segments"][0].get("image"), crop=spec["segments"][0].get("crop"),
               plein=spec["segments"][0].get("plein"))
    segs = spec["segments"] + [cta]
    accent = ACCENT.get(spec.get("theme"), (245, 200, 120))
    with tempfile.TemporaryDirectory() as tmp:
        clips = []
        for i, seg in enumerate(segs):
            wav = os.path.join(tmp, f"{i}.wav")
            speech = tts(seg["dit"], wav)
            dur = speech + 0.25
            base = os.path.join(tmp, f"{i}_base.png")
            base_canvas(spec, seg).save(base)
            ov = os.path.join(tmp, f"{i}_ov.png")
            overlay(spec, seg, i, len(segs), ov)
            parts = chunks(seg["dit"])
            weights = [len(p) + 4 for p in parts]
            tot = sum(weights)
            inputs = ["-loop", "1", "-i", base, "-i", ov]
            t, enables = 0.0, []
            for k, p in enumerate(parts):
                cp = os.path.join(tmp, f"{i}_c{k}.png")
                caption_png(p, cp, accent)
                inputs += ["-i", cp]
                t1 = t + speech * weights[k] / tot
                enables.append((t, t1 if k < len(parts) - 1 else dur))
                t = t1
            frames = int(dur * FPS) + 2
            z = "1+0.07*on/%d" % frames if i % 2 == 0 else "1.07-0.07*on/%d" % frames
            fx = "iw/2-(iw/zoom/2)"
            fy = "ih/2-(ih/zoom/2)"
            fc = (f"[0:v]zoompan=z='{z}':x='{fx}':y='{fy}':d={frames}:s={W}x{H}:fps={FPS}[bg];"
                  f"[bg][1:v]overlay=0:0[v0]")
            last = "v0"
            for k, (a, b) in enumerate(enables):
                fc += f";[{last}][{k + 2}:v]overlay=0:0:enable='between(t,{a:.2f},{b:.2f})'[v{k + 1}]"
                last = f"v{k + 1}"
            fc += f";[{last}]fade=t=in:st=0:d=0.25,format=yuv420p[vout]"
            audio_idx = len(parts) + 2
            clip = os.path.join(tmp, f"{i}.mp4")
            run(["ffmpeg", "-y", *inputs, "-i", wav, "-filter_complex",
                 fc + f";[{audio_idx}:a]apad,aresample=44100[a]",
                 "-map", "[vout]", "-map", "[a]", "-t", f"{dur:.3f}",
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                 "-c:a", "aac", "-b:a", "160k", clip])
            clips.append(clip)
        lst = os.path.join(tmp, "list.txt")
        with open(lst, "w") as fh:
            fh.writelines(f"file '{c}'\n" for c in clips)
        run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst,
             "-c:v", "libx264", "-preset", "medium", "-crf", "21",
             "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", out])
    dur = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", out]).decode().strip())
    print(f"{os.path.basename(out)} : {dur:.1f} s {'OK' if dur > 61 else 'TROP COURT'}")
    return out, dur


if __name__ == "__main__":
    for p in sys.argv[1:]:
        build(p)
