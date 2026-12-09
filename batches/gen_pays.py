"""Séries générées depuis data/pays.py : drapeaux, capitales (drapeau), capitales QCM, continents."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, "..", "build")); sys.path.insert(0, os.path.join(H, "..", "data"))
from authoring import _write, _meta, NEXT
from pays import PAYS, flag, nom_article, de

NO_CAP = {"IL", "LK"}  # capitales contestées ou trop longues : exclues des quiz capitales
BYD = {d: [p for p in PAYS if p[5] == d] for d in (1, 2, 3, 4)}
PLAN = [1, 1, 2, 2, 2, 3, 3, 4, 4, 4]  # difficulté par question
TITRES_D = ["DRAPEAUX", "QUIZ DRAPEAUX", "DRAPEAUX DU MONDE", "100 % DRAPEAUX"]
ACC_D = [("10 DRAPEAUX :\nTU LES CONNAIS ?", "Dix drapeaux. Tu les connais tous ?"),
         ("SEULS LES EXPERTS\nFONT 10/10 !", "Seuls les experts font dix sur dix !"),
         ("DRAPEAUX :\nNIVEAU FACILE À EXTRÊME !", "Dix drapeaux, du plus facile au plus dur !"),
         ("TU RECONNAIS\nCES 10 DRAPEAUX ?", "Tu reconnais ces dix drapeaux ?")]
ACC_C = [("10 CAPITALES :\nZÉRO FAUTE ?", "Dix capitales. Zéro faute ?"),
         ("CAPITALES :\nQUI FAIT 10/10 ?", "Capitales ! Qui fait dix sur dix ?"),
         ("TROUVE LA CAPITALE\nDE CES 10 PAYS !", "Trouve la capitale de ces dix pays !")]


def pick(r, used, pool_filter=lambda p: True):
    sel = []
    for d in PLAN:
        cand = [p for p in BYD[d] if p not in sel and pool_filter(p)]
        cand.sort(key=lambda p: (used.get(p[0], 0), r.random()))
        p = cand[0]; sel.append(p); used[p[0]] = used.get(p[0], 0) + 1
    return sel


def serie_drapeaux(k, r, used):
    t = TITRES_D[k % len(TITRES_D)]; sc, vo = ACC_D[k % len(ACC_D)]
    qs = []
    for i, p in enumerate(pick(r, used)):
        q = dict(media=dict(type="emoji", text=flag(p[0])), short=p[1], big=p[1].upper().replace("-", "-\n") if len(p[1]) > 13 else p[1].upper(),
                 voice_r=nom_article(p) + " !")
        if i in (1, 2, 4, 5, 7):
            q["voice_q"] = r.choice(NEXT)
        qs.append(q)
    _write(f"drapeaux_serie_{k:02d}", _meta(t, "🏳️", [flag(p[0]) for p in r.sample(PAYS, 5)], sc, vo, "QUEL EST\nCE PAYS ?"), qs, f"d{k}")


def serie_capitales(k, r, used):
    sc, vo = ACC_C[k % len(ACC_C)]
    qs = []
    for i, p in enumerate(pick(r, used, lambda p: p[0] not in NO_CAP)):
        qs.append(dict(media=dict(type="emoji", text=flag(p[0])), qtext=f"CAPITALE\n{de(p).upper()} ?", short=p[3],
                       big=p[3].upper(), voice_q=f"Capitale {de(p)} ?" if i else f"Quelle est la capitale {de(p)} ?",
                       voice_r=p[3] + " !"))
    _write(f"capitales_serie_{k:02d}", _meta("CAPITALES", "🏛️", ["🏛️", "🗺️", "📍", "🌍", "✈️"], sc, vo, "QUELLE EST\nSA CAPITALE ?"), qs, f"c{k}")


def serie_capitales_qcm(k, r, used):
    qs = []
    for i, p in enumerate(pick(r, used, lambda p: p[0] not in NO_CAP)):
        others = [x[3] for x in PAYS if x[4] == p[4] and x[3] != p[3] and x[0] not in NO_CAP]
        opts = r.sample(others, 3) + [p[3]]; r.shuffle(opts)
        a = opts.index(p[3])
        qs.append(dict(media=dict(type="choices", emoji=flag(p[0]), prompt=f"Quelle est la capitale {de(p)} ?", options=opts, answer=a),
                       short=p[3], big=f"{'ABCD'[a]}. {p[3].upper()}", voice_q=f"Quelle est la capitale {de(p)} ?", voice_r=p[3] + " !"))
    _write(f"capitales_qcm_{k:02d}", _meta("CAPITALES", "🌐", ["🌐", "🏙️", "🗺️", "✈️", "📍"], "CAPITALES :\nA, B, C OU D ?",
                                           "Capitales du monde. A, B, C ou D ?", "A, B, C\nOU D ?"), qs, f"q{k}")


def low(p):
    n = nom_article(p)
    return n[0].lower() + n[1:] if p[2] else n


def serie_continents(k, r, used):
    CONT = ["Europe", "Asie", "Afrique", "Amérique", "Océanie"]
    qs = []
    for i, p in enumerate(pick(r, used, lambda p: p[0] not in ("TR", "RU", "CY"))):
        opts = [p[4]] + r.sample([c for c in CONT if c != p[4]], 3); r.shuffle(opts)
        a = opts.index(p[4])
        qs.append(dict(media=dict(type="choices", emoji=flag(p[0]), prompt=f"Sur quel continent se trouve{'nt' if p[2] == 'les' else ''} {low(p)} ?", options=opts, answer=a),
                       short=p[4], big=f"{'ABCD'[a]}. {p[4].upper()}", voice_q=f"Où se trouve{'nt' if p[2] == 'les' else ''} {low(p)} ?",
                       voice_r=("En " if p[4] != "Océanie" else "En ") + p[4] + " !"))
    _write(f"continents_{k:02d}", _meta("QUEL CONTINENT ?", "🧭", ["🧭", "🌍", "🌎", "🌏", "🗺️"], "SUR QUEL CONTINENT ?\n10 PAYS !",
                                        "Sur quel continent se trouvent ces dix pays ?", "QUEL\nCONTINENT ?"), qs, f"k{k}")


if __name__ == "__main__" and len(sys.argv) == 1:
    r = random.Random(2026)
    u1, u2, u3, u4 = {}, {}, {}, {}
    for k in range(1, 13): serie_drapeaux(k, r, u1)
    for k in range(1, 11): serie_capitales(k, r, u2)
    for k in range(1, 9): serie_capitales_qcm(k, r, u3)
    for k in range(1, 7): serie_continents(k, r, u4)
    print("ok")


def serie_drapeaux_qcm(k, r, used):
    qs = []
    for i, p in enumerate(pick(r, used)):
        others = [x[1] for x in PAYS if x[4] == p[4] and x[0] != p[0]]
        opts = r.sample(others, 3) + [p[1]]; r.shuffle(opts); a = opts.index(p[1])
        qs.append(dict(media=dict(type="choices", emoji=flag(p[0]), prompt="À quel pays est ce drapeau ?", options=opts, answer=a),
                       short=p[1], big=f"{'ABCD'[a]}. {p[1].upper()}", voice_q=r.choice(["À qui est ce drapeau ?", "Quel pays ?", "Et celui-là ?", "Ce drapeau ?"]) if i else "À quel pays est ce drapeau ?",
                       voice_r=nom_article(p) + " !"))
    _write(f"drapeaux_qcm_{k:02d}", _meta("DRAPEAUX", "🚩", [flag(p[0]) for p in r.sample(PAYS, 5)], "DRAPEAUX :\nA, B, C OU D ?",
                                          "Drapeaux du monde. A, B, C ou D ?", "A, B, C\nOU D ?"), qs, f"dq{k}")


def serie_capitales_vf(k, r, used):
    qs = []
    for i, p in enumerate(pick(r, used, lambda p: p[0] not in NO_CAP)):
        ok = r.random() < 0.5
        if ok:
            cap = p[3]
        else:
            cands = [x[3] for x in PAYS if x[4] == p[4] and x[3] != p[3] and x[0] not in NO_CAP]
            cap = r.choice(cands)
        text = f"{cap} est la capitale {de(p)}."
        vr = (f"Vrai ! " if ok else f"Faux ! C'est {p[3]} !") if not ok else "Vrai !"
        qs.append(dict(media=dict(type="truefalse", emoji=flag(p[0]), text=text, answer=ok), short="Vrai" if ok else "Faux",
                       big="VRAI !" if ok else "FAUX !", voice_q=text, voice_r=vr if not ok else f"Vrai ! C'est bien {p[3]} !"))
    _write(f"capitales_vf_{k:02d}", _meta("VRAI OU FAUX", "🏛️", ["🏛️", "✅", "❌", "🗺️", "📍"], "CAPITALES :\nVRAI OU FAUX ?",
                                          "Capitales, vrai ou faux ? Attention aux pièges !", "VRAI OU FAUX ?"), qs, f"cv{k}")


if __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == "extra":
    r = random.Random(4242)
    u5, u6 = {}, {}
    for k in range(1, 9): serie_drapeaux_qcm(k, r, u5)
    for k in range(1, 9): serie_capitales_vf(k, r, u6)
    print("extra ok")
