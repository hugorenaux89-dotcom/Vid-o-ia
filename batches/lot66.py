import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("perou_qcm", "PÉROU", "🇵🇪", ["🇵🇪", "🦙", "⛰️", "🌽", "🦅"], "10 QUESTIONS\nSUR LE PÉROU !",
    "Dix questions sur le Pérou. Vamos, c'est parti !", [
    ("👑", "Quel grand peuple a bâti un empire dans les montagnes du Pérou ?", ["Les Incas", "Les Romains", "Les Vikings", "Les Celtes"], 0, "Incas", "Les Incas !", ""),
    ("🦅", "Quel immense oiseau planeur vit dans les montagnes péruviennes ?", ["Le condor des Andes", "L'autruche", "Le flamant rose", "Le pingouin"], 0, "Condor", "Le condor des Andes !", ""),
    ("🛸", "Comment s'appellent les géants dessins tracés dans le désert, visibles du ciel ?", ["Les lignes de Nazca", "Les cercles de culture", "Les pyramides", "Les menhirs"], 0, "Nazca", "Les lignes de Nazca !", ""),
    ("💰", "Comment s'appelle la monnaie du Pérou ?", ["Le sol", "Le peso", "Le réal", "L'euro"], 0, "Sol", "Le sol, comme le soleil en espagnol !", ""),
    ("🐑", "Quel cousin du lama au pelage très doux vit au Pérou ?", ["L'alpaga", "Le mouton", "La chèvre", "Le yak"], 0, "Alpaga", "L'alpaga !", ""),
    ("🌽", "Avec quel maïs de couleur prépare-t-on la boisson chicha morada ?", ["Le maïs violet", "Le maïs bleu", "Le maïs rouge", "Le maïs blanc"], 0, "Maïs violet", "Le maïs violet !", ""),
    ("🥔", "Quel légume très courant vient à l'origine des Andes du Pérou ?", ["La pomme de terre", "La carotte", "Le chou", "Le poireau"], 0, "Pomme de terre", "La pomme de terre !", ""),
    ("☀️", "Quel dieu les Incas vénéraient-ils le plus ?", ["Le Soleil", "La Lune", "La mer", "Le vent"], 0, "Soleil", "Le dieu Soleil, Inti !", ""),
    ("🗣️", "Quelle langue est la plus parlée au Pérou ?", ["L'espagnol", "Le portugais", "L'anglais", "Le français"], 0, "Espagnol", "L'espagnol !", ""),
    ("🏙️", "Quelle ancienne capitale des Incas se trouve dans les montagnes ?", ["Cuzco", "Lima", "Quito", "Bogota"], 0, "Cuzco", "C'est Cuzco !", ""),
])

vf("elephants_vf", "VRAI OU FAUX", "🐘", ["🐘", "🌍", "💧", "🌿", "🥜"], "VRAI OU FAUX :\nLES ÉLÉPHANTS !",
   "Vrai ou faux, spécial éléphants. Ils n'oublient jamais !", [
    ("🧠", "Les éléphants ont une excellente mémoire.", True, "Ils se souviennent des points d'eau pendant des années !", ""),
    ("🚿", "L'éléphant peut se doucher avec sa trompe.", True, "Il aspire l'eau et s'arrose !", ""),
    ("👂", "Les grandes oreilles de l'éléphant d'Afrique l'aident à se rafraîchir.", True, "Il les agite comme des éventails !", ""),
    ("🥜", "Les éléphants adorent les cacahuètes dans la nature.", False, "Dans la nature, ils mangent herbes, feuilles et écorces !", ""),
    ("⏰", "Un bébé éléphant reste près de deux ans dans le ventre de sa mère.", True, "C'est la plus longue grossesse des mammifères !", ""),
    ("😢", "Les éléphants semblent pleurer leurs morts.", True, "Ils restent près d'eux et les touchent avec leur trompe !", ""),
    ("👣", "Les éléphants entendent avec leurs pieds.", True, "Ils sentent les vibrations du sol !", ""),
    ("🌏", "L'éléphant d'Asie a de plus grandes oreilles que celui d'Afrique.", False, "C'est l'inverse : l'africain a les plus grandes !", ""),
    ("🍽️", "Un éléphant mange plus de cent kilos de nourriture par jour.", True, "Il passe la majeure partie de la journée à manger !", ""),
    ("🦷", "Les défenses de l'éléphant sont des dents.", True, "Ce sont des incisives géantes !", ""),
])

