import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("foret_bois_qcm", "FORÊT", "🌲", ["🌲", "🍄", "🦌", "🌰", "🍂"], "10 QUESTIONS\nSUR LA FORÊT !",
    "Dix questions sur la forêt. Respire l'air frais !", [
    ("🌰", "Quel arbre donne les glands ?", ["Le chêne", "Le sapin", "Le bouleau", "Le saule"], 0, "Chêne", "C'est le chêne !", ""),
    ("🍂", "Comment appelle-t-on un arbre qui perd ses feuilles en automne ?", ["Un arbre à feuilles caduques", "Un conifère", "Un palmier", "Un cactus"], 0, "Feuilles caduques", "Un arbre à feuilles caduques !", ""),
    ("🦌", "Que perd le cerf chaque année à la fin de l'hiver ?", ["Ses bois", "Ses dents", "Sa queue", "Ses sabots"], 0, "Ses bois", "Il perd ses bois, qui repoussent ensuite !", ""),
    ("🍁", "Quel arbre a des feuilles en forme de main et donne du sirop au Canada ?", ["L'érable", "Le pin", "Le hêtre", "Le peuplier"], 0, "Érable", "C'est l'érable !", ""),
    ("🐿️", "Quel petit animal roux cache des noisettes pour l'hiver ?", ["L'écureuil", "Le hérisson", "Le blaireau", "La taupe"], 0, "Écureuil", "C'est l'écureuil !", ""),
    ("🍄", "Comment s'appelle la partie souterraine d'un champignon ?", ["Le mycélium", "La racine", "Le tronc", "Le pollen"], 0, "Mycélium", "C'est le mycélium !", ""),
    ("🦉", "Quel oiseau de nuit hulule dans les bois ?", ["La chouette", "Le moineau", "La pie", "Le pigeon"], 0, "Chouette", "C'est la chouette hulotte !", ""),
    ("🌳", "Quelle est la plus grande forêt tropicale du monde ?", ["L'Amazonie", "La forêt de Brocéliande", "La forêt noire", "La taïga"], 0, "Amazonie", "C'est la forêt amazonienne !", ""),
    ("🐗", "Quel animal sauvage fouille le sol avec son groin ?", ["Le sanglier", "Le renard", "Le loup", "Le lynx"], 0, "Sanglier", "C'est le sanglier !", ""),
    ("🧙", "Quelle forêt de Bretagne est liée à la légende de Merlin ?", ["Brocéliande", "Fontainebleau", "Les Landes", "Tronçais"], 0, "Brocéliande", "C'est la forêt de Brocéliande !", ""),
])

vf("cerveau_illusions_vf", "VRAI OU FAUX", "👁️", ["👁️", "🧠", "🌀", "🎭", "🔍"], "VRAI OU FAUX :\nTES SENS !",
   "Vrai ou faux, sur nos cinq sens. Ouvre grand les yeux !", [
    ("👃", "Le nez peut reconnaître des milliers d'odeurs différentes.", True, "Et même beaucoup plus !", ""),
    ("👃", "Les humains ont un meilleur odorat que les chiens.", False, "Le chien a un odorat bien plus puissant !", ""),
    ("👂", "L'oreille sert aussi à garder l'équilibre.", True, "Grâce à l'oreille interne !", ""),
    ("👁️", "On cligne des yeux plus de dix mille fois par jour.", True, "Sans même y penser !", ""),
    ("🖐️", "Le bout des doigts est très sensible au toucher.", True, "C'est plein de capteurs !", ""),
    ("🌈", "Tous les animaux voient les mêmes couleurs que nous.", False, "Certains en voient moins, d'autres plus !", ""),
    ("🍋", "Le goût et l'odorat sont liés.", True, "Quand on a le nez bouché, tout a moins de goût !", ""),
    ("🔊", "Les chiens entendent des sons que nous n'entendons pas.", True, "Comme les ultrasons !", ""),
    ("😴", "On n'entend plus rien du tout quand on dort.", False, "Le cerveau écoute toujours un peu !", ""),
    ("👀", "Nos deux yeux voient chacun une image un peu différente.", True, "Le cerveau les assemble pour voir en relief !", ""),
])

