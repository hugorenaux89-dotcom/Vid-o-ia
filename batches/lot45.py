import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("abeilles_miel_qcm", "ABEILLES", "🐝", ["🐝", "🍯", "🌼", "🌻", "🐞"], "10 QUESTIONS\nSUR LES ABEILLES !",
    "Dix questions sur les abeilles et le miel. Bzzz !", [
    ("🌡️", "Que font les abeilles en hiver pour ne pas avoir froid ?", ["Elles se serrent en boule", "Elles partent en Afrique", "Elles hibernent sous terre", "Elles construisent un feu"], 0, "En boule", "Elles se serrent en boule et tremblent pour se réchauffer !", ""),
    ("🍯", "Avec quoi les abeilles fabriquent-elles le miel ?", ["Le nectar des fleurs", "L'eau de pluie", "La sève des arbres", "Le sucre en poudre"], 0, "Nectar", "Avec le nectar des fleurs !", ""),
    ("💃", "Comment les abeilles indiquent-elles où trouver des fleurs ?", ["En chantant", "En dansant", "En dessinant", "En criant"], 1, "En dansant", "Elles dansent, c'est la danse frétillante !", ""),
    ("🔷", "Quelle forme ont les alvéoles de la ruche ?", ["Des carrés", "Des hexagones", "Des ronds", "Des triangles"], 1, "Hexagones", "Ce sont des hexagones, à six côtés !", ""),
    ("🏠", "Combien d'abeilles peut-il y avoir dans une ruche en été ?", ["Cent", "Mille", "Plus de cinquante mille", "Dix"], 2, "Plus de 50 000", "Plus de cinquante mille abeilles !", ""),
    ("🕯️", "Quelle matière les abeilles fabriquent-elles pour construire les rayons ?", ["La cire", "Le plastique", "La soie", "Le bois"], 0, "La cire", "C'est la cire !", ""),
    ("🐝", "Combien d'ailes a une abeille ?", ["Deux", "Quatre", "Six", "Huit"], 1, "Quatre", "Une abeille a quatre ailes !", ""),
    ("🐻", "Quel gros animal adore voler le miel des ruches ?", ["L'ours", "La girafe", "Le dauphin", "Le cheval"], 0, "L'ours", "C'est l'ours, le gourmand !", ""),
    ("🍎", "Pourquoi les abeilles sont-elles importantes pour les fruits ?", ["Elles pollinisent les fleurs", "Elles arrosent les plantes", "Elles chassent les oiseaux", "Elles creusent la terre"], 0, "Pollinisation", "Elles pollinisent les fleurs !", ""),
    ("⚠️", "Que se passe-t-il pour l'abeille quand elle pique un humain ?", ["Rien du tout", "Elle meurt souvent", "Elle grandit", "Elle s'endort"], 1, "Elle meurt", "Elle meurt souvent, son dard reste planté !", ""),
])

vf("cirque_fete_vf", "VRAI OU FAUX", "🎪", ["🎪", "🤹", "🎡", "🤡", "🎠"], "VRAI OU FAUX :\nLE CIRQUE !",
   "Vrai ou faux, spécial cirque et fête foraine. En piste !", [
    ("🎪", "La piste de cirque mesure souvent treize mètres de diamètre.", True, "C'est la taille classique d'une piste !", ""),
    ("🤹", "Jongler avec trois balles est plus facile qu'avec cinq.", True, "Plus il y a de balles, plus c'est dur !", ""),
    ("🎡", "La première grande roue a été construite à Chicago.", True, "En mille huit cent quatre-vingt-treize !", ""),
    ("🎪", "Le mot cirque vient du latin et veut dire cercle.", True, "Comme la forme de la piste !", ""),
    ("🤡", "Le nez rouge du clown existe depuis toujours.", False, "Il est apparu assez tard dans l'histoire du cirque !", ""),
    ("🎠", "Le manège à chevaux de bois s'appelle un carrousel.", True, "C'est bien un carrousel !", ""),
    ("🎢", "Les montagnes russes ont été inventées en Russie.", True, "Leurs ancêtres étaient des toboggans de glace russes !", ""),
    ("🐘", "Les cirques modernes en France présentent encore beaucoup d'éléphants.", False, "Les animaux sauvages y sont désormais interdits !", ""),
    ("🧗", "Le trapéziste se balance au sol.", False, "Il se balance en hauteur, sur un trapèze !", ""),
    ("🍎", "La pomme d'amour est recouverte de caramel rouge.", True, "Un délice de fête foraine !", ""),
])

