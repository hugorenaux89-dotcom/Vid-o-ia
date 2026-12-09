import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chevaliers_moyen_age_qcm", "MOYEN ÂGE", "🛡️", ["🛡️", "⚔️", "🏰", "🐴", "👑"], "10 QUESTIONS\nSUR LE MOYEN ÂGE !",
    "Dix questions sur le Moyen Âge. En garde !", [
    ("🏰", "Comment s'appelle le pont qu'on relève devant un château ?", ["Le pont-levis", "Le pont suspendu", "La passerelle", "Le viaduc"], 0, "Pont-levis", "Le pont-levis !", ""),
    ("🛡️", "Comment appelle-t-on la cérémonie pour devenir chevalier ?", ["Le sacre", "L'adoubement", "Le baptême", "La croisade"], 1, "Adoubement", "L'adoubement !", ""),
    ("🌊", "Comment s'appelle le fossé rempli d'eau autour d'un château ?", ["Les douves", "Le donjon", "Les remparts", "La herse"], 0, "Les douves", "Les douves !", ""),
    ("🗼", "Quelle est la plus haute tour d'un château fort ?", ["Le beffroi", "Le donjon", "Le clocher", "Le minaret"], 1, "Le donjon", "Le donjon !", ""),
    ("⚔️", "Comment appelle-t-on le jeune qui sert un chevalier ?", ["Le page ou l'écuyer", "Le bouffon", "Le serf", "Le moine"], 0, "Écuyer", "L'écuyer !", ""),
    ("🐀", "Quelle grande épidémie a frappé l'Europe en mille trois cent quarante-sept ?", ["La grippe", "La peste noire", "Le choléra", "La variole"], 1, "Peste noire", "La peste noire !", ""),
    ("📜", "Qui écrivait les livres à la main au Moyen Âge ?", ["Les chevaliers", "Les moines copistes", "Les rois", "Les marchands"], 1, "Moines copistes", "Les moines copistes !", ""),
    ("🎯", "Quelle arme lançait de grosses pierres sur les châteaux ?", ["L'arbalète", "Le trébuchet", "La lance", "Le bouclier"], 1, "Trébuchet", "Le trébuchet !", ""),
    ("🏹", "Quel héros anglais volait les riches pour donner aux pauvres ?", ["Ivanhoé", "Robin des Bois", "Lancelot", "Guillaume Tell"], 1, "Robin des Bois", "Robin des Bois !", ""),
    ("🧵", "Quelle broderie raconte la conquête de l'Angleterre en mille soixante-six ?", ["La tapisserie de Bayeux", "La dame à la licorne", "Le suaire de Turin", "L'Apocalypse d'Angers"], 0, "Bayeux", "La tapisserie de Bayeux !", ""),
])

txt("devinettes_maison", "DEVINETTES", "🏠", ["🏠", "🔑", "🛋️", "🚪", "🧹"], "10 DEVINETTES\nDE LA MAISON !",
    "Dix devinettes cachées dans ta maison. Cherche bien !", "QUI SUIS-JE ?", [
    ("J'ai un cou, deux bras, mais pas de mains. On m'accroche dans l'armoire.", "J'ai un cou, deux bras, mais pas de mains. On m'accroche dans l'armoire.", "👔", "Une chemise", "UNE CHEMISE", "Une chemise !", None),
    ("Je m'ouvre et je me ferme, mais je ne parle jamais.", "Je m'ouvre et je me ferme, mais je ne parle jamais. On passe à travers moi.", "🚪", "Une porte", "UNE PORTE", "Une porte !", None),
    ("Je montre ton visage, mais je n'ai pas d'yeux.", "Je montre ton visage, mais je n'ai pas d'yeux.", "🪞", "Un miroir", "UN MIROIR", "Un miroir !", None),
    ("Je chauffe, je sonne, et ton repas tourne en moi.", "Je chauffe, je sonne, et ton repas tourne en moi.", "🍲", "Micro-ondes", "MICRO-ONDES", "Le micro-ondes !", None),
    ("J'ai des dents et je démêle les cheveux.", "J'ai des dents, et je démêle les cheveux.", "🪮", "Un peigne", "UN PEIGNE", "Un peigne !", None),
    ("Je garde le froid et la lumière s'allume quand on m'ouvre.", "Je garde le froid, et ma lumière s'allume quand on m'ouvre.", "🧊", "Le frigo", "LE FRIGO", "Le frigo !", None),
    ("J'avale la poussière sans jamais tousser.", "J'avale la poussière sans jamais tousser.", "🧹", "Aspirateur", "L'ASPIRATEUR", "L'aspirateur !", None),
    ("L'été, je tourne au plafond pour te rafraîchir.", "L'été, je tourne au plafond pour te rafraîchir.", "🌀", "Ventilateur", "LE VENTILATEUR", "Le ventilateur !", None),
    ("Plus je travaille, plus je deviens petite. Je mousse.", "Plus je travaille, plus je deviens petite. Et je mousse !", "🧼", "Savonnette", "LA SAVONNETTE", "La savonnette !", None),
    ("J'ai des pieds, un dos, mais je ne marche jamais.", "Le dernier ! J'ai quatre pieds et un dos, mais je ne marche jamais.", "🪑", "Une chaise", "UNE CHAISE", "Une chaise !", None),
], size=54)
