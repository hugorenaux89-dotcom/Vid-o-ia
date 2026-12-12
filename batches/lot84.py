import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("pluriels_qcm", "PLURIELS", "✍️", ["✍️", "📚", "🔤", "📝", "🧠"], "QUEL EST\nLE PLURIEL ?",
    "Dix mots, trouve leur pluriel. Attention aux pièges !", [
    ("🛠️", "Quel est le pluriel de « travail » ?", ["Travaux", "Travails", "Travailles", "Travaus"], 0, "Travaux", "Des travaux !", ""),
    ("☁️", "Quel est le pluriel de « ciel », dans « les … » de la poésie ?", ["Cieux", "Ciels", "Cielx", "Cieles"], 0, "Cieux", "On dit les cieux, au-dessus de nous !", ""),
    ("🎪", "Quel est le pluriel de « festival » ?", ["Festivals", "Festivaux", "Festivales", "Festivaus"], 0, "Festivals", "Des festivals, avec un s !", ""),
    ("💃", "Quel est le pluriel de « bal » ?", ["Bals", "Baux", "Bales", "Baus"], 0, "Bals", "Des bals, avec un s !", ""),
    ("🛞", "Quel est le pluriel de « pneu » ?", ["Pneus", "Pneux", "Pneues", "Pneu"], 0, "Pneus", "Des pneus, avec un s !", ""),
    ("🥬", "Quel est le pluriel de « chou » ?", ["Choux", "Chous", "Choues", "Chou"], 0, "Choux", "Des choux, avec un x !", ""),
    ("🦵", "Quel est le pluriel de « genou » ?", ["Genoux", "Genous", "Genoues", "Genou"], 0, "Genoux", "Des genoux, avec un x !", ""),
    ("📰", "Quel est le pluriel de « journal » ?", ["Journaux", "Journals", "Journales", "Journaus"], 0, "Journaux", "Des journaux !", ""),
    ("🎩", "Quel est le pluriel de « monsieur » ?", ["Messieurs", "Monsieurs", "Mes sieurs", "Monsieux"], 0, "Messieurs", "Messieurs !", ""),
    ("👒", "Quel est le pluriel de « madame » ?", ["Mesdames", "Madames", "Mes dames", "Madamex"], 0, "Mesdames", "Mesdames !", ""),
])

vf("jumeaux_vf", "VRAI OU FAUX", "👯", ["👯", "👶", "🧬", "🪞", "👫"], "VRAI OU FAUX :\nLES JUMEAUX !",
   "Vrai ou faux, spécial jumeaux. Tu vois double ?", [
    ("🖐️", "Les vrais jumeaux ont les mêmes empreintes digitales.", False, "Leurs empreintes sont toujours différentes !", ""),
    ("👫", "Des jumeaux peuvent être un garçon et une fille.", True, "Ce sont alors de faux jumeaux !", ""),
    ("🧬", "Les vrais jumeaux viennent d'un seul œuf qui se sépare en deux.", True, "C'est pour ça qu'ils se ressemblent autant !", ""),
    ("🐾", "Le tatou donne presque toujours naissance à quatre bébés identiques.", True, "Des quadruplés identiques, à chaque fois !", ""),
    ("📅", "Des jumeaux peuvent naître à des jours différents.", True, "Si l'un naît avant minuit et l'autre après !", ""),
    ("🦷", "Les vrais jumeaux ont toujours exactement la même taille.", False, "Leur taille peut un peu varier !", ""),
    ("🌍", "Il y a une ville au Brésil où naissent beaucoup de jumeaux.", True, "Cândido Godói est célèbre pour ça !", ""),
    ("🪞", "Certains vrais jumeaux sont comme des reflets dans un miroir.", True, "L'un peut être droitier et l'autre gaucher !", ""),
    ("🗣️", "Certains jumeaux inventent leur propre langage quand ils sont petits.", True, "On appelle ça la cryptophasie !", ""),
    ("👶", "Les jumeaux naissent toujours le même jour que prévu.", False, "Ils naissent souvent un peu en avance !", ""),
])