emo("magasins_emojis", "MAGASINS", "🏪", ["🏪", "🛒", "🧾", "🛍️", "💶"], "10 MAGASINS\nEN EMOJIS !",
    "Dix magasins cachés dans les émojis. On fait les courses !", "QUEL\nMAGASIN ?", [
    ("🥩🔪", "Boucherie", "LA\nBOUCHERIE", "C'est la boucherie !"),
    ("🐟🦐🧊", "Poissonnerie", "LA\nPOISSONNERIE", "C'est la poissonnerie !"),
    ("📚📖🛒", "Librairie", "LA\nLIBRAIRIE", "C'est la librairie !"),
    ("💊🩹➕", "Pharmacie", "LA\nPHARMACIE", "C'est la pharmacie !"),
    ("🧀🧀🏪", "Fromagerie", "LA\nFROMAGERIE", "C'est la fromagerie !"),
    ("🔩🔨🪛", "Quincaillerie", "LA QUINCAIL-\nLERIE", "C'est la quincaillerie !"),
    ("👓👁️", "Opticien", "L'OPTICIEN", "C'est l'opticien !"),
    ("💍💎", "Bijouterie", "LA\nBIJOUTERIE", "C'est la bijouterie !"),
    ("🍰🧁🎂", "Pâtisserie", "LA\nPÂTISSERIE", "C'est la pâtisserie !"),
    ("🧸🎲🪀", "Magasin de jouets", "MAGASIN DE\nJOUETS", "C'est le magasin de jouets !"),
])

qcm("basket_qcm", "BASKET", "🏀", ["🏀", "🏆", "👟", "⛹️", "🔥"], "10 QUESTIONS\nSUR LE BASKET !",
    "Dix questions sur le basket. Shoote, c'est parti !", [
    ("🇺🇸", "Comment s'appelle le célèbre championnat de basket américain ?", ["La NBA", "La NFL", "La FIFA", "La NHL"], 0, "NBA", "La NBA !", ""),
    ("⛹️", "Comment appelle-t-on le fait de faire rebondir le ballon en avançant ?", ["Dribbler", "Plonger", "Sauter", "Lober"], 0, "Dribbler", "Dribbler !", ""),
    ("💥", "Comment s'appelle le tir où le joueur met le ballon dans le panier en s'y accrochant ?", ["Le dunk", "Le penalty", "Le service", "Le lancer franc"], 0, "Dunk", "Le dunk, ou smash !", ""),
    ("📏", "À quelle hauteur environ se trouve le panier ?", ["Trois mètres", "Un mètre", "Cinq mètres", "Dix mètres"], 0, "Trois mètres", "Environ trois mètres !", ""),
    ("1️⃣", "Combien de points vaut un lancer franc réussi ?", ["Un point", "Deux points", "Trois points", "Cinq points"], 0, "Un point", "Un point !", ""),
    ("🧺", "À l'origine, le premier panier de basket était...", ["Un panier à pêches", "Un seau", "Un chapeau", "Une poubelle"], 0, "Panier à pêches", "Un panier à pêches !", ""),
    ("🐂", "Quel numéro portait Michael Jordan avec les Chicago Bulls ?", ["Le vingt-trois", "Le dix", "Le sept", "Le un"], 0, "23", "Le numéro vingt-trois !", ""),
    ("🚶", "Comment appelle-t-on la faute de marcher avec le ballon sans dribbler ?", ["Le marcher", "Le hors-jeu", "Le carton", "La touche"], 0, "Marcher", "C'est un marcher !", ""),
    ("⏱️", "Combien de quart-temps compte un match de basket ?", ["Quatre", "Deux", "Trois", "Six"], 0, "Quatre", "Quatre quart-temps !", ""),
    ("🇫🇷", "Quel très grand joueur français a été élu meilleur débutant de la NBA ?", ["Victor Wembanyama", "Kylian Mbappé", "Teddy Riner", "Antoine Dupont"], 0, "Wembanyama", "Victor Wembanyama !", ""),
])
