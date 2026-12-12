import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("jours_mois_qcm", "JOURS ET MOIS", "📅", ["📅", "🌙", "🪐", "☀️", "🗓️"], "D'OÙ VIENNENT LES\nJOURS ET LES MOIS ?",
    "Dix questions sur l'origine des jours et des mois. Prêt ?", [
    ("🌙", "Le mot « lundi » vient du jour de...", ["La Lune", "Le Soleil", "Mars", "La Terre"], 0, "La Lune", "De la Lune !", ""),
    ("🔴", "Le mot « mardi » vient de quelle planète, aussi dieu de la guerre ?", ["Mars", "Vénus", "Jupiter", "Saturne"], 0, "Mars", "De Mars !", ""),
    ("☿️", "Le mot « mercredi » vient de quel dieu messager ?", ["Mercure", "Neptune", "Apollon", "Pluton"], 0, "Mercure", "De Mercure !", ""),
    ("⚡", "Le mot « jeudi » vient de quel roi des dieux romains ?", ["Jupiter", "Mars", "Mercure", "Vulcain"], 0, "Jupiter", "De Jupiter !", ""),
    ("💗", "Le mot « vendredi » vient de quelle déesse de l'amour ?", ["Vénus", "Junon", "Minerve", "Diane"], 0, "Vénus", "De Vénus !", ""),
    ("🌸", "Le mois d'avril viendrait d'un mot latin qui veut dire...", ["S'ouvrir", "Pleuvoir", "Dormir", "Manger"], 0, "S'ouvrir", "S'ouvrir, comme les fleurs au printemps !", ""),
    ("🕯️", "Le mot « samedi » vient d'un mot qui désigne un jour de...", ["Repos", "Travail", "Fête foraine", "Chasse"], 0, "Repos", "Du sabbat, le jour de repos !", ""),
    ("🚪", "Janvier vient de Janus, le dieu à deux visages des...", ["Portes et des débuts", "Mers", "Forêts", "Récoltes"], 0, "Portes", "Des portes et des débuts !", ""),
    ("🔢", "« Décembre » veut dire « dixième mois » en latin. Pourquoi ?", ["L'année commençait en mars", "C'était une erreur", "Il y avait dix mois", "Pour la fête"], 0, "Année en mars", "L'année romaine commençait en mars !", ""),
    ("🙏", "Le mot « dimanche » veut dire à l'origine...", ["Le jour du Seigneur", "Le jour du marché", "Le jour du sport", "Le jour du bain"], 0, "Jour du Seigneur", "Le jour du Seigneur !", ""),
])

vf("moustiques_vf", "VRAI OU FAUX", "🦟", ["🦟", "🩸", "🌙", "💧", "🦇"], "VRAI OU FAUX :\nLES MOUSTIQUES !",
   "Vrai ou faux, spécial moustiques. Bzzzz, attention aux piqûres !", [
    ("👩", "Seules les femelles moustiques piquent.", True, "Elles ont besoin de sang pour leurs œufs !", ""),
    ("🌸", "Les moustiques mâles se nourrissent de nectar de fleurs.", True, "Ils ne piquent jamais !", ""),
    ("💧", "Les moustiques pondent leurs œufs dans l'eau.", True, "Même dans une petite flaque !", ""),
    ("🌡️", "Les moustiques sont attirés par notre chaleur et notre souffle.", True, "Ils sentent le gaz que nous expirons !", ""),
    ("🍋", "Tous les moustiques vivent plusieurs années.", False, "La plupart vivent quelques semaines !", ""),
    ("🦇", "Une chauve-souris peut manger des centaines d'insectes en une nuit.", True, "Un super chasseur de moustiques !", ""),
    ("🎵", "Le bourdonnement du moustique vient du battement très rapide de ses ailes.", True, "Des centaines de battements par seconde !", ""),
    ("❄️", "Il n'y a aucun moustique dans les pays froids.", False, "Il y en a même énormément en Laponie l'été !", ""),
    ("😖", "Ça gratte à cause de la salive que le moustique laisse dans la peau.", True, "Notre corps réagit à sa salive !", ""),
    ("🦟", "Le moustique est l'animal le plus dangereux pour l'homme.", True, "Il transmet des maladies comme le paludisme !", ""),
])

