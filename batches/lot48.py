import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chiens_races_qcm", "CHIENS", "🐕", ["🐕", "🦴", "🐾", "🐩", "🎾"], "10 QUESTIONS\nSUR LES CHIENS !",
    "Dix questions sur les chiens et leurs races. Ouaf ouaf, c'est parti !", [
    ("🐩", "Quelle race de chien a des poils frisés et est souvent toilettée en pompons ?", ["Le caniche", "Le dalmatien", "Le boxer", "Le husky"], 0, "Caniche", "C'est le caniche !", ""),
    ("⚫", "Quel chien blanc est couvert de taches noires ?", ["Le dalmatien", "Le labrador", "Le carlin", "Le teckel"], 0, "Dalmatien", "C'est le dalmatien !", ""),
    ("🌭", "Quel chien très allongé est surnommé le chien saucisse ?", ["Le teckel", "Le chihuahua", "Le lévrier", "Le beagle"], 0, "Teckel", "C'est le teckel, le chien saucisse !", ""),
    ("🛷", "Quel chien aux yeux souvent bleus tire les traîneaux ?", ["Le husky", "Le bouledogue", "Le cocker", "Le yorkshire"], 0, "Husky", "C'est le husky sibérien !", ""),
    ("🏔️", "Quel grand chien est célèbre pour secourir les gens en montagne ?", ["Le saint-bernard", "Le carlin", "Le shih tzu", "Le basset"], 0, "Saint-bernard", "C'est le saint-bernard !", ""),
    ("🐑", "Quel chien est connu pour garder les troupeaux de moutons ?", ["Le border collie", "Le chihuahua", "Le pékinois", "Le carlin"], 0, "Border collie", "C'est le border collie, un super berger !", ""),
    ("🐕", "Que fait souvent un chien content avec sa queue ?", ["Il la remue", "Il la cache", "Il la mord", "Il la lèche"], 0, "Il la remue", "Il remue la queue quand il est content !", ""),
    ("🌊", "Quel grand chien noir est un excellent nageur et sauveteur dans l'eau ?", ["Le terre-neuve", "Le carlin", "Le teckel", "Le chihuahua"], 0, "Terre-neuve", "C'est le terre-neuve, un champion de natation !", ""),
    ("👶", "Comment appelle-t-on un bébé chien ?", ["Un chiot", "Un chaton", "Un poulain", "Un louveteau"], 0, "Chiot", "C'est un chiot !", ""),
    ("🇲🇽", "Quelle est l'une des plus petites races de chien du monde ?", ["Le chihuahua", "Le dogue allemand", "Le rottweiler", "Le berger allemand"], 0, "Chihuahua", "C'est le chihuahua !", ""),
])

vf("supermarche_vf", "VRAI OU FAUX", "🛒", ["🛒", "🥖", "🧾", "🍎", "🥛"], "VRAI OU FAUX :\nAU SUPERMARCHÉ !",
   "Vrai ou faux, spécial courses et supermarché. Prends ton caddie !", [
    ("🍌", "La banane continue de mûrir après avoir été cueillie.", True, "C'est pour ça qu'on la cueille verte !", ""),
    ("🥫", "La boîte de conserve a été inventée avant l'ouvre-boîte.", True, "Au début, on l'ouvrait au marteau et au burin !", ""),
    ("🧾", "Le code-barres a été inventé avant la télévision.", False, "Il date des années soixante-dix pour les magasins !", ""),
    ("🥑", "L'avocat mûrit plus vite s'il est placé à côté d'une banane.", True, "La banane libère un gaz qui accélère la maturation !", ""),
    ("🍎", "Une pomme flotte dans l'eau.", True, "Elle contient environ un quart d'air !", ""),
    ("🥛", "Le lait de vache est naturellement bleu.", False, "Il est blanc, à cause de ses graisses et protéines !", ""),
    ("🥒", "Le cornichon et le concombre sont de la même famille.", True, "Le cornichon est un petit concombre cueilli jeune !", ""),
    ("🍍", "L'ananas pousse en haut d'un grand arbre.", False, "Il pousse au milieu d'une plante basse, au ras du sol !", ""),
    ("🛒", "Le chariot de supermarché a été inventé aux États-Unis.", True, "Dans les années mille neuf cent trente !", ""),
    ("🧂", "Le sel de table vient uniquement de la mer.", False, "On l'extrait aussi de mines sous la terre !", ""),
])

