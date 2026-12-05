import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("capitales_monde", "CAPITALES", "🌐", ["🌐", "🏙️", "🗺️", "✈️", "📍"], "10 CAPITALES DU MONDE :\nT'ES CHAUD ?",
    "Dix capitales du monde. T'es chaud ?", [
    ("🇯🇵", "Quelle est la capitale du Japon ?", ["Osaka", "Kyoto", "Tokyo", "Séoul"], 2, "Tokyo", "Tokyo !", ""),
    ("🇺🇸", "Quelle est la capitale des États-Unis ?", ["New York", "Washington", "Los Angeles", "Chicago"], 1, "Washington", "Washington !", ""),
    ("🇪🇬", "Quelle est la capitale de l'Égypte ?", ["Alexandrie", "Le Caire", "Louxor", "Assouan"], 1, "Le Caire", "Le Caire !", ""),
    ("🇨🇦", "Quelle est la capitale du Canada ?", ["Toronto", "Montréal", "Ottawa", "Vancouver"], 2, "Ottawa", "Ottawa ! Pas Toronto !", ""),
    ("🇧🇷", "Quelle est la capitale du Brésil ?", ["Rio de Janeiro", "São Paulo", "Brasilia", "Salvador"], 2, "Brasilia", "Brasilia !", ""),
    ("🇲🇦", "Quelle est la capitale du Maroc ?", ["Casablanca", "Marrakech", "Rabat", "Fès"], 2, "Rabat", "Rabat ! Pas Casablanca !", ""),
    ("🇳🇿", "Quelle est la capitale de la Nouvelle-Zélande ?", ["Auckland", "Wellington", "Christchurch", "Sydney"], 1, "Wellington", "Wellington !", ""),
    ("🇨🇮", "Quelle est la capitale politique de la Côte d'Ivoire ?", ["Abidjan", "Yamoussoukro", "Bouaké", "Dakar"], 1, "Yamoussoukro", "Yamoussoukro !", ""),
    ("🇰🇿", "Quelle est la capitale du Kazakhstan ?", ["Almaty", "Astana", "Tachkent", "Bichkek"], 1, "Astana", "Astana !", ""),
    ("🇲🇲", "Quelle est la capitale de la Birmanie ?", ["Rangoun", "Naypyidaw", "Mandalay", "Bangkok"], 1, "Naypyidaw", "Naypyidaw !", "Depuis 2005."),
])

vf("espace_vf", "VRAI OU FAUX", "🌌", ["🌌", "🚀", "🪐", "☄️", "🌠"], "VRAI OU FAUX :\nSPÉCIAL ESPACE !",
   "Vrai ou faux, spécial espace. Accroche-toi !", [
    ("☀️", "Le Soleil est une étoile.", True, "Une étoile comme les autres !", ""),
    ("🌙", "Il y a de l'eau gelée sur la Lune.", True, "Aux pôles, dans les cratères !", "Glace aux pôles lunaires."),
    ("🔊", "On peut entendre une explosion dans l'espace.", False, "Pas d'air, pas de son !", "Vide : pas de propagation."),
    ("🪐", "Saturne pourrait flotter dans une baignoire géante.", True, "Elle est moins dense que l'eau !", "Densité ~0,69."),
    ("⭐", "Les étoiles filantes sont des étoiles.", False, "Ce sont des poussières qui brûlent !", "Météores."),
    ("🌍", "Une journée sur Vénus dure plus longtemps qu'une année sur Vénus.", True, "Vénus tourne très lentement !", "243 j contre 225 j."),
    ("👨‍🚀", "Les astronautes grandissent dans l'espace.", True, "De quelques centimètres !", "Décompression vertébrale."),
    ("🌑", "La face cachée de la Lune est toujours dans le noir.", False, "Elle est éclairée elle aussi !", "Face cachée ≠ face sombre."),
    ("☄️", "Une comète a une queue qui pointe toujours à l'opposé du Soleil.", True, "À cause du vent solaire !", ""),
    ("🕳️", "Rien, pas même la lumière, ne s'échappe d'un trou noir.", True, "Pas même la lumière !", "Horizon des événements."),
])

