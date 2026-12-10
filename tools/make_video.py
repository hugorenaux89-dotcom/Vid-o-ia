#!/usr/bin/env python3
"""Génère une vidéo verticale (1080x1920) à partir d'un script JSON.

Voix : Piper (synthèse vocale hors ligne, voix française fr_FR-siwis-medium).
Visuels : cartons animés générés avec Pillow + zoom lent via ffmpeg.

Usage : python3 tools/make_video.py scripts/001.json [scripts/002.json ...]
"""
import json
import math
import os
import subprocess
import sys
import tempfile
import wave

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.path.join(ROOT, "tools", "voices", "fr_FR-siwis-medium.onnx")
OUT_DIR = os.path.join(ROOT, "videos")
CHANNEL = ""  # nom de chaîne : à remplir quand il sera choisi
CTA = {"dit": "Abonne-toi pour voir les prochaines vidéos, et laisse un like si tu as appris quelque chose.",
       "ecran": "Abonne-toi", "sous": "et like pour la suite !"}
W, H = 1080, 1920
FPS = 30
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

THEMES = {
    "histoire": ((40, 22, 10), (120, 70, 30), (245, 200, 120)),
    "geo": ((8, 30, 50), (20, 100, 130), (130, 230, 220)),
    "guerre": ((25, 10, 10), (110, 30, 25), (250, 150, 110)),
    "nature": ((5, 35, 30), (20, 110, 80), (170, 240, 180)),
    "mystere": ((15, 10, 35), (70, 40, 120), (210, 180, 255)),
}


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def tts(text, path):
    subprocess.run(
        [sys.executable, "-m", "piper", "-m", VOICE, "-f", path,
         "--length-scale", "1.0", "--sentence-silence", "0.25"],
        input=text.encode("utf-8"), check=True,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()


def wrap(draw, text, font, max_w):
    words, lines, cur = text.split(), [], ""
    for word in words:
        test = (cur + " " + word).strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def background(theme, seed):
    dark, mid, _ = THEMES[theme]
    img = Image.new("RGB", (W, H), dark)
    px = img.load()
    cx, cy = W * (0.3 + 0.4 * ((seed * 37) % 10) / 10), H * 0.35
    maxd = math.hypot(W, H)
    for y in range(0, H, 2):
        for x in range(0, W, 2):
            t = max(0.0, 1 - math.hypot(x - cx, y - cy) / (maxd * 0.6))
            c = tuple(int(dark[i] + (mid[i] - dark[i]) * t) for i in range(3))
            px[x, y] = c
            if x + 1 < W:
                px[x + 1, y] = c
            if y + 1 < H:
                px[x, y + 1] = c
                if x + 1 < W:
                    px[x + 1, y + 1] = c
    d = ImageDraw.Draw(img, "RGBA")
    # Grille de « carte » discrète
    for i in range(0, W, 90):
        d.line([(i, 0), (i, H)], fill=(255, 255, 255, 10), width=1)
    for j in range(0, H, 90):
        d.line([(0, j), (W, j)], fill=(255, 255, 255, 10), width=1)
    return img


def scene_image(spec, seg, idx, total, path):
    theme = spec.get("theme", "histoire")
    _, _, accent = THEMES[theme]
    img = background(theme, idx)
    d = ImageDraw.Draw(img, "RGBA")
    # En-tête
    if CHANNEL:
        d.text((60, 90), CHANNEL, font=ImageFont.truetype(FONT_BOLD, 38), fill=accent)
    d.text((60, 145 if CHANNEL else 100), spec["serie"].upper(), font=ImageFont.truetype(FONT_REG, 30),
           fill=(255, 255, 255, 170))
    # Grand visuel (date, chiffre, mot-clé)
    big = seg.get("ecran", "")
    if big:
        size = 190
        f = ImageFont.truetype(FONT_SERIF, size)
        while d.textlength(big, font=f) > W - 120 and size > 60:
            size -= 10
            f = ImageFont.truetype(FONT_SERIF, size)
        lines = wrap(d, big, f, W - 120)
        y = 560 - len(lines) * size // 2
        for line in lines:
            tw = d.textlength(line, font=f)
            d.text(((W - tw) / 2 + 6, y + 6), line, font=f, fill=(0, 0, 0, 120))
            d.text(((W - tw) / 2, y), line, font=f, fill=accent)
            y += int(size * 1.1)
    if seg.get("sous"):
        f = ImageFont.truetype(FONT_REG, 46)
        for k, line in enumerate(wrap(d, seg["sous"], f, W - 160)):
            tw = d.textlength(line, font=f)
            d.text(((W - tw) / 2, 840 + k * 60), line, font=f, fill=(255, 255, 255, 220))
    # Sous-titres (texte dit)
    f = ImageFont.truetype(FONT_BOLD, 54)
    lines = wrap(d, seg["dit"], f, W - 140)[:6]
    box_h = len(lines) * 72 + 60
    top = 1330 - box_h // 2
    d.rounded_rectangle([50, top, W - 50, top + box_h], 30, fill=(0, 0, 0, 150))
    for k, line in enumerate(lines):
        tw = d.textlength(line, font=f)
        d.text(((W - tw) / 2, top + 30 + k * 72), line, font=f, fill=(255, 255, 255))
    # Barre de progression
    d.rectangle([0, H - 14, int(W * (idx + 1) / total), H], fill=accent)
    img.save(path)


def build(json_path):
    spec = json.load(open(json_path, encoding="utf-8"))
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f"{spec['id']:03d}_{spec['slug']}.mp4")
    segs = spec["segments"] + [CTA]  # appel à l'abonnement ajouté à chaque vidéo
    with tempfile.TemporaryDirectory() as tmp:
        clips = []
        for i, seg in enumerate(segs):
            wav = os.path.join(tmp, f"{i}.wav")
            dur = tts(seg["dit"], wav) + 0.15
            png = os.path.join(tmp, f"{i}.png")
            scene_image(spec, seg, i, len(segs), png)
            frames = int(dur * FPS) + 1
            zin = i % 2 == 0
            z = "min(1+0.0006*on,1.08)" if zin else "max(1.08-0.0006*on,1)"
            clip = os.path.join(tmp, f"{i}.mp4")
            run(["ffmpeg", "-y", "-loop", "1", "-i", png, "-i", wav,
                 "-filter_complex",
                 f"[0:v]scale=1188:2112,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':"
                 f"y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS},format=yuv420p[v];"
                 f"[1:a]apad=pad_dur=0.15,aresample=44100[a]",
                 "-map", "[v]", "-map", "[a]", "-t", f"{dur:.3f}",
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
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
