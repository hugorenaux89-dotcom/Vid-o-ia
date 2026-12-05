import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("fruits_legumes_emojis", "FRUITS & LÉGUMES", "🥕", ["🥕", "🍎", "🥦", "🍇", "🍋"], "10 FRUITS ET LÉGUMES\nCACHÉS !",
    "Dix fruits et légumes cachés dans des émojis. Trouve-les !", "QU'EST-CE\nQUE C'EST ?", [
    ("🟠🍊➡️🍹", "Jus d'orange", "JUS D'ORANGE", "Du jus d'orange !"),
    ("🍓🍰", "Fraisier", "UN FRAISIER", "Un fraisier !"),
    ("🥔🍟", "Pomme de terre", "POMME\nDE TERRE", "La pomme de terre !"),
    ("🌽🍿", "Maïs", "MAÏS", "Le maïs !"),
    ("🍎🌲", "Pomme de pin", "POMME DE PIN", "Une pomme de pin ! Piège !"),
    ("🥒🧂🫙", "Cornichon", "CORNICHON", "Le cornichon !"),
    ("🍇🍷", "Raisin", "RAISIN", "Le raisin !"),
    ("🍋🥧", "Tarte citron", "TARTE\nAU CITRON", "La tarte au citron !"),
    ("🟢🥑🌮", "Guacamole", "GUACAMOLE", "Le guacamole !"),
    ("🫘☕", "Café", "GRAIN DE CAFÉ", "Le grain de café !"),
])

qcm("sciences_qcm", "QUIZ SCIENCES", "⚗️", ["⚗️", "🔬", "🧪", "🧲", "⚛️"], "10 QUESTIONS\nDE SCIENCES !",
    "Dix questions de sciences. Mets ta blouse !", [
    ("💧", "Quelle est la formule de l'eau ?", ["CO2", "H2O", "O2", "NaCl"], 1, "H2O", "H deux O !", ""),
    ("🌳", "Quel gaz les plantes rejettent-elles le jour ?", ["Le dioxyde de carbone", "L'oxygène", "L'azote", "L'hélium"], 1, "Oxygène", "L'oxygène !", ""),
    ("🧲", "Quels pôles d'aimants s'attirent ?", ["Nord et nord", "Sud et sud", "Nord et sud", "Aucun"], 2, "Nord et sud", "Nord et sud !", ""),
    ("🌡️", "À quelle température l'eau gèle-t-elle ?", ["Zéro degré", "Dix degrés", "Moins dix degrés", "Quatre degrés"], 0, "0 °C", "Zéro degré !", ""),
    ("🧂", "Quelle est la formule du sel de table ?", ["NaCl", "KCl", "H2O", "CaCO3"], 0, "NaCl", "N A C L !", "Chlorure de sodium."),
    ("💡", "Quelle est la vitesse de la lumière, environ ?", ["Trois cents kilomètres par seconde", "Trois mille kilomètres par seconde", "Trois cent mille kilomètres par seconde", "Trois millions de kilomètres par seconde"], 2, "300 000 km/s", "Trois cent mille kilomètres par seconde !", ""),
    ("🍎", "Qui a formulé la loi de la gravitation universelle ?", ["Einstein", "Newton", "Galilée", "Darwin"], 1, "Newton", "Isaac Newton !", ""),
    ("⚛️", "Quel est l'élément le plus abondant dans l'univers ?", ["L'oxygène", "Le carbone", "L'hydrogène", "Le fer"], 2, "Hydrogène", "L'hydrogène !", ""),
    ("🧪", "Quel est le symbole chimique de l'or ?", ["Or", "Au", "Ag", "Go"], 1, "Au", "A U ! Du latin aurum !", ""),
    ("☢️", "Qui a reçu deux prix Nobel dans deux sciences différentes ?", ["Albert Einstein", "Marie Curie", "Louis Pasteur", "Isaac Newton"], 1, "Marie Curie", "Marie Curie ! Physique et chimie !", "1903 et 1911."),
])

