import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("montagnes_qcm", "MONTAGNES", "🏔️", ["🏔️", "⛰️", "🧗", "🏕️", "❄️"], "10 QUESTIONS\nSUR LES MONTAGNES !",
    "Dix questions sur les montagnes. Accroche-toi !", [
    ("🏔️", "Quelle est la plus haute montagne du monde ?", ["Le mont Blanc", "L'Everest", "Le Kilimandjaro", "L'Aconcagua"], 1, "Everest", "C'est l'Everest, en Asie !", ""),
    ("🇫🇷", "Quel est le plus haut sommet de France ?", ["Le mont Blanc", "Le Vignemale", "Le mont Ventoux", "Le puy de Dôme"], 0, "Mont Blanc", "C'est le mont Blanc, dans les Alpes !", ""),
    ("🌍", "Le Kilimandjaro se trouve sur quel continent ?", ["L'Asie", "L'Afrique", "L'Europe", "L'Amérique"], 1, "Afrique", "Le Kilimandjaro est en Afrique !", ""),
    ("⛰️", "Quelle chaîne de montagnes sépare la France et l'Espagne ?", ["Les Alpes", "Les Pyrénées", "Le Jura", "Les Vosges"], 1, "Pyrénées", "Ce sont les Pyrénées !", ""),
    ("🌎", "Quelle est la plus longue chaîne de montagnes du monde, à l'air libre ?", ["L'Himalaya", "Les Andes", "Les Rocheuses", "L'Oural"], 1, "Andes", "Ce sont les Andes, en Amérique du Sud !", ""),
    ("🧗", "Comment appelle-t-on une personne qui grimpe les sommets ?", ["Un alpiniste", "Un spéléologue", "Un plongeur", "Un navigateur"], 0, "Alpiniste", "C'est un alpiniste !", ""),
    ("❄️", "Comment s'appelle une énorme masse de glace qui descend lentement de la montagne ?", ["Un iceberg", "Un glacier", "Une avalanche", "Une banquise"], 1, "Glacier", "C'est un glacier !", ""),
    ("🐐", "Quel animal grimpe avec agilité sur les rochers des Alpes ?", ["Le bouquetin", "Le sanglier", "Le blaireau", "Le lièvre"], 0, "Bouquetin", "C'est le bouquetin, avec ses grandes cornes !", ""),
    ("🌡️", "Plus on monte en montagne, plus l'air devient...", ["Chaud", "Froid", "Salé", "Humide"], 1, "Froid", "L'air devient plus froid !", ""),
    ("🏔️", "Combien de sommets dépassent huit mille mètres sur Terre ?", ["Cinq", "Quatorze", "Trente", "Cent"], 1, "Quatorze", "Il y en a quatorze, tous en Asie !", ""),
])

vf("jardin_potager_vf", "VRAI OU FAUX", "🥕", ["🥕", "🍅", "🌱", "🐝", "🥔"], "VRAI OU FAUX :\nLE JARDIN !",
   "Vrai ou faux, spécial jardin et potager. Sors ta pelle !", [
    ("🍅", "La tomate est un fruit.", True, "Pour les botanistes, c'est bien un fruit !", ""),
    ("🥔", "On mange les feuilles de la pomme de terre.", False, "Ses feuilles sont toxiques, on mange le tubercule !", ""),
    ("🐝", "Les abeilles aident les fleurs à faire des fruits.", True, "Elles transportent le pollen !", ""),
    ("🪱", "Les vers de terre sont mauvais pour le jardin.", False, "Ils aèrent et enrichissent la terre !", ""),
    ("🥕", "Les premières carottes n'étaient pas orange.", True, "Elles étaient violettes ou jaunes !", ""),
    ("🌻", "Le tournesol suit le soleil quand il est jeune.", True, "Ses jeunes fleurs tournent avec le soleil !", ""),
    ("🍓", "Les graines de la fraise sont à l'intérieur.", False, "Elles sont sur sa peau, à l'extérieur !", ""),
    ("🐌", "L'escargot adore manger les salades.", True, "C'est le cauchemar des jardiniers !", ""),
    ("🌱", "Une plante peut pousser sans aucune lumière.", False, "Il lui faut de la lumière pour vivre longtemps !", ""),
    ("🎃", "La citrouille pousse sur un arbre.", False, "Elle pousse au sol, sur une plante rampante !", ""),
])

