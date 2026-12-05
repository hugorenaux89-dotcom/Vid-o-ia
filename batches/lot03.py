import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

txt("suites_logiques", "LOGIQUE", "🔢", ["🔢", "🧠", "❓", "➡️", "💡"], "10 SUITES LOGIQUES :\nQUI EST LE PLUS MALIN ?",
    "Dix suites logiques. Trouve le nombre suivant !", "QUEL EST\nLE SUIVANT ?", [
    ("2, 4, 6, 8, ?", "Deux, quatre, six, huit...", "✅", "10", "10", "Dix !", "2, 4, 6, 8, 10"),
    ("5, 10, 15, 20, ?", "Cinq, dix, quinze, vingt...", "✅", "25", "25", "Vingt-cinq !", "5, 10, 15, 20, 25"),
    ("1, 2, 4, 8, ?", "Un, deux, quatre, huit...", "✅", "16", "16", "Seize ! On double !", "1, 2, 4, 8, 16"),
    ("100, 90, 80, 70, ?", "Cent, quatre-vingt-dix, quatre-vingts, soixante-dix...", "✅", "60", "60", "Soixante !", "100, 90, 80, 70, 60"),
    ("1, 4, 9, 16, ?", "Un, quatre, neuf, seize...", "✅", "25", "25", "Vingt-cinq ! Les carrés !", "1, 4, 9, 16, 25"),
    ("3, 6, 12, 24, ?", "Trois, six, douze, vingt-quatre...", "✅", "48", "48", "Quarante-huit !", "3, 6, 12, 24, 48"),
    ("1, 1, 2, 3, 5, 8, ?", "Un, un, deux, trois, cinq, huit...", "🌀", "13", "13", "Treize ! La suite de Fibonacci !", "1, 1, 2, 3, 5, 8, 13"),
    ("2, 3, 5, 7, 11, ?", "Deux, trois, cinq, sept, onze...", "🔥", "13", "13", "Treize ! Les nombres premiers !", "2, 3, 5, 7, 11, 13"),
    ("1, 3, 6, 10, 15, ?", "Un, trois, six, dix, quinze...", "🔥", "21", "21", "Vingt et un !", "+2, +3, +4, +5, +6"),
    ("1, 11, 21, 1211, ?", "Le dernier ! Un, onze, vingt et un, mille deux cent onze...", "🤯", "111221", "111221", "Un un un deux deux un ! On lit le nombre d'avant !", "« un 1, un 1 », « deux 1 »…"),
], size=90)

