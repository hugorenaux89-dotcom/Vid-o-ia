import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("capitales_drapeaux", "CAPITALES", "🏙️", ["🏙️", "🗺️", "📍", "🌍", "✈️"], "UN DRAPEAU,\nUNE CAPITALE !",
    "Un drapeau, une capitale. Trouve-la !", "QUELLE EST\nSA CAPITALE ?", [
    ("🇫🇷", "Paris", "PARIS", "Paris !"),
    ("🇬🇧", "Londres", "LONDRES", "Londres !"),
    ("🇩🇪", "Berlin", "BERLIN", "Berlin !"),
    ("🇬🇷", "Athènes", "ATHÈNES", "Athènes !"),
    ("🇦🇹", "Vienne", "VIENNE", "Vienne !"),
    ("🇳🇴", "Oslo", "OSLO", "Oslo !"),
    ("🇮🇸", "Reykjavik", "REYKJAVIK", "Reykjavik !"),
    ("🇵🇪", "Lima", "LIMA", "Lima !"),
    ("🇳🇬", "Abuja", "ABUJA", "Abuja ! Pas Lagos !"),
    ("🇧🇴", "Sucre", "SUCRE", "Sucre ! La capitale constitutionnelle !"),
])

vf("geo_vf", "VRAI OU FAUX", "🗺️", ["🗺️", "🌍", "🏝️", "🏔️", "🧭"], "VRAI OU FAUX :\nSPÉCIAL GÉO !",
   "Vrai ou faux, spécial géographie. Tu vas voyager !", [
    ("🇫🇷", "La France a des frontières avec le Brésil.", True, "Par la Guyane !", "Frontière Guyane-Brésil."),
    ("🌍", "L'Afrique est le plus grand continent.", False, "C'est l'Asie !", ""),
    ("🇦🇺", "L'Australie est à la fois un pays et un continent.", True, "Les deux !", ""),
    ("🇷🇺", "La Russie a plus de dix fuseaux horaires.", True, "Onze fuseaux horaires !", "11 fuseaux."),
    ("🌊", "La mer Morte est un lac.", True, "Un lac salé !", "Lac endoréique."),
    ("🏔️", "L'Everest grandit encore chaque année.", True, "De quelques millimètres !", "Tectonique himalayenne."),
    ("🇮🇹", "Le Vatican est le plus petit pays du monde.", True, "Moins d'un demi-kilomètre carré !", "~0,44 km²."),
    ("🌋", "Il n'y a aucun volcan en France métropolitaine.", False, "Il y a la chaîne des Puys !", "Volcans d'Auvergne (endormis)."),
    ("🇨🇦", "Le Canada a plus de lacs que tout le reste du monde réuni.", True, "Plus de la moitié des lacs du monde !", "~60 % des lacs."),
    ("🇳🇵", "Le drapeau du Népal n'est pas rectangulaire.", True, "Deux triangles !", ""),
])

txt("devinettes_3", "DEVINETTES", "❓", ["❓", "🧩", "🤔", "💡", "🕵️"], "10 DEVINETTES :\nNIVEAU DÉTECTIVE !",
    "Dix devinettes de détective. Prêt ?", "QUI SUIS-JE ?", [
    ("Je suis plein de dents, mais je ne mange jamais.", "Je suis plein de dents, mais je ne mange jamais.", "🌿", "Un râteau", "UN RÂTEAU", "Un râteau !", None),
    ("J'ai quatre pieds, mais je ne marche pas.", "J'ai quatre pieds, mais je ne marche pas.", "🪑", "Une chaise", "UNE CHAISE", "Une chaise ! Ou une table !", None),
    ("J'ai des feuilles, mais je ne suis pas un arbre.", "J'ai des feuilles, mais je ne suis pas un arbre.", "📖", "Un livre", "UN LIVRE", "Un livre !", None),
    ("On me remplit le matin et on me vide le soir. J'ai une fermeture éclair.", "On me remplit le matin, on me vide le soir, et j'ai une fermeture éclair.", "🎒", "Un cartable", "UN CARTABLE", "Un cartable !", None),
    ("J'ai un œil, mais je ne vois rien.", "J'ai un œil, mais je ne vois rien.", "🪡", "Une aiguille", "UNE AIGUILLE", "Une aiguille !", None),
    ("Je suis noir quand tu m'achètes, rouge quand tu m'utilises, gris quand tu me jettes.", "Je suis noir quand tu m'achètes, rouge quand tu m'utilises, gris quand tu me jettes.", "🔥", "Le charbon", "LE CHARBON", "Le charbon !", None),
    ("Plus tu en prends, plus tu en laisses derrière toi.", "Plus tu en prends, plus tu en laisses derrière toi.", "👣", "Des pas", "DES PAS", "Des pas !", None),
    ("Je t'appartiens, mais les autres m'utilisent plus que toi.", "Je t'appartiens, mais les autres m'utilisent plus que toi.", "🏷️", "Ton prénom", "TON PRÉNOM", "Ton prénom !", None),
    ("Je suis avec toi au soleil et je disparais dans le noir.", "On me voit avec toi au soleil, et je disparais dans le noir.", "👤", "Ton ombre", "TON OMBRE", "Ton ombre !", None),
    ("Je commence la nuit et je termine le matin.", "Le dernier ! Je commence la nuit et je termine le matin.", "🔤", "La lettre N", "LA LETTRE N", "La lettre N !", None),
], size=54)
