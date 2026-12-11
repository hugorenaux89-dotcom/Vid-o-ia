import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("pompiers_secours_qcm", "SECOURS", "🚒", ["🚒", "🚑", "🧯", "🚨", "⛑️"], "10 QUESTIONS\nSUR LES SECOURS !",
    "Dix questions sur les pompiers et les secours. Pin-pon, c'est parti !", [
    ("☎️", "Quel numéro appelle-t-on pour les urgences partout en Europe ?", ["Le cent douze", "Le trois mille", "Le zéro zéro", "Le neuf cent"], 0, "Le 112", "C'est le cent douze !", ""),
    ("🚒", "Quel numéro appelle-t-on pour joindre les pompiers en France ?", ["Le dix-huit", "Le douze", "Le cinquante", "Le quatre-vingt-dix-neuf"], 0, "Le 18", "C'est le dix-huit !", ""),
    ("🚑", "Quel numéro appelle-t-on pour le SAMU en France ?", ["Le quinze", "Le dix-neuf", "Le trente", "Le quarante"], 0, "Le 15", "C'est le quinze, pour le SAMU !", ""),
    ("🦺", "De quelle couleur sont souvent les camions de pompiers en France ?", ["Rouges", "Verts", "Violets", "Marron"], 0, "Rouges", "Ils sont rouges !", ""),
    ("🔥", "Que ne faut-il jamais jeter sur une poêle d'huile en feu ?", ["De l'eau", "Un couvercle", "Un linge mouillé", "Rien du tout"], 0, "De l'eau", "Jamais d'eau, ça fait exploser les flammes !", ""),
    ("🪜", "Quel équipement permet aux pompiers d'atteindre les étages élevés ?", ["La grande échelle", "Le toboggan", "Le trampoline", "L'ascenseur"], 0, "Grande échelle", "C'est la grande échelle !", ""),
    ("💨", "Lors d'un incendie, pourquoi faut-il se baisser ?", ["La fumée monte", "Pour se cacher", "Pour courir plus vite", "Pour avoir chaud"], 0, "La fumée monte", "Parce que la fumée toxique monte vers le plafond !", ""),
    ("🔔", "Quel appareil sonne dans une maison quand il détecte de la fumée ?", ["Le détecteur de fumée", "Le réveil", "La sonnette", "Le micro-ondes"], 0, "Détecteur de fumée", "C'est le détecteur de fumée !", ""),
    ("🩹", "Comment s'appellent les gestes qui aident un blessé en attendant les secours ?", ["Les premiers secours", "Les derniers secours", "Les gestes magiques", "Les premiers pas"], 0, "Premiers secours", "Ce sont les gestes de premiers secours !", ""),
    ("🚁", "Quel engin aérien peut secourir des gens en montagne ou en mer ?", ["L'hélicoptère", "Le planeur", "Le cerf-volant", "La montgolfière"], 0, "Hélicoptère", "C'est l'hélicoptère de secours !", ""),
])

vf("papillons_vf", "VRAI OU FAUX", "🦋", ["🦋", "🐛", "🌸", "🌈", "🍃"], "VRAI OU FAUX :\nLES PAPILLONS !",
   "Vrai ou faux, spécial papillons. Ouvre grand tes ailes !", [
    ("🦋", "Les papillons ont quatre ailes.", True, "Deux grandes à l'avant et deux à l'arrière !", ""),
    ("👅", "Le papillon goûte avec ses pattes.", True, "Il a des capteurs de goût au bout des pattes !", ""),
    ("🌈", "Les ailes des papillons sont couvertes de minuscules écailles.", True, "Ce sont elles qui donnent les couleurs !", ""),
    ("🍽️", "Les papillons mangent des feuilles avec des dents.", False, "Ils aspirent le nectar avec une trompe !", ""),
    ("🌙", "Les papillons de nuit sont plus nombreux que ceux de jour.", True, "Il en existe beaucoup plus d'espèces !", ""),
    ("🇲🇽", "Le papillon monarque peut voyager des milliers de kilomètres.", True, "Il migre entre le Canada et le Mexique !", ""),
    ("👀", "Les papillons voient des couleurs invisibles pour nous.", True, "Ils voient les ultraviolets !", ""),
    ("⏳", "Tous les papillons adultes vivent plusieurs années.", False, "La plupart ne vivent que quelques semaines !", ""),
    ("🌡️", "Un papillon a besoin de chaleur pour pouvoir voler.", True, "Il se réchauffe souvent au soleil !", ""),
    ("🦋", "Toucher les ailes d'un papillon peut les abîmer.", True, "On peut arracher ses écailles fragiles !", ""),
])

