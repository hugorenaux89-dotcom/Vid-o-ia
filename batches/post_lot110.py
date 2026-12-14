"""Corrections de prononciation appliquées aux quiz du lot 110 (leçons des lots précédents)."""
import glob, os, re, sys
def loc(c):
    for a, b in [("du ", "au "), ("des ", "aux "), ("de la ", "en "), ("de l'", "en "), ("d'", "en ")]:
        if c.startswith(a): return b + c[len(a):]
    if c.startswith("de "): return "à " + c[3:]
    return None
SANS_PAYS = {"Monaco", "Singapour", "Saint-Marin", "Luxembourg", "Djibouti", "Koweït", "Panama", "Guatemala", "Vatican"}
def fix_capitales(lines, vf):
    n = 0
    for i, l in enumerate(lines):
        if vf:
            m = re.match(r'(\s*"voice_r": *")((?:Vrai ! C\'est bien|Faux ! C\'est) )([^",!]+) !(",?)$', l)
            pat = r'est la capitale (.+?)\.?",?$'
        else:
            m = re.match(r'(\s*"voice_r": *")()([^",!]+) !(",?)$', l)
            pat = r'apitale (.+?) \?",?$'
        if not m: continue
        qs = [x for x in lines[:i] if '"voice_q"' in x]
        mq = re.search(pat, qs[-1]) if qs else None
        L = loc(mq.group(1)) if mq else None
        ville = m.group(3)
        pre = m.group(2) or "C'est "
        if L and ville not in SANS_PAYS and not L.endswith(" " + ville):
            if L == "à Maurice": L = "à l'île Maurice"
            lines[i] = f'{m.group(1)}{pre}{ville}, {L} !{m.group(4)}'
        else:
            lines[i] = f'{m.group(1)}{pre}{ville} !{m.group(4)}'
        n += 1
    return n
REMP = [("\"Vingt-six !\"", "\"Ça fait vingt-six !\""), ("\"Cinquante-sept !\"", "\"Ça fait cinquante-sept !\""),
        ("\"Treize fois seize ?\"", "\"Seize multiplié par treize ?\""), ("\"Sept plus onze ?\"", "\"Onze plus sept ?\"")]
tot = 0
for p in sorted(glob.glob("quizzes/*/quiz.json")):
    s = p.split("/")[1]
    if os.path.exists(f"output/{s}.mp4") or os.path.exists(f"output/{s}.done"): continue
    m = re.match(r"(capitales_qcm|capitales_serie|capitales_vf|calcul_serie|suites_serie)_(\d+)$", s)
    if not m: continue
    fam, k = m.group(1), int(m.group(2))
    seuil = {"capitales_qcm": 44, "capitales_serie": 46, "capitales_vf": 39, "calcul_serie": 70, "suites_serie": 63}[fam]
    if k < seuil: continue
    t = open(p).read(); o = t
    if fam.startswith("capitales"):
        lines = t.split("\n"); tot += fix_capitales(lines, fam == "capitales_vf"); t = "\n".join(lines)
    else:
        for a, b in REMP: t = t.replace(a, b)
    if t != o: open(p, "w").write(t)
print("réponses capitales retouchées :", tot)