vf("dinosaures_vf", "VRAI OU FAUX", "🦖", ["🦖", "🦕", "🌋", "🦴", "🥚"], "VRAI OU FAUX :\nSPÉCIAL DINOSAURES !",
   "Vrai ou faux, spécial dinosaures. Rugissant !", [
    ("🦖", "Le T-rex vivait à la même époque que le stégosaure.", False, "Plus de quatre-vingts millions d'années d'écart !", ""),
    ("🐦", "Les oiseaux sont des descendants des dinosaures.", True, "Ce sont des dinosaures !", ""),
    ("☄️", "Une météorite a contribué à l'extinction des dinosaures.", True, "Il y a soixante-six millions d'années !", "Chicxulub."),
    ("🦕", "Le diplodocus était carnivore.", False, "Il mangeait des plantes !", ""),
    ("🥚", "Les dinosaures pondaient des œufs.", True, "Tous pondaient des œufs !", ""),
    ("🪶", "Certains dinosaures avaient des plumes.", True, "Beaucoup en avaient !", ""),
    ("🦈", "Le mégalodon était un dinosaure.", False, "C'était un requin !", ""),
    ("🇫🇷", "On a trouvé des fossiles de dinosaures en France.", True, "Beaucoup !", "Ex. Plateau de Pléchaud."),
    ("🦖", "Le T-rex avait des bras plus longs que les nôtres.", False, "Environ un mètre, mais très peu utiles !", "~1 m ; comparable ou plus court que nos bras."),
    ("🐊", "Le crocodile est plus proche des dinosaures que le lézard.", True, "Ce sont des archosaures !", ""),
])

qcm("francophonie_qcm", "FRANCOPHONIE", "🗣️", ["🗣️", "🇫🇷", "🇧🇪", "🇨🇭", "🇨🇦"], "10 QUESTIONS SUR\nLE FRANÇAIS DANS LE MONDE !",
    "Le français dans le monde. Dix questions !", [
    ("🇨🇦", "Dans quelle province canadienne le français est-il la seule langue officielle ?", ["L'Ontario", "Le Québec", "La Colombie-Britannique", "L'Alberta"], 1, "Québec", "Le Québec !", ""),
    ("🇧🇪", "Combien de langues officielles a la Belgique ?", ["Une", "Deux", "Trois", "Quatre"], 2, "Trois", "Trois ! Français, néerlandais, allemand !", ""),
    ("🇨🇭", "Combien de langues officielles a la Suisse ?", ["Deux", "Trois", "Quatre", "Cinq"], 2, "Quatre", "Quatre !", "Allemand, français, italien, romanche."),
    ("🌍", "Sur quel continent vivent le plus de francophones ?", ["L'Europe", "L'Afrique", "L'Amérique", "L'Asie"], 1, "Afrique", "En Afrique !", "OIF."),
    ("🇸🇳", "Quelle est la langue officielle du Sénégal ?", ["L'anglais", "Le wolof", "Le français", "L'arabe"], 2, "Français", "Le français !", "Wolof : langue nationale."),
    ("🏙️", "Quelle ville a le plus de francophones au monde ?", ["Paris", "Montréal", "Kinshasa", "Abidjan"], 2, "Kinshasa", "Kinshasa ! Devant Paris !", "Kinshasa souvent citée première."),
    ("🇭🇹", "Quel pays des Caraïbes parle français et créole ?", ["Cuba", "Haïti", "La Jamaïque", "Porto Rico"], 1, "Haïti", "Haïti !", ""),
    ("🇱🇺", "Combien de langues officielles a le Luxembourg ?", ["Une", "Deux", "Trois", "Quatre"], 2, "Trois", "Trois !", "Luxembourgeois, français, allemand."),
    ("📚", "Quelle institution veille sur la langue française ?", ["La Sorbonne", "L'Académie française", "Le Sénat", "L'Élysée"], 1, "Académie fr.", "L'Académie française !", "1635."),
    ("🌐", "Combien de personnes parlent français dans le monde, environ ?", ["Cent millions", "Trois cents millions", "Un milliard", "Deux milliards"], 1, "~320 millions", "Plus de trois cents millions !", "OIF ~321 M (2022)."),
])
