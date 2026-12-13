import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("sports_combat_qcm", "COMBAT", "🥋", ["🥋", "🥊", "🤼", "🏆", "💪"], "SPORTS DE\nCOMBAT !",
    "Dix questions sur les sports de combat. En garde !", [
    ("🥋", "Quelle couleur de ceinture porte un débutant au judo ?", ["Blanche", "Noire", "Rouge", "Verte"], 0, "Blanche", "C'est la ceinture blanche !", ""),
    ("🥊", "Comment s'appelle l'espace où combattent les boxeurs ?", ["Le ring", "Le tatami", "La piste", "Le court"], 0, "Le ring", "C'est le ring, avec ses cordes !", ""),
    ("🟩", "Sur quel tapis se pratique le judo ?", ["Le tatami", "Le ring", "Le gazon", "Le parquet"], 0, "Tatami", "Sur le tatami !", ""),
    ("🤼", "Dans quel sport faut-il plaquer les deux épaules de l'adversaire au sol ?", ["La lutte", "La boxe", "Le karaté", "Le kickboxing"], 0, "La lutte", "C'est la lutte !", ""),
    ("🇫🇷", "Quel sport de combat français utilise les poings et les pieds ?", ["La savate", "Le karaté", "Le sumo", "L'aïkido"], 0, "Savate", "C'est la savate, la boxe française !", ""),
    ("🔔", "Comment s'appelle une manche en boxe ?", ["Un round", "Un set", "Un quart-temps", "Une mi-temps"], 0, "Round", "C'est un round !", ""),
    ("⚖️", "En boxe, comment classe-t-on les combattants ?", ["Par leur poids", "Par leur âge", "Par leur taille", "Par leur couleur"], 0, "Par le poids", "Par leur poids, en catégories !", ""),
    ("🦷", "Que porte un boxeur pour protéger ses dents ?", ["Un protège-dents", "Un casque de vélo", "Des lunettes", "Un bonnet"], 0, "Protège-dents", "Un protège-dents !", ""),
    ("🙇", "Que fait-on avant et après un combat de judo ?", ["On salue", "On chante", "On court", "On mange"], 0, "On salue", "On salue son adversaire !", ""),
    ("🥋", "Quelle est la couleur de ceinture la plus célèbre des experts ?", ["Noire", "Rose", "Blanche", "Jaune"], 0, "Noire", "C'est la ceinture noire !", ""),
])

vf("dauphins_vf", "VRAI OU FAUX", "🐬", ["🐬", "🌊", "🐟", "💙", "🫧"], "VRAI OU FAUX :\nDAUPHINS !",
   "Vrai ou faux, spécial dauphins. Plonge avec nous !", [
    ("😴", "Les dauphins dorment avec une moitié du cerveau éveillée.", True, "Une moitié se repose, l'autre surveille !", ""),
    ("🎵", "Chaque dauphin a un sifflement qui lui sert de prénom.", True, "Un sifflement unique, comme un nom !", ""),
    ("👄", "Le dauphin respire par la bouche.", False, "Il respire par l'évent, sur sa tête !", ""),
    ("🐋", "L'orque fait partie de la famille des dauphins.", True, "C'est le plus grand des dauphins !", ""),
    ("🏞️", "Certains dauphins vivent dans les rivières.", True, "Comme le dauphin rose d'Amazonie !", ""),
    ("💧", "Les dauphins boivent beaucoup d'eau de mer.", False, "Ils tirent l'eau de leur nourriture !", ""),
    ("👶", "Un bébé dauphin naît la queue en premier.", True, "Pour ne pas se noyer à la naissance !", ""),
    ("🦷", "Les dauphins n'ont pas de dents.", False, "Certains ont près de cent dents pointues !", ""),
    ("👥", "Les dauphins vivent toujours seuls.", False, "Ils vivent en groupes !", ""),
    ("🪞", "Les dauphins peuvent se reconnaître dans un miroir.", True, "Ils sont très intelligents !", ""),
])