emo("animaux_emojis_3", "ANIMAUX", "🐾", ["🐾", "🦊", "🦉", "🐻", "🦔"], "10 ANIMAUX\nEN EMOJIS !",
    "Dix animaux cachés dans les émojis. Ouvre l'œil !", "QUEL\nANIMAL ?", [
    ("🌙🐺🎵", "Loup", "LE LOUP", "C'est le loup, qui hurle à la lune !"),
    ("🐝🐻🍯", "Ours brun", "L'OURS\nBRUN", "C'est l'ours brun, qui adore le miel !"),
    ("🌿🐨", "Koala", "LE KOALA", "C'est le koala, qui mange de l'eucalyptus !"),
    ("🌊🦦", "Loutre", "LA LOUTRE", "C'est la loutre, qui adore nager !"),
    ("🍌🐒", "Singe", "LE SINGE", "C'est le singe !"),
    ("🌵🦎", "Lézard", "LE LÉZARD", "C'est le lézard du désert !"),
    ("🦴🐕‍🦺", "Chien", "LE CHIEN", "C'est le chien, avec son os !"),
    ("🦡🌙", "Blaireau", "LE BLAIREAU", "C'est le blaireau, qui sort la nuit !"),
    ("🌳🦥", "Paresseux", "LE\nPARESSEUX", "C'est le paresseux, accroché à son arbre !"),
    ("🪵🦫", "Castor", "LE CASTOR", "C'est le castor, qui construit des barrages !"),
])

qcm("voyage_avion_qcm", "VOYAGE", "✈️", ["✈️", "🧳", "🛂", "🌍", "🗺️"], "10 QUESTIONS\nSUR LES VOYAGES !",
    "Dix questions pour les voyageurs. Attache ta ceinture !", [
    ("🛂", "Quel document faut-il souvent pour voyager hors de l'Europe ?", ["Un passeport", "Un ticket de cinéma", "Un carnet de notes", "Un permis de pêche"], 0, "Passeport", "Il faut un passeport !", ""),
    ("✈️", "Comment s'appelle la personne qui pilote un avion ?", ["Le pilote", "Le chauffeur", "Le capitaine de port", "Le contrôleur"], 0, "Pilote", "C'est le pilote !", ""),
    ("🕐", "Quand on voyage loin vers l'est ou l'ouest, on peut ressentir...", ["Le décalage horaire", "Le mal de dents", "Le hoquet", "La varicelle"], 0, "Décalage horaire", "Le décalage horaire !", ""),
    ("🗺️", "Comment s'appelle un livre rempli de cartes du monde ?", ["Un atlas", "Un dictionnaire", "Un roman", "Un agenda"], 0, "Atlas", "C'est un atlas !", ""),
    ("🗼", "Quel monument parisien accueille des millions de visiteurs chaque année ?", ["La tour Eiffel", "Le Colisée", "Big Ben", "La statue de la Liberté"], 0, "Tour Eiffel", "C'est la tour Eiffel !", ""),
    ("🧳", "Comment s'appelle le bagage qu'on garde avec soi dans l'avion ?", ["Le bagage cabine", "La soute", "Le coffre", "Le conteneur"], 0, "Bagage cabine", "C'est le bagage cabine !", ""),
    ("🎟️", "Comment s'appelle la carte qui permet de monter dans l'avion ?", ["La carte d'embarquement", "La carte vitale", "La carte postale", "La carte bleue"], 0, "Carte d'embarquement", "C'est la carte d'embarquement !", ""),
    ("🚢", "Comment appelle-t-on un grand bateau de vacances avec piscine ?", ["Un paquebot de croisière", "Un chalutier", "Un pédalo", "Un radeau"], 0, "Paquebot", "C'est un paquebot de croisière !", ""),
    ("🏨", "Comment s'appelle un hôtel pour les jeunes voyageurs à petit prix ?", ["Une auberge de jeunesse", "Un palace", "Un château", "Un manoir"], 0, "Auberge de jeunesse", "C'est une auberge de jeunesse !", ""),
    ("🛫", "Comment s'appelle la piste où les avions décollent ?", ["La piste de décollage", "Le quai", "Le parking", "La gare"], 0, "Piste", "C'est la piste de décollage !", ""),
])
