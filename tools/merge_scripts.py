"""Valide un lot de scripts et le fusionne dans scripts/videos.txt.
Usage : python3 tools/merge_scripts.py LOT.txt [--dry]"""
import re
import sys
import unicodedata

DB = "scripts/videos.txt"


def parse(path):
    secs, order, cur = {}, [], None
    for l in open(path, encoding="utf-8"):
        l = l.rstrip("\n")
        if not l.strip():
            continue
        if l.startswith("## "):
            key = l.split("|")[0].strip()
            cur = key
            if key not in secs:
                secs[key] = [l, []]
                order.append(key)
        else:
            secs[cur][1].append(l)
    return secs, order


def norm(s):
    s = unicodedata.normalize("NFD", s.lower().replace("*", ""))
    return re.sub(r"[^a-z0-9 ]", "", "".join(c for c in s if unicodedata.category(c) != "Mn")).strip()


def check(l):
    sc = l.split(" / ")
    hl = re.findall(r"\*([^*]+)\*", l)
    p = []
    if not 3 <= len(sc) <= 5:
        p.append(f"{len(sc)} écrans")
    if l.count("*") % 2 or not 1 <= len(hl) <= 3 or any(len(x.split()) > 6 for x in hl):
        p.append("astérisques")
    for s in sc:
        if len(s.replace("*", "").split()) > 18:
            p.append("écran trop long")
        if s.strip()[-1] not in ".?!*»…":
            p.append("ponctuation : " + s)
        if re.search(r"\S[?!:;]", s.replace("*", "")):
            p.append("espace avant ?!:; : " + s)
    return p


old, oo = parse(DB)
new, no = parse(sys.argv[1])
seen = {norm(l.split(" / ")[0]) for _, (_, ls) in old.items() for l in ls}
bad = 0
added = 0
for k in no:
    keep = []
    for l in new[k][1]:
        p = check(l)
        f = norm(l.split(" / ")[0])
        if f in seen:
            p.append("accroche déjà utilisée")
        if p:
            bad += 1
            print("✗", p, l)
            continue
        seen.add(f)
        keep.append(l)
    if k in old:
        old[k][1] += keep
    else:
        old[k] = [new[k][0], keep]
        oo.append(k)
    added += len(keep)
if "--dry" not in sys.argv:
    with open(DB, "w", encoding="utf-8") as fh:
        for k in oo:
            fh.write(old[k][0] + "\n" + "\n".join(old[k][1]) + "\n")
total = sum(len(v[1]) for v in old.values())
print(f"ajoutées : {added}, rejetées : {bad}, total : {total}")
for k in oo:
    print(f"  {old[k][0]} : {len(old[k][1])}")
