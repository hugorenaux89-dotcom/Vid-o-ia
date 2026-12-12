import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("instruments_science_qcm", "INSTRUMENTS", "🔬", ["🔬", "🔭", "🌡️", "🧪", "🩺"], "10 INSTRUMENTS\nDE SCIENCE !",
    "Dix instruments de science. À quoi servent-ils ?", [
    ("🔬", "Quel instrument permet de voir des choses minuscules, comme les microbes ?", ["Le microscope", "Le télescope", "Le périscope", "Le kaléidoscope"], 0, "Microscope", "Le microscope !", ""),
    ("🩺", "Quel instrument le médecin utilise-t-il pour écouter ton cœur ?", ["Le stéthoscope", "Le thermomètre", "Le marteau", "La seringue"], 0, "Stéthoscope", "Le stéthoscope !", ""),
    ("🌀", "Quel instrument indique d'où vient le vent, souvent sur les toits ?", ["La girouette", "La boussole", "L'horloge", "La balance"], 0, "Girouette", "La girouette !", ""),
    ("🌧️", "Quel instrument mesure la quantité de pluie tombée ?", ["Le pluviomètre", "Le thermomètre", "Le chronomètre", "Le compteur"], 0, "Pluviomètre", "Le pluviomètre !", ""),
    ("🌋", "Quel appareil enregistre les tremblements de terre ?", ["Le sismographe", "Le radar", "Le sonar", "Le baromètre"], 0, "Sismographe", "Le sismographe !", ""),
    ("🚢", "Quel tube permet de voir au-dessus de l'eau depuis un sous-marin ?", ["Le périscope", "Le télescope", "Le microscope", "Le tuba"], 0, "Périscope", "Le périscope !", ""),
    ("🧪", "Dans quel récipient en verre fait-on souvent les expériences de chimie ?", ["L'éprouvette", "La casserole", "Le bol", "La tasse"], 0, "Éprouvette", "L'éprouvette !", ""),
    ("⚖️", "Quel instrument sert à peser ?", ["La balance", "La règle", "Le compas", "L'équerre"], 0, "Balance", "La balance !", ""),
    ("🌈", "Quel tube rempli de miroirs crée de jolis motifs colorés ?", ["Le kaléidoscope", "Le microscope", "Le stéthoscope", "Le télescope"], 0, "Kaléidoscope", "Le kaléidoscope !", ""),
    ("🐬", "Quel appareil utilise les sons pour repérer les objets sous l'eau ?", ["Le sonar", "Le radar", "Le laser", "Le GPS"], 0, "Sonar", "Le sonar, comme les dauphins !", ""),
])

vf("vent_vf", "VRAI OU FAUX", "💨", ["💨", "🌬️", "🪁", "⛵", "🌪️"], "VRAI OU FAUX :\nLE VENT !",
   "Vrai ou faux, spécial vent. Accroche-toi bien !", [
    ("☀️", "Le vent est créé par le Soleil qui chauffe l'air de façon inégale.", True, "L'air chaud monte et l'air froid prend sa place !", ""),
    ("🏜️", "Le sirocco est un vent chaud qui vient du Sahara.", True, "Il apporte parfois du sable jusqu'en Europe !", ""),
    ("🌾", "Les moulins à vent servaient à moudre le grain.", True, "Pour faire de la farine !", ""),
    ("🧭", "Un vent du nord souffle vers le nord.", False, "Il vient du nord et souffle vers le sud !", ""),
    ("⛵", "Un voilier ne peut avancer qu'avec le vent dans le dos.", False, "Il peut aussi remonter contre le vent en zigzag !", ""),
    ("🌀", "Les ouragans tournent autour d'un centre calme appelé l'œil.", True, "Au centre, le ciel peut même être bleu !", ""),
    ("🪐", "Sur Neptune, les vents sont plus rapides que sur Terre.", True, "Ce sont les plus rapides du système solaire !", ""),
    ("🏝️", "La brise de mer souffle de la mer vers la terre pendant la journée.", True, "Parce que la terre chauffe plus vite !", ""),
    ("📏", "On mesure la vitesse du vent avec un anémomètre.", True, "Ses petites coupelles tournent avec le vent !", ""),
    ("🔇", "Le vent ne fait jamais de bruit.", False, "Il siffle, il hurle, il fait claquer les volets !", ""),
])

