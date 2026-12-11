import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chateaux_france_qcm", "CHÂTEAUX", "🏰", ["🏰", "👑", "🗝️", "🛡️", "⚜️"], "10 QUESTIONS\nSUR LES CHÂTEAUX !",
    "Dix questions sur les châteaux de France. Baisse le pont-levis !", [
    ("🦎", "Quel roi avait pour emblème une salamandre, visible à Chambord ?", ["François Premier", "Louis Seize", "Charlemagne", "Henri Quatre"], 0, "François Ier", "C'est François Premier !", ""),
    ("🏰", "Dans quelle vallée trouve-t-on de nombreux châteaux célèbres ?", ["La vallée de la Loire", "La vallée du Rhin", "La vallée de la Mort", "La vallée des Rois"], 0, "Vallée de la Loire", "Dans la vallée de la Loire !", ""),
    ("🌉", "Quel château enjambe la rivière du Cher ?", ["Chenonceau", "Versailles", "Fontainebleau", "Vincennes"], 0, "Chenonceau", "C'est le château de Chenonceau !", ""),
    ("🌀", "Le château de Chambord est célèbre pour son escalier...", ["En bois", "À double révolution", "Mécanique", "En verre"], 1, "Double révolution", "Son escalier à double révolution !", ""),
    ("🪞", "Quelle célèbre galerie trouve-t-on à Versailles ?", ["La galerie des Glaces", "La galerie des Rois", "La galerie d'Or", "La galerie des Fleurs"], 0, "Galerie des Glaces", "La galerie des Glaces !", ""),
    ("🌊", "Quel monument est construit sur un îlot entre Normandie et Bretagne ?", ["Le Mont-Saint-Michel", "Le château d'If", "Carcassonne", "Le Louvre"], 0, "Mont-Saint-Michel", "C'est le Mont-Saint-Michel !", ""),
    ("🏝️", "Quel château sur une île au large de Marseille apparaît dans Le Comte de Monte-Cristo ?", ["Le château d'If", "Le château de Pau", "Le château d'Amboise", "Le château de Blois"], 0, "Château d'If", "C'est le château d'If !", ""),
    ("🐎", "Quel château abrite de grandes écuries et un musée du cheval ?", ["Chantilly", "Chenonceau", "Azay-le-Rideau", "Pierrefonds"], 0, "Chantilly", "C'est le château de Chantilly !", ""),
    ("🏯", "Quelle cité médiévale du sud de la France a une double enceinte de remparts ?", ["Carcassonne", "Lille", "Brest", "Nancy"], 0, "Carcassonne", "C'est la cité de Carcassonne !", ""),
    ("🖼️", "Avant d'être un musée, le Louvre était...", ["Une gare", "Un palais royal", "Une prison", "Un hôpital"], 1, "Un palais royal", "C'était un palais royal !", ""),
])

vf("pluie_eau_vf", "VRAI OU FAUX", "💧", ["💧", "🌧️", "🌊", "🧊", "☁️"], "VRAI OU FAUX :\nL'EAU !",
   "Vrai ou faux, tout sur l'eau. Plonge !", [
    ("🌍", "L'eau recouvre environ soixante-dix pour cent de la Terre.", True, "Notre planète est bleue !", ""),
    ("🧊", "La glace flotte sur l'eau.", True, "Elle est moins dense que l'eau liquide !", ""),
    ("🧂", "La plus grande partie de l'eau sur Terre est salée.", True, "Presque toute l'eau est dans les océans !", ""),
    ("☁️", "Les nuages sont faits de fumée.", False, "Ils sont faits de minuscules gouttes d'eau !", ""),
    ("🫗", "L'eau bout à cent degrés au niveau de la mer.", True, "Cent degrés Celsius !", ""),
    ("🏔️", "En haute montagne, l'eau bout à une température plus basse.", True, "Car la pression de l'air est plus faible !", ""),
    ("💧", "Une goutte de pluie a la forme d'une larme.", False, "Elle ressemble plutôt à un petit pain rond !", ""),
    ("🧍", "Le corps humain est composé d'environ soixante pour cent d'eau.", True, "Il faut bien boire !", ""),
    ("🐪", "Un chameau stocke de l'eau dans ses bosses.", False, "Ses bosses contiennent de la graisse !", ""),
    ("🌧️", "Il peut pleuvoir des grenouilles.", True, "C'est rare, mais une tornade peut les emporter !", ""),
])

