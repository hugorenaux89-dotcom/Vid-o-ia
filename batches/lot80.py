import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("rimes_qcm", "RIMES", "🎶", ["🎶", "✍️", "📜", "🎤", "🔤"], "QUEL MOT\nRIME ?",
    "Dix mots, trouve celui qui rime. Sois un vrai poète !", [
    ("🐱", "Quel mot rime avec « chat » ?", ["Rat", "Chien", "Lion", "Souris"], 0, "Rat", "Rat, chat, ça rime !", ""),
    ("🌙", "Quel mot rime avec « lune » ?", ["Dune", "Soleil", "Étoile", "Nuit"], 0, "Dune", "Dune, lune !", ""),
    ("🍓", "Quel mot rime avec « fraise » ?", ["Chaise", "Pomme", "Table", "Poire"], 0, "Chaise", "Chaise, fraise !", ""),
    ("🐸", "Quel mot rime avec « grenouille » ?", ["Citrouille", "Crapaud", "Mare", "Saut"], 0, "Citrouille", "Citrouille, grenouille !", ""),
    ("🌳", "Quel mot rime avec « forêt » ?", ["Navet", "Arbre", "Bois", "Feuille"], 0, "Navet", "Navet, forêt !", ""),
    ("🐟", "Quel mot rime avec « poisson » ?", ["Hérisson", "Requin", "Mer", "Bateau"], 0, "Hérisson", "Hérisson, poisson !", ""),
    ("☀️", "Quel mot rime avec « soleil » ?", ["Abeille", "Chaleur", "Plage", "Été"], 0, "Abeille", "Abeille, soleil !", ""),
    ("🎂", "Quel mot rime avec « gâteau » ?", ["Bateau", "Bougie", "Sucre", "Fête"], 0, "Bateau", "Bateau, gâteau !", ""),
    ("🐭", "Quel mot rime avec « souris » ?", ["Radis", "Fromage", "Chat", "Trou"], 0, "Radis", "Radis, souris !", ""),
    ("🌈", "Quel mot rime avec « ciel » ?", ["Miel", "Nuage", "Bleu", "Oiseau"], 0, "Miel", "Miel, ciel !", ""),
])

vf("son_bruit_vf", "VRAI OU FAUX", "🔊", ["🔊", "👂", "🎵", "⚡", "🚀"], "VRAI OU FAUX :\nLE SON !",
   "Vrai ou faux, spécial son et bruit. Tends bien l'oreille !", [
    ("🚀", "Dans l'espace, on n'entend aucun son.", True, "Sans air, le son ne peut pas voyager !", ""),
    ("⚡", "On voit l'éclair avant d'entendre le tonnerre.", True, "La lumière va bien plus vite que le son !", ""),
    ("🌊", "Le son voyage plus vite dans l'eau que dans l'air.", True, "Environ quatre fois plus vite !", ""),
    ("✈️", "Certains avions vont plus vite que le son.", True, "On dit qu'ils passent le mur du son !", ""),
    ("🐘", "Les éléphants peuvent communiquer avec des sons trop graves pour nous.", True, "Ce sont des infrasons !", ""),
    ("🐕", "Les chiens entendent des sons trop aigus pour nos oreilles.", True, "C'est le principe du sifflet à chien !", ""),
    ("🎧", "Écouter de la musique très fort longtemps ne fait aucun mal aux oreilles.", False, "Ça peut abîmer l'audition pour toujours !", ""),
    ("🌋", "Le bruit le plus fort de l'histoire venait d'une éruption de volcan.", True, "Le Krakatoa, entendu à des milliers de kilomètres !", ""),
    ("🎻", "Une corde de guitare plus courte fait un son plus aigu.", True, "Plus c'est court, plus c'est aigu !", ""),
    ("🦉", "Le hibou vole presque sans faire de bruit.", True, "Ses plumes spéciales étouffent le son !", ""),
])

