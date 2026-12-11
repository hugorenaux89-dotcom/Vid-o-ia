import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("vikings_qcm", "VIKINGS", "⚔️", ["⚔️", "🛡️", "⛵", "🪓", "❄️"], "10 QUESTIONS\nSUR LES VIKINGS !",
    "Dix questions sur les Vikings. Hissez la voile, c'est parti !", [
    ("⛵", "Comment s'appelle le célèbre bateau long des Vikings, à tête de dragon ?", ["Le drakkar", "La caravelle", "Le galion", "La gondole"], 0, "Drakkar", "C'est le drakkar !", ""),
    ("🗺️", "De quelle région d'Europe venaient les Vikings ?", ["La Scandinavie", "L'Italie", "La Grèce", "L'Espagne"], 0, "Scandinavie", "De Scandinavie !", ""),
    ("⚡", "Quel dieu viking au marteau magique commandait le tonnerre ?", ["Thor", "Zeus", "Apollon", "Mars"], 0, "Thor", "C'est Thor !", ""),
    ("👁️", "Quel dieu viking, chef des dieux, n'avait qu'un seul œil ?", ["Odin", "Hermès", "Poséidon", "Râ"], 0, "Odin", "C'est Odin !", ""),
    ("🏛️", "Comment s'appelle le paradis des guerriers vikings ?", ["Le Valhalla", "L'Olympe", "Le Nirvana", "L'Atlantide"], 0, "Valhalla", "C'est le Valhalla !", ""),
    ("🧭", "Quel Viking aurait atteint l'Amérique bien avant Christophe Colomb ?", ["Leif Erikson", "Marco Polo", "Magellan", "Jacques Cartier"], 0, "Leif Erikson", "C'est Leif Erikson !", ""),
    ("🇫🇷", "Quelle région française porte le nom des Vikings, les hommes du Nord ?", ["La Normandie", "La Bretagne", "L'Alsace", "La Provence"], 0, "Normandie", "C'est la Normandie !", ""),
    ("📅", "Quel jour de la semaine en anglais, Thursday, porte le nom d'un dieu viking ?", ["Jeudi", "Lundi", "Mardi", "Samedi"], 0, "Jeudi", "Jeudi, le jour de Thor !", ""),
    ("🛡️", "De quelle forme était le bouclier typique des Vikings ?", ["Rond", "Carré", "Triangulaire", "En étoile"], 0, "Rond", "Il était rond !", ""),
    ("🌋", "Quelle île volcanique les Vikings ont-ils colonisée au neuvième siècle ?", ["L'Islande", "La Sicile", "Hawaï", "La Réunion"], 0, "Islande", "C'est l'Islande !", ""),
])

vf("loups_renards_vf", "VRAI OU FAUX", "🐺", ["🐺", "🦊", "🌲", "🌕", "🐾"], "VRAI OU FAUX :\nLOUPS ET RENARDS !",
   "Vrai ou faux, spécial loups et renards. Ouvre l'œil !", [
    ("🐺", "Les loups vivent en groupe, appelé une meute.", True, "La meute chasse et élève les petits ensemble !", ""),
    ("🌕", "Les loups hurlent parce qu'ils sont en colère contre la Lune.", False, "Ils hurlent pour communiquer avec leur meute !", ""),
    ("🦊", "Le renard fait partie de la même famille que le chien.", True, "C'est un canidé, comme le loup et le chien !", ""),
    ("❄️", "Le renard arctique devient blanc en hiver.", True, "Son pelage se camoufle dans la neige !", ""),
    ("🐭", "Le renard saute en piqué dans la neige pour attraper des souris.", True, "Il entend les souris cachées sous la neige !", ""),
    ("👃", "Le loup a un odorat bien moins bon que le nôtre.", False, "Son flair est cent fois meilleur que le nôtre !", ""),
    ("🇫🇷", "Il n'y a plus aucun loup sauvage en France.", False, "Les loups sont revenus, surtout dans les Alpes !", ""),
    ("🍇", "Le renard mange aussi des fruits et des baies.", True, "Il est omnivore et pas difficile !", ""),
    ("🏠", "La maison du renard s'appelle un terrier.", True, "Il creuse ou emprunte celui d'un autre animal !", ""),
    ("🏃", "Un loup peut parcourir plus de cinquante kilomètres en une seule nuit.", True, "C'est un marcheur infatigable !", ""),
])

