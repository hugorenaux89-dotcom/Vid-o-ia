import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("voiture_qcm", "LA VOITURE", "🚗", ["🚗", "🛞", "⛽", "🔧", "🚦"], "10 QUESTIONS\nSUR LA VOITURE !",
    "Dix questions sur la voiture. Attache ta ceinture !", [
    ("🪞", "Quel petit miroir permet de voir derrière la voiture ?", ["Le rétroviseur", "Le pare-soleil", "Le phare", "Le capot"], 0, "Rétroviseur", "Le rétroviseur !", ""),
    ("📢", "Avec quoi le conducteur fait-il « pouet pouet » ?", ["Le klaxon", "Le clignotant", "Le frein", "Le volant"], 0, "Klaxon", "Le klaxon !", ""),
    ("🌧️", "Qu'est-ce qui balaie la pluie sur le pare-brise ?", ["Les essuie-glaces", "Les phares", "Les portières", "Les rétroviseurs"], 0, "Essuie-glaces", "Les essuie-glaces !", ""),
    ("🔧", "Comment s'appelle le couvercle qui cache le moteur à l'avant ?", ["Le capot", "Le coffre", "Le toit", "Le pare-chocs"], 0, "Capot", "Le capot !", ""),
    ("↪️", "Quelle lumière orange indique qu'on va tourner ?", ["Le clignotant", "Le phare", "Le feu stop", "Le warning"], 0, "Clignotant", "Le clignotant !", ""),
    ("🛞", "Quelle roue garde-t-on en secours dans le coffre ?", ["La roue de secours", "La roue de vélo", "La roue de brouette", "La grande roue"], 0, "Roue de secours", "La roue de secours !", ""),
    ("🛑", "Quelle pédale sert à ralentir la voiture ?", ["Le frein", "L'accélérateur", "L'embrayage", "Le klaxon"], 0, "Frein", "Le frein !", ""),
    ("🔦", "Comment s'appellent les grosses lumières à l'avant de la voiture ?", ["Les phares", "Les lanternes", "Les bougies", "Les lustres"], 0, "Phares", "Les phares !", ""),
    ("🔋", "Comment s'appelle une voiture qui roule uniquement à l'électricité ?", ["Une voiture électrique", "Une voiture à pédales", "Une voiture à vapeur", "Une voiture solaire"], 0, "Électrique", "Une voiture électrique !", ""),
    ("👶", "Où doit s'asseoir un jeune enfant en voiture ?", ["Dans un siège auto à l'arrière", "Sur les genoux du conducteur", "Dans le coffre", "Sur le toit"], 0, "Siège auto", "Dans un siège auto, à l'arrière !", ""),
])

vf("sel_vf", "VRAI OU FAUX", "🧂", ["🧂", "🌊", "⛏️", "🍟", "🧊"], "VRAI OU FAUX :\nLE SEL !",
   "Vrai ou faux, spécial sel. Ça va mettre du piquant !", [
    ("🌊", "On récolte du sel dans des marais salants au bord de la mer.", True, "Le soleil et le vent font évaporer l'eau !", ""),
    ("⛏️", "Il existe des mines de sel sous la terre.", True, "Certaines sont immenses, avec des églises taillées dans le sel !", ""),
    ("🏴", "Le sel de Guérande vient de Bretagne.", True, "Récolté à la main par les paludiers !", ""),
    ("🍬", "Le sel et le sucre ont exactement le même goût.", False, "L'un est salé, l'autre sucré !", ""),
    ("🧊", "On met du sel sur les routes l'hiver pour faire fondre la glace.", True, "Le sel empêche l'eau de geler !", ""),
    ("🥒", "Autrefois, on utilisait le sel pour conserver les aliments.", True, "Comme le jambon ou le poisson salé !", ""),
    ("🫀", "Notre corps a besoin d'un peu de sel pour fonctionner.", True, "Mais pas trop !", ""),
    ("🍫", "Le sel fait ressortir le goût sucré des desserts.", True, "Comme dans le caramel au beurre salé !", ""),
    ("🏜️", "On peut trouver de grands déserts de sel blanc.", True, "Comme le salar d'Uyuni en Bolivie !", ""),
    ("💧", "Ajouter du sel fait bouillir l'eau beaucoup plus vite.", False, "Ça ne change presque rien !", ""),
])

