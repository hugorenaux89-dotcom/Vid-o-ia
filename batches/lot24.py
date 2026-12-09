import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("volcans_seismes_qcm", "TERRE EN COLÈRE", "🌋", ["🌋", "🌍", "🌊", "⛰️", "🔥"], "10 QUESTIONS\nVOLCANS ET SÉISMES !",
    "Dix questions sur les volcans et les séismes. Ça va trembler !", [
    ("🌋", "Comment s'appelle la lave qui sort d'un volcan ?", ["Le magma", "La lave", "Le basalte", "La cendre"], 1, "La lave", "La lave !", "Magma sous terre, lave en surface."),
    ("📏", "Avec quelle échelle mesure-t-on souvent la force d'un séisme ?", ["Celsius", "Richter", "Beaufort", "Scoville"], 1, "Richter", "L'échelle de Richter !", ""),
    ("🇮🇹", "Quel volcan a détruit Pompéi ?", ["L'Etna", "Le Vésuve", "Le Stromboli", "Le Fuji"], 1, "Le Vésuve", "Le Vésuve ! En l'an soixante-dix-neuf !", ""),
    ("🌊", "Comment s'appelle une vague géante causée par un séisme ?", ["Un cyclone", "Un tsunami", "Une marée", "Un geyser"], 1, "Tsunami", "Un tsunami !", ""),
    ("🔥", "Comment s'appelle la ceinture de volcans autour du Pacifique ?", ["La ceinture de feu", "L'arc volcanique", "La chaîne des Puys", "Le rift"], 0, "Ceinture de feu", "La ceinture de feu !", ""),
    ("🇫🇷", "Quel volcan français est actif à La Réunion ?", ["Le piton de la Fournaise", "Le puy de Dôme", "La montagne Pelée", "Le Cantal"], 0, "Fournaise", "Le piton de la Fournaise !", ""),
    ("💨", "Qu'est-ce qu'un geyser ?", ["Un jet d'eau chaude", "Un volcan éteint", "Une avalanche", "Un nuage"], 0, "Jet d'eau", "Un jet d'eau chaude naturel !", ""),
    ("🌍", "Comment s'appellent les morceaux de la croûte terrestre qui bougent ?", ["Les plaques tectoniques", "Les dorsales", "Les cratères", "Les failles"], 0, "Plaques", "Les plaques tectoniques !", ""),
    ("🗻", "Le mont Fuji est-il un volcan ?", ["Non", "Oui, actif", "Oui, éteint depuis un million d'années", "C'est une colline"], 1, "Oui, actif", "Oui ! Un volcan actif !", "Dernière éruption 1707."),
    ("🔴", "Quel est le plus grand volcan connu du système solaire ?", ["Le Mauna Kea", "L'Olympus Mons", "L'Etna", "Le Kilimandjaro"], 1, "Olympus Mons", "L'Olympus Mons ! Sur Mars !", ""),
])

txt("devinettes_nature", "DEVINETTES", "🌿", ["🌿", "🌳", "🌸", "🍄", "🌙"], "10 DEVINETTES\nNATURE !",
    "Dix devinettes nature. Ouvre grand les yeux !", "QUI SUIS-JE ?", [
    ("Je tombe en automne et je craque sous tes pieds.", "Je tombe en automne et je craque sous tes pieds.", "🍂", "Une feuille", "UNE FEUILLE", "Une feuille morte !", None),
    ("Je brille la nuit, mais je ne suis pas une étoile. Je change de forme chaque soir.", "Je brille la nuit, mais je ne suis pas une étoile. Je change de forme chaque soir.", "🌙", "La Lune", "LA LUNE", "La Lune !", None),
    ("Je pousse après la pluie, j'ai un chapeau mais pas de tête.", "Je pousse après la pluie, j'ai un chapeau mais pas de tête.", "🍄", "Champignon", "UN CHAMPIGNON", "Un champignon !", None),
    ("Je suis blanche, je tombe du ciel en hiver.", "Je suis blanche, et je tombe du ciel en hiver.", "❄️", "La neige", "LA NEIGE", "La neige !", None),
    ("J'ai des épines, mais je sens bon.", "J'ai des épines, mais je sens bon.", "🌹", "Une rose", "UNE ROSE", "Une rose !", None),
    ("Je suis un arbre qui garde ses aiguilles en hiver.", "Je suis un arbre qui garde ses aiguilles en hiver.", "🌲", "Un sapin", "UN SAPIN", "Un sapin !", None),
    ("Je souffle sans bouche et je fais danser les arbres.", "Je souffle sans bouche et je fais danser les arbres.", "🌬️", "Le vent", "LE VENT", "Le vent !", None),
    ("Je suis un fruit, et je donne mon nom à une couleur.", "Je suis un fruit, et je donne mon nom à une couleur.", "🍊", "L'orange", "L'ORANGE", "L'orange !", None),
    ("Je suis un tapis vert qui pousse à l'ombre, sur les pierres et les arbres.", "Je suis un tapis vert qui pousse à l'ombre, sur les pierres et les arbres.", "🪨", "La mousse", "LA MOUSSE", "La mousse !", None),
    ("Je dors tout l'hiver dans une grotte, et j'adore le miel.", "Le dernier ! Je dors tout l'hiver dans une grotte, et j'adore le miel.", "🐻", "L'ours", "L'OURS", "L'ours !", None),
], size=56)
