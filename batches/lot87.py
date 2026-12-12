import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("surnoms_pays_qcm", "SURNOMS", "🌍", ["🌍", "🗺️", "🏳️", "✈️", "🧭"], "QUEL PAYS\nSE CACHE ?",
    "Dix surnoms de pays, à toi de les deviner. Tour du monde express !", [
    ("🌅", "Quel pays est surnommé le pays du Soleil-Levant ?", ["Le Japon", "La Chine", "L'Inde", "La Corée du Sud"], 0, "Japon", "C'est le Japon !", ""),
    ("🌄", "Quel pays est surnommé le pays du Matin calme ?", ["La Corée", "Le Japon", "Le Viêt Nam", "La Mongolie"], 0, "Corée", "C'est la Corée !", ""),
    ("💧", "Quel pays est surnommé le pays des mille lacs ?", ["La Finlande", "La Suisse", "Le Canada", "La Suède"], 0, "Finlande", "C'est la Finlande !", ""),
    ("🌲", "Quel pays a un cèdre sur son drapeau et en tire son surnom ?", ["Le Liban", "Le Canada", "Le Maroc", "La Syrie"], 0, "Liban", "C'est le Liban, le pays du Cèdre !", ""),
    ("🎩", "Quel pays est représenté par l'Oncle Sam ?", ["Les États-Unis", "Le Royaume-Uni", "L'Australie", "Le Canada"], 0, "États-Unis", "Ce sont les États-Unis !", ""),
    ("🐉", "Quel petit pays est surnommé le pays du Dragon-Tonnerre ?", ["Le Bhoutan", "Le Népal", "Le Tibet", "Le Laos"], 0, "Bhoutan", "C'est le Bhoutan !", ""),
    ("☁️", "Quel pays est surnommé le pays du long nuage blanc ?", ["La Nouvelle-Zélande", "L'Islande", "La Norvège", "Le Chili"], 0, "Nouvelle-Zélande", "C'est la Nouvelle-Zélande !", ""),
    ("😊", "Quel pays est surnommé le pays du sourire ?", ["La Thaïlande", "Le Brésil", "L'Italie", "Le Mexique"], 0, "Thaïlande", "C'est la Thaïlande !", ""),
    ("🌞", "Quel pays est surnommé le pays du soleil de minuit ?", ["La Norvège", "L'Espagne", "L'Égypte", "Le Portugal"], 0, "Norvège", "C'est la Norvège !", ""),
    ("🇫🇷", "Quel pays est surnommé l'Hexagone ?", ["La France", "La Belgique", "L'Espagne", "Le Luxembourg"], 0, "France", "C'est la France, avec ses six côtés !", ""),
])

vf("chauves_souris_vf", "VRAI OU FAUX", "🦇", ["🦇", "🌙", "🦟", "🏚️", "🔊"], "VRAI OU FAUX :\nCHAUVES-SOURIS !",
   "Vrai ou faux, spécial chauves-souris. Attention, elles sortent la nuit !", [
    ("🦇", "La chauve-souris est le seul mammifère qui vole vraiment.", True, "Les autres ne font que planer !", ""),
    ("🙃", "Les chauves-souris dorment la tête en bas.", True, "Suspendues par les pattes !", ""),
    ("🔊", "Les chauves-souris se repèrent grâce à l'écho de leurs cris.", True, "C'est l'écholocation !", ""),
    ("🍌", "Certaines chauves-souris mangent des fruits.", True, "Comme la roussette, très gourmande !", ""),
    ("🧛", "Toutes les chauves-souris boivent du sang.", False, "Seulement trois espèces, en Amérique !", ""),
    ("👐", "Les ailes de la chauve-souris sont des mains géantes.", True, "La peau est tendue entre ses longs doigts !", ""),
    ("🌍", "On trouve des chauves-souris sur presque tous les continents.", True, "Partout sauf en Antarctique !", ""),
    ("😴", "En hiver, beaucoup de chauves-souris hibernent.", True, "Elles dorment jusqu'au printemps !", ""),
    ("🐭", "La chauve-souris est une souris avec des ailes.", False, "Ce n'est pas du tout une souris !", ""),
    ("🐝", "Certaines chauves-souris pollinisent des fleurs.", True, "Comme les abeilles, mais la nuit !", ""),
])

