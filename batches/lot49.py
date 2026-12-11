import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("bateaux_qcm", "BATEAUX", "⛵", ["⛵", "🚢", "⚓", "🛶", "🌊"], "10 QUESTIONS\nSUR LES BATEAUX !",
    "Dix questions sur les bateaux et la navigation. Larguez les amarres !", [
    ("⬅️", "Comment appelle-t-on le côté gauche d'un bateau ?", ["Bâbord", "Tribord", "La proue", "La poupe"], 0, "Bâbord", "C'est bâbord, le côté gauche !", ""),
    ("➡️", "Comment appelle-t-on le côté droit d'un bateau ?", ["Tribord", "Bâbord", "Le mât", "La quille"], 0, "Tribord", "C'est tribord, le côté droit !", ""),
    ("🛟", "Comment s'appelle l'anneau flottant qu'on lance à quelqu'un qui tombe à l'eau ?", ["La bouée de sauvetage", "Le hublot", "La rame", "Le filet"], 0, "Bouée", "C'est la bouée de sauvetage !", ""),
    ("⚓", "Quel objet lourd empêche un bateau de dériver ?", ["L'ancre", "La voile", "Le gouvernail", "La bouée"], 0, "L'ancre", "C'est l'ancre !", ""),
    ("🛶", "Quel bateau étroit des peuples du Grand Nord est l'ancêtre du kayak moderne ?", ["Le kayak inuit", "La gondole", "La jonque", "Le paquebot"], 0, "Kayak inuit", "C'est le kayak des Inuits !", ""),
    ("🇮🇹", "Quel bateau noir transporte les touristes sur les canaux de Venise ?", ["La gondole", "La péniche", "Le catamaran", "Le voilier"], 0, "Gondole", "C'est la gondole vénitienne !", ""),
    ("⛵", "Comment appelle-t-on un bateau à deux coques ?", ["Un catamaran", "Un sous-marin", "Un radeau", "Un chalutier"], 0, "Catamaran", "C'est un catamaran !", ""),
    ("🪟", "Comment s'appelle la petite fenêtre ronde d'un bateau ?", ["Le hublot", "La lucarne", "Le vitrail", "La véranda"], 0, "Hublot", "C'est le hublot !", ""),
    ("🧭", "Comment appelle-t-on la vitesse d'un bateau en mer ?", ["Les nœuds", "Les mètres", "Les litres", "Les degrés"], 0, "Les nœuds", "On la mesure en nœuds !", ""),
    ("🏞️", "Quel bateau long et plat transporte des marchandises sur les canaux ?", ["La péniche", "Le voilier", "Le jet-ski", "La pirogue"], 0, "Péniche", "C'est la péniche !", ""),
])

vf("maison_vf", "VRAI OU FAUX", "🏠", ["🏠", "🛋️", "🛁", "🔑", "💡"], "VRAI OU FAUX :\nLA MAISON !",
   "Vrai ou faux, spécial maison. Fais comme chez toi !", [
    ("💡", "Les ampoules LED consomment moins d'électricité que les anciennes ampoules.", True, "Beaucoup moins, et elles durent plus longtemps !", ""),
    ("🧹", "La poussière de maison contient des peaux mortes.", True, "Une partie vient de nos peaux et cheveux !", ""),
    ("❄️", "Le réfrigérateur fabrique du froid.", False, "Il retire la chaleur de l'intérieur pour la rejeter dehors !", ""),
    ("🚽", "Il vaut mieux fermer l'abattant des toilettes avant de tirer la chasse.", True, "Ça évite de projeter des microbes !", ""),
    ("🚿", "Une douche utilise en général moins d'eau qu'un bain.", True, "Surtout si elle est courte !", ""),
    ("🪟", "Le verre des fenêtres est un liquide qui coule très lentement.", False, "C'est une idée reçue, le verre est solide !", ""),
    ("🔌", "Un appareil en veille consomme encore un peu d'électricité.", True, "Mieux vaut l'éteindre complètement !", ""),
    ("🧽", "Une éponge de cuisine peut contenir des milliards de bactéries.", True, "Il faut la changer souvent !", ""),
    ("🪴", "Les plantes vertes ont besoin de lumière pour vivre.", True, "Elles en ont besoin pour la photosynthèse !", ""),
    ("🔑", "Les premières serrures ont été inventées il y a environ quatre mille ans.", True, "Dans l'Antiquité, au Moyen-Orient !", ""),
])

