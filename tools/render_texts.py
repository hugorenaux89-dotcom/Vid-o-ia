"""Rend toutes les vidéos texte de scripts/videos.txt.
Usage : python3 tools/render_texts.py OUT_DIR [--only THEME] [--limit N] [--jobs J] [--preview]"""
import argparse
import json
import os
import sys
import time
from multiprocessing import Pool

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from engine.textvideo import read_scripts, render_video  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--only", default=None)
ap.add_argument("--limit", type=int, default=0)
ap.add_argument("--jobs", type=int, default=max(1, os.cpu_count() // 2))
ap.add_argument("--preview", action="store_true")
ap.add_argument("--scripts", default=os.path.join(os.path.dirname(__file__), "..", "scripts", "videos.txt"))
args = ap.parse_args()

items = read_scripts(args.scripts)
if args.only:
    items = [i for i in items if i["theme"] in args.only.split(",")]
if args.limit:
    items = items[: args.limit]


def path_for(it):
    return os.path.join(args.out, it["theme"], f"{it['theme']}_{it['index']:03d}.mp4")


def work(it):
    out = path_for(it)
    if os.path.exists(out) and os.path.getsize(out) > 10000:
        return it, None
    os.makedirs(os.path.dirname(out), exist_ok=True)
    t0 = time.time()
    dur = render_video(it, out + ".part.mp4", os.path.join(args.out, ".tmp"))
    os.replace(out + ".part.mp4", out)
    return it, (dur, time.time() - t0)


if __name__ == "__main__":
    if args.preview:
        it = items[0]
        frames = render_video(it, None, None, preview_times=[0.3, 1.0, 3.0, 6.0, 9.0, 12.0])
        os.makedirs(args.out, exist_ok=True)
        for k, fr in enumerate(frames):
            fr.save(os.path.join(args.out, f"preview_{k}.jpg"), quality=88)
        sys.exit(0)
    done = 0
    t0 = time.time()
    with Pool(args.jobs) as pool:
        for it, info in pool.imap_unordered(work, items):
            done += 1
            if info:
                print(f"[{done}/{len(items)}] {path_for(it)}  {info[0]:.1f}s de vidéo en {info[1]:.0f}s", flush=True)
    manifest = [dict(fichier=os.path.relpath(path_for(i), args.out), theme=i["theme"], titre=i["title"], texte=i["text"])
                for i in items]
    with open(os.path.join(args.out, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    print(f"terminé : {len(items)} vidéos en {(time.time() - t0) / 60:.1f} min")
