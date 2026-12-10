import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

txt("chiffres_romains", "CHIFFRES ROMAINS", "🏛️", ["🏛️", "📜", "🔢", "⚔️", "🏺"], "10 CHIFFRES ROMAINS :\nTU SAIS LIRE ?",
    "Dix nombres en chiffres romains. Tu sais les lire ?", "QUEL\nNOMBRE ?", [
    ("V", "Celui-là ?", "✅", "5", "5", "Cinq !", "V = 5"),
    ("X", "Et celui-ci ?", "✅", "10", "10", "Dix !", "X = 10"),
    ("IV", "Attention, piège !", "✅", "4", "4", "Quatre !", "IV = 4"),
    ("XII", "Et là ?", "✅", "12", "12", "Douze !", "XII = 12"),
    ("XIX", "Un peu plus dur !", "✅", "19", "19", "Dix-neuf !", "XIX = 19"),
    ("L", "Une seule lettre !", "✅", "50", "50", "Cinquante !", "L = 50"),
    ("XL", "Et celui-ci ?", "✅", "40", "40", "Quarante !", "XL = 40"),
    ("C", "Facile ou pas ?", "✅", "100", "100", "Cent !", "C = 100"),
    ("MD", "Ça se corse !", "✅", "1500", "1500", "M, c'est mille, et D, cinq cents. Ça fait mille cinq cents !", "MD = 1500"),
    ("MCMXC", "Le dernier ! Celui-là est terrible !", "✅", "1990", "1990", "Mille neuf cent quatre-vingt-dix !", "MCMXC = 1990"),
], size=150)

qcm("pirates_qcm", "PIRATES", "🏴‍☠️", ["🏴‍☠️", "⚓", "🦜", "💰", "🗺️"], "10 QUESTIONS\nDE PIRATES !",
    "Dix questions de pirates. À l'abordage !", [
    ("🏴‍☠️", "Comment s'appelle le drapeau pirate à tête de mort ?", ["Jolly Roger", "Union Jack", "Black Pearl", "Skull Flag"], 0, "Jolly Roger", "Le Jolly Roger !", ""),
    ("🦜", "Quel oiseau est associé aux pirates ?", ["Le hibou", "Le perroquet", "La mouette", "Le corbeau"], 1, "Perroquet", "Le perroquet !", ""),
    ("🧔", "Quel pirate célèbre avait une barbe noire ?", ["Barbe Noire", "Barberousse", "Barbe Bleue", "Barbe Grise"], 0, "Barbe Noire", "Barbe Noire !", ""),
    ("🗺️", "Que marque le X sur une carte au trésor ?", ["Un port", "Le trésor", "Un danger", "Une île"], 1, "Le trésor", "Le trésor !", ""),
    ("⚓", "Comment appelle-t-on l'arrière d'un bateau ?", ["La proue", "La poupe", "Le mât", "La coque"], 1, "La poupe", "La poupe !", ""),
    ("🔭", "Avec quoi un pirate regarde-t-il au loin ?", ["Une boussole", "Une longue-vue", "Un sextant", "Une loupe"], 1, "Longue-vue", "La longue-vue !", ""),
    ("🏝️", "Quel roman raconte la chasse au trésor de Jim Hawkins ?", ["L'Île au trésor", "Robinson Crusoé", "Moby Dick", "Vingt mille lieues"], 0, "Île au trésor", "L'Île au trésor !", "Stevenson, 1883."),
    ("💰", "Comment s'appelle la pièce d'or espagnole des pirates ?", ["Le doublon", "Le franc", "Le ducat", "Le florin"], 0, "Doublon", "Le doublon !", ""),
    ("⚔️", "Comment appelle-t-on un pirate autorisé par un roi ?", ["Un flibustier", "Un corsaire", "Un boucanier", "Un forban"], 1, "Corsaire", "Un corsaire !", ""),
    ("🇫🇷", "Quel corsaire de Saint-Malo est devenu célèbre ?", ["Surcouf", "Jean Bart", "La Buse", "Lafitte"], 0, "Surcouf", "Robert Surcouf !", ""),
])

