import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chateaux_monde_qcm", "CHÂTEAUX", "🏰", ["🏰", "👑", "🗺️", "🛡️", "🌍"], "OÙ EST\nCE CHÂTEAU ?",
    "Dix châteaux du monde, à toi de les situer. Baisse le pont-levis !", [
    ("🧛", "Dans quel pays se trouve le château de Bran, lié à la légende de Dracula ?", ["La Roumanie", "La Hongrie", "L'Écosse", "La Pologne"], 0, "Roumanie", "En Roumanie, en Transylvanie !", ""),
    ("🕊️", "Dans quel pays se trouve le château de Himeji, surnommé le Héron blanc ?", ["Le Japon", "La Chine", "La Corée du Sud", "La Thaïlande"], 0, "Japon", "Au Japon !", ""),
    ("👑", "Quel château anglais est l'une des résidences de la famille royale ?", ["Windsor", "Kronborg", "Bran", "Malbork"], 0, "Windsor", "C'est le château de Windsor !", ""),
    ("🌋", "Quel château écossais est construit sur un ancien volcan ?", ["Le château d'Édimbourg", "Le château de Windsor", "Le château de Bran", "Le château de Prague"], 0, "Édimbourg", "Le château d'Édimbourg !", ""),
    ("🎭", "Dans quel pays se trouve Kronborg, le château de Hamlet ?", ["Le Danemark", "La Suède", "La Norvège", "L'Allemagne"], 0, "Danemark", "Au Danemark !", ""),
    ("🧱", "Dans quel pays se trouve Malbork, le plus grand château en briques du monde ?", ["La Pologne", "La Russie", "L'Autriche", "La Belgique"], 0, "Pologne", "En Pologne !", ""),
    ("📏", "Quelle capitale possède l'un des plus grands châteaux du monde ?", ["Prague", "Madrid", "Lisbonne", "Athènes"], 0, "Prague", "Prague, en Tchéquie !", ""),
    ("🦷", "Comment appelle-t-on les dents de pierre en haut des murs d'un château ?", ["Les créneaux", "Les tuiles", "Les pavés", "Les vitraux"], 0, "Créneaux", "Ce sont les créneaux !", ""),
    ("🏹", "Par quelles fentes étroites les archers tiraient-ils ?", ["Les meurtrières", "Les fenêtres", "Les cheminées", "Les portes"], 0, "Meurtrières", "Les meurtrières !", ""),
    ("🔥", "Que versait-on parfois sur les ennemis depuis les remparts ?", ["De l'eau bouillante", "Du chocolat", "De la peinture", "Du sable fin"], 0, "Eau bouillante", "De l'eau ou de l'huile bouillante !", ""),
])

vf("manchots_vf", "VRAI OU FAUX", "🐧", ["🐧", "🧊", "🐟", "❄️", "🌊"], "VRAI OU FAUX :\nLES MANCHOTS !",
   "Vrai ou faux, spécial manchots. Ça glisse !", [
    ("✈️", "Les manchots ne savent pas voler.", True, "Mais ils volent sous l'eau !", ""),
    ("🧂", "Les manchots peuvent boire de l'eau de mer.", True, "Ils rejettent le sel par le bec !", ""),
    ("🛷", "Les manchots glissent sur le ventre pour aller plus vite.", True, "Comme une luge !", ""),
    ("💎", "Certains manchots offrent un caillou à leur amoureuse.", True, "Pour construire le nid !", ""),
    ("🌍", "Il existe des manchots qui vivent près de l'équateur.", True, "Aux îles Galápagos !", ""),
    ("🤿", "Le manchot empereur peut plonger à plus de cinq cents mètres.", True, "C'est un champion de plongée !", ""),
    ("🐻‍❄️", "Les ours polaires chassent les manchots.", False, "Ils ne vivent pas au même pôle !", ""),
    ("👶", "Chez le manchot empereur, c'est le père qui garde l'œuf au chaud.", True, "Pendant tout l'hiver !", ""),
    ("🔊", "Chaque manchot reconnaît la voix de son petit.", True, "Même au milieu de milliers d'autres !", ""),
    ("🦶", "Les manchots ont les pieds gelés tout le temps.", False, "Leurs pattes ont un système qui garde la chaleur !", ""),
])

