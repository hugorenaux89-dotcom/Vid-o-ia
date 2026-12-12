import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("synonymes_qcm", "SYNONYMES", "📖", ["📖", "✏️", "🔤", "🧠", "💬"], "10 SYNONYMES\nÀ TROUVER !",
    "Dix mots, trouve celui qui veut dire la même chose. Prêt ?", [
    ("😊", "Quel mot veut dire la même chose que « joyeux » ?", ["Gai", "Triste", "Fatigué", "Fâché"], 0, "Gai", "Gai !", ""),
    ("🏃", "Quel mot veut dire la même chose que « rapide » ?", ["Véloce", "Lent", "Lourd", "Calme"], 0, "Véloce", "Véloce !", ""),
    ("🏠", "Quel mot veut dire la même chose que « demeure » ?", ["Habitation", "Voyage", "Jardin", "Chemin"], 0, "Habitation", "Habitation !", ""),
    ("😨", "Quel mot veut dire la même chose que « peur » ?", ["Frayeur", "Courage", "Joie", "Colère"], 0, "Frayeur", "Frayeur !", ""),
    ("🔎", "Quel mot veut dire la même chose que « dénicher » ?", ["Trouver", "Perdre", "Cacher", "Oublier"], 0, "Trouver", "Trouver !", ""),
    ("🗣️", "Quel mot veut dire la même chose que « bavard » ?", ["Loquace", "Muet", "Timide", "Discret"], 0, "Loquace", "Loquace !", ""),
    ("🐘", "Quel mot veut dire la même chose que « énorme » ?", ["Colossal", "Minuscule", "Fin", "Léger"], 0, "Colossal", "Colossal !", ""),
    ("😴", "Quel mot veut dire la même chose que « s'assoupir » ?", ["S'endormir", "Se réveiller", "Courir", "Crier"], 0, "S'endormir", "S'endormir !", ""),
    ("💎", "Quel mot veut dire la même chose que « précieux » ?", ["Inestimable", "Banal", "Cassé", "Gratuit"], 0, "Inestimable", "Inestimable !", ""),
    ("🧩", "Quel mot veut dire la même chose que « ardu » ?", ["Difficile", "Facile", "Drôle", "Court"], 0, "Difficile", "Difficile !", ""),
])

vf("politesse_vf", "VRAI OU FAUX", "🎩", ["🎩", "🤝", "🍽️", "🙏", "💐"], "VRAI OU FAUX :\nLA POLITESSE !",
   "Vrai ou faux, spécial bonnes manières. S'il te plaît, joue avec nous !", [
    ("👋", "Au Japon, on se salue souvent en s'inclinant.", True, "La révérence remplace souvent la poignée de main !", ""),
    ("🍞", "En France, on pose souvent son pain directement sur la nappe.", True, "C'est une habitude bien française !", ""),
    ("🍜", "Dans certains pays d'Asie, aspirer bruyamment ses nouilles n'est pas impoli.", True, "Ça montre parfois qu'on apprécie le plat !", ""),
    ("😘", "La bise se fait partout en France avec le même nombre de bisous.", False, "Selon les régions, c'est une, deux, trois ou quatre !", ""),
    ("🎁", "Dans certains pays, on n'ouvre pas un cadeau devant celui qui l'offre.", True, "C'est le cas dans plusieurs pays d'Asie !", ""),
    ("🍽️", "En France, le couteau se tient de la main gauche.", False, "Le couteau se tient en général de la main droite !", ""),
    ("💐", "En France, on évite d'offrir des chrysanthèmes à un dîner.", True, "Ce sont les fleurs des cimetières !", ""),
    ("🙌", "En Chine, on tend souvent un cadeau avec les deux mains.", True, "C'est une marque de respect !", ""),
    ("📱", "Regarder son téléphone à table est considéré comme très poli.", False, "C'est plutôt mal vu !", ""),
    ("👍", "Le pouce levé a le même sens dans tous les pays.", False, "Dans certains pays, c'est un geste vulgaire !", ""),
])

emo("ustensiles_emojis", "CUISINE", "🍳", ["🍳", "🥄", "🔪", "🧂", "👩‍🍳"], "10 OBJETS DE\nCUISINE EN EMOJIS !",
    "Dix objets de cuisine cachés dans les émojis. À vos tabliers !", "QUEL\nOBJET ?", [
    ("🍳🔥", "Poêle", "LA\nPOÊLE", "C'est la poêle !"),
    ("🥕🔪🪵", "Planche", "LA PLANCHE\nÀ DÉCOUPER", "C'est la planche à découper !"),
    ("🍝💧🕳️", "Passoire", "LA\nPASSOIRE", "C'est la passoire !"),
    ("🥚🌀", "Fouet", "LE\nFOUET", "C'est le fouet !"),
    ("🥐📏🪵", "Rouleau", "LE ROULEAU\nÀ PÂTISSERIE", "C'est le rouleau à pâtisserie !"),
    ("🧀🔪🕳️", "Râpe", "LA\nRÂPE", "C'est la râpe !"),
    ("🥗🥣", "Saladier", "LE\nSALADIER", "C'est le saladier !"),
    ("⏰🥚", "Minuteur", "LE\nMINUTEUR", "C'est le minuteur !"),
    ("🍷🌀", "Tire-bouchon", "LE TIRE-\nBOUCHON", "C'est le tire-bouchon !"),
    ("🥫🔓", "Ouvre-boîte", "L'OUVRE-\nBOÎTE", "C'est l'ouvre-boîte !"),
])

qcm("contraires_qcm", "CONTRAIRES", "↔️", ["↔️", "🔤", "📚", "✏️", "🧠"], "10 CONTRAIRES\nÀ TROUVER !",
    "Dix mots, trouve leur contraire. Attention aux pièges !", [
    ("🌱", "Quel est le contraire de « fertile » ?", ["Stérile", "Fécond", "Riche", "Vert"], 0, "Stérile", "Stérile !", ""),
    ("🤝", "Quel est le contraire de « allié » ?", ["Ennemi", "Ami", "Voisin", "Cousin"], 0, "Ennemi", "Ennemi !", ""),
    ("🔊", "Quel est le contraire de « bruyant » ?", ["Silencieux", "Sonore", "Fort", "Joyeux"], 0, "Silencieux", "Silencieux !", ""),
    ("🎁", "Quel est le contraire de « généreux » ?", ["Avare", "Gentil", "Riche", "Poli"], 0, "Avare", "C'est avare, le contraire de généreux !", ""),
    ("🌫️", "Quel est le contraire de « flou » ?", ["Net", "Trouble", "Sombre", "Vague"], 0, "Net", "Net !", ""),
    ("🏔️", "Quel est le contraire de « ascension » ?", ["Descente", "Montée", "Sommet", "Escalade"], 0, "Descente", "Descente !", ""),
    ("🧊", "Quel est le contraire de « geler » ?", ["Dégeler", "Refroidir", "Glacer", "Figer"], 0, "Dégeler", "Dégeler !", ""),
    ("🐢", "Quel est le contraire de « paresseux » ?", ["Travailleur", "Fainéant", "Endormi", "Lent"], 0, "Travailleur", "Travailleur !", ""),
    ("🧩", "Quel est le contraire de « simple » ?", ["Compliqué", "Facile", "Clair", "Évident"], 0, "Compliqué", "Compliqué !", ""),
    ("🌅", "Quel est le contraire de « aube » ?", ["Crépuscule", "Matin", "Aurore", "Lever"], 0, "Crépuscule", "Crépuscule !", ""),
])