emo("pique_nique_emojis", "PIQUE-NIQUE", "🧺", ["🧺", "🥪", "🌳", "🍉", "☀️"], "10 OBJETS DU\nPIQUE-NIQUE !",
    "Dix objets et plats du pique-nique cachés dans les émojis. À table dans l'herbe !", "QUOI ?", [
    ("🧺🍎", "Panier", "LE PANIER\nEN OSIER", "C'est le panier en osier !"),
    ("🟥⬜🟥", "Nappe", "LA NAPPE\nÀ CARREAUX", "C'est la nappe à carreaux !"),
    ("🧊📦🥤", "Glacière", "LA\nGLACIÈRE", "C'est la glacière !"),
    ("🥖🧈🍖", "Sandwich", "LE\nSANDWICH", "C'est le sandwich !"),
    ("☕🫙♨️", "Thermos", "LE\nTHERMOS", "C'est le thermos !"),
    ("🥚🥚🍳", "Œufs durs", "LES ŒUFS\nDURS", "Ce sont les œufs durs !"),
    ("🥗🍅🥒", "Salade composée", "LA SALADE\nCOMPOSÉE", "C'est la salade composée !"),
    ("🍴🪵", "Couverts en bois", "LES COUVERTS\nEN BOIS", "Ce sont les couverts en bois !"),
    ("🐜🐜🍰", "Fourmis", "LES\nFOURMIS", "Ce sont les fourmis qui s'invitent !"),
    ("🪑🌳🪵", "Table de pique-nique", "LA TABLE DE\nPIQUE-NIQUE", "C'est la table de pique-nique !"),
])

qcm("langues_regionales_qcm", "LANGUES DE FRANCE", "🗣️", ["🗣️", "🇫🇷", "🏔️", "⚓", "🌻"], "10 LANGUES\nRÉGIONALES !",
    "Dix questions sur les langues régionales de France. Ça se parle encore !", [
    ("⚓", "Quelle langue celtique parle-t-on dans l'ouest de la France ?", ["Le breton", "Le basque", "L'alsacien", "Le corse"], 0, "Breton", "Le breton !", ""),
    ("🏔️", "Quelle langue très ancienne, sans lien avec les autres, parle-t-on près des Pyrénées ?", ["Le basque", "Le breton", "Le picard", "Le flamand"], 0, "Basque", "Le basque, l'euskara !", ""),
    ("🥨", "Quelle langue proche de l'allemand parle-t-on dans l'est de la France ?", ["L'alsacien", "Le breton", "L'occitan", "Le corse"], 0, "Alsacien", "L'alsacien !", ""),
    ("🏝️", "Quelle langue parle-t-on sur l'île de Beauté ?", ["Le corse", "Le breton", "Le basque", "Le picard"], 0, "Corse", "Le corse !", ""),
    ("🌻", "Quelle grande langue du sud de la France est aussi appelée « langue d'oc » ?", ["L'occitan", "Le picard", "Le flamand", "Le breton"], 0, "Occitan", "L'occitan !", ""),
    ("🌴", "Quelle langue parle-t-on en Guadeloupe, en Martinique et à La Réunion ?", ["Le créole", "Le breton", "L'alsacien", "Le basque"], 0, "Créole", "Le créole !", ""),
    ("🏘️", "Quelle langue régionale du Nord est connue grâce au « ch'ti » ?", ["Le picard", "Le basque", "Le corse", "L'occitan"], 0, "Picard", "Le picard !", ""),
    ("🌷", "Quelle langue proche du néerlandais parle-t-on près de Dunkerque ?", ["Le flamand", "Le breton", "Le corse", "Le créole"], 0, "Flamand", "Le flamand !", ""),
    ("🌞", "Dans quelle région parle-t-on le provençal ?", ["La Provence", "La Bretagne", "L'Alsace", "La Normandie"], 0, "Provence", "En Provence !", ""),
    ("🔤", "Comment dit-on « bonjour » en breton ?", ["Demat", "Kaixo", "Bonjorn", "Moïn"], 0, "Demat", "Demat !", ""),
])
