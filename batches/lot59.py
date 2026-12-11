import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("ecologie_qcm", "ÉCOLOGIE", "♻️", ["♻️", "🌍", "🌱", "💧", "🐢"], "10 QUESTIONS\nSUR L'ÉCOLOGIE !",
    "Dix questions pour protéger la planète. C'est parti !", [
    ("🟡", "En France, dans quelle poubelle jette-t-on souvent les emballages et bouteilles en plastique ?", ["La poubelle jaune", "La poubelle noire", "La poubelle rouge", "La poubelle violette"], 0, "Jaune", "La poubelle jaune !", ""),
    ("🍾", "Que devient le verre quand on le recycle ?", ["Du nouveau verre", "Du papier", "Du plastique", "Du bois"], 0, "Nouveau verre", "Du nouveau verre, à l'infini !", ""),
    ("🍌", "Où peut-on mettre les épluchures de fruits et légumes pour faire de l'engrais ?", ["Dans le compost", "Dans l'évier", "Dans la poubelle jaune", "Dans les toilettes"], 0, "Compost", "Dans le compost !", ""),
    ("💡", "Que faut-il faire en quittant une pièce vide ?", ["Éteindre la lumière", "Allumer la télé", "Ouvrir le frigo", "Laisser le robinet couler"], 0, "Éteindre", "Éteindre la lumière !", ""),
    ("🚿", "Quel geste économise le plus d'eau ?", ["Prendre une douche rapide", "Prendre un grand bain", "Laisser couler le robinet", "Laver la voiture tous les jours"], 0, "Douche rapide", "Une douche rapide !", ""),
    ("🐢", "Quel animal marin avale souvent des sacs plastique en les prenant pour des méduses ?", ["La tortue de mer", "Le requin", "Le crabe", "L'hippocampe"], 0, "Tortue de mer", "La tortue de mer !", ""),
    ("☀️", "Quelle énergie est renouvelable ?", ["L'énergie du vent", "Le pétrole", "Le charbon", "Le gaz"], 0, "Le vent", "L'énergie du vent, avec les éoliennes !", ""),
    ("⏳", "Combien de temps met environ une bouteille en plastique à disparaître dans la nature ?", ["Des centaines d'années", "Une semaine", "Un mois", "Deux ans"], 0, "Des siècles", "Des centaines d'années !", ""),
    ("🛍️", "Que vaut-il mieux utiliser pour faire ses courses ?", ["Un sac réutilisable", "Un sac plastique jetable", "Une boîte en carton neuve", "Rien du tout"], 0, "Sac réutilisable", "Un sac réutilisable !", ""),
    ("🔄", "Comment appelle-t-on le fait de transformer un déchet en nouvel objet ?", ["Le recyclage", "Le gaspillage", "Le bricolage", "Le jardinage"], 0, "Recyclage", "C'est le recyclage !", ""),
])

vf("velo_vf", "VRAI OU FAUX", "🚲", ["🚲", "🚴", "🛞", "🔔", "🏁"], "VRAI OU FAUX :\nLE VÉLO !",
   "Vrai ou faux, spécial vélo. En selle !", [
    ("🪵", "Le tout premier vélo n'avait pas de pédales.", True, "On avançait en poussant avec les pieds, c'était la draisienne !", ""),
    ("🔔", "En France, un vélo doit avoir une sonnette.", True, "C'est obligatoire, comme les freins et les lumières !", ""),
    ("🇳🇱", "Aux Pays-Bas, il y a plus de vélos que d'habitants.", True, "Plus d'un vélo par personne !", ""),
    ("🛞", "Les roues de vélo étaient toujours remplies d'air.", False, "Les premières roues étaient en bois ou en fer !", ""),
    ("🎪", "Le monocycle est un vélo à une seule roue.", True, "Il faut un sacré équilibre !", ""),
    ("💨", "Un cycliste peut dépasser cent kilomètres-heure en descente.", True, "Les pros y arrivent dans les grandes descentes de montagne !", ""),
    ("⛽", "Un vélo électrique roule sans que l'on pédale du tout.", False, "En France, le moteur aide seulement quand on pédale !", ""),
    ("🧒", "Les petites roues servent à aider les enfants à garder l'équilibre.", True, "Ce sont les roulettes d'apprentissage !", ""),
    ("🌍", "Le vélo pollue autant qu'une voiture.", False, "Il ne rejette aucun gaz en roulant !", ""),
    ("🚲", "La bicyclette a été inventée avant la voiture.", True, "Elle a quelques dizaines d'années d'avance !", ""),
])

