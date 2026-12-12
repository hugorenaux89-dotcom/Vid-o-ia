import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("homophones_qcm", "HOMOPHONES", "🔤", ["🔤", "✏️", "👂", "📝", "🧠"], "10 PIÈGES\nD'HOMOPHONES !",
    "Dix phrases, choisis le bon mot. Ils se prononcent pareil, mais attention !", [
    ("🍷", "Je bois de l'eau dans un ...", ["verre", "vert", "ver", "vers"], 0, "Verre", "Dans un verre, v, e, deux r, e !", ""),
    ("🐛", "Dans la pomme, il y a un petit ...", ["ver", "verre", "vert", "vair"], 0, "Ver", "Un ver, v, e, r !", ""),
    ("🏛️", "Le ... de la ville inaugure le nouveau parc.", ["maire", "mère", "mer", "mers"], 0, "Maire", "Le maire, m, a, i, r, e !", ""),
    ("🌊", "En été, on se baigne dans la ...", ["mer", "mère", "maire", "mers"], 0, "Mer", "La mer, m, e, r !", ""),
    ("⏳", "Il fait beau ce matin, quel beau ...", ["temps", "tant", "taon", "tend"], 0, "Temps", "Le temps, t, e, m, p, s !", ""),
    ("🐝", "Ce gros insecte qui pique les chevaux est un ...", ["taon", "temps", "tant", "tan"], 0, "Taon", "Un taon, t, a, o, n !", ""),
    ("🏠", "Le chat dort sur le ... de la maison.", ["toit", "toi", "toie", "toix"], 0, "Toit", "Le toit, t, o, i, t !", ""),
    ("🥖", "Le boulanger vend du ...", ["pain", "pin", "peint", "pein"], 0, "Pain", "Du pain, p, a, i, n !", ""),
    ("🌲", "Dans la forêt pousse un grand ...", ["pin", "pain", "peint", "pein"], 0, "Pin", "Un pin, p, i, n !", ""),
    ("🎨", "Le mur que papa a ... est tout bleu.", ["peint", "pain", "pin", "peins"], 0, "Peint", "Peint, p, e, i, n, t !", ""),
])

vf("communication_vf", "VRAI OU FAUX", "📡", ["📡", "✉️", "☎️", "📻", "🕊️"], "VRAI OU FAUX :\nLA COMMUNICATION !",
   "Vrai ou faux, spécial communication. Allô, tu m'entends ?", [
    ("🏺", "Les premiers écrits étaient gravés sur des tablettes d'argile.", True, "En Mésopotamie, il y a plus de cinq mille ans !", ""),
    ("📟", "Le code morse utilise des points et des traits.", True, "Des signaux courts et longs !", ""),
    ("🆘", "SOS en morse, c'est trois points, trois traits, trois points.", True, "Le signal de détresse le plus célèbre !", ""),
    ("☎️", "Les premiers téléphones avaient déjà un écran tactile.", False, "Ils avaient une manivelle ou un cadran !", ""),
    ("✉️", "Le premier timbre-poste a été créé en Angleterre.", True, "Le Penny Black, en mille huit cent quarante !", ""),
    ("📻", "La radio a été inventée après la télévision.", False, "La radio est arrivée avant !", ""),
    ("🔥", "Certains peuples communiquaient avec des signaux de fumée.", True, "Visibles de très loin !", ""),
    ("🛰️", "Les satellites aident à transmettre les appels et la télé.", True, "Ils relaient les signaux autour de la Terre !", ""),
    ("📧", "Le premier e-mail a été envoyé il y a plus de cinquante ans.", True, "Au début des années soixante-dix !", ""),
    ("🤟", "La langue des signes est la même dans tous les pays.", False, "Chaque pays a souvent la sienne !", ""),
])

