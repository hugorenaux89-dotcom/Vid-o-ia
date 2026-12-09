"""Séries de calcul mental et de suites logiques générées (réponses calculées, donc toujours justes)."""
import sys, os, random
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, "..", "build"))
from authoring import _write, _meta
from num2words import num2words


def w(n):
    if isinstance(n, float) and not n.is_integer():
        a, b = f"{n:.1f}".split(".")
        return f"{num2words(int(a), lang='fr')} virgule {num2words(int(b), lang='fr')}"
    return num2words(int(n), lang="fr")


def op(r, lvl):
    if lvl == 0:
        k = r.choice("+-x")
        if k == "+": a, b = r.randint(3, 19), r.randint(3, 19); return f"{a} + {b}", f"{w(a)} plus {w(b)}", a + b
        if k == "-": a, b = r.randint(20, 60), r.randint(3, 19); return f"{a} − {b}", f"{w(a)} moins {w(b)}", a - b
        a, b = r.randint(2, 9), r.randint(2, 9); return f"{a} × {b}", f"{w(a)} fois {w(b)}", a * b
    if lvl == 1:
        k = r.choice(["x", "+", "/", "piege"])
        if k == "x": a, b = r.randint(11, 19), r.randint(3, 6); return f"{a} × {b}", f"{w(a)} fois {w(b)}", a * b
        if k == "+": a, b = r.randint(25, 89), r.randint(25, 89); return f"{a} + {b}", f"{w(a)} plus {w(b)}", a + b
        if k == "/": b, c = r.randint(3, 9), r.randint(4, 12); return f"{b * c} ÷ {b}", f"{w(b * c)} divisé par {w(b)}", c
        a, b, c = r.randint(2, 9), r.randint(2, 5), r.randint(2, 5)
        return f"{a} + {b} × {c}", f"Attention ! {w(a)} plus {w(b)} fois {w(c)}", a + b * c
    if lvl == 2:
        k = r.choice(["pct", "x", "sq"])
        if k == "pct":
            p = r.choice([10, 20, 25, 50]); n = r.choice([40, 60, 80, 120, 160, 200, 240, 300, 360, 400, 480])
            return f"{p} % de {n}", f"{w(p)} pour cent de {w(n)}", n * p // 100
        if k == "sq": a = r.randint(11, 15); return f"{a}²", f"{w(a)} au carré", a * a
        a, b = r.randint(12, 29), r.randint(11, 19); return f"{a} × {b}", f"{w(a)} fois {w(b)}", a * b
    k = r.choice(["x", "sum", "mix"])
    if k == "x": a, b = r.randint(23, 49), r.randint(12, 19); return f"{a} × {b}", f"{w(a)} fois {w(b)}", a * b
    if k == "sum": n = r.choice([10, 12, 15, 20]); return f"1 + 2 + … + {n}", f"La somme des nombres de un à {w(n)}", n * (n + 1) // 2
    a, b, c = r.randint(3, 9), r.randint(11, 19), r.randint(2, 9)
    return f"({a} + {b}) × {c}", f"{w(a)} plus {w(b)}, le tout fois {w(c)}", (a + b) * c


def calcul(k, r):
    lv = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3]
    qs, seen = [], set()
    for i, l in enumerate(lv):
        while True:
            t, v, res = op(r, l)
            if t not in seen: seen.add(t); break
        vq = (v[0].upper() + v[1:]) + " ?"
        if i == 9: vq = "Le dernier ! " + vq
        qs.append(dict(media=dict(type="text", text=f"{t} = ?", reveal_emoji="🔥" if l == 3 else "✅", size=95, reveal_text=f"{t} = {res}"),
                       short=str(res), big=str(res), voice_q=vq, voice_r=w(res).capitalize() + " !"))
    acc = [("10 CALCULS :\nSANS CALCULATRICE !", "Dix calculs, sans calculatrice !"), ("CALCUL MENTAL :\nTU TIENS JUSQU'AU BOUT ?", "Calcul mental. Tu tiens jusqu'au bout ?"),
           ("TON CERVEAU\nEST-IL RAPIDE ?", "Ton cerveau est-il rapide ? Dix calculs !")][k % 3]
    _write(f"calcul_serie_{k:02d}", _meta("CALCUL MENTAL", "🧮", ["🧮", "➕", "✖️", "🧠", "🔢"], acc[0], acc[1], "COMBIEN\nÇA FAIT ?"), qs, f"m{k}")


def suites(k, r):
    def s0():
        a, d = r.randint(1, 9), r.choice([2, 3, 4, 5, 10]); return [a + d * i for i in range(5)]
    def s1():
        a, d = r.randint(50, 99), r.choice([3, 4, 5, 6, 7]); return [a - d * i for i in range(5)]
    def s2():
        a, q = r.randint(1, 4), r.choice([2, 3]); return [a * q ** i for i in range(5)]
    def s3():
        a, d = r.randint(1, 5), r.randint(1, 3); out = [a]
        for i in range(4): out.append(out[-1] + d + i)
        return out
    def s4():
        b = r.randint(1, 3); return [(b + i) ** 2 for i in range(5)]
    def s5():
        a, b = r.randint(1, 4), r.randint(2, 6); out = [a, b]
        for _ in range(4): out.append(out[-1] + out[-2])
        return out
    gens = [s0, s0, s1, s0, s2, s3, s4, s2, s5, s3]
    qs, seen = [], set()
    for i, g in enumerate(gens):
        while True:
            seq = g()
            if tuple(seq) not in seen: seen.add(tuple(seq)); break
        shown, ans = seq[:-1], seq[-1]
        txt = ", ".join(map(str, shown)) + ", ?"
        vq = ", ".join(w(x) for x in shown) + "..."
        vq = vq[0].upper() + vq[1:]
        if i == 9: vq = "Le dernier ! " + vq
        qs.append(dict(media=dict(type="text", text=txt, reveal_emoji="💡", size=85, reveal_text=", ".join(map(str, seq))),
                       short=str(ans), big=str(ans), voice_q=vq, voice_r=w(ans).capitalize() + " !"))
    _write(f"suites_serie_{k:02d}", _meta("LOGIQUE", "🔢", ["🔢", "🧠", "❓", "➡️", "💡"], "QUEL NOMBRE\nVIENT ENSUITE ?",
                                           "Quel nombre vient ensuite ? Dix suites !", "LE SUIVANT ?"), qs, f"s{k}")


if __name__ == "__main__":
    r = random.Random(77)
    for k in range(1, 16): calcul(k, r)
    for k in range(1, 9): suites(k, r)
    print("ok")