emo("expressions_emojis_4", "EXPRESSIONS", "💭", ["💭", "🤔", "😂", "🗣️", "🇫🇷"], "EXPRESSIONS\nEN EMOJIS : NIVEAU 4 !",
    "Expressions en émojis, niveau quatre. Tu es prêt ?", "QUELLE EST\nCETTE EXPRESSION ?", [
    ("🧠☁️☁️", "Tête nuages", "AVOIR LA TÊTE\nDANS LES NUAGES", "Avoir la tête dans les nuages !"),
    ("😵🍎🍎", "Tomber pommes", "TOMBER DANS\nLES POMMES", "Tomber dans les pommes !"),
    ("✋💚🌱", "Main verte", "AVOIR LA\nMAIN VERTE", "Avoir la main verte !"),
    ("😬💛", "Rire jaune", "RIRE JAUNE", "Rire jaune !"),
    ("✂️💇4️⃣", "Cheveux en quatre", "COUPER LES CHEVEUX\nEN QUATRE", "Couper les cheveux en quatre !"),
    ("😴☀️🛏️", "Grasse matinée", "FAIRE LA GRASSE\nMATINÉE", "Faire la grasse matinée !"),
    ("✋🥣🍞", "Main à la pâte", "METTRE LA MAIN\nÀ LA PÂTE", "Mettre la main à la pâte !"),
    ("🦶🍽️", "Pieds dans le plat", "METTRE LES PIEDS\nDANS LE PLAT", "Mettre les pieds dans le plat !"),
    ("🐔💧😨", "Poule mouillée", "UNE POULE\nMOUILLÉE", "Être une poule mouillée !"),
    ("🧠🎈", "Grosse tête", "AVOIR LA\nGROSSE TÊTE", "Avoir la grosse tête !"),
])

qcm("legumes_qcm", "LÉGUMES", "🥦", ["🥦", "🥕", "🍆", "🌽", "🥬"], "10 QUESTIONS\nSUR LES LÉGUMES !",
    "Dix questions sur les légumes. Mange tes légumes, c'est parti !", [
    ("🥬", "Quel légume vert rendait Popeye super fort ?", ["Les épinards", "Les petits pois", "Le céleri", "Le chou"], 0, "Épinards", "Les épinards !", ""),
    ("🥦", "Quel légume ressemble à un petit arbre vert ?", ["Le brocoli", "Le concombre", "Le céleri", "Le navet"], 0, "Brocoli", "Le brocoli !", ""),
    ("🍆", "De quelle couleur est la peau de l'aubergine ?", ["Violette", "Orange", "Jaune", "Bleue"], 0, "Violette", "Violette !", ""),
    ("🥣", "Quel long légume blanc et vert est la base de la soupe vichyssoise ?", ["Le poireau", "La courgette", "La carotte", "La betterave"], 0, "Poireau", "Le poireau !", ""),
    ("🎃", "Quel gros légume orange creuse-t-on pour Halloween ?", ["La citrouille", "Le melon", "Le potiron vert", "La pastèque"], 0, "Citrouille", "La citrouille !", ""),
    ("🌽", "Avec quel légume fait-on le pop-corn ?", ["Le maïs", "Le riz", "Les petits pois", "Les lentilles"], 0, "Maïs", "Avec le maïs !", ""),
    ("🔴", "Quel petit légume rose et piquant se croque souvent avec du beurre ?", ["Le radis", "Le navet", "Le céleri", "Le panais"], 0, "Radis", "Le radis !", ""),
    ("🌸", "Quel légume en forme de bouton de fleur se mange feuille par feuille ?", ["L'artichaut", "Le chou-fleur", "Le brocoli", "L'asperge"], 0, "Artichaut", "L'artichaut !", ""),
    ("🟢", "Quels légumes ronds et verts poussent dans une cosse ?", ["Les petits pois", "Les champignons", "Les asperges", "Les navets"], 0, "Petits pois", "Les petits pois !", ""),
    ("🥕", "Quelle partie de la carotte mange-t-on ?", ["La racine", "La fleur", "La feuille", "La graine"], 0, "Racine", "La racine !", ""),
])
