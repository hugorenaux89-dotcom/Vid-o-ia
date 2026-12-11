import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("asie_qcm", "ASIE", "🌏", ["🌏", "🏯", "🐼", "🍜", "🎋"], "10 QUESTIONS\nSUR L'ASIE !",
    "Dix questions sur l'Asie, le plus grand continent. C'est parti !", [
    ("🦢", "Comment s'appelle l'art japonais de plier du papier ?", ["L'origami", "Le judo", "Le karaoké", "Le manga"], 0, "Origami", "C'est l'origami !", ""),
    ("🥢", "Avec quoi mange-t-on traditionnellement en Chine ?", ["Des baguettes", "Une fourchette", "Une louche", "Les mains seulement"], 0, "Baguettes", "Avec des baguettes !", ""),
    ("🐘", "Quel animal est un symbole de la Thaïlande ?", ["L'éléphant", "Le kangourou", "L'ours polaire", "Le lama"], 0, "Éléphant", "C'est l'éléphant !", ""),
    ("🎬", "Comment s'appelle le cinéma populaire de l'Inde ?", ["Bollywood", "Hollywood", "Nollywood", "Cinécittà"], 0, "Bollywood", "C'est Bollywood !", ""),
    ("🌾", "Quelle céréale pousse dans les rizières en terrasses ?", ["Le riz", "Le blé", "Le maïs", "L'orge"], 0, "Le riz", "C'est le riz !", ""),
    ("🏮", "Quel nouvel an se fête avec des dragons et des lanternes rouges ?", ["Le Nouvel An chinois", "Le Nouvel An russe", "Le Nouvel An grec", "Le Nouvel An inca"], 0, "Nouvel An chinois", "C'est le Nouvel An chinois !", ""),
    ("🐎", "Quel pays d'Asie est connu pour ses steppes et ses yourtes ?", ["La Mongolie", "Le Japon", "Singapour", "Les Philippines"], 0, "Mongolie", "C'est la Mongolie !", ""),
    ("🍵", "Quelle boisson chaude est très populaire en Chine et au Japon ?", ["Le thé", "Le café", "Le chocolat", "La soupe"], 0, "Le thé", "C'est le thé !", ""),
    ("🧧", "Que reçoivent les enfants au Nouvel An chinois ?", ["Des enveloppes rouges", "Des œufs en chocolat", "Des citrouilles", "Des sapins"], 0, "Enveloppes rouges", "Des enveloppes rouges avec de l'argent !", ""),
    ("🌶️", "Quel pays d'Asie est célèbre pour son kimchi épicé ?", ["La Corée du Sud", "Le Vietnam", "L'Inde", "Le Japon"], 0, "Corée du Sud", "C'est la Corée du Sud !", ""),
])

vf("plage_ete_vf", "VRAI OU FAUX", "🏖️", ["🏖️", "☀️", "🌊", "🐚", "🍦"], "VRAI OU FAUX :\nLA PLAGE !",
   "Vrai ou faux, spécial plage et été. Sors ta serviette !", [
    ("☀️", "On peut attraper un coup de soleil même quand il y a des nuages.", True, "Les rayons traversent les nuages !", ""),
    ("🌊", "La marée monte et descend environ deux fois par jour.", True, "À cause de la Lune !", ""),
    ("🏰", "Un château de sable tient mieux avec du sable mouillé.", True, "L'eau colle les grains entre eux !", ""),
    ("🏖️", "Le sable est fait de petits morceaux de roche et de coquillages.", True, "Usés par les vagues pendant très longtemps !", ""),
    ("🍦", "La glace à l'eau fond plus vite que la glace à la crème.", True, "La crème la protège un peu !", ""),
    ("🦀", "Le crabe marche souvent de côté.", True, "C'est sa façon de se déplacer !", ""),
    ("🧴", "La crème solaire protège aussi quand on est dans l'eau.", True, "Mais il faut en remettre souvent !", ""),
    ("🪼", "Toutes les méduses sont dangereuses pour l'homme.", False, "Beaucoup sont inoffensives !", ""),
    ("🌅", "Le soleil se couche toujours exactement à l'ouest.", False, "Seulement aux équinoxes, au printemps et en automne !", ""),
    ("🩴", "Les tongs existaient déjà dans l'Égypte antique.", True, "On en a retrouvé de plus de trois mille ans !", ""),
])

