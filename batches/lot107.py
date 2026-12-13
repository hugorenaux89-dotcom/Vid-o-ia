import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("intrus_qcm_3", "L'INTRUS", "🕵️", ["🕵️", "🔍", "❓", "🧠", "👀"], "QUI EST\nL'INTRUS ?",
    "Encore dix intrus cachés. Ouvre grand les yeux !", [
    ("🍴", "Qui est l'intrus ?", ["Casserole", "Couteau", "Fourchette", "Cuillère"], 0, "Casserole", "La casserole n'est pas un couvert !", ""),
    ("😀", "Qui est l'intrus ?", ["Genou", "Nez", "Bouche", "Oreille"], 0, "Genou", "Le genou n'est pas sur le visage !", ""),
    ("🌳", "Qui est l'intrus ?", ["Rose", "Sapin", "Chêne", "Bouleau"], 0, "Rose", "La rose n'est pas un arbre !", ""),
    ("🚆", "Qui est l'intrus ?", ["Avion", "Bus", "Train", "Métro"], 0, "Avion", "L'avion, le seul qui vole !", ""),
    ("🌧️", "Qui est l'intrus ?", ["Soleil", "Neige", "Grêle", "Pluie"], 0, "Soleil", "Le soleil ne tombe pas du ciel !", ""),
    ("🌎", "Qui est l'intrus ?", ["Égypte", "Canada", "Brésil", "Mexique"], 0, "Égypte", "L'Égypte n'est pas en Amérique !", ""),
    ("🔢", "Qui est l'intrus ?", ["Sept", "Douze", "Huit", "Quatre"], 0, "Sept", "Sept, le seul nombre impair !", ""),
    ("🚜", "Qui est l'intrus ?", ["Lion", "Cheval", "Vache", "Mouton"], 0, "Lion", "Le lion ne vit pas à la ferme !", ""),
    ("🎨", "Qui est l'intrus ?", ["Rond", "Rouge", "Vert", "Bleu"], 0, "Rond", "Rond, ce n'est pas une couleur !", ""),
    ("🎼", "Qui est l'intrus ?", ["Picasso", "Mozart", "Beethoven", "Chopin"], 0, "Picasso", "Picasso était peintre, pas musicien !", ""),
])

vf("moutons_vf", "VRAI OU FAUX", "🐑", ["🐑", "🌾", "🧶", "⛰️", "☁️"], "VRAI OU FAUX :\nLES MOUTONS !",
   "Vrai ou faux, spécial moutons. Ne t'endors pas en les comptant !", [
    ("🧶", "La laine d'un mouton domestique pousse sans s'arrêter.", True, "Il faut le tondre chaque année !", ""),
    ("🙂", "Les moutons peuvent reconnaître les visages d'autres moutons.", True, "Ils se souviennent de dizaines de visages !", ""),
    ("🦷", "Le mouton a des dents devant, en haut et en bas.", False, "Devant, il n'a des dents qu'en bas !", ""),
    ("👁️", "Les moutons ont des pupilles rectangulaires.", True, "Pour voir presque tout autour d'eux !", ""),
    ("🙃", "Un mouton tombé sur le dos peut avoir du mal à se relever.", True, "Avec sa laine lourde, il faut parfois l'aider !", ""),
    ("👤", "Les moutons préfèrent vivre seuls.", False, "Ils vivent en troupeau !", ""),
    ("🇳🇿", "En Nouvelle-Zélande, il y a plus de moutons que d'habitants.", True, "Plusieurs moutons par habitant !", ""),
    ("🌿", "Les moutons ruminent leur herbe.", True, "Ils la mâchent plusieurs fois !", ""),
    ("➡️", "Un mouton a tendance à suivre celui qui marche devant lui.", True, "D'où l'expression « suivre comme un mouton » !", ""),
    ("💧", "La laine du mouton contient une graisse qui repousse l'eau.", True, "C'est la lanoline !", ""),
])

r = random.Random(2033)
calcul(24, r)
suites(17, r)
