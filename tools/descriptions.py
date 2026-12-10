#!/usr/bin/env python3
"""Rassemble, pour chaque vidéo, le titre, une description, des hashtags et les crédits images
(obligatoires pour les licences CC-BY / CC-BY-SA). Sortie : PUBLICATION.md"""
import glob, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAGS = {"histoire": "#histoire #anecdote #culturegenerale",
        "geo": "#geographie #carte #monde",
        "guerre": "#histoire #guerre #culturegenerale",
        "nature": "#geographie #nature #planete",
        "mystere": "#histoire #mystere #culturegenerale"}
out = ["# Textes de publication\n",
       "Pour chaque vidéo : titre, description à copier-coller, hashtags et crédits des images.\n",
       "Cochez « contenu modifié ou synthétique » sur YouTube et TikTok, car la voix est générée par ordinateur.\n"]
for p in sorted(glob.glob(os.path.join(ROOT, "scripts", "*.json"))):
    s = json.load(open(p, encoding="utf-8"))
    first = s["segments"][0]["dit"]
    cred = os.path.join(ROOT, "assets", f"{s['id']:03d}", "credits.txt")
    credits = open(cred, encoding="utf-8").read().strip().splitlines() if os.path.exists(cred) else []
    sources = sorted({c.split(" : ", 1)[1] for c in credits if " : " in c})
    out.append(f"\n---\n\n## {s['id']:03d} — {s['titre']}\n")
    out.append(f"**Fichier :** {s['id']:03d}_{s['slug']}.mp4\n")
    out.append(f"**Titre :** {s['titre']}\n")
    tags = list(dict.fromkeys(f"{TAGS.get(s.get('theme'), '#histoire')} #{s['slug'].split('-')[0]} #apprendre".split()))
    out.append(f"**Description :**\n\n{first} Abonne-toi pour la suite !\n\n{' '.join(tags)}\n")
    out.append("**Crédits images :**\n")
    out += [f"- {x}" for x in sources]
open(os.path.join(ROOT, "PUBLICATION.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("PUBLICATION.md :", len(out), "lignes")