emo("loisirs_emojis", "LOISIRS", "🎨", ["🎨", "🎣", "🧩", "📚", "🎸"], "10 LOISIRS\nEN EMOJIS !",
    "Dix loisirs et passe-temps cachés dans les émojis. Trouve ta passion !", "QUEL\nLOISIR ?", [
    ("🎣🐟", "Pêche", "LA PÊCHE", "C'est la pêche !"),
    ("🧶🪡", "Tricot", "LE TRICOT", "C'est le tricot !"),
    ("📷🌄", "Photographie", "LA PHOTO", "C'est la photographie !"),
    ("🏕️🔥", "Camping", "LE CAMPING", "C'est le camping !"),
    ("🎤🎶", "Karaoké", "LE KARAOKÉ", "C'est le karaoké !"),
    ("🌱🪴", "Jardinage", "LE\nJARDINAGE", "C'est le jardinage !"),
    ("🧩🖼️", "Puzzle", "LE PUZZLE", "C'est le puzzle !"),
    ("🥾⛰️", "Randonnée", "LA\nRANDONNÉE", "C'est la randonnée !"),
    ("🍳👨‍🍳", "Cuisine", "LA CUISINE", "C'est la cuisine !"),
    ("🔭🌌", "Astronomie", "L'ASTRONOMIE", "C'est l'astronomie, pour observer les étoiles !"),
])

qcm("afrique_qcm", "AFRIQUE", "🌍", ["🌍", "🦁", "🏜️", "🥁", "🌴"], "10 QUESTIONS\nSUR L'AFRIQUE !",
    "Dix questions sur le continent africain. En route !", [
    ("🌍", "Combien de pays compte l'Afrique, environ ?", ["Vingt", "Cinquante-quatre", "Cent", "Dix"], 1, "54", "Environ cinquante-quatre pays !", ""),
    ("🗼", "Dans quelle ville d'Égypte se dressait un phare, merveille du monde antique ?", ["Alexandrie", "Le Caire", "Louxor", "Assouan"], 0, "Alexandrie", "C'est à Alexandrie !", ""),
    ("💧", "Quelles chutes géantes se trouvent entre la Zambie et le Zimbabwe ?", ["Les chutes Victoria", "Les chutes du Niagara", "Les chutes d'Iguazu", "Les chutes du Rhin"], 0, "Victoria", "Ce sont les chutes Victoria !", ""),
    ("🏝️", "Quelle grande île se trouve à l'est de l'Afrique ?", ["Madagascar", "La Sicile", "Cuba", "L'Islande"], 0, "Madagascar", "C'est Madagascar !", ""),
    ("🐒", "Quel animal à queue annelée ne vit qu'à Madagascar ?", ["Le lémurien", "Le gorille", "Le koala", "Le panda"], 0, "Lémurien", "C'est le lémurien, le maki !", ""),
    ("✊", "Quel célèbre président sud-africain a lutté contre l'apartheid ?", ["Nelson Mandela", "Martin Luther King", "Gandhi", "Lincoln"], 0, "Mandela", "C'est Nelson Mandela !", ""),
    ("🥁", "Quel grand tambour africain se joue avec les mains ?", ["Le djembé", "La batterie", "Le tambourin", "Le xylophone"], 0, "Djembé", "C'est le djembé !", ""),
    ("🌊", "Quel lac africain est le plus grand du continent ?", ["Le lac Victoria", "Le lac Léman", "Le lac Titicaca", "Le lac Baïkal"], 0, "Lac Victoria", "C'est le lac Victoria !", ""),
    ("🦍", "Quel grand singe vit dans les forêts d'Afrique centrale ?", ["Le gorille", "L'orang-outan", "Le gibbon", "Le macaque"], 0, "Gorille", "C'est le gorille !", ""),
    ("☕", "Quel pays d'Afrique est considéré comme le berceau du café ?", ["L'Éthiopie", "Le Maroc", "Le Sénégal", "L'Égypte"], 0, "Éthiopie", "C'est l'Éthiopie !", ""),
])