emo("marques_lieux_emojis", "LIEUX", "📍", ["📍", "🏫", "🏥", "🏦", "🏟️"], "10 LIEUX\nEN EMOJIS !",
    "Dix lieux de la ville cachés dans les émojis. À toi de trouver où on est !", "QUEL\nLIEU ?", [
    ("📚🤫", "Bibliothèque", "LA\nBIBLIOTHÈQUE", "C'est la bibliothèque !"),
    ("🎬🍿", "Cinéma", "LE CINÉMA", "C'est le cinéma !"),
    ("🏊💦", "Piscine", "LA PISCINE", "C'est la piscine !"),
    ("🩺🛏️", "Hôpital", "L'HÔPITAL", "C'est l'hôpital !"),
    ("🦁🦓", "Zoo", "LE ZOO", "C'est le zoo !"),
    ("✉️📦", "Bureau de poste", "LA POSTE", "C'est la poste !"),
    ("🌳🛝", "Parc", "LE PARC", "C'est le parc avec son toboggan !"),
    ("🎢🎡", "Parc d'attractions", "LE PARC\nD'ATTRACTIONS", "C'est le parc d'attractions !"),
    ("🚒🔥", "Caserne de pompiers", "LA CASERNE", "C'est la caserne des pompiers !"),
    ("⛪🔔", "Église", "L'ÉGLISE", "C'est l'église avec sa cloche !"),
])

qcm("pain_cereales_qcm", "CÉRÉALES", "🌾", ["🌾", "🍞", "🥣", "🌽", "🍚"], "10 QUESTIONS\nSUR LES CÉRÉALES !",
    "Dix questions sur les céréales du monde entier. À table !", [
    ("🥖", "Avec quelle céréale fait-on la farine de la baguette ?", ["Le blé tendre", "Le riz", "Le maïs", "Le quinoa"], 0, "Blé tendre", "Avec le blé tendre !", ""),
    ("🥣", "Quelle céréale sert à faire les flocons du porridge ?", ["L'avoine", "Le millet", "Le sarrasin", "Le sorgho"], 0, "L'avoine", "C'est l'avoine !", ""),
    ("🍣", "Quelle céréale est indispensable pour faire des sushis ?", ["Le riz", "Le blé", "L'orge", "Le maïs"], 0, "Le riz", "C'est le riz !", ""),
    ("🍺", "Quelle céréale est souvent utilisée pour fabriquer la bière ?", ["L'orge", "Le riz sauvage", "Le quinoa", "Le millet"], 0, "L'orge", "C'est l'orge !", ""),
    ("🥞", "Avec quelle farine fait-on les galettes bretonnes ?", ["Le sarrasin", "Le maïs", "Le riz", "L'avoine"], 0, "Sarrasin", "Avec la farine de sarrasin, le blé noir !", ""),
    ("🌮", "Avec quelle céréale fait-on les tortillas mexicaines traditionnelles ?", ["Le maïs", "L'orge", "Le seigle", "Le sarrasin"], 0, "Le maïs", "C'est avec le maïs !", ""),
    ("🍝", "Avec quel blé fabrique-t-on les pâtes ?", ["Le blé dur", "Le blé noir", "Le blé tendre", "Le riz"], 0, "Blé dur", "Avec le blé dur !", ""),
    ("🇵🇪", "Quelle petite graine des Andes est souvent appelée une super céréale ?", ["Le quinoa", "Le pavot", "Le sésame", "Le lin"], 0, "Quinoa", "C'est le quinoa !", ""),
    ("🍞", "Quel pain allemand très sombre est fait au seigle ?", ["Le pumpernickel", "La baguette", "La ciabatta", "Le naan"], 0, "Pumpernickel", "C'est le pumpernickel, un pain noir au seigle !", ""),
    ("🫓", "Comment s'appelle le pain plat indien cuit dans un four tandoor ?", ["Le naan", "La focaccia", "Le bagel", "Le bretzel"], 0, "Naan", "C'est le naan !", ""),
])
