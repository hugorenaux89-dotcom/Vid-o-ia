import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("expressions_couleurs_qcm", "EXPRESSIONS", "🎨", ["🎨", "🔴", "🔵", "⚫", "⚪"], "QUELLE\nCOULEUR ?",
    "Dix expressions avec des couleurs. Complète-les sans rougir !", [
    ("🌑", "Travailler sans être déclaré, c'est travailler au…", ["Noir", "Blanc", "Gris", "Vert"], 0, "Noir", "Travailler au noir !", ""),
    ("😱", "Avoir une peur…", ["Bleue", "Verte", "Rouge", "Grise"], 0, "Bleue", "Une peur bleue !", ""),
    ("🌙", "Quand on ne dort pas de la nuit, on passe une nuit…", ["Blanche", "Noire", "Grise", "Bleue"], 0, "Blanche", "Une nuit blanche !", ""),
    ("😢", "Quand on est triste, on broie du…", ["Noir", "Gris", "Blanc", "Bleu"], 0, "Noir", "On broie du noir !", ""),
    ("😡", "Quand on se met très en colère, on voit…", ["Rouge", "Vert", "Jaune", "Violet"], 0, "Rouge", "On voit rouge !", ""),
    ("🌹", "Quand on est optimiste, on voit la vie en…", ["Rose", "Bleu", "Vert", "Or"], 0, "Rose", "La vie en rose !", ""),
    ("🤢", "Quand on a très peur ou mal au cœur, on est vert de…", ["Peur", "Joie", "Rage", "Faim"], 0, "Peur", "Vert de peur !", ""),
    ("👻", "Quand on est très pâle, on est blanc comme…", ["Un linge", "Un nuage", "Du lait", "La neige"], 0, "Un linge", "Blanc comme un linge !", ""),
    ("👑", "Quelqu'un de noble a le sang…", ["Bleu", "Rouge", "Doré", "Vert"], 0, "Bleu", "Il a le sang bleu !", ""),
    ("🚦", "Quand on reçoit l'autorisation, on a le feu…", ["Vert", "Rouge", "Orange", "Blanc"], 0, "Vert", "On a le feu vert !", ""),
])

vf("rire_vf", "VRAI OU FAUX", "😂", ["😂", "😄", "🤣", "🐀", "🧠"], "VRAI OU FAUX :\nLE RIRE !",
   "Vrai ou faux, spécial rire et sourire. Essaie de ne pas rigoler !", [
    ("🐀", "Les rats rient quand on les chatouille.", True, "Ils poussent des petits cris de joie !", ""),
    ("⏱️", "Un fou rire peut durer plusieurs minutes.", True, "Et il est très difficile de l'arrêter !", ""),
    ("👶", "Les bébés rient avant de savoir parler.", True, "Dès l'âge de trois ou quatre mois !", ""),
    ("🦍", "Les gorilles et les chimpanzés peuvent rire.", True, "Surtout quand ils jouent ensemble !", ""),
    ("👥", "On rit plus souvent seul qu'avec d'autres personnes.", False, "On rit bien plus souvent en groupe !", ""),
    ("💪", "Rire fait travailler les muscles du ventre.", True, "Un bon fou rire, c'est presque du sport !", ""),
    ("🧘", "Il existe des clubs où l'on rit sans raison, pour la santé.", True, "C'est le yoga du rire, né en Inde !", ""),
    ("😊", "Il faut plus de muscles pour sourire que pour froncer les sourcils.", False, "C'est une légende, ça dépend des personnes !", ""),
    ("🌍", "Le sourire est compris partout dans le monde.", True, "C'est une expression universelle !", ""),
    ("🐬", "Les dauphins émettent des sons quand ils jouent, comme un rire.", True, "Ça leur sert à montrer que c'est un jeu !", ""),
])

emo("bebe_emojis", "BÉBÉ", "👶", ["👶", "🍼", "🧸", "🚼", "💤"], "10 OBJETS\nDE BÉBÉ !",
    "Dix objets de bébé cachés dans les émojis. Chut, il dort !", "QUOI ?", [
    ("🍼🥛👶", "Biberon", "LE\nBIBERON", "C'est le biberon !"),
    ("👶👄🔘", "Tétine", "LA\nTÉTINE", "C'est la tétine !"),
    ("👶🧻🚼", "Couche", "LA\nCOUCHE", "C'est la couche !"),
    ("👶🛞🚶", "Poussette", "LA\nPOUSSETTE", "C'est la poussette !"),
    ("👶🛏️💤", "Berceau", "LE\nBERCEAU", "C'est le berceau !"),
    ("👶🔔🎶", "Hochet", "LE\nHOCHET", "C'est le hochet !"),
    ("👶🍲👕", "Bavoir", "LE\nBAVOIR", "C'est le bavoir !"),
    ("🥕🫙🥄", "Petit pot", "LE PETIT\nPOT", "C'est le petit pot !"),
    ("👶🛁🦆", "Baignoire", "LA BAIGNOIRE\nDE BÉBÉ", "C'est la baignoire de bébé !"),
    ("👶🪑🍽️", "Chaise haute", "LA CHAISE\nHAUTE", "C'est la chaise haute !"),
])

qcm("metros_monde_qcm", "MÉTROS", "🚇", ["🚇", "🚉", "🎫", "🗺️", "🏙️"], "QUE SAIS-TU\nDES MÉTROS ?",
    "Dix questions sur les métros du monde. Attention à la fermeture des portes !", [
    ("🇫🇷", "En quelle année a ouvert le métro de Paris ?", ["1900", "1850", "1950", "1920"], 0, "1900", "En mille neuf cent, pour l'Exposition universelle !", ""),
    ("🇷🇺", "Quel métro est célèbre pour ses stations comme des palais ?", ["Moscou", "Berlin", "Madrid", "Lisbonne"], 0, "Moscou", "C'est le métro de Moscou !", ""),
    ("🇯🇵", "Dans quelle ville des employés poussent les gens dans les rames ?", ["Tokyo", "Londres", "Rome", "Montréal"], 0, "Tokyo", "C'est à Tokyo !", ""),
    ("🇫🇷", "Quelle ville française a eu le premier métro automatique en France ?", ["Lille", "Paris", "Lyon", "Toulouse"], 0, "Lille", "C'est Lille, avec le VAL !", ""),
    ("🛞", "Avec quoi roulent certains métros parisiens ?", ["Des pneus", "Des chenilles", "Des skis", "Des patins"], 0, "Des pneus", "Avec des pneus !", ""),
    ("🇺🇸", "Comment appelle-t-on le métro à New York ?", ["Le subway", "Le tube", "Le métro", "L'U-Bahn"], 0, "Subway", "C'est le seubouè !", ""),
    ("🇩🇪", "Comment appelle-t-on le métro à Berlin ?", ["L'U-Bahn", "Le subway", "Le tube", "Le Metro"], 0, "U-Bahn", "C'est le ou-bâne !", ""),
    ("🎨", "Quel métro est surnommé « la plus longue galerie d'art du monde » ?", ["Stockholm", "Paris", "Madrid", "Tokyo"], 0, "Stockholm", "C'est le métro de Stockholm !", ""),
    ("🇨🇳", "Quelle ville a le plus long réseau de métro du monde ?", ["Shanghai", "Londres", "Paris", "New York"], 0, "Shanghai", "C'est Shanghai !", ""),
    ("🎵", "Quel style d'entrée décore les vieilles bouches du métro de Paris ?", ["L'Art nouveau", "Le gothique", "Le baroque", "Le roman"], 0, "Art nouveau", "C'est l'Art nouveau, d'Hector Guimard !", ""),
])