emo("piscine_emojis", "PISCINE", "🏊", ["🏊", "💦", "🩱", "🤽", "🌊"], "10 TRUCS DE\nLA PISCINE !",
    "Dix objets de la piscine cachés dans les émojis. Tous à l'eau !", "QUOI ?", [
    ("🧢💧🏊", "Bonnet de bain", "LE BONNET\nDE BAIN", "C'est le bonnet de bain !"),
    ("🥽💧👀", "Lunettes de natation", "LES LUNETTES\nDE NATATION", "Ce sont les lunettes de natation !"),
    ("🪜⬆️💦", "Plongeoir", "LE\nPLONGEOIR", "C'est le plongeoir !"),
    ("💪🟠🎈", "Brassards", "LES\nBRASSARDS", "Ce sont les brassards !"),
    ("🍟🟢🌊", "Frite en mousse", "LA FRITE\nEN MOUSSE", "C'est la frite en mousse !"),
    ("🧑‍🚒🛟👀", "Maître-nageur", "LE MAÎTRE-\nNAGEUR", "C'est le maître-nageur !"),
    ("🦆🦶🌊", "Palmes", "LES\nPALMES", "Ce sont les palmes !"),
    ("🟦📏🏊", "Planche", "LA PLANCHE\nDE NATATION", "C'est la planche de natation !"),
    ("🚪👕🔒", "Vestiaire", "LE\nVESTIAIRE", "C'est le vestiaire !"),
    ("🦶💧🧼", "Pédiluve", "LE\nPÉDILUVE", "C'est le pédiluve !"),
])

qcm("iles_monde_qcm", "ÎLES", "🏝️", ["🏝️", "🌊", "🗺️", "⛵", "🐢"], "À QUI EST\nCETTE ÎLE ?",
    "Dix îles du monde, trouve leur pays. Prépare ton bateau !", [
    ("🐢", "À quel pays appartiennent les îles Galápagos ?", ["L'Équateur", "Le Pérou", "Le Chili", "L'Espagne"], 0, "Équateur", "Elles appartiennent à l'Équateur !", ""),
    ("😈", "À quel pays appartient la Tasmanie ?", ["L'Australie", "La Nouvelle-Zélande", "Le Royaume-Uni", "L'Indonésie"], 0, "Australie", "Elle appartient à l'Australie !", ""),
    ("🌺", "À quel pays appartient l'île de Bali ?", ["L'Indonésie", "La Thaïlande", "Les Philippines", "La Malaisie"], 0, "Indonésie", "Elle appartient à l'Indonésie !", ""),
    ("🌶️", "À quel pays appartient l'île de Zanzibar ?", ["La Tanzanie", "Le Kenya", "Madagascar", "L'Inde"], 0, "Tanzanie", "Elle appartient à la Tanzanie !", ""),
    ("🐄", "Près de quel pays se trouve l'île de Jersey ?", ["La France", "L'Irlande", "La Norvège", "Le Portugal"], 0, "France", "Tout près de la Normandie !", ""),
    ("🐠", "Dans quelle collectivité française se trouve Bora-Bora ?", ["La Polynésie française", "La Martinique", "La Guyane", "La Corse"], 0, "Polynésie", "En Polynésie française !", ""),
    ("🦧", "Quelle grande île est partagée entre trois pays ?", ["Bornéo", "Cuba", "Madagascar", "L'Irlande"], 0, "Bornéo", "C'est Bornéo !", ""),
    ("🍋", "À quel pays appartient l'île de Capri ?", ["L'Italie", "L'Espagne", "La Grèce", "La Croatie"], 0, "Italie", "Elle appartient à l'Italie, près de Naples !", ""),
    ("🍵", "Quel est l'ancien nom de l'île du Sri Lanka ?", ["Ceylan", "Bombay", "Siam", "Formose"], 0, "Ceylan", "C'est Ceylan, comme le thé !", ""),
    ("🇩🇰", "À quel pays appartiennent les îles Féroé ?", ["Le Danemark", "La Norvège", "L'Islande", "L'Écosse"], 0, "Danemark", "Elles appartiennent au Danemark !", ""),
])