emo("chambre_emojis", "LA CHAMBRE", "🛏️", ["🛏️", "🧸", "💡", "🌙", "😴"], "10 OBJETS DE\nLA CHAMBRE !",
    "Dix objets de la chambre cachés dans les émojis. Bonne nuit !", "QUEL\nOBJET ?", [
    ("🛏️☁️", "Oreiller", "L'OREILLER", "C'est l'oreiller !"),
    ("🛏️❄️🔥", "Couette", "LA\nCOUETTE", "C'est la couette !"),
    ("💡🛏️", "Lampe de chevet", "LA LAMPE\nDE CHEVET", "C'est la lampe de chevet !"),
    ("👕🚪🗄️", "Armoire", "L'ARMOIRE", "C'est l'armoire !"),
    ("🌙💡👶", "Veilleuse", "LA\nVEILLEUSE", "C'est la veilleuse !"),
    ("🛏️⬆️🛏️", "Lits superposés", "LES LITS\nSUPERPOSÉS", "Ce sont les lits superposés !"),
    ("🪟🌑", "Rideaux", "LES\nRIDEAUX", "Ce sont les rideaux !"),
    ("🧦🗄️⬅️", "Tiroir", "LE\nTIROIR", "C'est le tiroir !"),
    ("🧸📦", "Coffre à jouets", "LE COFFRE\nÀ JOUETS", "C'est le coffre à jouets !"),
    ("🖥️✏️🪑", "Bureau", "LE\nBUREAU", "C'est le bureau !"),
])

qcm("groupes_animaux_qcm", "GROUPES D'ANIMAUX", "🐾", ["🐾", "🐝", "🐟", "🦌", "🐣"], "COMMENT S'APPELLE\nLE GROUPE ?",
    "Dix groupes d'animaux. Trouve le bon nom !", [
    ("🐝", "Comment s'appelle un groupe d'abeilles qui s'envole ensemble ?", ["Un essaim", "Un banc", "Une meute", "Un troupeau"], 0, "Essaim", "Un essaim !", ""),
    ("🐟", "Comment s'appelle un groupe de poissons qui nagent ensemble ?", ["Un banc", "Un essaim", "Une harde", "Une nuée"], 0, "Banc", "Un banc de poissons !", ""),
    ("🦗", "Comment appelle-t-on un immense groupe de sauterelles ?", ["Une nuée", "Une meute", "Un banc", "Une portée"], 0, "Nuée", "Une nuée !", ""),
    ("🦌", "Comment s'appelle un groupe de cerfs ?", ["Une harde", "Un essaim", "Une couvée", "Un banc"], 0, "Harde", "Une harde !", ""),
    ("🐣", "Comment appelle-t-on les poussins nés d'une même série d'œufs ?", ["Une couvée", "Une portée", "Une meute", "Une harde"], 0, "Couvée", "Une couvée !", ""),
    ("🐶", "Comment appelle-t-on les petits nés en même temps d'une chienne ?", ["Une portée", "Une couvée", "Un essaim", "Un banc"], 0, "Portée", "Une portée de chiots !", ""),
    ("🐜", "Comment appelle-t-on l'ensemble des fourmis d'une fourmilière ?", ["Une colonie", "Une harde", "Un banc", "Une nuée"], 0, "Colonie", "Une colonie !", ""),
    ("🐎", "Comment appelle-t-on un groupe de chevaux sauvages ?", ["Une harde", "Un essaim", "Une couvée", "Un banc"], 0, "Harde", "Une harde, ou un troupeau !", ""),
    ("🐦", "Comment appelle-t-on un groupe d'oiseaux qui s'envolent ensemble ?", ["Une volée", "Une portée", "Une meute", "Un banc"], 0, "Volée", "Une volée d'oiseaux !", ""),
    ("🦁", "Comment appelle-t-on un groupe de lions ?", ["Une troupe", "Un essaim", "Un banc", "Une couvée"], 0, "Troupe", "Une troupe de lions !", ""),
])
