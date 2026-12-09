"""Rend les histoires de figurines du catalogue.
Usage : python3 tools/render_stories.py OUT_DIR [--only nom1,nom2] [--preview t1,t2,...]"""
import argparse
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from engine.story import preview, render  # noqa: E402
from stories.catalog import C  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--only", default=None)
ap.add_argument("--preview", default=None)
args = ap.parse_args()
os.makedirs(args.out, exist_ok=True)
for i, (name, cls, v) in enumerate(C):
    if args.only and not any(name.startswith(o) for o in args.only.split(",")):
        continue
    story = cls(v)
    if args.preview:
        ps = preview(story, [float(x) for x in args.preview.split(",")], os.path.join(args.out, name))
        print(name, len(ps), "aperçus")
        continue
    out = os.path.join(args.out, name + ".mp4")
    if os.path.exists(out):
        print("déjà fait :", out)
        continue
    t0 = time.time()
    render(story, out + ".part.mp4", seed=i * 7 + 3)
    os.replace(out + ".part.mp4", out)
    print(f"{out}  ({story.duration:.0f} s) en {time.time() - t0:.0f} s", flush=True)
