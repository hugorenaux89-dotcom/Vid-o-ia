import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chine_qcm", "CHINE", "🇨🇳", ["🇨🇳", "🐼", "🏮", "🥢", "🐉"], "10 QUESTIONS\nSUR LA CHINE !",
    "Dix questions sur la Chine. Ni hao, c'est parti !", [
    ("🏯", "Comment s'appelle l'immense palais des empereurs au cœur de Pékin ?", ["La Cité interdite", "Le Palais royal", "Le Kremlin", "L'Alhambra"], 0, "Cité interdite", "C'est la Cité interdite !", ""),
    ("🗿", "Quelle armée de statues a été retrouvée dans le tombeau d'un empereur chinois ?", ["L'armée de terre cuite", "L'armée de marbre", "L'armée d'or", "L'armée de bois"], 0, "Terre cuite", "L'armée de terre cuite !", ""),
    ("🐀", "Combien d'animaux compte le zodiaque chinois ?", ["Douze", "Sept", "Dix", "Vingt"], 0, "Douze", "Douze animaux !", ""),
    ("🥋", "Quel art martial chinois est célèbre dans les films d'action ?", ["Le kung-fu", "Le judo", "Le sumo", "La capoeira"], 0, "Kung-fu", "C'est le kung-fu !", ""),
    ("🐛", "Quel tissu précieux, fabriqué par une chenille, a été inventé en Chine ?", ["La soie", "Le coton", "La laine", "Le jean"], 0, "La soie", "La soie, grâce au ver à soie !", ""),
    ("🎆", "Quelle invention chinoise sert à faire des feux d'artifice ?", ["La poudre noire", "La dynamite", "Le pétrole", "Le charbon"], 0, "Poudre noire", "La poudre noire !", ""),
    ("🏺", "Quelle céramique blanche et fine a fait la réputation de la Chine ?", ["La porcelaine", "La faïence", "Le béton", "Le verre"], 0, "Porcelaine", "La porcelaine !", ""),
    ("🏙️", "Quelle ville chinoise géante est célèbre pour ses gratte-ciel et son port ?", ["Shanghai", "Bangkok", "Séoul", "Tokyo"], 0, "Shanghai", "C'est Shanghai !", ""),
    ("🧮", "Quel ancien outil de calcul à boules coulissantes est très utilisé en Chine ?", ["Le boulier", "La calculatrice", "La règle", "Le compas"], 0, "Boulier", "C'est le boulier !", ""),
    ("🥟", "Avec quoi joue-t-on au mah-jong, jeu traditionnel chinois ?", ["Des tuiles", "Des cartes", "Des dés uniquement", "Des billes"], 0, "Tuiles", "Avec des tuiles !", ""),
])

vf("vaches_vf", "VRAI OU FAUX", "🐄", ["🐄", "🥛", "🌾", "🧀", "🔔"], "VRAI OU FAUX :\nLES VACHES !",
   "Vrai ou faux, spécial vaches. Meuh, c'est parti !", [
    ("🌾", "Une vache passe environ huit heures par jour à ruminer.", True, "Elle remâche l'herbe déjà avalée !", ""),
    ("🍫", "Les vaches marron donnent du lait au chocolat.", False, "Toutes les vaches donnent du lait blanc !", ""),
    ("👃", "Chaque vache a une empreinte de museau unique.", True, "Comme nos empreintes digitales !", ""),
    ("👥", "Les vaches ont souvent une meilleure amie dans le troupeau.", True, "Elles sont plus calmes avec leur copine !", ""),
    ("🌈", "Les vaches voient le rouge très vivement.", False, "Elles distinguent mal le rouge !", ""),
    ("🥛", "Une vache peut donner plus de vingt litres de lait par jour.", True, "Certaines en donnent même beaucoup plus !", ""),
    ("😴", "Les vaches dorment toujours debout.", False, "Elles somnolent debout mais dorment couchées !", ""),
    ("🍼", "Une vache doit avoir un veau pour produire du lait.", True, "Comme toutes les mamans mammifères !", ""),
    ("🔔", "Les cloches aident les éleveurs à retrouver leurs vaches en montagne.", True, "On les entend de loin dans les alpages !", ""),
    ("🐄", "Une vache boit très peu d'eau.", False, "Elle peut boire l'équivalent d'une baignoire par jour !", ""),
])

