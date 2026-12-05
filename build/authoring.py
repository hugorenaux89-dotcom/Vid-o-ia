"""Écriture compacte des quiz : un lot = un fichier Python dans batches/ qui appelle ces fonctions.
Niveaux automatiques 3 faciles / 3 moyens / 2 difficiles / 2 extrêmes ; formules de voix variées."""
import json, os, random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LV = ["FACILE"] * 3 + ["MOYEN"] * 3 + ["DIFFICILE"] * 2 + ["EXTREME"] * 2
NEXT = ["Et celui-là ?", "Au suivant !", "Attention !", "Et celle-là ?", "On enchaîne !", "Facile ?", "Concentre-toi !",
        "Allez !", "Le suivant !", "Et maintenant ?"]
CTA = ["Abonne-toi et like ! On continue !", "Un petit like, et abonne-toi ! On continue !",
       "Abonne-toi pour la suite ! Et like !", "Like et abonne-toi ! Allez, on continue !"]
CONCL = ["Alors, t'as combien ? Dis-le en commentaire !", "Ton score en commentaire !",
         "T'as eu combien ? Écris-le en commentaire !", "Alors, ton score ? Dis-le en commentaire !"]
PRAISE = {0: " Trop facile !", 2: " Bien joué !", 5: " Bravo !"}


def _write(slug, meta, qs, seed):
    r = random.Random(seed)
    assert len(qs) == 10, slug
    for i, q in enumerate(qs):
        q["level"] = LV[i]
        q.setdefault("source", "")
        if len(q["short"]) > 14:  # échelle : on raccourcit au mot près
            w = q["short"].split(); sh = w[0]
            for x in w[1:]:
                if len(sh + " " + x) > 14: break
                sh += " " + x
            q["short"] = sh[:14]
    qs[-1].setdefault("voice_q", "Le dernier !")
    d = dict(meta, questions=qs, cta_voice=r.choice(CTA), conclusion_voice=r.choice(CONCL))
    out = os.path.join(ROOT, "quizzes", slug)
    os.makedirs(out, exist_ok=True)
    json.dump(d, open(os.path.join(out, "quiz.json"), "w"), ensure_ascii=False, indent=1)


def _meta(title, logo, bg, screen, voice, qtext):
    return dict(title=title, logo=logo, bg=dict(type="emoji", items=bg), accroche_screen=screen,
                accroche_voice=voice, default_qtext=qtext)


def _praise(i, s):
    return s + PRAISE[i] if i in PRAISE and len(s) < 30 else s


def qcm(slug, title, logo, bg, screen, voice, items, qtext="A, B, C\nOU D ?"):
    """items : (emoji, question, [4 options], index_bonne, court, voix_réponse, source)"""
    qs = []
    for i, (em, prompt, opts, a, short, vr, src) in enumerate(items):
        qs.append(dict(media=dict(type="choices", emoji=em, prompt=prompt, options=opts, answer=a), short=short,
                       big=f"{'ABCD'[a]}. {opts[a].upper()}", voice_q=prompt, voice_r=_praise(i, vr), source=src))
    _write(slug, _meta(title, logo, bg, screen, voice, qtext), qs, slug)


def vf(slug, title, logo, bg, screen, voice, items):
    """items : (emoji, affirmation, vrai?, voix_réponse (sans « Vrai ! »), source)"""
    qs = []
    for i, (em, text, ok, vr, src) in enumerate(items):
        qs.append(dict(media=dict(type="truefalse", emoji=em, text=text, answer=ok), short="Vrai" if ok else "Faux",
                       big="VRAI !" if ok else "FAUX !", voice_q=text,
                       voice_r=("Vrai ! " if ok else "Faux ! ") + vr, source=src))
    _write(slug, _meta(title, logo, bg, screen, voice, "VRAI OU FAUX ?"), qs, slug)


def emo(slug, title, logo, bg, screen, voice, qtext, items):
    """items : (emojis, court, GRAND, voix_réponse) — devine à partir d'emojis"""
    r = random.Random(slug + "n")
    qs = []
    for i, (e, short, big, vr) in enumerate(items):
        q = dict(media=dict(type="emoji", text=e), short=short, big=big, voice_r=_praise(i, vr))
        if i not in (0, 3, 6, 8) and i != 9:
            q["voice_q"] = r.choice(NEXT)
        qs.append(q)
    _write(slug, _meta(title, logo, bg, screen, voice, qtext), qs, slug)


def txt(slug, title, logo, bg, screen, voice, qtext, items, size=62):
    """items : (texte écran, voix question, emoji révélé, court, GRAND, voix_réponse, texte révélé ou None)"""
    qs = []
    for i, (t, vq, rem, short, big, vr, rt) in enumerate(items):
        m = dict(type="text", text=t, reveal_emoji=rem, size=size)
        if rt:
            m["reveal_text"] = rt
        qs.append(dict(media=m, short=short, big=big, voice_q=vq, voice_r=_praise(i, vr)))
    _write(slug, _meta(title, logo, bg, screen, voice, qtext), qs, slug)
