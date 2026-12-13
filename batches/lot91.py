import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("montagnes_france_qcm", "MONTAGNES", "⛰️", ["⛰️", "🏔️", "🥾", "🇫🇷", "🐐"], "MONTAGNES\nDE FRANCE !",
    "Dix questions sur les montagnes de France. Chausse tes chaussures de marche !", [
    ("🌋", "Quel massif du centre de la France est fait d'anciens volcans ?", ["Le Massif central", "Le Jura", "Les Vosges", "Les Alpes"], 0, "Massif central", "C'est le Massif central !", ""),
    ("🚴", "Quel mont de Provence est célèbre dans le Tour de France ?", ["Le mont Ventoux", "Le mont Blanc", "Le Canigou", "Le mont Aigoual"], 0, "Ventoux", "C'est le mont Ventoux !", ""),
    ("🚡", "Quel célèbre sommet près de Chamonix porte un téléphérique très haut ?", ["L'Aiguille du Midi", "Le Vignemale", "Le Ballon d'Alsace", "Le Grand Colombier"], 0, "Aiguille du Midi", "C'est l'Aiguille du Midi !", ""),
    ("🧀", "Quel massif entre la France et la Suisse a donné son nom à une période des dinosaures ?", ["Le Jura", "Les Vosges", "Le Morvan", "Les Cévennes"], 0, "Jura", "C'est le Jura, comme le Jurassique !", ""),
    ("🇪🇸", "Quelle chaîne de montagnes sépare la France de l'Espagne ?", ["Les Pyrénées", "Les Alpes", "Le Jura", "Les Vosges"], 0, "Pyrénées", "Ce sont les Pyrénées !", ""),
    ("🐏", "Quel est le premier parc national créé en France, en 1963 ?", ["La Vanoise", "Les Écrins", "Le Mercantour", "Les Cévennes"], 0, "Vanoise", "C'est la Vanoise !", ""),
    ("🫏", "Dans quelles montagnes l'écrivain Stevenson a-t-il voyagé avec une ânesse ?", ["Les Cévennes", "Les Alpes", "Le Jura", "Les Pyrénées"], 0, "Cévennes", "Dans les Cévennes !", ""),
    ("🌲", "Quel massif d'Alsace et de Lorraine a des sommets appelés « ballons » ?", ["Les Vosges", "Le Jura", "Le Morvan", "Le Massif central"], 0, "Vosges", "Ce sont les Vosges !", ""),
    ("🇮🇹", "Quelle chaîne de montagnes est la plus haute de France ?", ["Les Alpes", "Les Pyrénées", "Le Massif central", "Le Jura"], 0, "Alpes", "Ce sont les Alpes !", ""),
    ("🏝️", "Sur quelle île française se trouve le piton des Neiges ?", ["La Réunion", "La Corse", "La Martinique", "La Guadeloupe"], 0, "Réunion", "À La Réunion !", ""),
])

vf("girafes_vf", "VRAI OU FAUX", "🦒", ["🦒", "🌳", "🌍", "😴", "💧"], "VRAI OU FAUX :\nLES GIRAFES !",
   "Vrai ou faux, spécial girafes. Lève bien la tête !", [
    ("👅", "La girafe peut se nettoyer les oreilles avec sa langue.", True, "Sa langue mesure environ cinquante centimètres !", ""),
    ("🦒", "Les cornes de la girafe sont recouvertes de peau et de poils.", True, "On les appelle des ossicônes !", ""),
    ("👶", "Un bébé girafe tombe de presque deux mètres à la naissance.", True, "Sa maman accouche debout !", ""),
    ("💧", "Les girafes doivent boire de l'eau tous les jours.", False, "Elles trouvent beaucoup d'eau dans les feuilles !", ""),
    ("🌳", "La girafe adore les feuilles d'acacia.", True, "Malgré leurs épines !", ""),
    ("🦶", "La girafe peut donner des coups de pied très puissants.", True, "Même un lion s'en méfie !", ""),
    ("🔇", "La girafe ne fait jamais aucun bruit.", False, "Elle fredonne, surtout la nuit !", ""),
    ("🐮", "La girafe rumine comme la vache.", True, "Elle mâche plusieurs fois sa nourriture !", ""),
    ("🟫", "Toutes les girafes ont exactement les mêmes taches.", False, "Chaque girafe a ses propres taches !", ""),
    ("🏃", "La girafe peut courir plus vite qu'un cheval de course.", False, "Elle est rapide, mais un peu moins !", ""),
])

