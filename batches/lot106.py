import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("intrus_qcm_2", "L'INTRUS", "🕵️", ["🕵️", "🔍", "❓", "🧠", "👀"], "TROUVE\nL'INTRUS !",
    "Dix listes, dix intrus. Sauras-tu tous les trouver ?", [
    ("🐜", "Qui est l'intrus ?", ["Araignée", "Fourmi", "Abeille", "Mouche"], 0, "Araignée", "L'araignée n'est pas un insecte !", ""),
    ("💰", "Qui est l'intrus ?", ["Kilo", "Euro", "Dollar", "Yen"], 0, "Kilo", "Le kilo n'est pas une monnaie !", ""),
    ("🌊", "Qui est l'intrus ?", ["Méditerranée", "Pacifique", "Atlantique", "Indien"], 0, "Méditerranée", "La Méditerranée est une mer, pas un océan !", ""),
    ("🍂", "Qui est l'intrus ?", ["Décembre", "Hiver", "Été", "Automne"], 0, "Décembre", "Décembre, c'est un mois !", ""),
    ("⚽", "Qui est l'intrus ?", ["Judo", "Football", "Tennis", "Basket"], 0, "Judo", "Le judo se joue sans balle !", ""),
    ("🦅", "Qui est l'intrus ?", ["Autruche", "Aigle", "Hirondelle", "Mouette"], 0, "Autruche", "L'autruche ne vole pas !", ""),
    ("⛏️", "Qui est l'intrus ?", ["Bois", "Fer", "Or", "Argent"], 0, "Bois", "Le bois n'est pas un métal !", ""),
    ("🔨", "Qui est l'intrus ?", ["Fourchette", "Marteau", "Tournevis", "Scie"], 0, "Fourchette", "La fourchette n'est pas un outil de bricolage !", ""),
    ("🐯", "Qui est l'intrus ?", ["Loup", "Lion", "Tigre", "Panthère"], 0, "Loup", "Le loup n'est pas un félin !", ""),
    ("🏞️", "Qui est l'intrus ?", ["Sahara", "Nil", "Amazone", "Danube"], 0, "Sahara", "Le Sahara est un désert, pas un fleuve !", ""),
])

vf("pigeons_vf", "VRAI OU FAUX", "🐦", ["🐦", "🏙️", "✉️", "🌾", "🕊️"], "VRAI OU FAUX :\nLES PIGEONS !",
   "Vrai ou faux, spécial pigeons. Roucoule ta réponse !", [
    ("✉️", "Des pigeons ont porté des messages pendant les guerres.", True, "Certains ont même reçu des médailles !", ""),
    ("🥤", "Le pigeon boit en aspirant l'eau, comme avec une paille.", True, "Contrairement à la plupart des oiseaux !", ""),
    ("👓", "Le pigeon voit moins bien que l'humain.", False, "Il voit même des couleurs invisibles pour nous !", ""),
    ("🕊️", "Les pigeons et les colombes sont de la même famille.", True, "Ce sont des cousins très proches !", ""),
    ("🍼", "Les parents pigeons nourrissent leurs petits avec une sorte de lait.", True, "On l'appelle le lait de pigeon !", ""),
    ("🏙️", "Les pigeons ont toujours vécu en ville.", False, "Ils vivaient d'abord sur les falaises !", ""),
    ("💨", "Un pigeon peut voler à plus de cent kilomètres à l'heure.", True, "Aussi vite qu'une voiture sur l'autoroute !", ""),
    ("🚶", "Le pigeon bouge la tête en marchant pour mieux voir.", True, "Sa tête reste immobile un instant à chaque pas !", ""),
    ("🥚", "Un pigeon pond des dizaines d'œufs à la fois.", False, "Seulement un ou deux œufs !", ""),
    ("🙂", "Le pigeon peut reconnaître des visages humains.", True, "Il se souvient des gens gentils et des méchants !", ""),
])

r = random.Random(2032)
calcul(23, r)
suites(16, r)