emo("mots_composes_emojis_2", "MOTS COMPOSÉS", "🔗", ["🔗", "🧩", "🔤", "➕", "💡"], "10 MOTS\nCOMPOSÉS !",
    "Dix mots composés cachés dans les émojis. Assemble les morceaux !", "QUOI ?", [
    ("💥🌰", "Casse-noisette", "CASSE-\nNOISETTE", "C'est le casse-noisette !"),
    ("🚪🔑", "Porte-clés", "PORTE-\nCLÉS", "C'est le porte-clés !"),
    ("📌❄️🌼", "Perce-neige", "PERCE-\nNEIGE", "C'est le perce-neige, une fleur d'hiver !"),
    ("🗜️🍋", "Presse-agrumes", "PRESSE-\nAGRUMES", "C'est le presse-agrumes !"),
    ("🧽🧻", "Essuie-tout", "ESSUIE-\nTOUT", "C'est l'essuie-tout !"),
    ("🧰💪💰", "Coffre-fort", "COFFRE-\nFORT", "C'est le coffre-fort !"),
    ("🐟🌕", "Poisson-lune", "POISSON-\nLUNE", "C'est le poisson-lune !"),
    ("⬆️🗣️🔊", "Haut-parleur", "HAUT-\nPARLEUR", "C'est le haut-parleur !"),
    ("🚢✈️", "Porte-avions", "PORTE-\nAVIONS", "C'est le porte-avions !"),
    ("🛏️🧣", "Couvre-lit", "COUVRE-\nLIT", "C'est le couvre-lit !"),
])

qcm("jeux_olympiques_qcm", "JEUX OLYMPIQUES", "🏅", ["🏅", "🥇", "🔥", "🏃", "🏟️"], "SPÉCIAL\nJEUX OLYMPIQUES !",
    "Dix questions sur les Jeux olympiques. Que les meilleurs gagnent !", [
    ("🔥", "Comment s'appelle le feu porté jusqu'au stade ?", ["La flamme olympique", "La torche magique", "Le feu du stade", "L'étincelle d'or"], 0, "Flamme olympique", "C'est la flamme olympique !", ""),
    ("🥈", "Quelle médaille reçoit le deuxième ?", ["L'argent", "L'or", "Le bronze", "Le cuivre"], 0, "Argent", "La médaille d'argent !", ""),
    ("📅", "Tous les combien d'années ont lieu les Jeux d'été ?", ["Quatre ans", "Deux ans", "Un an", "Dix ans"], 0, "Quatre ans", "Tous les quatre ans !", ""),
    ("🗼", "Quelle ville française a accueilli les Jeux d'été en deux mille vingt-quatre ?", ["Paris", "Lyon", "Marseille", "Nice"], 0, "Paris", "C'est Paris !", ""),
    ("⛷️", "Quelle ville française a accueilli les Jeux d'hiver en mille neuf cent quatre-vingt-douze ?", ["Albertville", "Grenoble", "Chamonix", "Annecy"], 0, "Albertville", "C'est Albertville, en Savoie !", ""),
    ("🏃", "Quelle course olympique est la plus longue ?", ["Le marathon", "Le sprint", "Le relais", "Le cent mètres"], 0, "Marathon", "C'est le marathon !", ""),
    ("🗣️", "Quelle est la devise olympique ?", ["Plus vite, plus haut, plus fort", "Toujours premier", "Un pour tous", "Jamais seul"], 0, "Plus vite, plus haut, plus fort", "Plus vite, plus haut, plus fort !", ""),
    ("🎩", "Quel Français a recréé les Jeux olympiques modernes ?", ["Pierre de Coubertin", "Victor Hugo", "Louis Pasteur", "Jules Verne"], 0, "Coubertin", "C'est Pierre de Coubertin !", ""),
    ("🥉", "Quelle médaille reçoit le troisième ?", ["Le bronze", "L'argent", "L'or", "Le fer"], 0, "Bronze", "La médaille de bronze !", ""),
    ("♿", "Comment s'appellent les Jeux des athlètes en situation de handicap ?", ["Les Jeux paralympiques", "Les Jeux mondiaux", "Les Jeux d'été", "Les Jeux juniors"], 0, "Paralympiques", "Les Jeux paralympiques !", ""),
])