emo("contes_emojis_2", "CONTES", "📖", ["📖", "🧚", "🏰", "🐺", "👑"], "10 CONTES\nEN EMOJIS !",
    "Dix contes et histoires cachés dans les émojis. Il était une fois...", "QUEL\nCONTE ?", [
    ("🐢🐇🏁", "Le Lièvre et la Tortue", "LE LIÈVRE\nET LA TORTUE", "C'est Le Lièvre et la Tortue !"),
    ("🦊🧀🐦", "Le Corbeau et le Renard", "LE CORBEAU\nET LE RENARD", "C'est Le Corbeau et le Renard !"),
    ("🐜🦗❄️", "La Cigale et la Fourmi", "LA CIGALE\nET LA FOURMI", "C'est La Cigale et la Fourmi !"),
    ("👦🍞🌲🪨", "Le Petit Poucet", "LE PETIT\nPOUCET", "C'est Le Petit Poucet et ses cailloux !"),
    ("🦆😢🦢", "Le Vilain Petit Canard", "LE VILAIN\nPETIT CANARD", "C'est Le Vilain Petit Canard !"),
    ("🫛👸🛏️", "La Princesse au petit pois", "LA PRINCESSE\nAU PETIT POIS", "C'est La Princesse au petit pois !"),
    ("🧞🪔", "Aladin et la lampe merveilleuse", "ALADIN", "C'est Aladin et la lampe merveilleuse !"),
    ("🐀🎶🪈", "Le Joueur de flûte de Hamelin", "LE JOUEUR\nDE FLÛTE", "C'est Le Joueur de flûte de Hamelin !"),
    ("👑👕❌", "Les Habits neufs de l'empereur", "LES HABITS\nNEUFS DE\nL'EMPEREUR", "Ce sont Les Habits neufs de l'empereur !"),
    ("🐻🐻🐻👧🥣", "Boucle d'or et les trois ours", "BOUCLE D'OR", "C'est Boucle d'or et les trois ours !"),
])

qcm("pays_europe_qcm", "EUROPE", "🇪🇺", ["🇪🇺", "🗺️", "🏛️", "🚆", "🏰"], "10 QUESTIONS\nSUR L'EUROPE !",
    "Dix questions sur les pays d'Europe. Prêt pour le voyage ?", [
    ("🗺️", "Quel est le plus grand pays entièrement situé en Europe ?", ["La France", "L'Ukraine", "L'Espagne", "La Pologne"], 1, "Ukraine", "C'est l'Ukraine !", ""),
    ("🏝️", "Quelle île de la Méditerranée est un pays indépendant ?", ["La Corse", "Malte", "La Sicile", "La Sardaigne"], 1, "Malte", "C'est l'île de Malte !", ""),
    ("🌷", "Quel pays est célèbre pour ses tulipes et ses moulins ?", ["Les Pays-Bas", "La Grèce", "Le Portugal", "L'Irlande"], 0, "Pays-Bas", "Ce sont les Pays-Bas !", ""),
    ("🌊", "Quel pays européen compte des milliers d'îles en mer Égée ?", ["La Grèce", "La Suisse", "L'Autriche", "La Hongrie"], 0, "Grèce", "C'est la Grèce !", ""),
    ("🏔️", "Quel pays n'a aucun accès à la mer ?", ["L'Italie", "La Suisse", "La Croatie", "La Norvège"], 1, "Suisse", "C'est la Suisse !", ""),
    ("🌌", "Dans quel pays peut-on voir des aurores boréales et des fjords ?", ["La Norvège", "Le Portugal", "L'Italie", "La Belgique"], 0, "Norvège", "C'est en Norvège !", ""),
    ("🍀", "Quel pays a pour symbole le trèfle ?", ["L'Irlande", "L'Écosse", "Le Danemark", "La Suède"], 0, "Irlande", "C'est l'Irlande !", ""),
    ("🌉", "Quelle ville est traversée par le Danube et divisée en Buda et Pest ?", ["Vienne", "Budapest", "Prague", "Bratislava"], 1, "Budapest", "C'est Budapest, en Hongrie !", ""),
    ("💶", "Comment s'appelle la monnaie commune de nombreux pays européens ?", ["Le dollar", "L'euro", "La livre", "Le franc"], 1, "Euro", "C'est l'euro !", ""),
    ("🎡", "Dans quelle ville se trouve le grand parc d'attractions du Prater, avec sa grande roue ?", ["Vienne", "Madrid", "Lisbonne", "Oslo"], 0, "Vienne", "C'est à Vienne, en Autriche !", ""),
])