emo("vehicules_emojis", "VÉHICULES", "🚗", ["🚗", "🚀", "🚁", "🚂", "⛵"], "10 VÉHICULES\nEN EMOJIS !",
    "Dix véhicules cachés dans les émojis. Attache ta ceinture !", "QUEL\nVÉHICULE ?", [
    ("🌊🏍️", "Jet-ski", "LE JET-SKI", "C'est le jet-ski, la moto des mers !"),
    ("🔥🎈", "Montgolfière", "LA\nMONTGOLFIÈRE", "C'est la montgolfière !"),
    ("🚒💧", "Camion de pompiers", "CAMION DE\nPOMPIERS", "C'est le camion de pompiers !"),
    ("🧊🚢", "Brise-glace", "LE BRISE-\nGLACE", "C'est le brise-glace, qui casse la banquise !"),
    ("⚡🚗", "Voiture électrique", "VOITURE\nÉLECTRIQUE", "C'est la voiture électrique !"),
    ("🌊⬇️🚢", "Sous-marin", "LE SOUS-\nMARIN", "C'est le sous-marin, qui plonge sous l'eau !"),
    ("❄️🛷", "Traîneau", "LE TRAÎNEAU", "C'est le traîneau, sur la neige !"),
    ("🚡⛰️", "Téléphérique", "LE\nTÉLÉPHÉRIQUE", "C'est le téléphérique, pour monter en montagne !"),
    ("🚀🌕", "Fusée", "LA FUSÉE", "C'est la fusée, direction la Lune !"),
    ("🛞🛞🚲", "Tandem", "LE TANDEM", "C'est le tandem, le vélo pour deux !"),
])

qcm("chiffres_curieux_qcm", "NOMBRES", "🔢", ["🔢", "🧮", "➗", "✖️", "💯"], "10 QUESTIONS\nSUR LES NOMBRES !",
    "Dix questions sur les nombres. Compte bien !", [
    ("🕷️", "Combien de pattes a une araignée ?", ["Six", "Huit", "Dix", "Douze"], 1, "Huit", "Une araignée a huit pattes !", ""),
    ("🗓️", "Combien de jours y a-t-il dans une année bissextile ?", ["Trois cent soixante-cinq", "Trois cent soixante-six", "Trois cent soixante", "Trois cent soixante-quatre"], 1, "366", "Il y en a trois cent soixante-six !", ""),
    ("🦀", "Combien de pattes a un crabe, pinces comprises ?", ["Six", "Huit", "Dix", "Douze"], 2, "Dix", "Le crabe a dix pattes, pinces comprises !", ""),
    ("🃏", "Combien de cartes y a-t-il dans un jeu classique, sans les jokers ?", ["Trente-deux", "Cinquante-deux", "Quarante", "Soixante"], 1, "52", "Il y a cinquante-deux cartes !", ""),
    ("🦴", "Combien d'os a un adulte, environ ?", ["Cent", "Deux cent six", "Trois cents", "Mille"], 1, "206", "Environ deux cent six os !", ""),
    ("⏱️", "Combien de secondes y a-t-il dans une heure ?", ["Six cents", "Trois mille six cents", "Mille", "Six mille"], 1, "3600", "Trois mille six cents secondes !", ""),
    ("🏀", "Combien de joueurs y a-t-il dans une équipe de basket sur le terrain ?", ["Cinq", "Six", "Sept", "Onze"], 0, "Cinq", "Il y a cinq joueurs sur le terrain !", ""),
    ("⭐", "Combien d'étoiles y a-t-il sur le drapeau européen ?", ["Dix", "Douze", "Quinze", "Vingt-sept"], 1, "Douze", "Il y a douze étoiles !", ""),
    ("🎲", "Combien de points y a-t-il en tout sur un dé classique ?", ["Dix-huit", "Vingt et un", "Vingt-quatre", "Trente"], 1, "21", "Il y a vingt et un points en tout !", ""),
    ("🎂", "Combien d'années compte un siècle ?", ["Dix", "Cinquante", "Cent", "Mille"], 2, "100", "Un siècle, c'est cent ans !", ""),
])