emo("marche_emojis", "MARCHÉ", "🧺", ["🧺", "🍅", "🧀", "🐟", "💶"], "10 TRUCS\nDU MARCHÉ !",
    "Dix choses du marché cachées dans les émojis. Il est frais, mon poisson !", "QUOI ?", [
    ("🍅🥕🍏", "Primeur", "LE PRIMEUR", "C'est le stand du primeur !"),
    ("🐟🧊🔪", "Poissonnier", "LE POISSON-\nNIER", "C'est le poissonnier !"),
    ("🧀🔪🧑‍🍳", "Fromager", "LE STAND\nDU FROMAGER", "C'est le stand du fromager !"),
    ("🧺🛒🥬", "Cabas", "LE CABAS", "C'est le cabas, le panier à courses !"),
    ("⛺🛍️🔴", "Stand", "LE STAND", "C'est le stand du marché !"),
    ("🛍️📄🥖", "Sac en papier", "LE SAC\nEN PAPIER", "C'est le sac en papier !"),
    ("🪙💶🤝", "Monnaie", "LA MONNAIE", "C'est la monnaie !"),
    ("🍯🐝🫙", "Miel du producteur", "LE MIEL DU\nPRODUCTEUR", "C'est le miel du producteur !"),
    ("🐔🍗🔥", "Poulet rôti", "LE POULET\nRÔTI", "C'est le poulet rôti !"),
    ("💐🌷🌻", "Bouquet de fleurs", "LE BOUQUET\nDE FLEURS", "C'est le bouquet de fleurs !"),
])

qcm("noms_couleurs_qcm", "COULEURS", "🎨", ["🎨", "🌈", "🖍️", "🔵", "🟣"], "D'OÙ VIENT\nCETTE COULEUR ?",
    "Dix noms de couleurs, à toi de trouver leur origine. Tout en nuances !", [
    ("💎", "Quelle couleur porte le nom d'une pierre bleu-vert ?", ["Turquoise", "Indigo", "Ocre", "Kaki"], 0, "Turquoise", "Le turquoise !", ""),
    ("🌸", "Quelle couleur porte le nom d'une fleur rose vif ?", ["Fuchsia", "Carmin", "Ocre", "Kaki"], 0, "Fuchsia", "Le fuchsia !", ""),
    ("🌿", "Quelle couleur porte le nom d'une plante qui donne une teinture bleu foncé ?", ["Indigo", "Turquoise", "Lilas", "Beige"], 0, "Indigo", "L'indigo !", ""),
    ("🪖", "Quelle couleur vient d'un mot qui veut dire « poussière » en persan ?", ["Kaki", "Beige", "Ocre", "Mauve"], 0, "Kaki", "Le kaki !", ""),
    ("🪨", "Quelle couleur jaune-brun vient d'une terre naturelle ?", ["Ocre", "Fuchsia", "Indigo", "Lilas"], 0, "Ocre", "C'est l'ocre, la couleur de la terre !", ""),
    ("🐞", "Quelle couleur rouge vient d'un petit insecte ?", ["Carmin", "Turquoise", "Kaki", "Beige"], 0, "Carmin", "Le carmin, fait avec la cochenille !", ""),
    ("💜", "Quelle couleur violette porte le nom d'un arbuste parfumé ?", ["Lilas", "Indigo", "Ocre", "Kaki"], 0, "Lilas", "Le lilas !", ""),
    ("🇮🇹", "Quelle couleur rose-violet porte le nom d'une ville d'Italie ?", ["Magenta", "Turquoise", "Lilas", "Indigo"], 0, "Magenta", "Magenta, une ville d'Italie !", ""),
    ("🍷", "Quelle couleur rouge foncé porte le nom d'une ville française ?", ["Bordeaux", "Lyon", "Paris", "Nice"], 0, "Bordeaux", "Le bordeaux !", ""),
    ("🍫", "Comment appelle-t-on la couleur marron clair du café au lait ?", ["Beige", "Turquoise", "Fuchsia", "Indigo"], 0, "Beige", "Le beige !", ""),
])
