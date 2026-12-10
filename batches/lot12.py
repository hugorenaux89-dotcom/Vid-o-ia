import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("drapeaux_europe_2", "DRAPEAUX D'EUROPE", "🏳️", ["🇪🇺", "🇳🇴", "🇵🇱", "🇬🇷", "🇦🇹"], "DRAPEAUX D'EUROPE :\nLE RETOUR !",
    "Drapeaux d'Europe, le retour. Tu fais mieux que la dernière fois ?", "QUEL EST\nCE PAYS ?", [
    ("🇬🇷", "Grèce", "GRÈCE", "La Grèce !"),
    ("🇳🇴", "Norvège", "NORVÈGE", "La Norvège !"),
    ("🇵🇱", "Pologne", "POLOGNE", "La Pologne ! Pas Monaco !"),
    ("🇦🇹", "Autriche", "AUTRICHE", "L'Autriche !"),
    ("🇩🇰", "Danemark", "DANEMARK", "Le Danemark !"),
    ("🇫🇮", "Finlande", "FINLANDE", "La Finlande !"),
    ("🇨🇿", "Tchéquie", "TCHÉQUIE", "C'est la République tchèque !"),
    ("🇸🇰", "Slovaquie", "SLOVAQUIE", "La Slovaquie !"),
    ("🇪🇪", "Estonie", "ESTONIE", "L'Estonie !"),
    ("🇲🇪", "Monténégro", "MONTÉNÉGRO", "Le Monténégro !"),
])

qcm("animaux_records_qcm", "RECORDS ANIMAUX", "🐆", ["🐆", "🐋", "🦅", "🐢", "🐘"], "10 RECORDS\nDU MONDE ANIMAL !",
    "Dix records du monde animal. Tu vas halluciner !", [
    ("🐆", "Quel est l'animal terrestre le plus rapide ?", ["Le lion", "Le guépard", "L'antilope", "Le cheval"], 1, "Guépard", "Le guépard !", ""),
    ("🐋", "Quel est le plus gros animal du monde ?", ["L'éléphant", "Le requin-baleine", "La baleine bleue", "Le cachalot"], 2, "Baleine bleue", "La baleine bleue !", ""),
    ("🦅", "Quel oiseau est le plus rapide en piqué ?", ["L'aigle", "Le faucon pèlerin", "Le vautour", "Le martinet"], 1, "Faucon", "Le faucon pèlerin ! Plus de trois cents kilomètres-heure !", ""),
    ("🐢", "Quel animal peut vivre plus de cent cinquante ans ?", ["Le perroquet", "La tortue géante", "L'éléphant", "Le crocodile"], 1, "Tortue géante", "La tortue géante !", "Jonathan, ~190 ans."),
    ("🐘", "Quel animal terrestre est le plus lourd ?", ["L'hippopotame", "Le rhinocéros", "L'éléphant d'Afrique", "La girafe"], 2, "Éléphant", "L'éléphant d'Afrique !", ""),
    ("🦒", "Quel animal a la plus longue langue par rapport à son corps ?", ["La girafe", "Le caméléon", "La grenouille", "Le fourmilier"], 1, "Caméléon", "Le caméléon !", "Langue jusqu'à ~2 fois le corps."),
    ("🦘", "Quel animal fait les plus grands sauts en longueur ?", ["La grenouille", "Le kangourou", "Le lapin", "La puce"], 1, "Kangourou", "Le kangourou ! Neuf mètres !", ""),
    ("🐟", "Quel poisson est le plus rapide ?", ["Le requin", "Le thon", "Le voilier", "Le saumon"], 2, "Voilier", "Le voilier !", "Istiophorus."),
    ("🦉", "Quel animal dort le plus longtemps ?", ["Le chat", "Le koala", "La paresseuse", "Le lion"], 1, "Koala", "Le koala ! Jusqu'à vingt-deux heures !", ""),
    ("🐜", "Quel animal porte jusqu'à cinquante fois son poids ?", ["Le scarabée", "La fourmi", "L'abeille", "L'araignée"], 1, "La fourmi", "La fourmi !", ""),
])

