import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("intrus_qcm", "L'INTRUS", "🕵️", ["🕵️", "🔍", "❓", "🧠", "👀"], "TROUVE\nL'INTRUS !",
    "Dans chaque liste, un intrus se cache. À toi de le démasquer !", [
    ("🍎", "Qui est l'intrus ?", ["Carotte", "Pomme", "Poire", "Banane"], 0, "Carotte", "La carotte, c'est un légume !", ""),
    ("🌊", "Qui est l'intrus ?", ["Dauphin", "Requin", "Thon", "Saumon"], 0, "Dauphin", "Le dauphin, c'est un mammifère !", ""),
    ("🪐", "Qui est l'intrus ?", ["Lune", "Mars", "Vénus", "Jupiter"], 0, "Lune", "La Lune n'est pas une planète !", ""),
    ("📐", "Qui est l'intrus ?", ["Cube", "Carré", "Triangle", "Cercle"], 0, "Cube", "Le cube, c'est un volume !", ""),
    ("🎻", "Qui est l'intrus ?", ["Trompette", "Violon", "Guitare", "Harpe"], 0, "Trompette", "La trompette n'a pas de cordes !", ""),
    ("📅", "Qui est l'intrus ?", ["Juillet", "Lundi", "Mardi", "Jeudi"], 0, "Juillet", "Juillet, c'est un mois !", ""),
    ("🏛️", "Qui est l'intrus ?", ["Venise", "Rome", "Paris", "Madrid"], 0, "Venise", "Venise n'est pas une capitale !", ""),
    ("🦅", "Qui est l'intrus ?", ["Chauve-souris", "Aigle", "Pigeon", "Moineau"], 0, "Chauve-souris", "La chauve-souris n'est pas un oiseau !", ""),
    ("🔢", "Qui est l'intrus ?", ["Neuf", "Sept", "Onze", "Treize"], 0, "Neuf", "Neuf, le seul qui n'est pas un nombre premier !", ""),
    ("🦎", "Qui est l'intrus ?", ["Grenouille", "Tortue", "Serpent", "Lézard"], 0, "Grenouille", "La grenouille n'est pas un reptile !", ""),
])

vf("lapins_vf", "VRAI OU FAUX", "🐰", ["🐰", "🥕", "🌾", "👂", "🌙"], "VRAI OU FAUX :\nLES LAPINS !",
   "Vrai ou faux, spécial lapins. Saute dans le quiz !", [
    ("🦷", "Les dents du lapin poussent pendant toute sa vie.", True, "Il doit ronger pour les user !", ""),
    ("👀", "Le lapin peut voir presque tout autour de lui.", True, "Ses yeux sur les côtés surveillent tout !", ""),
    ("🎉", "Un lapin heureux peut faire des bonds en l'air.", True, "Il saute et se tortille de joie !", ""),
    ("🥕", "Les carottes sont la nourriture idéale du lapin.", False, "Il lui faut surtout du foin !", ""),
    ("🤢", "Le lapin ne peut pas vomir.", True, "Il faut bien surveiller ce qu'il mange !", ""),
    ("🦶", "Le lapin tape le sol avec sa patte pour donner l'alerte.", True, "Boum ! Attention, danger !", ""),
    ("🐇", "Le lièvre et le lapin sont exactement le même animal.", False, "Ce sont deux espèces différentes !", ""),
    ("👶", "Les bébés lapins naissent sans poils et les yeux fermés.", True, "Ce sont des lapereaux tout nus !", ""),
    ("🌙", "Le lapin dort toute la nuit, comme nous.", False, "Il est surtout actif à l'aube et au crépuscule !", ""),
    ("👂", "Un lapin peut tourner ses oreilles séparément.", True, "Chaque oreille écoute de son côté !", ""),
])

r = random.Random(2031)
calcul(22, r)
suites(15, r)
