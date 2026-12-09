import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("histoire_monde_qcm", "HISTOIRE", "🌍", ["🌍", "📜", "⚔️", "🏛️", "👑"], "10 QUESTIONS\nD'HISTOIRE DU MONDE !",
    "Dix questions d'histoire du monde. Prêt ?", [
    ("⛵", "Qui a atteint l'Amérique en mille quatre cent quatre-vingt-douze ?", ["Magellan", "Christophe Colomb", "Vasco de Gama", "Marco Polo"], 1, "Colomb", "Christophe Colomb !", ""),
    ("🏛️", "Quelle civilisation a construit le Parthénon ?", ["Les Romains", "Les Grecs", "Les Égyptiens", "Les Perses"], 1, "Les Grecs", "Les Grecs !", ""),
    ("🧱", "En quelle année est tombé le mur de Berlin ?", ["Mille neuf cent soixante et un", "Mille neuf cent quatre-vingt-neuf", "Mille neuf cent quatre-vingt-onze", "Deux mille"], 1, "1989", "Mille neuf cent quatre-vingt-neuf !", ""),
    ("🚢", "En quelle année le Titanic a-t-il coulé ?", ["Mille neuf cent cinq", "Mille neuf cent douze", "Mille neuf cent vingt", "Mille neuf cent trente"], 1, "1912", "Mille neuf cent douze !", ""),
    ("👑", "Quel empereur romain est associé à « Veni, vidi, vici » ?", ["Néron", "Auguste", "Jules César", "Caligula"], 2, "Jules César", "Jules César !", ""),
    ("🗺️", "Qui a fait le premier tour du monde en bateau, achevé en mille cinq cent vingt-deux ?", ["L'expédition de Magellan", "Colomb", "Cook", "Cartier"], 0, "Magellan", "L'expédition de Magellan !", ""),
    ("🕊️", "En quelle année s'est terminée la Seconde Guerre mondiale ?", ["Mille neuf cent quarante-quatre", "Mille neuf cent quarante-cinq", "Mille neuf cent quarante-six", "Mille neuf cent cinquante"], 1, "1945", "Mille neuf cent quarante-cinq !", ""),
    ("🏯", "Comment s'appelaient les guerriers du Japon féodal ?", ["Les Vikings", "Les samouraïs", "Les spartiates", "Les janissaires"], 1, "Samouraïs", "Les samouraïs !", ""),
    ("📜", "Quel peuple a inventé l'écriture cunéiforme ?", ["Les Égyptiens", "Les Sumériens", "Les Chinois", "Les Mayas"], 1, "Sumériens", "Les Sumériens !", ""),
    ("🧭", "Quel peuple a inventé la boussole ?", ["Les Grecs", "Les Chinois", "Les Arabes", "Les Vikings"], 1, "Chinois", "Les Chinois !", ""),
])

vf("planetes_vf", "VRAI OU FAUX", "🪐", ["🪐", "🌍", "🔴", "🌕", "☀️"], "VRAI OU FAUX :\nLES PLANÈTES !",
   "Vrai ou faux, spécial planètes. Décollage !", [
    ("🪐", "Jupiter est la plus grosse planète du système solaire.", True, "La plus grosse !", ""),
    ("🔴", "Mars a deux lunes.", True, "Phobos et Deimos !", ""),
    ("🌍", "La Terre est la seule planète avec de l'eau.", False, "Il y a de la glace ailleurs !", ""),
    ("🌕", "La Lune est une planète.", False, "C'est un satellite !", ""),
    ("☀️", "Le Soleil représente plus de quatre-vingt-dix-neuf pour cent de la masse du système solaire.", True, "Quatre-vingt-dix-neuf virgule huit !", ""),
    ("🔵", "Neptune est la planète la plus éloignée du Soleil.", True, "Depuis que Pluton est déclassée !", ""),
    ("🌪️", "La grande tache rouge de Jupiter est une tempête.", True, "Plus grande que la Terre !", ""),
    ("🪐", "Seule Saturne a des anneaux.", False, "Jupiter, Uranus et Neptune aussi !", ""),
    ("⏳", "Une année sur Mercure dure quatre-vingt-huit jours.", True, "Quatre-vingt-huit jours !", ""),
    ("🧊", "Uranus tourne couchée sur le côté.", True, "Elle roule sur son orbite !", ""),
])

emo("expressions_emojis_3", "EXPRESSIONS", "🗯️", ["🗯️", "🤔", "😂", "🗣️", "🇫🇷"], "EXPRESSIONS\nEN EMOJIS : NIVEAU 3 !",
    "Expressions en émojis, niveau trois. Accroche-toi !", "QUELLE EST\nCETTE EXPRESSION ?", [
    ("👀🐟🍳", "Yeux merlan", "DES YEUX DE\nMERLAN FRIT", "Des yeux de merlan frit !"),
    ("🐮🗣️🇪🇸", "Vache espagnole", "PARLER COMME UNE\nVACHE ESPAGNOLE", "Parler français comme une vache espagnole !"),
    ("😴👂👂", "2 oreilles", "DORMIR SUR\nSES DEUX OREILLES", "Dormir sur ses deux oreilles !"),
    ("🍞🙏", "Pain béni", "C'EST DU\nPAIN BÉNI", "C'est du pain béni !"),
    ("🐓➡️🫏", "Coq à l'âne", "PASSER DU COQ\nÀ L'ÂNE", "Passer du coq à l'âne !"),
    ("💸🪟", "Argent fenêtre", "JETER L'ARGENT\nPAR LES FENÊTRES", "Jeter l'argent par les fenêtres !"),
    ("🧈💰🥛", "Beurre", "LE BEURRE ET\nL'ARGENT DU BEURRE", "Vouloir le beurre et l'argent du beurre !"),
    ("🧗🐴🐴", "Grands chevaux", "MONTER SUR\nSES GRANDS CHEVAUX", "Monter sur ses grands chevaux !"),
    ("🐒🎓", "Vieux singe", "ON N'APPREND PAS AUX\nVIEUX SINGES...", "On n'apprend pas aux vieux singes à faire la grimace !"),
    ("🐮👀🚂", "Vache train", "UNE VACHE\nQUI REGARDE\nUN TRAIN", "Regarder comme une vache regarde passer un train !"),
])
