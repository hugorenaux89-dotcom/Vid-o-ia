import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("ponctuation_qcm", "PONCTUATION", "✍️", ["✍️", "❓", "❗", "💬", "📖"], "TU MAÎTRISES LA\nPONCTUATION ?",
    "Dix questions sur la ponctuation. Point final !", [
    ("❓", "Quel signe termine une question ?", ["Le point d'interrogation", "Le point", "La virgule", "Le tiret"], 0, "Point d'interrogation", "Le point d'interrogation !", ""),
    ("❗", "Quel signe montre la surprise ou la colère ?", ["Le point d'exclamation", "La virgule", "Les deux-points", "Le point"], 0, "Point d'exclamation", "Le point d'exclamation !", ""),
    ("💬", "Quels signes entourent les paroles d'un personnage ?", ["Les guillemets", "Les parenthèses", "Les virgules", "Les points"], 0, "Guillemets", "Ce sont les guillemets !", ""),
    ("✍️", "Quel signe marque une petite pause dans une phrase ?", ["La virgule", "Le point final", "Le tiret", "Le point d'exclamation"], 0, "Virgule", "C'est la virgule !", ""),
    ("💭", "Comment s'appellent les trois points à la suite ?", ["Les points de suspension", "Les points doubles", "Les points finaux", "Les points perdus"], 0, "Points de suspension", "Les points de suspension !", ""),
    ("🔠", "Après un point, que met-on au début du mot suivant ?", ["Une majuscule", "Une virgule", "Un accent", "Un tiret"], 0, "Une majuscule", "Une majuscule !", ""),
    ("📋", "Quel signe annonce une liste ou une explication ?", ["Les deux-points", "Le point-virgule", "La virgule", "Le tiret"], 0, "Deux-points", "Ce sont les deux-points !", ""),
    ("➕", "Quels signes entourent une information en plus ?", ["Les parenthèses", "Les guillemets", "Les accents", "Les virgules"], 0, "Parenthèses", "Les parenthèses !", ""),
    ("🗣️", "Dans un dialogue, quel signe montre qu'un autre personnage parle ?", ["Le tiret", "Le point", "L'apostrophe", "La virgule"], 0, "Tiret", "C'est le tiret !", ""),
    ("🇪🇸", "Dans quelle langue met-on un point d'interrogation à l'envers au début ?", ["L'espagnol", "L'anglais", "L'allemand", "L'italien"], 0, "Espagnol", "En espagnol !", ""),
])

vf("castors_vf", "VRAI OU FAUX", "🦫", ["🦫", "🌳", "💧", "🪵", "🏞️"], "VRAI OU FAUX :\nLES CASTORS !",
   "Vrai ou faux, spécial castors. Au boulot, les bûcherons !", [
    ("🦷", "Les dents du castor ne s'arrêtent jamais de pousser.", True, "Il les use en rongeant du bois !", ""),
    ("🟠", "Les dents du castor sont orange.", True, "Grâce au fer qu'elles contiennent !", ""),
    ("🐟", "Le castor mange des poissons.", False, "Il est végétarien : écorce, feuilles et plantes !", ""),
    ("⏱️", "Le castor peut rester plusieurs minutes sous l'eau.", True, "Jusqu'à un quart d'heure !", ""),
    ("🛖", "La maison du castor s'appelle une hutte.", True, "Son entrée est cachée sous l'eau !", ""),
    ("💦", "Le castor tape l'eau avec sa queue pour donner l'alerte.", True, "Un grand plouf pour prévenir sa famille !", ""),
    ("🌙", "Le castor dort la nuit et travaille le jour.", False, "C'est l'inverse, il travaille surtout la nuit !", ""),
    ("🇫🇷", "On trouve des castors sauvages en France.", True, "Surtout le long du Rhône et de la Loire !", ""),
    ("🪶", "La queue du castor est couverte de poils.", False, "Elle est plate et couverte d'écailles !", ""),
    ("🍁", "Le castor est un symbole du Canada.", True, "Il est même sur une pièce de monnaie !", ""),
])

