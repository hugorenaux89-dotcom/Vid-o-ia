import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("explorateurs_qcm", "EXPLORATEURS", "🧭", ["🧭", "⛵", "🗺️", "🏔️", "🧊"], "10 QUESTIONS SUR\nLES EXPLORATEURS !",
    "Dix questions sur les grands explorateurs. Embarque !", [
    ("🧊", "Qui a atteint le pôle Sud en premier, en mille neuf cent onze ?", ["Scott", "Amundsen", "Shackleton", "Peary"], 1, "Amundsen", "Roald Amundsen !", ""),
    ("🐫", "Quel Vénitien a raconté son voyage en Chine ?", ["Marco Polo", "Magellan", "Colomb", "Cook"], 0, "Marco Polo", "Marco Polo !", ""),
    ("🇨🇦", "Quel Français a exploré le Canada et le Saint-Laurent ?", ["Jacques Cartier", "Champlain", "La Pérouse", "Bougainville"], 0, "Cartier", "Jacques Cartier !", "1534."),
    ("🌊", "Qui a inventé le scaphandre autonome avec Émile Gagnan ?", ["Jacques-Yves Cousteau", "Jules Verne", "Piccard", "Tabarly"], 0, "Cousteau", "Le commandant Cousteau !", ""),
    ("🇮🇳", "Quel Portugais a ouvert la route maritime vers l'Inde ?", ["Vasco de Gama", "Magellan", "Cabral", "Dias"], 0, "Vasco de Gama", "Vasco de Gama !", "1498."),
    ("🏝️", "Quel capitaine anglais a exploré l'Australie et le Pacifique ?", ["James Cook", "Drake", "Nelson", "Darwin"], 0, "James Cook", "James Cook !", ""),
    ("🧬", "Quel scientifique a voyagé sur le Beagle ?", ["Pasteur", "Charles Darwin", "Newton", "Lamarck"], 1, "Darwin", "Charles Darwin !", ""),
    ("🚀", "Qui a été le premier humain dans l'espace ?", ["Armstrong", "Gagarine", "Glenn", "Leonov"], 1, "Gagarine", "Youri Gagarine !", ""),
    ("🏔️", "Quel explorateur norvégien a traversé le Groenland à ski ?", ["Nansen", "Amundsen", "Heyerdahl", "Byrd"], 0, "Nansen", "Fridtjof Nansen !", "1888."),
    ("🎈", "Qui a fait le premier tour du monde en ballon sans escale, avec Brian Jones ?", ["Bertrand Piccard", "Steve Fossett", "Richard Branson", "Jules Verne"], 0, "Piccard", "Bertrand Piccard ! En mille neuf cent quatre-vingt-dix-neuf !", ""),
])

vf("arbres_plantes_vf", "VRAI OU FAUX", "🌳", ["🌳", "🌱", "🌵", "🌸", "🍃"], "VRAI OU FAUX :\nARBRES ET PLANTES !",
   "Vrai ou faux, arbres et plantes. Ça pousse !", [
    ("🌵", "Le cactus stocke de l'eau.", True, "Dans ses tiges !", ""),
    ("🌳", "On peut connaître l'âge d'un arbre avec ses cernes.", True, "Un cerne par an !", ""),
    ("🌻", "Les tournesols jeunes suivent le soleil.", True, "De l'est vers l'ouest !", ""),
    ("🍄", "Les champignons sont des plantes.", False, "C'est un règne à part !", ""),
    ("🎋", "Le bambou peut pousser de près d'un mètre par jour.", True, "Certaines espèces !", ""),
    ("🌿", "Les plantes respirent.", True, "Elles respirent jour et nuit !", ""),
    ("🍎", "Les pépins de pomme sont totalement inoffensifs en grande quantité.", False, "Ils contiennent un composé toxique, en grande quantité !", ""),
    ("🌸", "Certaines plantes mangent des insectes.", True, "Comme la dionée !", ""),
    ("🌲", "Le sapin perd ses aiguilles en hiver.", False, "Il les garde !", ""),
    ("🌊", "Environ la moitié de l'oxygène vient des océans.", True, "Grâce au plancton !", "Phytoplancton ~50 %."),
])

emo("noel_emojis", "NOËL EN EMOJIS", "🎅", ["🎅", "🎄", "🎁", "⛄", "🦌"], "10 MOTS DE NOËL\nEN EMOJIS !",
    "Dix mots de Noël en émojis. Tu les trouves ?", "QU'EST-CE\nQUE C'EST ?", [
    ("🎅🛷", "Traîneau", "LE TRAÎNEAU", "Le traîneau !"),
    ("⛄🥕", "Bonhomme", "BONHOMME\nDE NEIGE", "Le bonhomme de neige !"),
    ("🎄⭐", "Sapin", "LE SAPIN", "Le sapin de Noël !"),
    ("🧦🎁", "Chaussette", "LA CHAUSSETTE", "La chaussette de Noël !"),
    ("🪵🎂🎄", "Bûche", "LA BÛCHE", "La bûche !"),
    ("🔔🔔🎶", "Vive le vent", "VIVE LE VENT", "Vive le vent !"),
    ("🌿💋", "Gui", "LE GUI", "Le gui !"),
    ("🍪🥛🎅", "Biscuits", "BISCUITS\nET LAIT", "Les biscuits et le lait !"),
    ("🧝🔨🎁", "Lutin", "LE LUTIN", "Le lutin !"),
    ("🕯️4️⃣🌲", "Couronne", "COURONNE\nDE L'AVENT", "La couronne de l'Avent !"),
])