emo("chapeaux_emojis", "CHAPEAUX", "🎩", ["🎩", "👒", "🧢", "👑", "⛑️"], "10 CHAPEAUX\nEN EMOJIS !",
    "Dix chapeaux et couvre-chefs cachés dans les émojis. Chapeau bas !", "QUEL\nCHAPEAU ?", [
    ("🎩🐇🪄", "Haut-de-forme", "LE HAUT-\nDE-FORME", "C'est le haut-de-forme du magicien !"),
    ("🤠🐎🌵", "Chapeau de cow-boy", "LE CHAPEAU\nDE COW-BOY", "C'est le chapeau de cow-boy !"),
    ("🧙✨🔺", "Chapeau pointu", "LE CHAPEAU\nDE SORCIER", "C'est le chapeau de sorcier !"),
    ("🎂🎉🔺", "Chapeau de fête", "LE CHAPEAU\nDE FÊTE", "C'est le chapeau de fête !"),
    ("👨‍🍳🍲⬜", "Toque", "LA\nTOQUE", "C'est la toque du cuisinier !"),
    ("🎓📜", "Toque de diplômé", "LA TOQUE\nDE DIPLÔMÉ", "C'est la toque des diplômés !"),
    ("🏴‍☠️🦜", "Tricorne", "LE\nTRICORNE", "C'est le tricorne de pirate !"),
    ("🏍️🛡️", "Casque", "LE CASQUE\nDE MOTO", "C'est le casque de moto !"),
    ("👰🤍", "Voile", "LE VOILE\nDE MARIÉE", "C'est le voile de la mariée !"),
    ("🎅🔴⚪", "Bonnet de Noël", "LE BONNET\nDE NOËL", "C'est le bonnet du père Noël !"),
])

qcm("ponts_celebres_qcm", "PONTS CÉLÈBRES", "🌉", ["🌉", "🌊", "🏙️", "🚗", "🛶"], "10 QUESTIONS\nSUR LES PONTS !",
    "Dix questions sur les ponts les plus célèbres. On traverse !", [
    ("🌉", "Dans quelle ville se trouve le pont rouge Golden Gate ?", ["San Francisco", "New York", "Londres", "Sydney"], 0, "San Francisco", "San Francisco !", ""),
    ("🇬🇧", "Quel pont de Londres s'ouvre en deux pour laisser passer les bateaux ?", ["Tower Bridge", "London Eye", "Big Bridge", "Thames Gate"], 0, "Tower Bridge", "Tower Bridge !", ""),
    ("🇮🇹", "Dans quelle ville se trouve le pont du Rialto, au-dessus d'un grand canal ?", ["Venise", "Rome", "Milan", "Naples"], 0, "Venise", "À Venise !", ""),
    ("🎵", "Sur quel pont « l'on y danse, l'on y danse », d'après la chanson ?", ["Le pont d'Avignon", "Le pont de Paris", "Le pont de Lyon", "Le pont de Nantes"], 0, "Avignon", "Sur le pont d'Avignon !", ""),
    ("🔒", "Qu'accrochaient les amoureux sur le pont des Arts à Paris ?", ["Des cadenas", "Des ballons", "Des fleurs", "Des lettres"], 0, "Cadenas", "Des cadenas !", ""),
    ("🏛️", "Quel pont est le plus ancien de Paris, malgré son nom ?", ["Le Pont-Neuf", "Le pont Alexandre-Trois", "Le pont de l'Alma", "Le pont Mirabeau"], 0, "Pont-Neuf", "Le Pont-Neuf, le plus vieux !", ""),
    ("🇨🇿", "Le célèbre pont Charles se trouve dans quelle ville ?", ["Prague", "Vienne", "Berlin", "Varsovie"], 0, "Prague", "À Prague !", ""),
    ("😢", "Comment s'appelle le célèbre pont couvert de Venise lié aux prisonniers ?", ["Le pont des Soupirs", "Le pont des Larmes", "Le pont des Rires", "Le pont des Cris"], 0, "Soupirs", "Le pont des Soupirs !", ""),
    ("🇫🇷", "Quel viaduc français est l'un des plus hauts du monde ?", ["Le viaduc de Millau", "Le viaduc de Nice", "Le viaduc de Lille", "Le viaduc de Brest"], 0, "Millau", "Le viaduc de Millau !", ""),
    ("🇵🇹", "Le pont Vasco de Gama, un des plus longs d'Europe, se trouve dans quel pays ?", ["Le Portugal", "L'Espagne", "L'Italie", "La Grèce"], 0, "Portugal", "Au Portugal, à Lisbonne !", ""),
])