emo("outils_bricolage_emojis", "BRICOLAGE", "🔧", ["🔧", "🔨", "🪚", "🪛", "🧰"], "10 OUTILS\nEN EMOJIS !",
    "Dix outils et objets de bricolage cachés dans les émojis. À tes outils !", "QUEL\nOUTIL ?", [
    ("🪚🪵", "Scie", "LA SCIE", "C'est la scie, pour couper le bois !"),
    ("🪛🔩", "Tournevis", "LE TOURNEVIS", "C'est le tournevis !"),
    ("🧱🧑‍🔧📏", "Niveau", "LE NIVEAU", "C'est le niveau, pour poser droit !"),
    ("🎨🖌️🧱", "Rouleau de peinture", "ROULEAU DE\nPEINTURE", "C'est le rouleau de peinture !"),
    ("🪜⬆️", "Échelle", "L'ÉCHELLE", "C'est l'échelle !"),
    ("🔌🪫🔋", "Perceuse sans fil", "PERCEUSE\nSANS FIL", "C'est la perceuse sans fil !"),
    ("🧲🔩", "Tournevis aimanté", "TOURNEVIS\nAIMANTÉ", "C'est le tournevis aimanté !"),
    ("📏📐", "Équerre", "L'ÉQUERRE", "C'est l'équerre, pour les angles droits !"),
    ("🧰🔧🔨", "Boîte à outils", "BOÎTE\nÀ OUTILS", "C'est la boîte à outils !"),
    ("🩹🪚🧤", "Gants de protection", "GANTS DE\nPROTECTION", "Ce sont les gants de protection !"),
])

qcm("ameriques_qcm", "AMÉRIQUES", "🌎", ["🌎", "🗽", "🌵", "🦙", "🌴"], "10 QUESTIONS\nSUR LES AMÉRIQUES !",
    "Dix questions sur le continent américain. Prêt pour le grand voyage ?", [
    ("🎬", "Dans quelle ville américaine se trouve le quartier du cinéma Hollywood ?", ["Los Angeles", "New York", "Chicago", "Miami"], 0, "Los Angeles", "C'est à Los Angeles !", ""),
    ("🦙", "Quel animal à long cou vit dans les Andes ?", ["Le lama", "Le chameau", "Le kangourou", "Le yack"], 0, "Lama", "C'est le lama !", ""),
    ("🌊", "Quelles célèbres chutes se trouvent entre le Canada et les États-Unis ?", ["Les chutes du Niagara", "Les chutes Victoria", "Les chutes d'Iguazu", "Les chutes de l'Ange"], 0, "Niagara", "Ce sont les chutes du Niagara !", ""),
    ("🏜️", "Quel désert du Chili est l'un des plus secs du monde ?", ["Le désert d'Atacama", "Le Sahara", "Le désert de Gobi", "Le Kalahari"], 0, "Atacama", "C'est le désert d'Atacama !", ""),
    ("🌊", "Quel est le plus long fleuve d'Amérique du Sud ?", ["L'Amazone", "Le Mississippi", "Le Nil", "Le Danube"], 0, "Amazone", "C'est l'Amazone !", ""),
    ("⚓", "Quel canal relie l'océan Atlantique et l'océan Pacifique ?", ["Le canal de Suez", "Le canal de Panama", "Le canal du Midi", "Le canal de Corinthe"], 1, "Panama", "C'est le canal de Panama !", ""),
    ("🐧", "Quelle région du sud de l'Argentine et du Chili est connue pour ses glaciers et ses manchots ?", ["La Patagonie", "La Californie", "Le Texas", "La Floride"], 0, "Patagonie", "C'est la Patagonie !", ""),
    ("🏞️", "Quel immense canyon se trouve en Arizona ?", ["Le Grand Canyon", "Le canyon du Verdon", "Le canyon de Colca", "Le canyon noir"], 0, "Grand Canyon", "C'est le Grand Canyon !", ""),
    ("🌎", "Quel est le plus grand pays d'Amérique du Sud ?", ["L'Argentine", "Le Brésil", "Le Pérou", "La Colombie"], 1, "Brésil", "C'est le Brésil !", ""),
    ("🧊", "Quelle grande île glacée appartient au Danemark, près du Canada ?", ["Le Groenland", "L'Islande", "Terre-Neuve", "Cuba"], 0, "Groenland", "C'est le Groenland !", ""),
])