emo("metiers_emojis_3", "MÉTIERS", "👷", ["👷", "👩‍🍳", "👮", "👨‍🔧", "📷"], "10 MÉTIERS\nEN EMOJIS : NIVEAU 3 !",
    "Dix métiers cachés dans les émojis, niveau trois. Au travail !", "QUEL\nMÉTIER ?", [
    ("👮🚔🚨", "Policier", "POLICIER", "C'est le policier !"),
    ("👨‍🔧🚗🔧", "Mécanicien", "MÉCANICIEN", "C'est le mécanicien !"),
    ("🌷✂️🌳", "Jardinier", "JARDINIER", "C'est le jardinier !"),
    ("📸🧑‍🎨", "Photographe", "PHOTO-\nGRAPHE", "C'est le photographe !"),
    ("🪓🌲", "Bûcheron", "BÛCHERON", "C'est le bûcheron !"),
    ("⚡💡🔌", "Électricien", "ÉLECTRICIEN", "C'est l'électricien !"),
    ("🍽️🧑🚶", "Serveur", "SERVEUR", "C'est le serveur !"),
    ("🤡🎪🎈", "Clown", "CLOWN", "C'est le clown !"),
    ("👩‍🏫📚🏫", "Professeur", "PROFESSEUR", "C'est le professeur !"),
    ("👨‍🍳🍲🔪", "Cuisinier", "CUISINIER", "C'est le cuisinier !"),
])

qcm("canada_qcm", "CANADA", "🇨🇦", ["🇨🇦", "🍁", "🏒", "🦫", "🏔️"], "10 QUESTIONS\nSUR LE CANADA !",
    "Dix questions sur le Canada. C'est parti, mon chum !", [
    ("🏒", "Quel sport sur glace est le plus populaire au Canada ?", ["Le hockey sur glace", "Le curling", "Le patinage", "Le ski"], 0, "Hockey", "Le hockey sur glace !", ""),
    ("🍟", "Quel plat québécois mélange frites, fromage en grains et sauce brune ?", ["La poutine", "La tartiflette", "Le fish and chips", "La raclette"], 0, "Poutine", "C'est la poutine !", ""),
    ("🍁", "Quelle feuille rouge figure sur le drapeau du Canada ?", ["La feuille d'érable", "La feuille de chêne", "La feuille de vigne", "Le trèfle"], 0, "Érable", "La feuille d'érable !", ""),
    ("🐴", "Comment surnomme-t-on la police canadienne en tunique rouge et à cheval ?", ["La police montée", "La police verte", "La garde royale", "Les cow-boys"], 0, "Police montée", "La police montée !", ""),
    ("🦌", "Quel grand cerf aux bois plats vit dans les forêts canadiennes ?", ["L'orignal", "Le renne", "Le chevreuil", "Le daim"], 0, "Orignal", "C'est l'orignal !", ""),
    ("🗼", "Dans quelle ville canadienne se trouve la très haute tour CN ?", ["Toronto", "Vancouver", "Québec", "Montréal"], 0, "Toronto", "À Toronto !", ""),
    ("🏔️", "Quelle grande chaîne de montagnes traverse l'ouest du Canada ?", ["Les Rocheuses", "Les Alpes", "Les Pyrénées", "Les Andes"], 0, "Rocheuses", "Les Rocheuses !", ""),
    ("🧊", "Quel peuple du Grand Nord canadien construisait des igloos ?", ["Les Inuits", "Les Mayas", "Les Vikings", "Les Celtes"], 0, "Inuits", "Les Inuits !", ""),
    ("🗣️", "Quelle est la plus grande ville francophone du Canada ?", ["Montréal", "Toronto", "Ottawa", "Calgary"], 0, "Montréal", "C'est Montréal !", ""),
    ("🐻‍❄️", "Quelle ville canadienne est surnommée la capitale mondiale de l'ours polaire ?", ["Churchill", "Ottawa", "Vancouver", "Halifax"], 0, "Churchill", "C'est Churchill !", ""),
])
