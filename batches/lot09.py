import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("drapeaux_jumeaux", "DRAPEAUX PIÈGES", "🎭", ["🎭", "🇮🇩", "🇲🇨", "🇹🇩", "🇷🇴"], "DRAPEAUX JUMEAUX :\n90 % SE TROMPENT !",
    "Ces drapeaux se ressemblent. Quatre-vingt-dix pour cent se trompent !", "QUEL EST\nCE PAYS ?", [
    ("🇮🇹", "Italie", "ITALIE", "L'Italie ! Pas l'Irlande !"),
    ("🇮🇪", "Irlande", "IRLANDE", "L'Irlande !"),
    ("🇳🇱", "Pays-Bas", "PAYS-BAS", "Les Pays-Bas ! Pas le Luxembourg !"),
    ("🇱🇺", "Luxembourg", "LUXEMBOURG", "Le Luxembourg !"),
    ("🇲🇨", "Monaco", "MONACO", "Monaco ! Pas l'Indonésie !"),
    ("🇮🇩", "Indonésie", "INDONÉSIE", "L'Indonésie !"),
    ("🇷🇴", "Roumanie", "ROUMANIE", "La Roumanie ! Pas le Tchad !"),
    ("🇹🇩", "Tchad", "TCHAD", "Le Tchad !"),
    ("🇳🇿", "Nouvelle-Zélande", "NOUVELLE-\nZÉLANDE", "La Nouvelle-Zélande ! Pas l'Australie !"),
    ("🇸🇳", "Sénégal", "SÉNÉGAL", "Le Sénégal ! Pas le Mali !"),
])

emo("sports_emojis", "SPORTS EN EMOJIS", "🏅", ["🏅", "⚽", "🏀", "🎾", "🏆"], "10 SPORTS\nEN EMOJIS !",
    "Dix sports en émojis. Tu les trouves ?", "QUEL EST\nCE SPORT ?", [
    ("🏐🏖️", "Beach-volley", "BEACH-VOLLEY", "Le beach-volley !"),
    ("🐴🏆", "Équitation", "ÉQUITATION", "L'équitation !"),
    ("🏒🧊", "Hockey glace", "HOCKEY\nSUR GLACE", "Le hockey sur glace !"),
    ("🏹🎯", "Tir à l'arc", "TIR À L'ARC", "Le tir à l'arc !"),
    ("🏄🌊", "Surf", "SURF", "Le surf !"),
    ("🥊🦵", "Boxe thaïe", "BOXE THAÏE", "La boxe thaïe !"),
    ("⛳🏌️", "Golf", "GOLF", "Le golf !"),
    ("🤺⚔️", "Escrime", "ESCRIME", "L'escrime !"),
    ("🛶🌊💨", "Kayak", "CANOË-KAYAK", "Le canoë-kayak !"),
    ("🎿🔫🎯", "Biathlon", "BIATHLON", "Le biathlon !"),
])

qcm("cinema_qcm", "QUIZ CINÉMA", "🎬", ["🎬", "🍿", "🎥", "🏆", "⭐"], "10 QUESTIONS CINÉMA :\nT'ES CINÉPHILE ?",
    "Dix questions de cinéma. T'es cinéphile ?", [
    ("🏆", "Comment s'appelle la statuette des Oscars ?", ["Oscar", "César", "Ours", "Palme"], 0, "Oscar", "Oscar, tout simplement !", ""),
    ("🇫🇷", "Comment s'appellent les récompenses du cinéma français ?", ["Les Oscars", "Les César", "Les Molières", "Les Victoires"], 1, "Les César", "Les César !", ""),
    ("🌴", "Quel festival remet la Palme d'or ?", ["Venise", "Berlin", "Cannes", "Deauville"], 2, "Cannes", "Le festival de Cannes !", ""),
    ("🎞️", "Combien d'images par seconde au cinéma classique ?", ["Douze", "Vingt-quatre", "Soixante", "Cent"], 1, "24", "Vingt-quatre !", ""),
    ("🦖", "Qui a réalisé Jurassic Park ?", ["James Cameron", "Steven Spielberg", "George Lucas", "Ridley Scott"], 1, "Spielberg", "Steven Spielberg !", ""),
    ("🚢", "Qui a réalisé Titanic ?", ["James Cameron", "Steven Spielberg", "Christopher Nolan", "Martin Scorsese"], 0, "Cameron", "James Cameron !", ""),
    ("🎥", "En quelle année a eu lieu la première projection publique payante des frères Lumière ?", ["1855", "1895", "1915", "1925"], 1, "1895", "En mille huit cent quatre-vingt-quinze !", "28 décembre 1895."),
    ("🐭", "Quel personnage est la mascotte de Disney ?", ["Donald", "Mickey", "Pluto", "Dingo"], 1, "Mickey", "Mickey !", ""),
    ("🎬", "Quel film français a fait plus de vingt millions d'entrées en France ?", ["Les Visiteurs", "Intouchables", "Bienvenue chez les Ch'tis", "Astérix"], 2, "Les Ch'tis", "Bienvenue chez les Ch'tis !", "~20,5 millions d'entrées."),
    ("📽️", "Quel est le premier long métrage d'animation de Disney ?", ["Pinocchio", "Blanche-Neige", "Bambi", "Cendrillon"], 1, "Blanche-Neige", "Blanche-Neige ! En mille neuf cent trente-sept !", "1937."),
])

vf("corps_humain_vf_2", "VRAI OU FAUX", "🧍", ["🧍", "🫀", "🧠", "🦴", "👅"], "VRAI OU FAUX :\nTON CORPS TE CACHE DES TRUCS !",
   "Vrai ou faux. Ton corps te cache des trucs !", [
    ("👅", "La langue est le muscle le plus fort du corps.", False, "C'est un mythe !", "Le masséter est souvent cité."),
    ("😴", "On grandit en dormant.", True, "L'hormone de croissance agit la nuit !", ""),
    ("🫁", "On respire environ vingt mille fois par jour.", True, "Environ vingt mille !", "12-20/min."),
    ("🧊", "On perd la majorité de sa chaleur par la tête.", False, "Pas plus qu'ailleurs !", "Proportionnel à la surface."),
    ("👃", "Le nez peut reconnaître des milliers d'odeurs.", True, "Et même bien plus !", ""),
    ("💇", "Les cheveux continuent de pousser après la mort.", False, "C'est la peau qui se rétracte !", ""),
    ("🦴", "Les os sont plus solides que le béton, à poids égal.", True, "Bien plus solides !", ""),
    ("👁️", "Les yeux gardent la même taille depuis la naissance.", False, "Ils grandissent un peu !", "~16-17 mm → ~24 mm."),
    ("🩸", "Le sang fait le tour du corps en une minute environ.", True, "Environ une minute !", ""),
    ("🧠", "Le cerveau consomme environ vingt pour cent de notre énergie.", True, "Vingt pour cent !", ""),
])