vf("france_vf", "VRAI OU FAUX", "🇫🇷", ["🇫🇷", "🥖", "🗼", "🧀", "🍷"], "VRAI OU FAUX :\nSPÉCIAL FRANCE !",
   "Vrai ou faux, spécial France. Cocorico !", [
    ("🗼", "La tour Eiffel devait être démontée après vingt ans.", True, "Sauvée par la radio !", "Concession de 20 ans."),
    ("🧀", "La France produit plus de mille fromages.", True, "Plus de mille !", "Selon les décomptes."),
    ("🐓", "Le coq est un symbole officiel de la République.", False, "C'est Marianne, le coq est officieux !", ""),
    ("🇫🇷", "La France est le pays le plus visité du monde.", True, "Depuis des années !", "OMT."),
    ("🏔️", "Le point culminant de la France est le mont Blanc.", True, "Le mont Blanc !", ""),
    ("🥖", "La baguette est inscrite au patrimoine de l'UNESCO.", True, "Depuis deux mille vingt-deux !", ""),
    ("🕐", "La France a le plus de fuseaux horaires au monde.", True, "Douze, grâce à l'outre-mer !", ""),
    ("🍟", "Les frites ont été inventées en France.", False, "La Belgique revendique leur invention !", "Origine disputée."),
    ("🏰", "Versailles a été construit sous Louis Quatorze.", True, "Agrandi par le Roi-Soleil !", ""),
    ("🇫🇷", "Le drapeau français a toujours été bleu, blanc, rouge.", False, "Il a été blanc sous la royauté !", ""),
])

txt("devinettes_4", "DEVINETTES", "🔮", ["🔮", "🧩", "❔", "💭", "🤔"], "10 DEVINETTES :\nT'ES UN GÉNIE ?",
    "Dix devinettes. On va voir si t'es un génie !", "QUI SUIS-JE ?", [
    ("Je suis blanc et je fonds au soleil.", "Je suis blanc et je fonds au soleil.", "⛄", "La neige", "LA NEIGE", "La neige !", None),
    ("On me consulte pour connaître le sens des mots.", "On me consulte pour connaître le sens des mots.", "📕", "Dictionnaire", "LE DICTIONNAIRE", "Le dictionnaire !", None),
    ("Je tombe du ciel, et tout le monde fuit quand j'arrive.", "Je tombe du ciel, et tout le monde fuit quand j'arrive.", "🌧️", "La pluie", "LA PLUIE", "La pluie !", None),
    ("J'ai une bouche, mais je ne parle pas. J'ai un lit, mais je ne dors pas.", "J'ai une bouche, mais je ne parle pas. J'ai un lit, mais je ne dors pas.", "🌊", "Un fleuve", "UN FLEUVE", "Un fleuve !", None),
    ("Je suis à toi, mais tu me donnes sans me perdre.", "Je suis à toi, mais tu peux me donner sans me perdre.", "🤝", "Ta parole", "TA PAROLE", "Ta parole !", None),
    ("Je peux remplir une pièce sans prendre de place.", "Je peux remplir une pièce sans prendre de place.", "💡", "La lumière", "LA LUMIÈRE", "La lumière !", None),
    ("Plus il y en a, moins on voit.", "Plus il y en a, moins on voit.", "🌑", "L'obscurité", "L'OBSCURITÉ", "L'obscurité !", None),
    ("J'ai un cadran, mais pas de chiffres, et le soleil me fait marcher.", "J'ai un cadran, mais pas de chiffres, et le soleil me fait marcher.", "☀️", "Cadran solaire", "UN CADRAN\nSOLAIRE", "Un cadran solaire !", None),
    ("J'ai des touches mais pas de serrure, et un espace mais pas de pièce.", "J'ai des touches mais pas de serrure, et un espace mais pas de pièce.", "⌨️", "Un clavier", "UN CLAVIER", "Un clavier !", None),
    ("Je suis le jour d'après aujourd'hui, mais je n'arrive jamais.", "Le dernier ! Je suis le jour d'après aujourd'hui, mais je n'arrive jamais.", "📆", "Demain", "DEMAIN", "Demain !", None),
], size=54)
