import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("grece_antique_qcm", "GRÈCE ANTIQUE", "🏛️", ["🏛️", "🏺", "⚡", "🦉", "🫒"], "10 QUESTIONS SUR\nLA GRÈCE ANTIQUE !",
    "Dix questions sur la Grèce antique. En route pour l'Olympe !", [
    ("🏅", "Dans quel pays sont nés les Jeux olympiques ?", ["Italie", "Grèce", "Égypte", "Turquie"], 1, "Grèce", "La Grèce !", ""),
    ("🏛️", "Quel temple domine l'Acropole d'Athènes ?", ["Le Parthénon", "Le Colisée", "Le Panthéon", "Le Louvre"], 0, "Parthénon", "Le Parthénon !", ""),
    ("🐴", "Quelle ruse a permis aux Grecs de prendre Troie ?", ["Un tunnel", "Un cheval de bois", "Un pont", "Une échelle"], 1, "Cheval de bois", "Le cheval de Troie !", ""),
    ("🦉", "Quelle déesse avait la chouette pour symbole ?", ["Aphrodite", "Athéna", "Héra", "Artémis"], 1, "Athéna", "Athéna !", ""),
    ("🗳️", "Quelle ville grecque a inventé la démocratie ?", ["Sparte", "Athènes", "Corinthe", "Thèbes"], 1, "Athènes", "Athènes !", ""),
    ("🛡️", "Quelle cité était célèbre pour ses guerriers ?", ["Athènes", "Sparte", "Delphes", "Olympie"], 1, "Sparte", "Sparte !", ""),
    ("📐", "Quel mathématicien grec a donné son nom à un théorème sur les triangles ?", ["Pythagore", "Platon", "Homère", "Socrate"], 0, "Pythagore", "Pythagore !", ""),
    ("📖", "Qui a écrit l'Iliade et l'Odyssée, selon la tradition ?", ["Homère", "Sophocle", "Aristote", "Ésope"], 0, "Homère", "Homère !", ""),
    ("🛁", "Qui aurait crié Eurêka dans son bain ?", ["Archimède", "Euclide", "Thalès", "Hippocrate"], 0, "Archimède", "Archimède !", ""),
    ("👨‍⚕️", "Quel médecin grec a donné son nom au serment des médecins ?", ["Galien", "Hippocrate", "Asclépios", "Socrate"], 1, "Hippocrate", "Hippocrate !", ""),
])

vf("chocolat_bonbons_vf", "VRAI OU FAUX", "🍫", ["🍫", "🍬", "🍭", "🍩", "🧁"], "VRAI OU FAUX :\nCHOCOLAT ET BONBONS !",
   "Vrai ou faux, chocolat et bonbons. Miam !", [
    ("🍫", "Le chocolat est fait à partir de fèves de cacao.", True, "Les fèves du cacaoyer !", ""),
    ("🐶", "Le chocolat est dangereux pour les chiens.", True, "À cause de la théobromine !", ""),
    ("🌳", "Le cacao pousse en Europe.", False, "Dans les pays chauds, près de l'équateur !", ""),
    ("🇨🇮", "La Côte d'Ivoire est le premier producteur de cacao au monde.", True, "Le numéro un !", ""),
    ("🤍", "Le chocolat blanc contient du cacao en poudre.", False, "Seulement du beurre de cacao !", ""),
    ("🍬", "La barbe à papa est faite presque uniquement de sucre.", True, "Du sucre filé !", ""),
    ("🍭", "Les Aztèques buvaient du chocolat.", True, "Une boisson amère et épicée !", ""),
    ("🦷", "Le sucre est le seul responsable des caries.", False, "Ce sont les bactéries qui s'en nourrissent !", ""),
    ("🍫", "Le chocolat fond à la température du corps humain.", True, "D'où le fondant en bouche !", ""),
    ("🐇", "Les lapins de Pâques en chocolat sont souvent creux.", True, "Pour être plus légers !", ""),
])

emo("metiers_emojis_2", "MÉTIERS EN EMOJIS", "🧑‍🔧", ["🧑‍🔧", "🧑‍🍳", "🧑‍🚒", "🧑‍🏫", "🧑‍🌾"], "10 MÉTIERS\nEN EMOJIS !",
    "Dix métiers cachés dans les émojis. Tu les trouves ?", "QUEL\nMÉTIER ?", [
    ("🐄🌾🚜", "Agriculteur", "AGRICULTEUR", "Agriculteur !"),
    ("🧵🪡👗", "Couturier", "COUTURIER", "Couturier !"),
    ("🎨🖌️🖼️", "Peintre", "PEINTRE", "Peintre !"),
    ("🧱🏗️🏠", "Maçon", "MAÇON", "Maçon !"),
    ("📰🎤✍️", "Journaliste", "JOURNALISTE", "Journaliste !"),
    ("🌹💐🌷", "Fleuriste", "FLEURISTE", "Fleuriste !"),
    ("🎥🎬⭐", "Réalisateur", "RÉALISATEUR", "Réalisateur !"),
    ("🐟🎣⛵", "Pêcheur", "PÊCHEUR", "Pêcheur !"),
    ("🛰️🌕🧑‍🚀", "Astronaute", "ASTRONAUTE", "Astronaute !"),
    ("🎻🎹🎼", "Musicien", "MUSICIEN", "Musicien !"),
])
