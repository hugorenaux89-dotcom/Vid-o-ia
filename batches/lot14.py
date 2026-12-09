import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("ocean_qcm", "QUIZ OCÉAN", "🌊", ["🌊", "🐠", "🐙", "🐳", "🦀"], "10 QUESTIONS\nSUR LES OCÉANS !",
    "Dix questions sur les océans. On plonge ?", [
    ("🌊", "Quelle part de la Terre est couverte d'eau, environ ?", ["Un quart", "La moitié", "Soixante-dix pour cent", "Quatre-vingt-dix pour cent"], 2, "70 %", "Soixante-dix pour cent !", "~71 %."),
    ("🧂", "Pourquoi l'eau de mer est-elle salée ?", ["Les poissons", "Les roches dissoutes", "Le soleil", "La pluie"], 1, "Roches", "À cause des minéraux des roches !", ""),
    ("🐳", "Comment respire une baleine ?", ["Avec des branchies", "Avec des poumons", "Par la peau", "Elle ne respire pas"], 1, "Poumons", "Avec des poumons !", ""),
    ("🕳️", "Quelle est la fosse la plus profonde du monde ?", ["Fosse des Mariannes", "Fosse de Porto Rico", "Fosse du Japon", "Fosse des Tonga"], 0, "Mariannes", "La fosse des Mariannes ! Onze kilomètres !", ""),
    ("🐠", "Quel poisson vit dans les anémones ?", ["Le poisson-chirurgien", "Le poisson-clown", "Le mérou", "Le poisson-ange"], 1, "Poisson-clown", "Le poisson-clown !", ""),
    ("🪸", "Quelle est la plus grande barrière de corail ?", ["En Australie", "Au Mexique", "En Égypte", "Aux Maldives"], 0, "Australie", "En Australie !", "Grande Barrière."),
    ("🐙", "De quelle couleur est le sang de la pieuvre ?", ["Rouge", "Bleu", "Vert", "Transparent"], 1, "Bleu", "Bleu ! À cause du cuivre !", "Hémocyanine."),
    ("🦈", "Quel est le plus grand poisson du monde ?", ["Le grand requin blanc", "Le requin-baleine", "L'espadon", "Le thon rouge"], 1, "Requin-baleine", "Le requin-baleine !", ""),
    ("🌕", "Qu'est-ce qui provoque les marées ?", ["Le vent", "La Lune", "Les volcans", "Les baleines"], 1, "La Lune", "La Lune ! Et un peu le Soleil !", ""),
    ("🧭", "Quelle part des océans a été explorée en détail ?", ["Moins de dix pour cent", "La moitié", "Les trois quarts", "Presque tout"], 0, "Moins de 10 %", "Moins de dix pour cent !", ""),
])

vf("sport_vf", "VRAI OU FAUX", "🏟️", ["🏟️", "⚽", "🏀", "🎾", "🏅"], "VRAI OU FAUX :\nSPÉCIAL SPORT !",
   "Vrai ou faux, spécial sport. Échauffe-toi !", [
    ("⚽", "Un match de foot dure quatre-vingt-dix minutes, hors arrêts de jeu.", True, "Deux fois quarante-cinq !", ""),
    ("🏀", "Le basket a été inventé aux États-Unis.", True, "En mille huit cent quatre-vingt-onze !", "James Naismith."),
    ("🎾", "Au tennis, après quinze et trente, on compte quarante-cinq.", False, "On compte quarante !", ""),
    ("🏅", "Les médailles d'or olympiques sont en or massif.", False, "Surtout de l'argent, plaqué or !", ""),
    ("🏉", "Au rugby, on peut faire une passe vers l'avant.", False, "Seulement vers l'arrière !", ""),
    ("🥅", "Le gardien de but peut toucher le ballon avec les mains dans sa surface.", True, "Dans sa surface !", ""),
    ("🏊", "Michael Phelps a gagné plus de vingt médailles d'or olympiques.", True, "Vingt-trois !", ""),
    ("🚴", "Le Tour de France existe depuis plus de cent ans.", True, "Depuis mille neuf cent trois !", ""),
    ("🏐", "Au volley, une équipe a six joueurs sur le terrain.", True, "Six !", ""),
    ("⛳", "Des astronautes ont joué au golf sur la Lune.", True, "Alan Shepard, en soixante et onze !", "Apollo 14."),
])

emo("emotions_emojis", "DEVINE LE MOT", "🔤", ["🔤", "🤔", "💡", "🧩", "❓"], "10 MOTS EN EMOJIS :\nTU LES TROUVES ?",
    "Dix mots cachés en émojis. Tu les trouves ?", "QUEL EST\nCE MOT ?", [
    ("☀️🌻", "Tournesol", "TOURNESOL", "Tournesol !"),
    ("🌈⛈️", "Arc-en-ciel", "ARC-EN-CIEL", "Arc-en-ciel !"),
    ("🎂🎉", "Anniversaire", "ANNIVERSAIRE", "Anniversaire !"),
    ("⭐🐟", "Étoile de mer", "ÉTOILE DE MER", "Étoile de mer !"),
    ("🍿🎬", "Cinéma", "CINÉMA", "Cinéma !"),
    ("🐝🏠", "Ruche", "RUCHE", "Une ruche !"),
    ("🌙🍯", "Lune de miel", "LUNE DE MIEL", "Lune de miel !"),
    ("🦶⚽", "Football", "FOOTBALL", "Football !"),
    ("🐉🪰", "Libellule", "LIBELLULE", "Libellule ! La mouche dragon !"),
    ("🧈🪰", "Papillon", "PAPILLON", "Papillon ! Butterfly, en anglais !"),
])

txt("anglais_traduction", "ANGLAIS", "🇬🇧", ["🇬🇧", "🇺🇸", "📚", "🗣️", "✍️"], "TRADUIS CES\n10 MOTS ANGLAIS !",
    "Traduis ces dix mots anglais. Easy ?", "EN FRANÇAIS ?", [
    ("Dog", "Dog ?", "🐶", "Chien", "CHIEN", "Chien !", None),
    ("Apple", "Apple ?", "🍎", "Pomme", "POMME", "Pomme !", None),
    ("House", "House ?", "🏠", "Maison", "MAISON", "Maison !", None),
    ("Butterfly", "Butterfly ?", "🦋", "Papillon", "PAPILLON", "Papillon !", None),
    ("Strawberry", "Strawberry ?", "🍓", "Fraise", "FRAISE", "Fraise !", None),
    ("Library", "Library ? Attention, piège !", "📚", "Bibliothèque", "BIBLIOTHÈQUE", "Bibliothèque ! Pas librairie !", None),
    ("Mushroom", "Mushroom ?", "🍄", "Champignon", "CHAMPIGNON", "Champignon !", None),
    ("Squirrel", "Squirrel ?", "🐿️", "Écureuil", "ÉCUREUIL", "Écureuil !", None),
    ("Eyebrow", "Eyebrow ?", "🤨", "Sourcil", "SOURCIL", "Sourcil !", None),
    ("Wheelbarrow", "Le dernier ! Et celui-là, en français ?", "🛒", "Brouette", "BROUETTE", "Brouette !", None),
], size=95)
