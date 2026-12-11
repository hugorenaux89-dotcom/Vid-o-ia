import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("energie_qcm", "ÉNERGIE", "⚡", ["⚡", "☀️", "💨", "🔋", "💧"], "10 QUESTIONS\nSUR L'ÉNERGIE !",
    "Dix questions sur l'énergie. Branche ton cerveau !", [
    ("☀️", "Quelle énergie produisent les panneaux solaires ?", ["De la chaleur seulement", "De l'électricité", "Du gaz", "Du pétrole"], 1, "Électricité", "De l'électricité grâce au soleil !", ""),
    ("💨", "Comment s'appelle une machine qui produit de l'électricité avec le vent ?", ["Une éolienne", "Un barrage", "Une turbine à gaz", "Un moulin à eau"], 0, "Éolienne", "C'est une éolienne !", ""),
    ("💧", "Un barrage produit de l'énergie grâce...", ["Au vent", "À l'eau", "Au soleil", "Au charbon"], 1, "À l'eau", "Grâce à la force de l'eau !", ""),
    ("🔋", "Quel métal est très utilisé dans les batteries de téléphone ?", ["Le lithium", "L'or", "Le plomb", "Le zinc"], 0, "Lithium", "C'est le lithium !", ""),
    ("💡", "Quel type d'ampoule consomme le moins ?", ["Halogène", "LED", "À incandescence", "Néon"], 1, "LED", "L'ampoule LED !", ""),
    ("⚛️", "Quelle est la principale source d'électricité en France ?", ["Le charbon", "Le nucléaire", "Le vent", "Le soleil"], 1, "Nucléaire", "C'est le nucléaire !", ""),
    ("🌋", "Comment s'appelle l'énergie qui vient de la chaleur de la Terre ?", ["Solaire", "Géothermie", "Biomasse", "Marémotrice"], 1, "Géothermie", "C'est la géothermie !", ""),
    ("🌊", "Quelle énergie utilise les marées ?", ["L'énergie marémotrice", "L'énergie éolienne", "L'énergie fossile", "L'énergie solaire"], 0, "Marémotrice", "L'énergie marémotrice !", ""),
    ("⛽", "Le pétrole est une énergie...", ["Renouvelable", "Fossile", "Solaire", "Infinie"], 1, "Fossile", "Une énergie fossile, qui s'épuise !", ""),
    ("🔌", "En quelle unité mesure-t-on la puissance électrique ?", ["Le volt", "Le watt", "Le mètre", "Le litre"], 1, "Le watt", "La puissance électrique se mesure en watts !", ""),
])

vf("oiseaux_vf_2", "VRAI OU FAUX", "🦅", ["🦅", "🦜", "🐧", "🦉", "🕊️"], "VRAI OU FAUX :\nLES OISEAUX !",
   "Vrai ou faux, encore des oiseaux. Envole-toi !", [
    ("🐦", "Le colibri peut voler en marche arrière.", True, "C'est le seul oiseau à le faire vraiment !", ""),
    ("🦅", "L'aigle voit beaucoup mieux que l'humain.", True, "Jusqu'à quatre fois plus loin !", ""),
    ("🐧", "Le manchot empereur couve son œuf sur ses pattes.", True, "Sous un repli de peau, pendant des semaines !", ""),
    ("🦜", "Les perroquets peuvent vivre plus de cinquante ans.", True, "Certains dépassent même quatre-vingts ans !", ""),
    ("🦢", "Le cygne noir n'existe pas.", False, "Il existe, en Australie !", ""),
    ("🦃", "Le dindon peut voler.", True, "Le dindon sauvage vole sur de courtes distances !", ""),
    ("🐔", "La poule descend des dinosaures.", True, "Comme tous les oiseaux !", ""),
    ("🦉", "La chouette peut voir dans le noir complet.", False, "Il lui faut un tout petit peu de lumière !", ""),
    ("🕊️", "Le pigeon voyageur retrouve son chemin sur des centaines de kilomètres.", True, "Grâce au soleil et au champ magnétique !", ""),
    ("🦩", "Le flamant rose dort souvent sur une seule patte.", True, "Pour garder sa chaleur !", ""),
])

emo("animaux_marins_emojis", "ANIMAUX MARINS", "🐳", ["🐳", "🐙", "🦀", "🐠", "🦈"], "10 ANIMAUX MARINS\nEN EMOJIS !",
    "Dix animaux marins cachés dans les émojis. Plonge !", "QUEL\nANIMAL ?", [
    ("🐎🌊", "Hippocampe", "L'HIPPOCAMPE", "C'est l'hippocampe, le cheval de mer !"),
    ("⭐🌊", "Étoile de mer", "ÉTOILE\nDE MER", "C'est l'étoile de mer !"),
    ("🗡️🐟", "Espadon", "L'ESPADON", "C'est l'espadon !"),
    ("🐮🌊", "Lamantin", "LE LAMANTIN", "C'est le lamantin, la vache de mer !"),
    ("🦷🦄🐋", "Narval", "LE NARVAL", "C'est le narval, la licorne des mers !"),
    ("🎈🐡", "Poisson-globe", "POISSON-GLOBE", "C'est le poisson-globe !"),
    ("🦭❄️", "Phoque", "LE PHOQUE", "C'est le phoque, qui adore la glace !"),
    ("🐢🌊", "Tortue de mer", "TORTUE\nDE MER", "La tortue de mer !"),
    ("🔨🦈", "Requin-marteau", "REQUIN-\nMARTEAU", "Le requin-marteau !"),
    ("🦐🦐", "Crevette", "LA CREVETTE", "C'est la crevette !"),
])
