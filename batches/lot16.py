import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("meteo_nature_qcm", "QUIZ NATURE", "🌦️", ["🌦️", "🌋", "🌪️", "❄️", "🌈"], "10 QUESTIONS\nSUR LA NATURE !",
    "Dix questions sur la nature et la météo. C'est parti !", [
    ("🌈", "Que faut-il pour voir un arc-en-ciel ?", ["De la neige et du vent", "Du soleil et de la pluie", "La nuit", "Du brouillard seul"], 1, "Soleil + pluie", "Du soleil et de la pluie !", ""),
    ("❄️", "Combien de branches a un flocon de neige ?", ["Quatre", "Cinq", "Six", "Huit"], 2, "Six", "Six branches !", ""),
    ("⚡", "Qu'est-ce qu'on voit en premier ?", ["Le tonnerre", "L'éclair", "Les deux en même temps", "Ça dépend"], 1, "L'éclair", "L'éclair ! La lumière va plus vite que le son !", ""),
    ("🌋", "Comment s'appelle la roche en fusion sous terre ?", ["La lave", "Le magma", "Le basalte", "La cendre"], 1, "Le magma", "Le magma ! Ça devient de la lave dehors !", ""),
    ("🌪️", "Comment s'appelle un cyclone dans l'océan Atlantique ?", ["Un typhon", "Un ouragan", "Une tornade", "Une tempête"], 1, "Un ouragan", "Un ouragan !", ""),
    ("🍂", "Pourquoi les feuilles changent-elles de couleur en automne ?", ["Le froid les peint", "La chlorophylle disparaît", "La pluie les lave", "Les insectes"], 1, "Chlorophylle", "La chlorophylle disparaît !", ""),
    ("🌍", "Quelle couche protège la Terre des rayons UV ?", ["La couche d'ozone", "Les nuages", "La troposphère", "Le champ magnétique"], 0, "Ozone", "La couche d'ozone !", ""),
    ("🌳", "Quel est l'arbre le plus vieux connu, environ ?", ["Cinq cents ans", "Mille ans", "Plus de quatre mille ans", "Dix mille ans"], 2, "4 000+ ans", "Plus de quatre mille ans !", "Pin Bristlecone Mathusalem."),
    ("🌡️", "Où a-t-on mesuré la température la plus chaude sur Terre ?", ["Au Sahara", "Dans la Vallée de la Mort", "En Inde", "En Australie"], 1, "Death Valley", "Dans la Vallée de la Mort ! Cinquante-six degrés !", "56,7 °C (1913, contesté)."),
    ("🧊", "Quelle part de l'eau douce est stockée dans les glaces ?", ["Dix pour cent", "Trente pour cent", "Près de soixante-dix pour cent", "Quatre-vingt-dix-neuf pour cent"], 2, "~70 %", "Près de soixante-dix pour cent !", ""),
])

vf("objets_quotidien_vf", "VRAI OU FAUX", "🏠", ["🏠", "🪥", "🧴", "📱", "🔑"], "VRAI OU FAUX :\nTES OBJETS DU QUOTIDIEN !",
   "Vrai ou faux, tes objets du quotidien. Tu vas être surpris !", [
    ("📱", "Un téléphone a plus de bactéries qu'une cuvette de toilettes.", True, "Souvent, oui !", "Études répétées."),
    ("🪥", "Il faut changer de brosse à dents tous les trois mois.", True, "Tous les trois mois !", ""),
    ("🍯", "Le miel est le seul aliment qui ne pourrit pas.", False, "Le sel et le sucre non plus !", ""),
    ("🧲", "Les aimants effacent les cartes bancaires à puce.", False, "La puce ne craint pas les aimants !", "La piste magnétique, si."),
    ("🔋", "Mettre des piles au frigo les fait durer plus longtemps.", False, "Ça ne sert à rien aujourd'hui !", ""),
    ("🍌", "Les bananes noircissent plus vite au frigo.", True, "La peau noircit !", ""),
    ("👕", "Le jean a été inventé pour les mineurs.", True, "Pour les chercheurs d'or !", "Levi Strauss, 1873."),
    ("✏️", "Un crayon peut tracer une ligne de plusieurs kilomètres.", True, "Environ cinquante kilomètres !", "Estimation ~56 km."),
    ("🧻", "Le papier toilette a été inventé en Chine.", True, "Au sixième siècle !", ""),
    ("🪒", "Se raser fait repousser les poils plus épais.", False, "C'est une légende !", ""),
])

C = [
 ("Mon 1er miaule. Mon 2e coule du robinet. Mon tout est le logement d'un roi.", "🏰", "Château", "CHAT + EAU\n= CHÂTEAU", "Château ! Chat, et eau !"),
 ("Mon 1er est un rongeur. Mon 2e est le passé de « dire ». Mon tout est un légume.", "🥕", "Radis", "RAT + DIT\n= RADIS", "Radis ! Rat, et dit !"),
 ("Mon 1er est le contraire de dur. Mon 2e est un poisson. Mon tout fait « bêê ».", "🐑", "Mouton", "MOU + THON\n= MOUTON", "Mouton ! Mou, et thon !"),
 ("Mon 1er est le contraire de haut. Mon 2e est le contraire de tard. Mon tout flotte.", "⛵", "Bateau", "BAS + TÔT\n= BATEAU", "C'est un bateau ! Bas, plus tôt, ça fait bateau !"),
 ("Mon 1er est une note de musique. Mon 2e se mange au petit-déjeuner. Mon tout a de grandes oreilles.", "🐇", "Lapin", "LA + PAIN\n= LAPIN", "Lapin ! La, et pain !"),
 ("Mon 1er se lit sur une balance. Mon 2e s'écoute. Mon tout nage.", "🐟", "Poisson", "POIDS + SON\n= POISSON", "Poisson ! Poids, et son !"),
 ("Mon 1er miaule. Mon 2e s'écrit. Mon tout a des bosses.", "🐫", "Chameau", "CHAT + MOT\n= CHAMEAU", "Chameau ! Chat, et mot !"),
 ("Mon 1er est un légume vert. Mon 2e, c'est ce que vous êtes. Mon tout est un oiseau de nuit.", "🦉", "Chouette", "CHOU + ÊTES\n= CHOUETTE", "Chouette ! Chou, et êtes !"),
 ("Mon 1er est la 1re lettre de l'alphabet. Mon 2e est une céréale. Mon 3e coule du robinet. Mon tout est un légume.", "🫘", "Haricot", "A + RIZ + EAU\n= HARICOT", "Haricot ! A, riz, et eau !"),
 ("Mon 1er est le contraire de rien. Mon 2e sert à demander le moment. Mon tout est un oiseau au gros bec.", "🦜", "Toucan", "TOUT + QUAND\n= TOUCAN", "Toucan ! Tout, et quand !"),
]
txt("charades", "CHARADES", "🎭", ["🎭", "🧩", "🤔", "📝", "💡"], "10 CHARADES :\nTU TROUVES LE MOT ?",
    "Dix charades. Trouve le mot !", "QUEL EST\nLE MOT ?",
    [(t, (("Le dernier ! " if i == 9 else "") + t.replace("1er", "premier").replace("2e", "second").replace("3e", "troisième").replace("1re", "première")),
      e, sh, big, vr, None) for i, (t, e, sh, big, vr) in enumerate(C)], size=50)