txt("enigmes_logique", "ÉNIGMES", "🧠", ["🧠", "🤯", "❓", "💡", "🔍"], "10 ÉNIGMES :\n99 % SE TROMPENT !",
    "Dix énigmes. Presque tout le monde se trompe !", "TA RÉPONSE ?", [
    ("Combien de mois ont 28 jours ?", "Combien de mois ont vingt-huit jours ?", "📅", "Tous", "TOUS !", "Tous ! Les douze !", None),
    ("Le père de Marie a 5 filles : Nana, Nene, Nini, Nono... et ?", "Le père de Marie a cinq filles : Nana, Nénée, Nini, Nono... et ?", "👧", "Marie", "MARIE", "Marie !", None),
    ("Tu doubles le 2e d'une course. Tu es... ?", "Tu doubles le deuxième d'une course. Tu es à quelle place ?", "🏃", "2e", "DEUXIÈME", "Deuxième ! Pas premier !", None),
    ("Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?", "Un fermier a dix-sept moutons. Tous meurent sauf neuf. Combien en reste-t-il ?", "🐑", "9", "9", "Neuf !", None),
    ("Qu'est-ce qui est plus lourd : 1 kg de plumes ou 1 kg de plomb ?", "Qu'est-ce qui est plus lourd : un kilo de plumes ou un kilo de plomb ?", "⚖️", "Pareil", "PAREIL !", "Pareil ! Un kilo, c'est un kilo !", None),
    ("Un avion s'écrase à la frontière. Où enterre-t-on les survivants ?", "Un avion s'écrase à la frontière. Où enterre-t-on les survivants ?", "✈️", "Nulle part", "NULLE PART", "Nulle part ! Ils sont vivants !", None),
    ("Une batte et une balle coûtent 1,10 €. La batte coûte 1 € de plus. Prix de la balle ?", "Une batte et une balle coûtent un euro dix. La batte coûte un euro de plus que la balle. Combien coûte la balle ?", "⚾", "5 centimes", "5 CENTIMES", "Cinq centimes ! Pas dix !", None),
    ("Combien d'animaux de chaque espèce Moïse a-t-il pris dans l'arche ?", "Combien d'animaux de chaque espèce Moïse a-t-il pris dans l'arche ?", "🚢", "Aucun", "AUCUN !", "Aucun ! C'était Noé !", None),
    ("5 machines font 5 objets en 5 min. 100 machines font 100 objets en... ?", "Cinq machines font cinq objets en cinq minutes. Combien de temps pour que cent machines fassent cent objets ?", "⚙️", "5 minutes", "5 MINUTES", "Cinq minutes !", None),
    ("Un nénuphar double chaque jour. Il couvre le lac en 48 jours. La moitié ?", "Le dernier ! Un nénuphar double chaque jour et couvre le lac en quarante-huit jours. En combien de jours couvre-t-il la moitié ?", "🪷", "47 jours", "47 JOURS", "Quarante-sept jours !", None),
], size=50)

emo("expressions_emojis_2", "EXPRESSIONS", "💬", ["💬", "🤔", "😂", "🗣️", "🇫🇷"], "10 EXPRESSIONS\nEN EMOJIS : LE RETOUR !",
    "Dix nouvelles expressions en émojis. Tu les trouves ?", "QUELLE EST\nCETTE EXPRESSION ?", [
    ("🧊🔨", "Briser glace", "BRISER\nLA GLACE", "Briser la glace !"),
    ("🐟💧", "Comme poisson", "COMME UN POISSON\nDANS L'EAU", "Comme un poisson dans l'eau !"),
    ("🌙🙋", "Dans la lune", "ÊTRE DANS\nLA LUNE", "Être dans la lune !"),
    ("🍋🫳", "Presser citron", "SE PRESSER\nLE CITRON", "Se presser le citron !"),
    ("🐓🛏️", "Coucher poules", "SE COUCHER AVEC\nLES POULES", "Se coucher avec les poules !"),
    ("🥚🧺", "Œufs panier", "METTRE TOUS SES\nŒUFS DANS LE MÊME\nPANIER", "Mettre tous ses œufs dans le même panier !"),
    ("🐘🏺", "Éléphant", "UN ÉLÉPHANT DANS\nUN MAGASIN\nDE PORCELAINE", "Comme un éléphant dans un magasin de porcelaine !"),
    ("🐑5️⃣🐾", "Mouton 5 pattes", "LE MOUTON\nÀ CINQ PATTES", "Chercher le mouton à cinq pattes !"),
    ("🐇🎩", "Lapin chapeau", "SORTIR UN LAPIN\nDU CHAPEAU", "Sortir un lapin de son chapeau !"),
    ("🦆3️⃣🦵❌", "Canard", "ÇA NE CASSE PAS\nTROIS PATTES\nÀ UN CANARD", "Ça ne casse pas trois pattes à un canard !"),
])
