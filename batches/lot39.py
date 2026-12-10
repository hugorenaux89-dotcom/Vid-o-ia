import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("corps_humain_qcm_2", "CORPS HUMAIN", "🫀", ["🫀", "🧠", "🦴", "👁️", "🫁"], "10 QUESTIONS SUR\nTON CORPS !",
    "Dix questions sur ton corps. Tu te connais bien ?", [
    ("🦴", "Quel est l'os le plus long du corps ?", ["Le tibia", "Le fémur", "L'humérus", "Le radius"], 1, "Le fémur", "C'est le fémur, dans la cuisse !", ""),
    ("👂", "Où se trouve le plus petit os du corps ?", ["Dans le nez", "Dans l'oreille", "Dans le pied", "Dans la main"], 1, "L'oreille", "Dans l'oreille, c'est l'étrier !", ""),
    ("🫀", "Combien de cavités a le cœur humain ?", ["Deux", "Trois", "Quatre", "Six"], 2, "Quatre", "Quatre cavités, deux oreillettes et deux ventricules !", ""),
    ("🩸", "Quelle est la couleur du sang dans le corps ?", ["Bleu", "Rouge", "Vert", "Violet"], 1, "Rouge", "Toujours rouge, même dans les veines !", ""),
    ("🫁", "Quel organe nous permet de respirer ?", ["Le foie", "Les poumons", "Les reins", "L'estomac"], 1, "Poumons", "Ce sont les poumons !", ""),
    ("🦷", "Combien de dents a un adulte, dents de sagesse comprises ?", ["28", "30", "32", "36"], 2, "32", "Trente-deux dents !", ""),
    ("🧠", "Quel organe contrôle tout le corps ?", ["Le cœur", "Le cerveau", "Le foie", "La rate"], 1, "Cerveau", "C'est le cerveau !", ""),
    ("👃", "Quel sens est lié au nez ?", ["Le goût", "L'odorat", "Le toucher", "L'ouïe"], 1, "Odorat", "C'est l'odorat !", ""),
    ("💪", "Quel est le muscle le plus puissant par rapport à sa taille ?", ["Le biceps", "Le masséter, de la mâchoire", "Le mollet", "Le cœur"], 1, "Masséter", "Le masséter, le muscle de la mâchoire !", ""),
    ("🧬", "Combien de chromosomes a un humain ?", ["23", "46", "64", "92"], 1, "46", "Quarante-six chromosomes !", ""),
])

vf("argent_monnaie_vf", "VRAI OU FAUX", "🪙", ["🪙", "💶", "🏦", "💳", "🐷"], "VRAI OU FAUX :\nLA MONNAIE !",
   "Vrai ou faux, spécial pièces et billets. C'est parti !", [
    ("🐚", "Autrefois, on payait parfois avec des coquillages.", True, "Les cauris, en Afrique et en Asie !", ""),
    ("🇨🇳", "Les premiers billets de banque sont apparus en Chine.", True, "Il y a plus de mille ans !", ""),
    ("💶", "L'euro est arrivé dans les poches des Français en deux mille deux.", True, "Le premier janvier deux mille deux !", ""),
    ("🇬🇧", "Le Royaume-Uni utilise l'euro.", False, "Il utilise la livre sterling !", ""),
    ("🐷", "La tirelire en forme de cochon est une tradition très ancienne.", True, "Elle existe depuis des siècles !", ""),
    ("💳", "La carte bancaire a été inventée avant la télévision.", False, "La télévision est arrivée bien avant !", ""),
    ("🪙", "Une pièce de un euro a deux couleurs.", True, "Doré au centre, argenté autour !", ""),
    ("🇺🇸", "La monnaie des États-Unis est le dollar.", True, "Le dollar américain !", ""),
    ("🧈", "Le sel a déjà servi de monnaie.", True, "D'où le mot salaire !", ""),
    ("🇯🇵", "La monnaie du Japon est le yuan.", False, "C'est le yen ! Le yuan, c'est la Chine !", ""),
])

emo("musique_emojis", "MUSIQUE EN EMOJIS", "🎵", ["🎵", "🎸", "🥁", "🎹", "🎤"], "10 MOTS DE MUSIQUE\nEN EMOJIS !",
    "Dix mots de musique cachés dans les émojis. Monte le son !", "QU'EST-CE\nQUE C'EST ?", [
    ("🎤⭐", "Chanteur", "CHANTEUR", "Un chanteur !"),
    ("🎸⚡", "Guitare électrique", "GUITARE\nÉLECTRIQUE", "La guitare électrique !"),
    ("🥁🥁", "Batterie", "LA BATTERIE", "C'est la batterie !"),
    ("🎹🎼", "Piano", "LE PIANO", "C'est le piano !"),
    ("🎧🎶", "Casque", "LE CASQUE", "C'est le casque !"),
    ("💃🕺🎶", "Danse", "LA DANSE", "C'est la danse !"),
    ("🎻🎻🎻🎺", "Orchestre", "L'ORCHESTRE", "C'est l'orchestre !"),
    ("🎤👥🎶", "Chorale", "LA CHORALE", "C'est la chorale !"),
    ("🎪🎸🎤🌙", "Concert", "LE CONCERT", "C'est un concert !"),
    ("📻🎵", "Radio", "LA RADIO", "C'est la radio !"),
])
