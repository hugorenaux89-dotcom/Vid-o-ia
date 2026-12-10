import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("animaux_ferme_qcm", "LA FERME", "🐓", ["🐓", "🐄", "🐖", "🐑", "🚜"], "10 QUESTIONS\nSUR LA FERME !",
    "Dix questions sur les animaux de la ferme. Bottes aux pieds !", [
    ("🐄", "Quel animal nous donne la majorité du lait ?", ["La chèvre", "La vache", "La brebis", "La jument"], 1, "La vache", "C'est la vache !", ""),
    ("🐓", "Comment s'appelle le mâle de la poule ?", ["Le coq", "Le dindon", "Le jars", "Le canard"], 0, "Le coq", "C'est le coq !", ""),
    ("🐖", "Comment s'appelle la femelle du cochon ?", ["La truie", "La laie", "La jument", "La génisse"], 0, "La truie", "C'est la truie !", ""),
    ("🐑", "Que tond-on sur le mouton ?", ["Sa corne", "Sa laine", "Ses sabots", "Sa queue"], 1, "Sa laine", "On tond sa laine !", ""),
    ("🦆", "Comment s'appelle le mâle de l'oie ?", ["Le jars", "Le canard", "Le dindon", "Le coq"], 0, "Le jars", "C'est le jars !", ""),
    ("🐴", "Comment s'appelle la femelle du cheval ?", ["La jument", "L'ânesse", "La pouliche", "La truie"], 0, "La jument", "C'est la jument !", ""),
    ("🥚", "Combien de jours met un œuf de poule pour éclore ?", ["7 jours", "21 jours", "40 jours", "60 jours"], 1, "21 jours", "Environ vingt et un jours !", ""),
    ("🐐", "Avec le lait de quel animal fait-on le crottin de Chavignol ?", ["Vache", "Chèvre", "Brebis", "Bufflonne"], 1, "Chèvre", "Avec du lait de chèvre !", ""),
    ("🐮", "Comment appelle-t-on une jeune vache qui n'a pas eu de veau ?", ["Une génisse", "Une taure", "Une brebis", "Une ânesse"], 0, "Génisse", "Une génisse !", ""),
    ("🐷", "Le cochon se roule dans la boue pour...", ["S'amuser", "Se rafraîchir", "Se nourrir", "Dormir"], 1, "Se rafraîchir", "Pour se rafraîchir, il ne transpire presque pas !", ""),
])

vf("cinema_vf", "VRAI OU FAUX", "🎬", ["🎬", "🍿", "🎥", "🎞️", "⭐"], "VRAI OU FAUX :\nLE CINÉMA !",
   "Vrai ou faux, spécial cinéma. Moteur, action !", [
    ("🇫🇷", "Le cinéma a été inventé en France par les frères Lumière.", True, "En mille huit cent quatre-vingt-quinze !", ""),
    ("🍿", "Le pop-corn est vendu au cinéma depuis plus de cent ans.", False, "Il s'est répandu dans les années trente !", ""),
    ("🎞️", "Les premiers films étaient muets.", True, "Le son est arrivé vers mille neuf cent vingt-sept !", ""),
    ("🏆", "La récompense la plus célèbre du cinéma américain s'appelle l'Oscar.", True, "Une statuette dorée !", ""),
    ("🌴", "Le Festival de Cannes donne la Palme d'or.", True, "La récompense suprême à Cannes !", ""),
    ("🎥", "Un film est une suite d'images fixes.", True, "Vingt-quatre images par seconde !", ""),
    ("🇮🇳", "L'Inde produit plus de films que n'importe quel autre pays.", True, "Grâce à Bollywood et ses voisins !", ""),
    ("🦖", "Les dinosaures des films sont toujours de vrais robots.", False, "Ce sont souvent des images de synthèse !", ""),
    ("🎭", "Un cascadeur remplace parfois l'acteur dans les scènes dangereuses.", True, "Pour éviter les blessures !", ""),
    ("📽️", "La 3D au cinéma existe depuis les années cinquante.", True, "Avec des lunettes bleues et rouges !", ""),
])

txt("calcul_rapide", "CALCUL RAPIDE", "⚡", ["⚡", "🧮", "🧠", "➕", "✖️"], "10 CALCULS\nÉCLAIR !",
    "Dix calculs éclair. Tu as cinq secondes à chaque fois !", "COMBIEN\nÇA FAIT ?", [
    ("25 + 25 = ?", "Vingt-cinq plus vingt-cinq ?", "✅", "50", "50", "Ça fait cinquante !", "25 + 25 = 50"),
    ("6 × 7 = ?", "Six fois sept ?", "✅", "42", "42", "Ça fait quarante-deux !", "6 × 7 = 42"),
    ("100 − 37 = ?", "Cent moins trente-sept ?", "✅", "63", "63", "Ça fait soixante-trois !", "100 − 37 = 63"),
    ("12 × 5 = ?", "Douze fois cinq ?", "✅", "60", "60", "Ça fait soixante !", "12 × 5 = 60"),
    ("81 ÷ 9 = ?", "Quatre-vingt-un divisé par neuf ?", "✅", "9", "9", "Ça fait neuf !", "81 ÷ 9 = 9"),
    ("15 × 4 = ?", "Quinze fois quatre ?", "✅", "60", "60", "Ça fait soixante !", "15 × 4 = 60"),
    ("250 + 375 = ?", "Deux cent cinquante plus trois cent soixante-quinze ?", "✅", "625", "625", "Ça fait six cent vingt-cinq !", "250 + 375 = 625"),
    ("13 × 13 = ?", "Treize fois treize ?", "✅", "169", "169", "Ça fait cent soixante-neuf !", "13 × 13 = 169"),
    ("1000 ÷ 8 = ?", "Mille divisé par huit ?", "✅", "125", "125", "Ça fait cent vingt-cinq !", "1000 ÷ 8 = 125"),
    ("17 × 6 = ?", "Le dernier ! Dix-sept fois six ?", "✅", "102", "102", "Ça fait cent deux !", "17 × 6 = 102"),
], size=110)