emo("pharmacie_emojis", "À LA PHARMACIE", "💊", ["💊", "🩹", "🌡️", "➕", "🧴"], "10 OBJETS DE\nLA PHARMACIE !",
    "Dix objets de la pharmacie cachés dans les émojis. Soigne-toi bien !", "QUEL\nOBJET ?", [
    ("🩹🦵", "Pansement", "LE\nPANSEMENT", "C'est le pansement !"),
    ("💊📅", "Pilulier", "LE\nPILULIER", "C'est le pilulier !"),
    ("🥄🍯🤧", "Sirop", "LE SIROP\nPOUR LA TOUX", "C'est le sirop pour la toux !"),
    ("💊💊💧", "Comprimés", "LES\nCOMPRIMÉS", "Ce sont les comprimés !"),
    ("😷🦠", "Masque", "LE\nMASQUE", "C'est le masque !"),
    ("👁️💧", "Collyre", "LES GOUTTES\nPOUR LES YEUX", "Ce sont les gouttes pour les yeux !"),
    ("🧴☀️🧒", "Crème", "LA\nCRÈME", "C'est la crème !"),
    ("🫁💨", "Inhalateur", "L'INHALA-\nTEUR", "C'est l'inhalateur !"),
    ("🤧📦", "Mouchoirs", "LES\nMOUCHOIRS", "Ce sont les mouchoirs !"),
    ("🧼👐", "Gel hydroalcoolique", "LE GEL\nPOUR LES MAINS", "C'est le gel pour les mains !"),
])

qcm("zodiaque_qcm", "SIGNES DU ZODIAQUE", "♈", ["♈", "⭐", "🌌", "🔮", "🌙"], "10 QUESTIONS SUR\nLES SIGNES !",
    "Dix questions sur les signes du zodiaque. Et toi, tu es de quel signe ?", [
    ("🐏", "Quel signe du zodiaque est représenté par un mouton à cornes ?", ["Le Bélier", "Le Taureau", "Le Capricorne", "Le Lion"], 0, "Bélier", "Le Bélier !", ""),
    ("🐂", "Quel signe est représenté par un gros animal à cornes de la ferme ?", ["Le Taureau", "Le Bélier", "Le Cancer", "La Vierge"], 0, "Taureau", "Le Taureau !", ""),
    ("👯", "Quel signe représente deux jumeaux ?", ["Les Gémeaux", "Les Poissons", "La Balance", "Le Verseau"], 0, "Gémeaux", "Les Gémeaux !", ""),
    ("🦀", "Quel signe est représenté par un crabe ?", ["Le Cancer", "Le Scorpion", "Les Poissons", "Le Bélier"], 0, "Cancer", "Le Cancer !", ""),
    ("⚖️", "Quel signe est représenté par un objet qui sert à peser ?", ["La Balance", "Le Sagittaire", "Le Verseau", "Le Lion"], 0, "Balance", "La Balance !", ""),
    ("🏹", "Quel signe est un archer, mi-homme mi-cheval ?", ["Le Sagittaire", "Le Capricorne", "Le Taureau", "Le Bélier"], 0, "Sagittaire", "Le Sagittaire !", ""),
    ("🐐", "Quel signe est représenté par une chèvre ?", ["Le Capricorne", "Le Bélier", "Le Taureau", "La Vierge"], 0, "Capricorne", "Le Capricorne !", ""),
    ("🏺", "Quel signe verse de l'eau d'une cruche ?", ["Le Verseau", "Les Poissons", "Le Cancer", "La Balance"], 0, "Verseau", "Le Verseau !", ""),
    ("🐟", "Quel signe est représenté par deux poissons ?", ["Les Poissons", "Les Gémeaux", "Le Verseau", "Le Cancer"], 0, "Poissons", "Les Poissons !", ""),
    ("🔢", "Combien y a-t-il de signes du zodiaque occidental ?", ["12", "10", "7", "24"], 0, "12", "Douze signes !", ""),
])
