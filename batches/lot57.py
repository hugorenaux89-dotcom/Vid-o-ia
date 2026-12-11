import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("trains_qcm", "TRAINS", "🚂", ["🚂", "🚆", "🛤️", "🚉", "🎫"], "10 QUESTIONS\nSUR LES TRAINS !",
    "Dix questions sur les trains. En voiture, c'est parti !", [
    ("💨", "Avec quoi fonctionnaient les premières locomotives ?", ["La vapeur", "L'électricité", "L'essence", "Le vent"], 0, "La vapeur", "À la vapeur !", ""),
    ("👷", "Comment s'appelle la personne qui conduit un train ?", ["Le conducteur", "Le pilote", "Le capitaine", "Le cocher"], 0, "Conducteur", "C'est le conducteur de train !", ""),
    ("🎫", "Que faut-il faire avec son billet avant de monter dans certains trains ?", ["Le composter", "Le plier", "Le manger", "Le colorier"], 0, "Composter", "Il faut le composter !", ""),
    ("🚊", "Comment s'appelle le train urbain qui roule sur des rails au milieu des rues ?", ["Le tramway", "Le TGV", "Le téléphérique", "Le bateau-mouche"], 0, "Tramway", "C'est le tramway !", ""),
    ("🇷🇺", "Quel train traverse toute la Russie, sur plus de neuf mille kilomètres ?", ["Le Transsibérien", "Le TGV", "L'Orient-Express", "Le Glacier Express"], 0, "Transsibérien", "C'est le Transsibérien !", ""),
    ("🧲", "Comment s'appelle un train qui flotte au-dessus des rails grâce à des aimants ?", ["Le Maglev", "Le trolleybus", "Le funiculaire", "Le monorail"], 0, "Maglev", "C'est le Maglev, à sustentation magnétique !", ""),
    ("⛰️", "Quel train tiré par un câble grimpe les pentes très raides ?", ["Le funiculaire", "Le métro", "Le RER", "Le Maglev"], 0, "Funiculaire", "C'est le funiculaire !", ""),
    ("🚃", "Comment appelle-t-on chaque partie d'un train où s'assoient les passagers ?", ["Un wagon", "Une cabine", "Une soute", "Un cockpit"], 0, "Wagon", "C'est un wagon !", ""),
    ("🇬🇧", "Dans quel pays a roulé le premier train à vapeur pour passagers ?", ["L'Angleterre", "La France", "Le Japon", "Les États-Unis"], 0, "Angleterre", "En Angleterre, en mille huit cent vingt-cinq !", ""),
    ("🛏️", "Comment s'appelle le wagon où l'on dort pendant un long voyage de nuit ?", ["La voiture-lit", "Le wagon-restaurant", "La locomotive", "Le fourgon"], 0, "Voiture-lit", "C'est la voiture-lit !", ""),
])

vf("fourmis_vf", "VRAI OU FAUX", "🐜", ["🐜", "🌿", "🍂", "🏔️", "🍯"], "VRAI OU FAUX :\nLES FOURMIS !",
   "Vrai ou faux, spécial fourmis. Petites mais costaudes !", [
    ("💪", "Une fourmi peut porter plusieurs fois son propre poids.", True, "Certaines soulèvent jusqu'à cinquante fois leur poids !", ""),
    ("👑", "Dans une fourmilière, c'est la reine qui pond les œufs.", True, "Elle peut pondre des milliers d'œufs !", ""),
    ("👂", "Les fourmis ont des oreilles comme nous.", False, "Elles sentent les vibrations avec leurs pattes !", ""),
    ("👃", "Les fourmis communiquent grâce à des odeurs.", True, "Elles laissent des pistes parfumées pour guider les autres !", ""),
    ("🍄", "Certaines fourmis cultivent des champignons pour se nourrir.", True, "Ce sont les fourmis champignonnistes !", ""),
    ("🦵", "Les fourmis ont huit pattes.", False, "Elles en ont six, comme tous les insectes !", ""),
    ("🪽", "Certaines fourmis ont des ailes.", True, "Les jeunes reines et les mâles volent pour fonder une colonie !", ""),
    ("🌉", "Certaines fourmis forment des ponts avec leur corps.", True, "Elles s'accrochent les unes aux autres pour traverser !", ""),
    ("⏳", "Une reine fourmi ne vit que quelques jours.", False, "Certaines reines vivent plus de vingt ans !", ""),
    ("🐛", "Certaines fourmis élèvent des pucerons comme des vaches.", True, "Elles boivent le liquide sucré qu'ils produisent !", ""),
])

