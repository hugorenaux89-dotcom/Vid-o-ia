#!/usr/bin/env python3
"""Recherche d'images libres de droits pour les vidéos.

Sources (publiques, réutilisables) :
  loc  : Library of Congress (photos, gravures, cartes ; la plupart sans restriction connue)
  aic  : Art Institute of Chicago (uniquement les œuvres du domaine public)
  nasa : NASA Image Library (domaine public)
  eu   : Europeana (uniquement licences ouvertes : CC0, domaine public, CC-BY, CC-BY-SA)

Usage :
  python3 tools/images.py search <src> "<requête>" <dossier>   -> planche contact numérotée
  python3 tools/images.py get <dossier> <n> <fichier_sortie.jpg> -> télécharge l'image n en grand
                                                                   et ajoute le crédit dans credits.txt
"""
import io
import json
import os
import sys
import urllib.parse
import urllib.error
import urllib.request

from PIL import Image, ImageDraw, ImageFont

UA = "Mozilla/5.0 (Vid-o-ia educational videos)"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def fetch(url, binary=False):
    import time
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            break
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 4:
                raise
            time.sleep(10 * (attempt + 1))
    return data if binary else json.loads(data.decode("utf-8"))


def search_loc(q):
    d = fetch("https://www.loc.gov/pictures/search/?fo=json&c=40&q=" + urllib.parse.quote(q))
    out = []
    for r in d.get("results", []):
        img = r.get("image") or {}
        thumb = img.get("thumb")
        if not thumb:
            continue
        full = img.get("full", thumb)
        big = [full.replace("r.jpg", "v.jpg"), full, thumb.replace("_150px.jpg", "v.jpg"),
               thumb.replace("_150px.jpg", "r.jpg")]
        out.append({"title": r.get("title", "")[:200], "thumb": thumb, "big": big,
                    "credit": f"Library of Congress — {r.get('title','')[:120]} — {r['links']['item']}"})
    return out


def search_aic(q):
    d = fetch("https://api.artic.edu/api/v1/artworks/search?limit=40&fields=id,title,image_id,"
              "is_public_domain,artist_display&q=" + urllib.parse.quote(q))
    out = []
    for r in d.get("data", []):
        if not (r.get("is_public_domain") and r.get("image_id")):
            continue
        base = f"https://www.artic.edu/iiif/2/{r['image_id']}/full"
        out.append({"title": r["title"], "thumb": base + "/200,/0/default.jpg",
                    "big": [base + "/1686,/0/default.jpg", base + "/843,/0/default.jpg"],
                    "credit": f"Art Institute of Chicago (domaine public) — {r['title']} — "
                              f"{(r.get('artist_display') or '').splitlines()[0] if r.get('artist_display') else ''}"})
    return out


def search_nasa(q):
    d = fetch("https://images-api.nasa.gov/search?media_type=image&q=" + urllib.parse.quote(q))
    out = []
    for it in d["collection"]["items"][:40]:
        meta = it["data"][0]
        thumb = it["links"][0]["href"]
        out.append({"title": meta.get("title", ""), "thumb": thumb,
                    "big": [thumb.replace("~thumb", "~large"), thumb.replace("~thumb", "~orig"), thumb],
                    "credit": f"NASA — {meta.get('title','')} ({meta.get('nasa_id','')})"})
    return out


def search_eu(q):
    d = fetch("https://api.europeana.eu/record/v2/search.json?wskey=api2demo&rows=40&reusability=open"
              "&media=true&qf=TYPE:IMAGE&profile=rich&query=" + urllib.parse.quote(q))
    out = []
    for r in d.get("items", []):
        big = (r.get("edmIsShownBy") or []) + (r.get("edmPreview") or [])
        thumb = (r.get("edmPreview") or big or [None])[0]
        if not thumb:
            continue
        title = (r.get("title") or [""])[0]
        out.append({"title": title, "thumb": thumb, "big": big,
                    "credit": f"Europeana — {title[:120]} — {(r.get('dataProvider') or [''])[0]} — "
                              f"licence {(r.get('rights') or [''])[0]}"})
    return out


SOURCES = {"loc": search_loc, "aic": search_aic, "nasa": search_nasa, "eu": search_eu}


def load_img(url):
    return Image.open(io.BytesIO(fetch(url, binary=True))).convert("RGB")


def cmd_search(src, q, folder):
    os.makedirs(folder, exist_ok=True)
    cands = SOURCES[src](q)
    kept, tiles = [], []
    for c in cands:
        if len(kept) >= 16:
            break
        try:
            im = load_img(c["thumb"])
        except Exception:
            continue
        kept.append(c)
        tiles.append(im)
    json.dump(kept, open(os.path.join(folder, "candidates.json"), "w"), ensure_ascii=False, indent=1)
    cols, tw, th = 4, 300, 300
    rows = max(1, (len(tiles) + cols - 1) // cols)
    sheet = Image.new("RGB", (cols * tw, rows * th), (30, 30, 30))
    d = ImageDraw.Draw(sheet)
    f = ImageFont.truetype(FONT, 30)
    for i, im in enumerate(tiles):
        im.thumbnail((tw - 8, th - 8))
        x, y = (i % cols) * tw, (i // cols) * th
        sheet.paste(im, (x + 4, y + 4))
        d.rectangle([x + 4, y + 4, x + 50, y + 42], fill=(0, 0, 0))
        d.text((x + 10, y + 6), str(i), font=f, fill=(255, 220, 0))
    sheet.save(os.path.join(folder, "sheet.png"))
    for i, c in enumerate(kept):
        print(i, c["title"][:90])


def cmd_get(folder, n, out):
    c = json.load(open(os.path.join(folder, "candidates.json")))[int(n)]
    best = None
    urls = list(c["big"])
    if "_150px.jpg" in c["thumb"]:
        urls.append(c["thumb"].replace("_150px.jpg", "r.jpg"))
    for url in urls:
        try:
            im = load_img(url)
        except Exception:
            continue
        if best is None or im.width * im.height > best.width * best.height:
            best = im
        if best.width >= 1000 or best.height >= 1400:
            break
    if best is None:
        sys.exit("téléchargement impossible")
    best.save(out, quality=92)
    with open(os.path.join(os.path.dirname(out), "credits.txt"), "a", encoding="utf-8") as fh:
        fh.write(f"{os.path.basename(out)} : {c['credit']}\n")
    print(out, best.size)


if __name__ == "__main__":
    if sys.argv[1] == "search":
        cmd_search(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        cmd_get(sys.argv[2], sys.argv[3], sys.argv[4])
