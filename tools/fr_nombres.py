"""Convertit les nombres écrits en chiffres en toutes lettres (français), pour la voix off.

Les scripts peuvent ainsi écrire « 1883 » ou « 9 h 02 » : les sous-titres affichent
les chiffres, la voix lit « mille huit cent quatre-vingt-trois », « neuf heures deux ».
"""
import re

UNITS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
         "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"]
TENS = {2: "vingt", 3: "trente", 4: "quarante", 5: "cinquante", 6: "soixante"}


def _below100(n):
    if n < 20:
        return UNITS[n]
    t, u = divmod(n, 10)
    if t in (7, 9):
        base = "soixante" if t == 7 else "quatre-vingt"
        rest = 10 + u
        if t == 7 and u == 1:
            return "soixante et onze"
        return base + "-" + UNITS[rest]
    if t == 8:
        return "quatre-vingts" if u == 0 else "quatre-vingt-" + UNITS[u]
    if u == 0:
        return TENS[t]
    if u == 1:
        return TENS[t] + " et un"
    return TENS[t] + "-" + UNITS[u]


def _below1000(n):
    c, r = divmod(n, 100)
    if c == 0:
        return _below100(r)
    head = "cent" if c == 1 else UNITS[c] + " cent" + ("s" if r == 0 else "")
    return head if r == 0 else head + " " + _below100(r)


def nombre(n):
    if n < 0:
        return "moins " + nombre(-n)
    if n < 1000:
        return _below1000(n)
    if n < 1_000_000:
        k, r = divmod(n, 1000)
        head = "mille" if k == 1 else _below1000(k).replace("cents", "cent") + " mille"
        return head if r == 0 else head + " " + _below1000(r)
    if n < 1_000_000_000:
        m, r = divmod(n, 1_000_000)
        head = _below1000(m) + (" million" if m == 1 else " millions")
        return head if r == 0 else head + " " + nombre(r)
    g, r = divmod(n, 1_000_000_000)
    head = _below1000(g) + (" milliard" if g == 1 else " milliards")
    return head if r == 0 else head + " " + nombre(r)


def _num(s):
    return int(s.replace(" ", "").replace(" ", "").replace(" ", ""))


def lire(texte):
    t = texte
    # Milliers avec espace : « 2 800 » -> « 2800 »
    t = re.sub(r"(?<=\d)[   ](?=\d{3}\b)", "", t)
    # Heures : « 9 h 02 », « 9 h »
    t = re.sub(r"\b(\d{1,2}) ?h ?(\d{2})\b",
               lambda m: f"{nombre(int(m[1]))} heure{'s' if int(m[1]) > 1 else ''} {nombre(int(m[2]))}", t)
    t = re.sub(r"\b(\d{1,2}) ?h\b",
               lambda m: f"{nombre(int(m[1]))} heure{'s' if int(m[1]) > 1 else ''}", t)
    # Décimales : « 2,5 »
    t = re.sub(r"\b(\d+),(\d+)\b", lambda m: f"{nombre(int(m[1]))} virgule {nombre(int(m[2]))}", t)
    # Unités
    t = re.sub(r"(\d+) ?%", r"\1 pour cent", t)
    t = re.sub(r"(\d+) ?km²", r"\1 kilomètres carrés", t)
    t = re.sub(r"(\d+) ?km\b", r"\1 kilomètres", t)
    t = re.sub(r"(\d+) ?m\b", r"\1 mètres", t)
    t = re.sub(r"(\d+) ?°C", r"\1 degrés", t)
    # Siècles : « 19e siècle »
    t = re.sub(r"\b(\d+)e siècle", lambda m: ("premier" if m[1] == "1" else
               nombre(int(m[1])).replace("cinq", "cinqu").replace("neuf", "neuv") + "ième") + " siècle"
               if m[1] != "1" else "premier siècle", t)
    # « 1er »
    t = re.sub(r"\b1er\b", "premier", t)
    # Nombres restants
    t = t.replace("av. J.-C.", "avant Jésus-Christ").replace("apr. J.-C.", "après Jésus-Christ")
    t = re.sub(r"(\d+)-(\d+)", r"\1 à \2", t)
    t = re.sub(r"(?:(?<=\s)|^)-(\d+)\b", lambda m: "moins " + nombre(int(m[1])), t)
    t = re.sub(r"\b\d+\b", lambda m: nombre(int(m[0])), t)
    return t


if __name__ == "__main__":
    for s in ["En 1883, à 9 h 02, 2 800 hommes", "20 %", "1 642 m et 636 km", "le 19e siècle",
              "71", "80", "91", "200", "1 000 000", "-52", "le 1er juillet", "2,5 millions", "1914-1918", "en 52 av. J.-C."]:
        print(s, "->", lire(s))