qcm("fetes_monde_qcm", "FÊTES DU MONDE", "🎉", ["🎉", "🎆", "🏮", "🎃", "🥳"], "10 FÊTES\nDU MONDE !",
    "Dix questions sur les fêtes du monde. C'est la fête !", [
    ("🎃", "Quelle fête se célèbre le trente et un octobre ?", ["Pâques", "Halloween", "Noël", "Carnaval"], 1, "Halloween", "Halloween !", ""),
    ("🥚", "À quelle fête cache-t-on des œufs en chocolat ?", ["Pâques", "Noël", "Halloween", "Nouvel An"], 0, "Pâques", "C'est à Pâques, bien sûr !", ""),
    ("🇫🇷", "Que fête-t-on en France le quatorze juillet ?", ["La Toussaint", "La fête nationale", "L'Armistice", "La fête du travail"], 1, "Fête nationale", "La fête nationale !", ""),
    ("🏮", "Dans quel pays le Nouvel An lunaire est-il la plus grande fête ?", ["Japon", "Chine", "Brésil", "Inde"], 1, "Chine", "La Chine !", ""),
    ("🎭", "Quelle ville du Brésil est célèbre pour son carnaval ?", ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"], 1, "Rio", "Rio de Janeiro !", ""),
    ("🪔", "Comment s'appelle la fête indienne des lumières ?", ["Holi", "Diwali", "Ramadan", "Vesak"], 1, "Diwali", "Diwali !", ""),
    ("🌈", "Quelle fête indienne se fête avec des poudres colorées ?", ["Holi", "Diwali", "Onam", "Pongal"], 0, "Holi", "Holi !", ""),
    ("🦃", "Quel plat mange-t-on traditionnellement à Thanksgiving ?", ["Du saumon", "De la dinde", "Du canard", "Des pâtes"], 1, "La dinde", "La dinde !", ""),
    ("🍺", "Dans quelle ville a lieu l'Oktoberfest ?", ["Berlin", "Munich", "Vienne", "Prague"], 1, "Munich", "Munich !", ""),
    ("💀", "Quel pays célèbre le Jour des morts avec des crânes colorés ?", ["Espagne", "Mexique", "Pérou", "Cuba"], 1, "Mexique", "Le Mexique !", ""),
])

vf("mer_vf", "VRAI OU FAUX", "🌊", ["🌊", "🐙", "🐋", "⚓", "🐚"], "VRAI OU FAUX :\nLA MER !",
   "Vrai ou faux, spécial mer. Plonge !", [
    ("🐙", "La pieuvre a trois cœurs.", True, "Trois cœurs !", ""),
    ("🧂", "La mer Morte est si salée qu'on y flotte facilement.", True, "On flotte sans effort !", ""),
    ("🐋", "La baleine est un poisson.", False, "C'est un mammifère !", ""),
    ("🌊", "Les océans couvrent environ soixante-dix pour cent de la Terre.", True, "Environ soixante et onze pour cent !", ""),
    ("🦈", "Les requins doivent tous nager pour respirer.", False, "Pas tous ! Certains se reposent au fond !", ""),
    ("🐚", "On entend vraiment la mer dans un coquillage.", False, "C'est le bruit ambiant qui résonne !", ""),
    ("⭐", "L'étoile de mer peut faire repousser un bras.", True, "Elle se régénère !", ""),
    ("🌙", "La Lune provoque les marées.", True, "Avec l'aide du Soleil !", ""),
    ("🐟", "Le poisson-clown peut changer de sexe.", True, "Le mâle peut devenir femelle !", ""),
    ("🏔️", "Le point le plus profond de l'océan dépasse dix mille mètres.", True, "La fosse des Mariannes, onze mille mètres !", "Environ 10 935 m."),
])

txt("anagrammes", "ANAGRAMMES", "🔀", ["🔀", "🔤", "🧠", "✏️", "🧩"], "10 ANAGRAMMES :\nREMETS LES LETTRES !",
    "Dix mots aux lettres mélangées. Remets-les dans l'ordre !", "QUEL\nMOT ?", [
    ("NOTCHA", "Un bébé chat.", "🐱", "Chaton", "CHATON", "Chaton !", "NOTCHA → CHATON"),
    ("ELUPO", "Elle pond des œufs.", "🐔", "Poule", "POULE", "Poule !", "ELUPO → POULE"),
    ("ERCUS", "Ça rend le café plus doux.", "🍬", "Sucre", "SUCRE", "Sucre !", "ERCUS → SUCRE"),
    ("GENA", "Il a des ailes et une auréole.", "😇", "Ange", "ANGE", "Ange !", "GENA → ANGE"),
    ("NEICH", "Il aboie.", "🐕", "Chien", "CHIEN", "Chien !", "NEICH → CHIEN"),
    ("NAGERO", "Un fruit plein de vitamine C.", "🍊", "Orange", "ORANGE", "Orange !", "NAGERO → ORANGE"),
    ("LISOLE", "Il brille dans le ciel.", "☀️", "Soleil", "SOLEIL", "Soleil !", "LISOLE → SOLEIL"),
    ("AUTREMA", "Un outil pour les clous.", "🔨", "Marteau", "MARTEAU", "Marteau !", "AUTREMA → MARTEAU"),
    ("YERGURE", "Un fromage suisse.", "🧀", "Gruyère", "GRUYÈRE", "Gruyère !", "YERGURE → GRUYÈRE"),
    ("TEPLANE", "Le dernier ! La Terre en est une.", "🌍", "Planète", "PLANÈTE", "Planète !", "TEPLANE → PLANÈTE"),
], size=110)