emo("salle_bain_emojis", "SALLE DE BAIN", "🛁", ["🛁", "🧼", "🪥", "🚿", "🧴"], "10 OBJETS DE LA\nSALLE DE BAIN !",
    "Dix objets de la salle de bain cachés dans les émojis. Tout propre !", "QUEL\nOBJET ?", [
    ("🦷🪥🧴", "Dentifrice", "LE\nDENTIFRICE", "C'est le dentifrice !"),
    ("💇🧴🫧", "Shampoing", "LE\nSHAMPOING", "C'est le shampoing !"),
    ("🛁💧🫧", "Baignoire", "LA\nBAIGNOIRE", "C'est la baignoire !"),
    ("🪞👀", "Miroir", "LE\nMIROIR", "C'est le miroir !"),
    ("💨💇🔌", "Sèche-cheveux", "LE SÈCHE-\nCHEVEUX", "C'est le sèche-cheveux !"),
    ("🚿💧⬇️", "Douche", "LA\nDOUCHE", "C'est la douche !"),
    ("⚖️🦶", "Pèse-personne", "LE PÈSE-\nPERSONNE", "C'est le pèse-personne !"),
    ("🧽🫧", "Éponge", "L'ÉPONGE", "C'est l'éponge !"),
    ("🧻🌀", "Papier toilette", "LE PAPIER\nTOILETTE", "C'est le papier toilette !"),
    ("💅✂️", "Coupe-ongles", "LE COUPE-\nONGLES", "C'est le coupe-ongles !"),
])

qcm("unites_mesure_qcm", "MESURES", "📏", ["📏", "⚖️", "⏱️", "🌡️", "🧪"], "10 QUESTIONS\nSUR LES MESURES !",
    "Dix questions sur les unités de mesure. On mesure tes connaissances !", [
    ("🌡️", "Avec quelle unité mesure-t-on la température en France ?", ["Le degré Celsius", "Le mètre", "Le litre", "Le watt"], 0, "Degré Celsius", "Le degré Celsius !", ""),
    ("📺", "Avec quelle unité mesure-t-on souvent la taille d'un écran de télé ?", ["Le pouce", "Le pied", "Le mile", "Le yard"], 0, "Pouce", "Le pouce, environ deux centimètres et demi !", ""),
    ("🔊", "Avec quelle unité mesure-t-on le bruit ?", ["Le décibel", "Le volt", "Le kilo", "Le degré"], 0, "Décibel", "Le décibel !", ""),
    ("🐴", "Quelle ancienne unité mesure la puissance d'un moteur ?", ["Le cheval-vapeur", "Le bœuf-moteur", "Le chien-force", "L'âne-watt"], 0, "Cheval-vapeur", "Le cheval-vapeur !", ""),
    ("🚜", "Quelle unité sert souvent à mesurer la surface d'un champ ?", ["L'hectare", "Le litre", "Le degré", "La seconde"], 0, "Hectare", "L'hectare !", ""),
    ("👣", "Quelle ancienne unité anglaise de longueur porte le nom d'une partie du corps ?", ["Le pied", "La main", "Le genou", "Le coude"], 0, "Pied", "Le pied !", ""),
    ("💍", "Avec quelle unité mesure-t-on le poids des diamants ?", ["Le carat", "Le gramme", "Le carré", "Le cristal"], 0, "Carat", "Le carat !", ""),
    ("🍊", "Quelle unité mesure l'énergie apportée par les aliments ?", ["La calorie", "Le volt", "Le mètre", "Le litre"], 0, "Calorie", "La calorie !", ""),
    ("🌌", "Comment s'appelle la distance parcourue par la lumière en un an ?", ["L'année-lumière", "Le mois-soleil", "Le jour-étoile", "Le siècle-lune"], 0, "Année-lumière", "L'année-lumière !", ""),
    ("💾", "Quelle unité sert à mesurer la quantité de données d'un ordinateur ?", ["L'octet", "Le litre", "Le watt", "Le mètre"], 0, "Octet", "L'octet !", ""),
])