emo("musee_emojis", "MUSÉE", "🏛️", ["🏛️", "🖼️", "🗿", "🦖", "🎟️"], "10 TRUCS\nDU MUSÉE !",
    "Dix choses du musée cachées dans les émojis. Chut, on ne touche pas !", "QUOI ?", [
    ("🖼️🎨🧑‍🎨", "Tableau", "LE\nTABLEAU", "C'est le tableau !"),
    ("🗿🏛️🪨", "Statue", "LA STATUE", "C'est la statue !"),
    ("🦖🦴🏛️", "Squelette de dinosaure", "LE SQUELETTE\nDE DINOSAURE", "C'est le squelette de dinosaure !"),
    ("🎧🗣️🏛️", "Audioguide", "L'AUDIO-\nGUIDE", "C'est l'audioguide !"),
    ("🪟💎🔒", "Vitrine", "LA\nVITRINE", "C'est la vitrine !"),
    ("👮🏛️👀", "Gardien", "LE GARDIEN\nDU MUSÉE", "C'est le gardien du musée !"),
    ("🚫✋🖼️", "Ne pas toucher", "NE PAS\nTOUCHER", "C'est interdit de toucher !"),
    ("🗺️🏛️📍", "Plan du musée", "LE PLAN\nDU MUSÉE", "C'est le plan du musée !"),
    ("🛍️🏛️🎁", "Boutique", "LA BOUTIQUE\nDU MUSÉE", "C'est la boutique du musée !"),
    ("🧑‍🏫👥🏛️", "Visite guidée", "LA VISITE\nGUIDÉE", "C'est la visite guidée !"),
])

qcm("grands_nombres_qcm", "NOMBRES", "🔢", ["🔢", "♾️", "🧮", "💯", "🧠"], "LES TRÈS\nGRANDS NOMBRES !",
    "Dix questions sur les grands nombres. Ça donne le vertige !", [
    ("0️⃣", "Combien de zéros y a-t-il dans un million ?", ["6", "5", "7", "9"], 0, "6", "Six zéros !", ""),
    ("✖️", "Combien font mille fois mille ?", ["Un million", "Cent mille", "Dix mille", "Un milliard"], 0, "Un million", "Un million !", ""),
    ("🔎", "Comment appelle-t-on un 1 suivi de cent zéros ?", ["Un gogol", "Un infini", "Un trillion", "Un zillion"], 0, "Gogol", "Un gogol !", ""),
    ("🔟", "Combien de zéros y a-t-il dans cent mille ?", ["5", "4", "6", "3"], 0, "5", "Cinq zéros !", ""),
    ("💯", "Combien y a-t-il de centaines dans mille ?", ["10", "100", "1 000", "5"], 0, "10", "Dix centaines !", ""),
    ("🌍", "Combien d'habitants environ compte la Terre ?", ["8 milliards", "800 millions", "80 milliards", "1 milliard"], 0, "8 milliards", "Environ huit milliards !", ""),
    ("⏳", "Combien de jours font environ un million de secondes ?", ["Environ 11 jours", "Environ 1 an", "Environ 1 jour", "Environ 100 jours"], 0, "11 jours", "Environ onze jours et demi !", ""),
    ("🧮", "Quel nombre vient juste après neuf cent quatre-vingt-dix-neuf mille neuf cent quatre-vingt-dix-neuf ?", ["Un million", "Dix mille", "Cent mille", "Un milliard"], 0, "Un million", "Un million !", ""),
    ("🌌", "Combien d'étoiles environ compte notre galaxie ?", ["Des centaines de milliards", "Mille", "Un million", "Cent"], 0, "Centaines de milliards", "Des centaines de milliards !", ""),
    ("💶", "Combien de billets de cent euros faut-il pour faire un million d'euros ?", ["10 000", "1 000", "100 000", "100"], 0, "10 000", "Dix mille billets !", ""),
])