emo("contes_classiques_emojis", "PERSONNAGES", "🧚", ["🧚", "🧙", "👸", "🐉", "🏰"], "10 PERSONNAGES\nEN EMOJIS !",
    "Dix personnages de légendes et de contes cachés dans les émojis. À toi de jouer !", "QUI\nEST-CE ?", [
    ("🧚✨", "Fée", "LA FÉE", "C'est la fée avec sa baguette magique !"),
    ("🧙‍♂️🪄", "Magicien", "LE MAGICIEN", "C'est le magicien !"),
    ("🧛🌙", "Vampire", "LE VAMPIRE", "C'est le vampire !"),
    ("🧜‍♀️🌊", "Sirène", "LA SIRÈNE", "C'est la sirène !"),
    ("🐉🔥", "Dragon", "LE DRAGON", "C'est le dragon qui crache du feu !"),
    ("🧞💨", "Génie", "LE GÉNIE", "C'est le génie de la lampe !"),
    ("👻🏚️", "Fantôme", "LE FANTÔME", "C'est le fantôme de la maison hantée !"),
    ("🦄🌈", "Licorne", "LA LICORNE", "C'est la licorne !"),
    ("🧝🏹", "Elfe", "L'ELFE", "C'est l'elfe avec son arc !"),
    ("🧌🌉", "Troll", "LE TROLL", "C'est le troll caché sous le pont !"),
])

qcm("italie_qcm", "ITALIE", "🇮🇹", ["🇮🇹", "🍕", "🛵", "🏛️", "🍝"], "10 QUESTIONS\nSUR L'ITALIE !",
    "Dix questions sur l'Italie. Andiamo, c'est parti !", [
    ("👢", "À quoi ressemble la forme de l'Italie sur une carte ?", ["Une botte", "Un chapeau", "Un poisson", "Une étoile"], 0, "Une botte", "À une botte !", ""),
    ("🗼", "Quelle tour italienne est célèbre parce qu'elle penche ?", ["La tour de Pise", "La tour Eiffel", "Big Ben", "La tour de Londres"], 0, "Tour de Pise", "C'est la tour de Pise !", ""),
    ("🍨", "Comment s'appelle la glace italienne ?", ["Le gelato", "Le sorbet russe", "Le milkshake", "Le frappé"], 0, "Gelato", "C'est le gelato !", ""),
    ("🌋", "Quel volcan italien est encore actif en Sicile ?", ["L'Etna", "Le Fuji", "Le Kilimandjaro", "Le mont Blanc"], 0, "Etna", "C'est l'Etna, en Sicile !", ""),
    ("🏎️", "Quelle marque de voitures de course italienne a un cheval cabré comme logo ?", ["Ferrari", "Renault", "Volvo", "Toyota"], 0, "Ferrari", "C'est Ferrari !", ""),
    ("🛵", "Quel scooter italien est devenu un symbole des années cinquante ?", ["La Vespa", "La Harley", "Le Solex", "La Trottinette"], 0, "Vespa", "C'est la Vespa !", ""),
    ("🧀", "Quel fromage italien râpé met-on souvent sur les pâtes ?", ["Le parmesan", "Le camembert", "Le roquefort", "Le gouda"], 0, "Parmesan", "C'est le parmesan !", ""),
    ("⚽", "Quelle est la couleur du maillot de l'équipe d'Italie de football ?", ["Bleu", "Rouge", "Jaune", "Orange"], 0, "Bleu", "Bleu, on les appelle la Squadra Azzurra !", ""),
    ("🍅", "Quelle pizza porte les couleurs du drapeau italien : tomate, mozzarella et basilic ?", ["La margherita", "La quatre fromages", "L'hawaïenne", "La calzone"], 0, "Margherita", "C'est la margherita !", ""),
    ("☕", "Quel café italien est très court et très fort ?", ["L'expresso", "Le latte", "Le café filtre", "Le café au lait"], 0, "Expresso", "C'est l'expresso !", ""),
])