emo("jeux_recre_emojis", "RÉCRÉ", "🛝", ["🛝", "⚽", "🪀", "🏃", "🔔"], "10 JEUX DE RÉCRÉ\nEN EMOJIS !",
    "Dix jeux de récré cachés dans les émojis. Ça sonne, on y va !", "QUEL\nJEU ?", [
    ("1️⃣2️⃣3️⃣☀️", "1, 2, 3, soleil", "1, 2, 3,\nSOLEIL", "C'est un, deux, trois, soleil !"),
    ("🐱🏃🧗", "Chat perché", "CHAT\nPERCHÉ", "C'est chat perché !"),
    ("🪨📄✂️", "Pierre-feuille-ciseaux", "PIERRE\nFEUILLE\nCISEAUX", "C'est pierre, feuille, ciseaux !"),
    ("🔢🦶⬜", "La marelle", "LA\nMARELLE", "C'est la marelle !"),
    ("🔵🟢🔴⚪", "Les billes", "LES\nBILLES", "Ce sont les billes !"),
    ("🌀🪀", "La toupie", "LA\nTOUPIE", "C'est la toupie !"),
    ("🙈🙊🧑‍🤝‍🧑", "Colin-maillard", "COLIN-\nMAILLARD", "C'est colin-maillard !"),
    ("🧑‍🤝‍🧑🔗🏃", "La chaîne", "LA\nCHAÎNE", "C'est le jeu de la chaîne !"),
    ("🥅⚽🏫", "Le foot", "LE FOOT", "C'est le foot dans la cour !"),
    ("🎯🔴🏃‍♂️", "La balle aux prisonniers", "BALLE AUX\nPRISONNIERS", "C'est la balle aux prisonniers !"),
])

qcm("irlande_qcm", "IRLANDE", "🇮🇪", ["🇮🇪", "☘️", "🌈", "🎻", "🐑"], "10 QUESTIONS\nSUR L'IRLANDE !",
    "Dix questions sur l'Irlande. Sláinte, c'est parti !", [
    ("🟢", "Quelle couleur porte-t-on pour fêter la Saint-Patrick ?", ["Le vert", "Le rouge", "Le bleu", "Le violet"], 0, "Le vert", "Le vert !", ""),
    ("📅", "Quel mois a lieu la Saint-Patrick ?", ["En mars", "En juillet", "En octobre", "En décembre"], 0, "Mars", "Le dix-sept mars !", ""),
    ("🧚", "Comment s'appelle le petit lutin irlandais qui cache un chaudron d'or ?", ["Le leprechaun", "Le farfadet de Noël", "Le troll", "Le gnome"], 0, "Leprechaun", "C'est le leprechaun !", ""),
    ("🌈", "Selon la légende, où le leprechaun cache-t-il son trésor ?", ["Au pied de l'arc-en-ciel", "Dans une grotte", "Sous un pont", "Dans un arbre"], 0, "Arc-en-ciel", "Au pied de l'arc-en-ciel !", ""),
    ("🪨", "Quelle chaussée de roches hexagonales est une merveille naturelle d'Irlande du Nord ?", ["La Chaussée des Géants", "Le Grand Canyon", "Les Dolomites", "Le Mont-Blanc"], 0, "Chaussée des Géants", "C'est la Chaussée des Géants !", ""),
    ("🎻", "Quel instrument à cordes est le symbole officiel de l'Irlande ?", ["La harpe", "Le violon", "La guitare", "Le piano"], 0, "La harpe", "C'est la harpe !", ""),
    ("🧛", "Quel écrivain irlandais a inventé le vampire Dracula ?", ["Bram Stoker", "Victor Hugo", "Jules Verne", "Charles Perrault"], 0, "Bram Stoker", "C'est Bram Stoker !", ""),
    ("💚", "Quel surnom donne-t-on à l'Irlande pour ses paysages très verts ?", ["L'île d'Émeraude", "L'île de Beauté", "L'île aux Trésors", "L'île Rouge"], 0, "Île d'Émeraude", "L'île d'Émeraude !", ""),
    ("🎃", "Quelle fête, née chez les Celtes d'Irlande, se célèbre le trente et un octobre ?", ["Halloween", "Noël", "Pâques", "Carnaval"], 0, "Halloween", "C'est Halloween !", ""),
    ("🐑", "Quel animal croise-t-on partout dans les prés irlandais ?", ["Le mouton", "Le kangourou", "Le chameau", "Le zèbre"], 0, "Le mouton", "Le mouton !", ""),
])