emo("fetes_france_emojis", "FÊTES", "🎉", ["🎉", "🎆", "🥞", "🐟", "💝"], "10 FÊTES\nEN EMOJIS !",
    "Dix fêtes et traditions cachées dans les émojis. Que la fête commence !", "QUELLE\nFÊTE ?", [
    ("🥞🕯️", "La Chandeleur", "LA\nCHANDELEUR", "C'est la Chandeleur !"),
    ("💝🌹💌", "La Saint-Valentin", "SAINT-\nVALENTIN", "C'est la Saint-Valentin !"),
    ("🐟📄😜", "Poisson d'avril", "POISSON\nD'AVRIL", "C'est le poisson d'avril !"),
    ("🎸🎤☀️", "Fête de la musique", "FÊTE DE LA\nMUSIQUE", "C'est la fête de la musique !"),
    ("🇫🇷🎆🎖️", "Le 14 juillet", "LE 14\nJUILLET", "C'est le quatorze juillet !"),
    ("🥚🐰🍫", "Pâques", "PÂQUES", "C'est Pâques !"),
    ("👑🥧🫘", "Galette des rois", "GALETTE\nDES ROIS", "C'est la galette des rois !"),
    ("🌼🔔", "Le 1er mai", "LE 1ER MAI", "C'est le premier mai, avec le muguet !"),
    ("👩💐🎁", "Fête des mères", "FÊTE DES\nMÈRES", "C'est la fête des mères !"),
    ("🎭🎊🤡", "Mardi gras", "MARDI\nGRAS", "C'est Mardi gras !"),
])

qcm("belgique_qcm", "BELGIQUE", "🇧🇪", ["🇧🇪", "🍫", "🍟", "🧇", "🏰"], "10 QUESTIONS\nSUR LA BELGIQUE !",
    "Dix questions sur la Belgique. Allez, une fois, c'est parti !", [
    ("⚛️", "Quel monument de Bruxelles a la forme d'un atome géant ?", ["L'Atomium", "La tour Eiffel", "Le Colisée", "Big Ben"], 0, "Atomium", "C'est l'Atomium !", ""),
    ("🧒", "Comment s'appelle la petite statue d'un garçon qui fait pipi, à Bruxelles ?", ["Manneken-Pis", "Petit Prince", "Pinocchio", "Peter Pan"], 0, "Manneken-Pis", "C'est Manneken-Pis !", ""),
    ("🍫", "Quel bonbon au chocolat fourré a été inventé en Belgique ?", ["La praline", "La guimauve", "Le caramel", "La réglisse"], 0, "Praline", "C'est la praline !", ""),
    ("🔍", "Quel célèbre reporter de bande dessinée, avec son chien Milou, est belge ?", ["Tintin", "Astérix", "Spirou", "Lucky Luke"], 0, "Tintin", "C'est Tintin, le jeune reporter belge !", ""),
    ("🔵", "Quels petits personnages bleus de bande dessinée ont été créés en Belgique ?", ["Les Schtroumpfs", "Les Minions", "Les Lapins crétins", "Les Barbapapa"], 0, "Schtroumpfs", "Ce sont les Schtroumpfs !", ""),
    ("⚔️", "Quelle célèbre bataille perdue par Napoléon a eu lieu en Belgique ?", ["Waterloo", "Austerlitz", "Verdun", "Marignan"], 0, "Waterloo", "C'est Waterloo !", ""),
    ("🛶", "Quelle ville belge aux canaux est surnommée la Venise du Nord ?", ["Bruges", "Liège", "Namur", "Charleroi"], 0, "Bruges", "C'est Bruges !", ""),
    ("🦪", "Quel plat belge associe des moules et des frites ?", ["Les moules-frites", "Le waterzooi", "La carbonade", "Le stoemp"], 0, "Moules-frites", "Ce sont les moules-frites !", ""),
    ("🏁", "Quel célèbre circuit de Formule 1 se trouve en Belgique ?", ["Spa-Francorchamps", "Monaco", "Le Mans", "Silverstone"], 0, "Spa", "C'est Spa-Francorchamps !", ""),
    ("👑", "Quel type de régime politique a la Belgique ?", ["Une monarchie avec un roi", "Une république avec un président", "Un empire", "Une dictature"], 0, "Monarchie", "Une monarchie, avec un roi !", ""),
])