emo("instruments_emojis", "INSTRUMENTS", "🎺", ["🎺", "🎻", "🪗", "🪘", "🎷"], "10 INSTRUMENTS\nEN EMOJIS !",
    "Dix instruments de musique cachés dans les émojis. Tends l'oreille !", "QUEL\nINSTRUMENT ?", [
    ("🎺🎶", "Trompette", "LA TROMPETTE", "C'est la trompette !"),
    ("🎷🎷", "Saxophone", "LE\nSAXOPHONE", "C'est le saxophone !"),
    ("🎻🎼", "Violon", "LE VIOLON", "C'est le violon !"),
    ("🪗🇫🇷", "Accordéon", "L'ACCORDÉON", "C'est l'accordéon !"),
    ("🪕🤠", "Banjo", "LE BANJO", "C'est le banjo !"),
    ("🪈🐦", "Flûte", "LA FLÛTE", "C'est la flûte !"),
    ("🎹⛪", "Orgue", "L'ORGUE", "C'est l'orgue des églises !"),
    ("👼🎵", "Harpe", "LA HARPE", "C'est la harpe, l'instrument des anges !"),
    ("🔔🔔", "Carillon", "LE CARILLON", "C'est le carillon !"),
    ("🏴󠁧󠁢󠁳󠁣󠁴󠁿🎶", "Cornemuse", "LA\nCORNEMUSE", "C'est la cornemuse écossaise !"),
])

qcm("oceanie_qcm", "OCÉANIE", "🦘", ["🦘", "🏄", "🐨", "🌺", "🏝️"], "10 QUESTIONS\nSUR L'OCÉANIE !",
    "Dix questions sur l'Océanie, le continent des îles. Bon voyage !", [
    ("🎭", "Quel célèbre bâtiment en forme de voiles se trouve à Sydney ?", ["L'opéra de Sydney", "La tour Eiffel", "Le Colisée", "Big Ben"], 0, "Opéra de Sydney", "C'est l'opéra de Sydney !", ""),
    ("🪃", "Quel objet lancé revient vers celui qui l'a lancé ?", ["Le boomerang", "Le frisbee", "Le javelot", "Le lasso"], 0, "Boomerang", "C'est le boomerang !", ""),
    ("🏄", "Quelle île du Pacifique est considérée comme le berceau du surf ?", ["Hawaï", "La Sicile", "L'Islande", "Madagascar"], 0, "Hawaï", "C'est Hawaï, le berceau du surf !", ""),
    ("🥝", "Quel oiseau sans ailes visibles est le symbole de la Nouvelle-Zélande ?", ["Le kiwi", "L'autruche", "Le manchot", "Le dodo"], 0, "Kiwi", "C'est le kiwi !", ""),
    ("🏉", "Comment s'appelle la danse guerrière des rugbymen néo-zélandais ?", ["Le haka", "Le tango", "La samba", "Le flamenco"], 0, "Haka", "C'est le haka !", ""),
    ("🌺", "Quelle île française du Pacifique est célèbre pour ses lagons ?", ["Tahiti", "La Corse", "La Réunion", "La Martinique"], 0, "Tahiti", "C'est Tahiti, en Polynésie française !", ""),
    ("🪨", "Quel énorme rocher rouge est sacré pour les Aborigènes d'Australie ?", ["Uluru", "Le mont Blanc", "Le Kilimandjaro", "L'Everest"], 0, "Uluru", "C'est Uluru, au centre de l'Australie !", ""),
    ("🐶", "Comment s'appelle le chien sauvage d'Australie ?", ["Le dingo", "Le chacal", "Le coyote", "Le fennec"], 0, "Dingo", "C'est le dingo !", ""),
    ("🐊", "Quel reptile géant vit dans les rivières du nord de l'Australie ?", ["Le crocodile marin", "L'iguane", "Le dragon de Komodo", "La tortue géante"], 0, "Crocodile marin", "C'est le crocodile marin, le plus grand reptile du monde !", ""),
    ("🇫🇯", "De combien d'îles environ est composé l'archipel des Fidji ?", ["Plus de trois cents", "Deux", "Dix", "Cinquante"], 0, "Plus de 300", "Plus de trois cents îles !", ""),
])