qcm("inventions_qcm", "INVENTIONS", "💡", ["💡", "⚙️", "🔭", "📞", "🚂"], "10 INVENTIONS :\nQUI A INVENTÉ QUOI ?",
    "Qui a inventé quoi ? Dix questions !", [
    ("💡", "Qui a fait breveter l'ampoule à incandescence en 1879 ?", ["Thomas Edison", "Nikola Tesla", "Albert Einstein", "Isaac Newton"], 0, "Edison", "Thomas Edison !", "Brevet Edison 1879-1880."),
    ("🎥", "Quels frères français ont inventé le cinématographe ?", ["Les frères Wright", "Les frères Lumière", "Les frères Grimm", "Les frères Montgolfier"], 1, "Lumière", "Les frères Lumière !", "1895."),
    ("🎈", "Qui a fait voler la première montgolfière ?", ["Les frères Montgolfier", "Les frères Wright", "Léonard de Vinci", "Clément Ader"], 0, "Montgolfier", "Les frères Montgolfier !", "1783."),
    ("📞", "Qui est associé à l'invention du téléphone ?", ["Edison", "Graham Bell", "Marconi", "Morse"], 1, "Graham Bell", "Graham Bell !", "Brevet 1876."),
    ("🦠", "Qui a créé le vaccin contre la rage ?", ["Marie Curie", "Louis Pasteur", "Alexander Fleming", "Robert Koch"], 1, "Pasteur", "Louis Pasteur !", "1885."),
    ("📖", "Qui a inventé l'écriture pour les aveugles ?", ["Louis Braille", "Victor Hugo", "Blaise Pascal", "Jules Verne"], 0, "Braille", "Louis Braille !", "Vers 1825-1829."),
    ("🧮", "Qui a inventé l'une des premières machines à calculer ?", ["Descartes", "Pascal", "Voltaire", "Lavoisier"], 1, "Pascal", "Blaise Pascal ! La Pascaline !", "Pascaline, 1642."),
    ("🌐", "Qui a inventé le World Wide Web ?", ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Mark Zuckerberg"], 2, "Berners-Lee", "Tim Berners-Lee !", "1989-1991, CERN."),
    ("💊", "Qui a découvert la pénicilline ?", ["Pasteur", "Fleming", "Koch", "Jenner"], 1, "Fleming", "Alexander Fleming !", "1928."),
    ("📷", "Qui a réalisé la plus ancienne photographie connue ?", ["Daguerre", "Niépce", "Nadar", "Lumière"], 1, "Niépce", "Nicéphore Niépce !", "Vers 1826-1827."),
])

vf("records_vf", "RECORDS", "🏆", ["🏆", "📏", "🌍", "🥇", "🚀"], "VRAI OU FAUX :\nRECORDS DU MONDE !",
   "Vrai ou faux, spécial records du monde. Prêt ?", [
    ("🐆", "Le guépard est l'animal terrestre le plus rapide.", True, "Plus de cent kilomètres-heure !", "Guépard ~100-110 km/h."),
    ("🌊", "Le Nil et l'Amazone se disputent le titre de plus long fleuve.", True, "Les deux se disputent le titre !", "Mesures débattues."),
    ("🐋", "La baleine bleue est le plus gros animal ayant existé.", True, "Plus gros que les dinosaures !", "Jusqu'à ~30 m, ~150-200 t."),
    ("🏔️", "Le mont Blanc est la plus haute montagne d'Europe.", False, "C'est l'Elbrouz, en Russie !", "Elbrouz 5 642 m (si on inclut le Caucase)."),
    ("🌵", "Le Sahara est le plus grand désert du monde.", False, "C'est l'Antarctique !", "Désert froid de l'Antarctique plus grand."),
    ("🐦", "Le colibri peut voler en arrière.", True, "Le seul oiseau à le faire vraiment !", "Vol stationnaire et arrière."),
    ("🌳", "Les plus grands arbres du monde dépassent cent mètres.", True, "Le séquoia Hyperion, cent seize mètres !", "Hyperion ~116 m."),
    ("🏃", "Usain Bolt a couru le cent mètres en moins de neuf secondes.", False, "Neuf secondes cinquante-huit !", "9,58 s en 2009."),
    ("🧍", "L'homme le plus grand de l'histoire mesurait plus de deux mètres soixante-dix.", True, "Robert Wadlow, deux mètres soixante-douze !", "Robert Wadlow, 2,72 m."),
    ("🌡️", "La température la plus froide mesurée sur Terre est sous moins quatre-vingt-dix degrés.", True, "Moins quatre-vingt-neuf en surface, moins quatre-vingt-dix-huit par satellite !", "−89,2 °C Vostok ; ~−98 °C satellites."),
])

qcm("corps_humain_qcm", "CORPS HUMAIN", "🧠", ["🧠", "🫀", "🦴", "🫁", "👁️"], "10 QUESTIONS\nSUR TON CORPS !",
    "Dix questions sur ton propre corps. Tu te connais ?", [
    ("🫀", "Quel organe pompe le sang ?", ["Les poumons", "Le cœur", "Le foie", "Les reins"], 1, "Le cœur", "Le cœur !", ""),
    ("🫁", "Combien avons-nous de poumons ?", ["Un", "Deux", "Trois", "Quatre"], 1, "Deux", "Deux !", ""),
    ("🦴", "Combien d'os a un adulte ?", ["Cent six", "Deux cent six", "Trois cent six", "Quatre cents"], 1, "206", "Deux cent six !", ""),
    ("🧴", "Quel est le plus grand organe du corps ?", ["Le foie", "Le cerveau", "La peau", "L'intestin"], 2, "La peau", "La peau !", ""),
    ("🩸", "Combien de litres de sang a un adulte ?", ["Deux", "Cinq", "Dix", "Quinze"], 1, "Environ 5 L", "Environ cinq litres !", "~5 L."),
    ("👂", "Où se trouve le plus petit os du corps ?", ["Dans le nez", "Dans l'oreille", "Dans le pied", "Dans la main"], 1, "L'oreille", "Dans l'oreille ! L'étrier !", "Étrier."),
    ("🦷", "Combien de dents a un adulte, avec les dents de sagesse ?", ["Vingt-huit", "Trente", "Trente-deux", "Trente-six"], 2, "32", "Trente-deux !", ""),
    ("🧠", "Quel est le poids moyen d'un cerveau adulte ?", ["Cinq cents grammes", "Un kilo quatre", "Trois kilos", "Cinq kilos"], 1, "1,4 kg", "Environ un kilo quatre !", "~1,3-1,4 kg."),
    ("👁️", "Combien de fois cligne-t-on des yeux par minute, environ ?", ["Deux", "Quinze", "Cinquante", "Cent"], 1, "Une quinzaine", "Une quinzaine de fois !", "~15-20/min."),
    ("🧬", "Combien de chromosomes a un humain ?", ["Vingt-trois", "Trente-deux", "Quarante-six", "Soixante-quatre"], 2, "46", "Quarante-six ! Vingt-trois paires !", "23 paires."),
])

txt("devinettes_animaux", "DEVINETTES", "🐾", ["🐾", "🦊", "🦉", "🐸", "🦋"], "QUEL EST\nCET ANIMAL ?",
    "Dix animaux à deviner. Écoute bien les indices !", "QUEL ANIMAL\nSUIS-JE ?", [
    ("Je porte ma maison sur mon dos et je laisse une trace brillante.", "Je porte ma maison sur mon dos et je laisse une trace brillante.", "🐌", "L'escargot", "L'ESCARGOT", "L'escargot !", None),
    ("Je change de couleur pour me cacher.", "Je change de couleur pour me cacher.", "🦎", "Caméléon", "LE CAMÉLÉON", "Le caméléon !", None),
    ("Je dors la tête en bas et je vole la nuit.", "Je dors la tête en bas et je vole la nuit.", "🦇", "Chauve-souris", "LA CHAUVE-\nSOURIS", "La chauve-souris !", None),
    ("J'ai une trompe, mais je ne suis pas un éléphant. Je butine.", "J'ai une trompe, mais je ne suis pas un éléphant. Je butine.", "🦋", "Le papillon", "LE PAPILLON", "Le papillon !", None),
    ("Je suis un oiseau, mais je ne vole pas, et je nage très bien.", "Je suis un oiseau, mais je ne vole pas, et je nage très bien.", "🐧", "Le manchot", "LE MANCHOT", "Le manchot !", None),
    ("Je suis né têtard, et je coasse.", "Je suis né têtard, et je coasse.", "🐸", "La grenouille", "LA GRENOUILLE", "La grenouille !", None),
    ("J'ai une poche sur le ventre et je saute.", "J'ai une poche sur le ventre et je saute.", "🦘", "Le kangourou", "LE KANGOUROU", "Le kangourou !", None),
    ("Je suis un mammifère qui pond des œufs, avec un bec de canard.", "Je suis un mammifère qui pond des œufs, avec un bec de canard.", "🦆🥚", "Ornithorynque", "L'ORNITHO-\nRYNQUE", "L'ornithorynque !", None),
    ("Je n'ai pas de cerveau, pas de cœur, et je suis fait d'eau à quatre-vingt-quinze pour cent.", "Je n'ai pas de cerveau, pas de cœur, et je suis fait presque que d'eau.", "🪼", "La méduse", "LA MÉDUSE", "La méduse !", None),
    ("Je peux survivre au vide spatial et je mesure moins d'un millimètre.", "Le dernier ! Je peux survivre dans l'espace, et je mesure moins d'un millimètre.", "🔬", "Le tardigrade", "LE TARDIGRADE", "Le tardigrade !", None),
], size=54)
