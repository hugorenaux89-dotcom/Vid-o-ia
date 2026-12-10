import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("astronomie_qcm", "ASTRONOMIE", "🔭", ["🔭", "🌌", "⭐", "🌙", "☄️"], "10 QUESTIONS\nSUR LES ÉTOILES !",
    "Dix questions sur les étoiles et le ciel. Lève les yeux !", [
    ("☀️", "Le Soleil est...", ["Une planète", "Une étoile", "Une comète", "Un satellite"], 1, "Une étoile", "Le Soleil est une étoile !", ""),
    ("🌌", "Comment s'appelle notre galaxie ?", ["Andromède", "La Voie lactée", "Orion", "Le Nuage"], 1, "Voie lactée", "C'est la Voie lactée !", ""),
    ("🌙", "Combien de temps met la lumière du Soleil pour arriver sur Terre ?", ["8 secondes", "8 minutes", "8 heures", "8 jours"], 1, "8 minutes", "Environ huit minutes !", ""),
    ("⭐", "Quelle étoile indique le nord ?", ["Sirius", "L'étoile Polaire", "Véga", "Bételgeuse"], 1, "Polaire", "C'est l'étoile Polaire !", ""),
    ("🐻", "Dans quelle constellation trouve-t-on la casserole ?", ["Orion", "La Grande Ourse", "Le Cygne", "Cassiopée"], 1, "Grande Ourse", "Dans la Grande Ourse !", ""),
    ("☄️", "Comment appelle-t-on une étoile filante ?", ["Une comète", "Un météore", "Une nova", "Un quasar"], 1, "Un météore", "C'est un météore !", ""),
    ("🕳️", "Comment s'appelle un objet dont même la lumière ne peut s'échapper ?", ["Un trou noir", "Une naine blanche", "Un pulsar", "Une nébuleuse"], 0, "Trou noir", "C'est un trou noir !", ""),
    ("🔴", "De quelle couleur sont les étoiles les plus chaudes ?", ["Rouges", "Jaunes", "Bleues", "Orange"], 2, "Bleues", "Les étoiles les plus chaudes sont bleues !", ""),
    ("👨‍🚀", "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?", ["1959", "1969", "1979", "1989"], 1, "1969", "En mille neuf cent soixante-neuf !", ""),
    ("🌠", "Quelle est l'étoile la plus brillante du ciel nocturne ?", ["Sirius", "Polaris", "Rigel", "Antarès"], 0, "Sirius", "C'est Sirius !", ""),
])

vf("hiver_neige_vf", "VRAI OU FAUX", "❄️", ["❄️", "⛄", "🧊", "🎿", "🧣"], "VRAI OU FAUX :\nL'HIVER !",
   "Vrai ou faux, spécial hiver. Couvre-toi bien !", [
    ("❄️", "Il n'existe jamais deux flocons de neige parfaitement identiques.", True, "C'est ce qu'on pense, ils sont tous uniques !", ""),
    ("🧊", "L'eau salée gèle plus facilement que l'eau douce.", False, "C'est l'inverse, le sel empêche de geler !", ""),
    ("🐻", "Certains animaux dorment tout l'hiver.", True, "Ça s'appelle l'hibernation !", ""),
    ("🌍", "Quand c'est l'hiver en France, c'est l'été en Australie.", True, "Les saisons sont inversées !", ""),
    ("🧠", "On perd la majorité de sa chaleur par la tête.", False, "C'est un mythe, la tête n'en perd pas plus qu'ailleurs !", ""),
    ("⛄", "La neige est blanche car elle reflète toute la lumière.", True, "Elle renvoie toutes les couleurs !", ""),
    ("🏔️", "Il peut neiger dans le désert du Sahara.", True, "C'est rare, mais c'est déjà arrivé !", ""),
    ("🐧", "Les manchots vivent au pôle Nord.", False, "Ils vivent dans l'hémisphère Sud !", ""),
    ("🌡️", "La température la plus basse mesurée sur Terre est d'environ moins quatre-vingt-neuf degrés.", True, "En Antarctique !", ""),
    ("🎿", "Le ski existe depuis des milliers d'années.", True, "Plus de cinq mille ans !", ""),
])

