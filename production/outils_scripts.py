"""Fonctions communes pour écrire les scripts de vidéos (scripts/NNNN.json)."""
import csv, json
from pathlib import Path

R = Path(__file__).resolve().parent.parent
PLAN = {int(l["numero"]): l for l in csv.DictReader(open(R / "plan_500_videos.csv", encoding="utf-8-sig"), delimiter=";")}


def E(e): return {"type": "emoji", "emoji": e}
def C(f, **k): return {"type": "courbe", "f": f, **k}
def VS(a, b): return {"type": "vs", "gauche": a, "droite": b}
def FRISE(*ev): return {"type": "frise", "evenements": [list(e) for e in ev]}
def ECH(mn, mx, marques, **k): return {"type": "echelle", "min": mn, "max": mx, "marques": [list(m) for m in marques], **k}
def S(t, ecran, voix, illu=None):
    d = {"type": t, "ecran": ecran, "voix": voix}
    if illu: d["illu"] = illu
    return d
def L(ecran, items, voix): return {"type": "liste", "ecran": ecran, "items": items, "voix": voix}
P = {"type": "pause", "ecran": ""}
FIN = S("titre", "Abonne-toi et like !", "Abonne-toi et like la vidéo pour ne pas rater les prochaines !", E("👍 🔔"))
FIN_DESC = "\n\nAbonne-toi et like la vidéo pour ne pas rater les prochaines !"


def video(n, miniature, titres, scenes, resume, retenir, tags, hashtags, commentaire, verif):
    p = PLAN[n]
    desc = resume + "\n\nÀ retenir :\n" + "\n".join(f"{i+1}. {r}" for i, r in enumerate(retenir)) + FIN_DESC
    d = {"numero": n, "matiere": p["matiere"], "niveau": p["niveau"], "notion": p["notion"], "format": p["format"],
         "accroche": p["accroche"], "ambiance": p["ambiance"], "miniature": miniature, "titres": titres,
         "scenes": scenes + [FIN], "description": desc, "tags": tags, "hashtags": hashtags,
         "commentaire": commentaire, "verification": verif}
    (R / "scripts" / f"{n:04d}.json").write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