emo("routine_matin_emojis", "LE MATIN", "⏰", ["⏰", "🪥", "👕", "🎒", "☀️"], "10 GESTES\nDU MATIN !",
    "Dix gestes du matin cachés dans les émojis. Debout, c'est l'heure !", "QUOI ?", [
    ("⏰😴➡️😃", "Se réveiller", "SE\nRÉVEILLER", "C'est se réveiller !"),
    ("🪥🦷✨", "Se brosser les dents", "SE BROSSER\nLES DENTS", "C'est se brosser les dents !"),
    ("🛏️✨👍", "Faire son lit", "FAIRE\nSON LIT", "C'est faire son lit !"),
    ("👕👖🧦", "S'habiller", "S'HABILLER", "C'est s'habiller !"),
    ("💇🪮🪞", "Se coiffer", "SE\nCOIFFER", "C'est se coiffer !"),
    ("👟🪢", "Lacer ses chaussures", "LACER SES\nCHAUSSURES", "C'est lacer ses chaussures !"),
    ("🎒📚✏️", "Préparer son cartable", "PRÉPARER SON\nCARTABLE", "C'est préparer son cartable !"),
    ("🥣☀️🍞", "Prendre son petit-déjeuner", "PRENDRE SON\nPETIT-DÉJEUNER", "C'est prendre son petit-déjeuner !"),
    ("🧼🙌💧", "Se laver les mains", "SE LAVER\nLES MAINS", "C'est se laver les mains !"),
    ("🚪🔑🔒", "Fermer la porte à clé", "FERMER LA\nPORTE À CLÉ", "C'est fermer la porte à clé !"),
])

qcm("palindromes_qcm", "PALINDROMES", "🔁", ["🔁", "🔤", "🪞", "↔️", "🧠"], "ÇA SE LIT DANS\nLES DEUX SENS !",
    "Dix mots qui se lisent pareil dans les deux sens. À toi de les trouver !", [
    ("📡", "Quel mot se lit pareil dans les deux sens ?", ["Radar", "Antenne", "Écran", "Signal"], 0, "Radar", "Radar ! R, A, D, A, R !", ""),
    ("☀️", "Quelle saison se lit pareil dans les deux sens ?", ["L'été", "L'hiver", "L'automne", "Le printemps"], 0, "Été", "L'été ! É, T, É !", ""),
    ("🙅", "Quel petit mot se lit pareil dans les deux sens ?", ["Non", "Oui", "Peut-être", "Jamais"], 0, "Non", "Non ! N, O, N !", ""),
    ("🔁", "Quel long verbe se lit pareil dans les deux sens ?", ["Ressasser", "Répéter", "Redire", "Raconter"], 0, "Ressasser", "Ressasser, le champion !", ""),
    ("🏙️", "Quelle ville française se lit pareil dans les deux sens ?", ["Laval", "Lyon", "Lille", "Nantes"], 0, "Laval", "Laval ! L, A, V, A, L !", ""),
    ("👧", "Quel prénom se lit pareil dans les deux sens ?", ["Anna", "Emma", "Léa", "Julie"], 0, "Anna", "Anna ! A, N, N, A !", ""),
    ("🔢", "Quel nombre se lit pareil dans les deux sens ?", ["1221", "1234", "1320", "2013"], 0, "1221", "Mille deux cent vingt et un !", ""),
    ("🚁", "Quelle pièce d'hélicoptère se lit pareil dans les deux sens ?", ["Rotor", "Moteur", "Hélice", "Turbine"], 0, "Rotor", "Rotor ! R, O, T, O, R !", ""),
    ("👩", "Quel pronom se lit pareil dans les deux sens ?", ["Elle", "Lui", "Nous", "Vous"], 0, "Elle", "Elle ! E, L, L, E !", ""),
    ("📚", "Quel mot se lit pareil dans les deux sens ?", ["Sagas", "Contes", "Récits", "Fables"], 0, "Sagas", "Sagas ! S, A, G, A, S !", ""),
])