emo("objets_emojis_2", "OBJETS EN EMOJIS", "🔦", ["🔦", "🔑", "📎", "🧲", "🪑"], "10 OBJETS CACHÉS\nEN EMOJIS !",
    "Dix objets cachés dans les émojis. Ouvre bien les yeux !", "QUEL\nOBJET ?", [
    ("🔨🪵", "Marteau", "LE MARTEAU", "C'est le marteau !"),
    ("🦷🪥", "Brosse à dents", "BROSSE\nÀ DENTS", "La brosse à dents !"),
    ("🔑🚪", "Clé", "LA CLÉ", "C'est la clé !"),
    ("📺🕹️", "Télécommande", "TÉLÉCOMMANDE", "La télécommande !"),
    ("💡🔦", "Lampe de poche", "LAMPE\nDE POCHE", "La lampe de poche !"),
    ("✂️📄", "Ciseaux", "LES CISEAUX", "Ce sont les ciseaux !"),
    ("🧲📎", "Aimant", "L'AIMANT", "Un aimant, qui attire le métal !"),
    ("🪞💄", "Miroir", "LE MIROIR", "C'est le miroir !"),
    ("🌡️🤒", "Thermomètre", "THERMOMÈTRE", "C'est le thermomètre !"),
    ("🔭🌙", "Télescope", "TÉLESCOPE", "C'est le télescope !"),
])

qcm("cuisine_monde_qcm", "CUISINE DU MONDE", "🍜", ["🍜", "🍣", "🌮", "🍕", "🥘"], "10 PLATS\nDU MONDE !",
    "Dix questions sur les plats du monde. Bon appétit !", [
    ("🍣", "De quel pays viennent les sushis ?", ["Chine", "Japon", "Corée", "Thaïlande"], 1, "Japon", "Les sushis viennent du Japon !", ""),
    ("🌮", "De quel pays viennent les tacos ?", ["Espagne", "Mexique", "Brésil", "Argentine"], 1, "Mexique", "Les tacos viennent du Mexique !", ""),
    ("🥘", "Quel plat espagnol est fait de riz et de fruits de mer ?", ["La paella", "Le risotto", "Le couscous", "Le chili"], 0, "Paella", "C'est la paella !", ""),
    ("🍝", "Dans quel pays les pâtes carbonara sont-elles nées ?", ["France", "Italie", "Grèce", "Suisse"], 1, "Italie", "En Italie, à Rome !", ""),
    ("🥙", "Quel plat est fait de couches de viande grillée sur une broche verticale ?", ["Le kebab", "Le burger", "Le hot-dog", "Le taco"], 0, "Kebab", "C'est le kebab !", ""),
    ("🍲", "Le couscous est un plat traditionnel...", ["D'Afrique du Nord", "D'Asie", "D'Amérique", "D'Europe du Nord"], 0, "Afrique du Nord", "D'Afrique du Nord !", ""),
    ("🥟", "Comment s'appellent les raviolis chinois cuits à la vapeur ?", ["Les dim sum", "Les tapas", "Les nems", "Les samoussas"], 0, "Dim sum", "Ce sont les dim sum !", ""),
    ("🧀", "De quel pays vient la fondue au fromage ?", ["Suisse", "Belgique", "Pays-Bas", "Danemark"], 0, "Suisse", "La fondue vient de Suisse !", ""),
    ("🍛", "Quel mélange d'épices est typique de la cuisine indienne ?", ["Le curry", "Le pesto", "La harissa", "Le wasabi"], 0, "Curry", "C'est le curry !", ""),
    ("🍔", "Le hamburger tient son nom de quelle ville ?", ["Hambourg", "Hamilton", "Hanovre", "Amsterdam"], 0, "Hambourg", "De Hambourg, en Allemagne !", ""),
])