emo("coiffeur_emojis", "COIFFEUR", "💇", ["💇", "✂️", "💈", "🪮", "💨"], "10 TRUCS\nDU COIFFEUR !",
    "Dix objets du salon de coiffure cachés dans les émojis. Une petite coupe ?", "QUOI ?", [
    ("🪖💨💇‍♀️", "Casque séchoir", "LE CASQUE\nSÉCHOIR", "C'est le casque séchoir !"),
    ("🪮⭕💨", "Brosse ronde", "LA BROSSE\nRONDE", "C'est la brosse ronde !"),
    ("🌀💇‍♀️🎀", "Bigoudis", "LES\nBIGOUDIS", "Ce sont les bigoudis !"),
    ("🔥📏💇", "Lisseur", "LE\nLISSEUR", "C'est le lisseur !"),
    ("💈🔴⚪", "Enseigne du barbier", "L'ENSEIGNE\nDU BARBIER", "C'est l'enseigne du barbier !"),
    ("🎀💇‍♀️🔗", "Chouchou", "LE\nCHOUCHOU", "C'est le chouchou pour les cheveux !"),
    ("🧑‍🦰🎨🖌️", "Coloration", "LA\nCOLORATION", "C'est la coloration !"),
    ("💺🔄💇", "Fauteuil", "LE FAUTEUIL\nDU COIFFEUR", "C'est le fauteuil du coiffeur !"),
    ("🫙💧✨", "Gel", "LE GEL", "C'est le gel coiffant !"),
    ("🧣💇☂️", "Cape", "LA CAPE\nDE COUPE", "C'est la cape de coupe !"),
])

qcm("termes_cuisine_qcm", "CUISINE", "👨‍🍳", ["👨‍🍳", "🔪", "🍳", "🥄", "🔥"], "QUE VEUT\nDIRE CE MOT ?",
    "Dix mots des cuisiniers, à toi de les comprendre. Tablier obligatoire !", [
    ("🔪", "Que veut dire « émincer » ?", ["Couper en fines tranches", "Faire bouillir", "Mélanger", "Saler"], 0, "Fines tranches", "Couper en fines tranches !", ""),
    ("🍲", "Que veut dire « mijoter » ?", ["Cuire doucement longtemps", "Cuire très vite", "Congeler", "Servir froid"], 0, "Cuire doucement", "Cuire doucement, longtemps !", ""),
    ("🥕", "Qu'est-ce qu'une julienne de légumes ?", ["De fins bâtonnets", "Une purée", "Une soupe froide", "Des légumes entiers"], 0, "Fins bâtonnets", "De fins bâtonnets !", ""),
    ("🫕", "Qu'est-ce que la cuisson au bain-marie ?", ["Dans un plat posé dans l'eau chaude", "Dans la mer", "Au barbecue", "Au micro-ondes"], 0, "Dans l'eau chaude", "Un plat posé dans l'eau chaude !", ""),
    ("🍗", "Que veut dire « paner » ?", ["Enrober de chapelure", "Mettre dans du pain", "Faire griller", "Couper en deux"], 0, "Chapelure", "Enrober de chapelure !", ""),
    ("🥚", "Que veut dire « monter les blancs en neige » ?", ["Les battre jusqu'à ce qu'ils soient fermes", "Les congeler", "Les cuire", "Les saler"], 0, "Les battre", "Les battre bien fermes !", ""),
    ("🔥", "Que veut dire « flamber » un plat ?", ["L'arroser d'alcool et l'enflammer", "Le brûler par erreur", "Le cuire au four", "Le mettre au frigo"], 0, "L'enflammer", "On l'arrose et on l'enflamme !", ""),
    ("🍫", "Que veut dire « napper » ?", ["Recouvrir de sauce", "Mettre une nappe", "Couper en dés", "Faire dorer"], 0, "Recouvrir de sauce", "Recouvrir de sauce !", ""),
    ("🧈", "Qu'est-ce qu'une noix de beurre ?", ["Un petit morceau", "Du beurre aux noix", "Un kilo", "Du beurre fondu"], 0, "Petit morceau", "Un petit morceau de beurre !", ""),
    ("🧂", "Que veut dire « une pincée » de sel ?", ["Ce qu'on prend entre deux doigts", "Une cuillère", "Un verre", "Un paquet"], 0, "Entre deux doigts", "Ce qu'on prend entre deux doigts !", ""),
])
