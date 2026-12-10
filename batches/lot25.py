import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("egypte_antique_qcm", "ÉGYPTE ANTIQUE", "🐫", ["🐫", "🔺", "🏺", "☀️", "🐍"], "10 QUESTIONS SUR\nL'ÉGYPTE ANTIQUE !",
    "Dix questions sur l'Égypte antique. Prêt pour l'aventure ?", [
    ("🔺", "Comment s'appelaient les rois d'Égypte ?", ["Les empereurs", "Les pharaons", "Les sultans", "Les tsars"], 1, "Pharaons", "Les pharaons !", ""),
    ("🌊", "Quel fleuve traverse l'Égypte ?", ["Le Tigre", "Le Nil", "L'Euphrate", "Le Congo"], 1, "Le Nil", "Le Nil !", ""),
    ("🧻", "Comment appelle-t-on un corps embaumé ?", ["Un fantôme", "Une momie", "Un sarcophage", "Un zombie"], 1, "Une momie", "Une momie !", ""),
    ("📜", "Comment s'appelle l'écriture égyptienne ?", ["Le cunéiforme", "Les hiéroglyphes", "L'alphabet grec", "Les runes"], 1, "Hiéroglyphes", "Les hiéroglyphes !", ""),
    ("🦁", "Quelle statue a un corps de lion et une tête humaine ?", ["Le Colosse", "Le Sphinx", "L'obélisque", "Anubis"], 1, "Le Sphinx", "Le Sphinx !", ""),
    ("👑", "Quel pharaon a été retrouvé avec un trésor intact en mille neuf cent vingt-deux ?", ["Ramsès Deux", "Toutânkhamon", "Khéops", "Akhenaton"], 1, "Toutânkhamon", "Toutânkhamon !", ""),
    ("🔑", "Quelle pierre a permis de déchiffrer les hiéroglyphes ?", ["La pierre de Rosette", "La pierre philosophale", "La pierre de lune", "Le menhir"], 0, "Rosette", "La pierre de Rosette ! Grâce à Champollion !", ""),
    ("🐈", "Quel animal était sacré en Égypte ?", ["Le chien", "Le chat", "Le cheval", "Le lapin"], 1, "Le chat", "Le chat !", ""),
    ("🔺", "Pour quel pharaon a été construite la grande pyramide ?", ["Toutânkhamon", "Khéops", "Ramsès", "Cléopâtre"], 1, "Khéops", "Pour le pharaon Khéops !", ""),
    ("🐺", "Quel dieu à tête de chacal guidait les morts ?", ["Râ", "Anubis", "Horus", "Osiris"], 1, "Anubis", "Anubis !", ""),
])

vf("sommeil_reves_vf", "VRAI OU FAUX", "😴", ["😴", "🌙", "💤", "🛏️", "💭"], "VRAI OU FAUX :\nSOMMEIL ET RÊVES !",
   "Vrai ou faux, sommeil et rêves. Ne t'endors pas !", [
    ("💤", "On passe environ un tiers de sa vie à dormir.", True, "Un tiers !", ""),
    ("🐬", "Les dauphins dorment avec la moitié du cerveau.", True, "Une moitié veille !", ""),
    ("😴", "On peut éternuer en dormant.", False, "Le réflexe est bloqué pendant le sommeil profond !", ""),
    ("🌈", "Certaines personnes rêvent en noir et blanc.", True, "Surtout les plus âgés !", ""),
    ("🚶", "Il est dangereux de réveiller un somnambule.", False, "C'est surtout déroutant pour lui !", ""),
    ("🦒", "La girafe dort très peu.", True, "Moins de deux heures par jour !", ""),
    ("📱", "La lumière des écrans peut retarder l'endormissement.", True, "La lumière bleue !", ""),
    ("🧸", "Les bébés dorment plus que les adultes.", True, "Jusqu'à seize heures !", ""),
    ("🐌", "Les rêves ne durent que quelques secondes.", False, "Ils peuvent durer de longues minutes !", ""),
    ("🧠", "On oublie la plupart de ses rêves au réveil.", True, "La grande majorité !", ""),
])

emo("jeux_emojis", "JEUX EN EMOJIS", "🎮", ["🎮", "🎲", "🃏", "♟️", "🧩"], "10 JEUX\nEN EMOJIS !",
    "Dix jeux cachés dans des émojis. Tu les trouves ?", "QUEL EST\nCE JEU ?", [
    ("🙈🔢🏃", "Cache-cache", "CACHE-CACHE", "Cache-cache !"),
    ("⚫⚪♟️", "Dames", "LES DAMES", "Les dames !"),
    ("🪢🦘", "Corde à sauter", "CORDE\nÀ SAUTER", "La corde à sauter !"),
    ("🏠🏨💰🎲", "Monopoly", "MONOPOLY", "Le Monopoly !"),
    ("🐍🪜🎲", "Serpents", "SERPENTS\nET ÉCHELLES", "Serpents et échelles !"),
    ("🧱⬇️🟦", "Tetris", "TETRIS", "Tetris !"),
    ("🔤🔠✖️", "Scrabble", "SCRABBLE", "Le Scrabble !"),
    ("🃏👑♠️", "Bataille", "LA BATAILLE", "La bataille !"),
    ("🟡👻🍒", "Pac-Man", "PAC-MAN", "Pac-Man !"),
    ("♟️👑🏰", "Échecs", "LES ÉCHECS", "Les échecs !"),
])
