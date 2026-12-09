import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("art_qcm", "QUIZ ART", "🎨", ["🎨", "🖼️", "🖌️", "🗿", "🏛️"], "10 QUESTIONS D'ART :\nT'ES UN ARTISTE ?",
    "Dix questions d'art. T'es un artiste ?", [
    ("🖼️", "Qui a peint la Joconde ?", ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Picasso"], 1, "De Vinci", "Léonard de Vinci !", ""),
    ("🏛️", "Dans quel musée est exposée la Joconde ?", ["Le Louvre", "Orsay", "Le Prado", "Les Offices"], 0, "Le Louvre", "Au Louvre !", ""),
    ("🌻", "Qui a peint « Les Tournesols » ?", ["Monet", "Van Gogh", "Cézanne", "Renoir"], 1, "Van Gogh", "Van Gogh !", ""),
    ("🎨", "Quelles sont les trois couleurs primaires en peinture ?", ["Rouge, vert, bleu", "Rouge, jaune, bleu", "Noir, blanc, gris", "Orange, violet, vert"], 1, "Rouge jaune bleu", "Rouge, jaune et bleu !", ""),
    ("🌅", "Quel tableau de Monet a donné son nom à l'impressionnisme ?", ["Les Nymphéas", "Impression, soleil levant", "La Pie", "Les Coquelicots"], 1, "Impression", "Impression, soleil levant !", ""),
    ("🟦", "Picasso est le créateur de quel mouvement ?", ["Le surréalisme", "Le cubisme", "Le pop art", "Le fauvisme"], 1, "Cubisme", "Le cubisme ! Avec Braque !", ""),
    ("⛪", "Qui a peint le plafond de la chapelle Sixtine ?", ["Raphaël", "Michel-Ange", "Botticelli", "Le Caravage"], 1, "Michel-Ange", "Michel-Ange !", ""),
    ("🕰️", "Qui a peint les montres molles ?", ["Magritte", "Dali", "Miro", "Picasso"], 1, "Dali", "Salvador Dali !", "La Persistance de la mémoire."),
    ("🗿", "Qui a sculpté « Le Penseur » ?", ["Rodin", "Camille Claudel", "Giacometti", "Bernini"], 0, "Rodin", "Auguste Rodin !", ""),
    ("👂", "Quel peintre s'est coupé une partie de l'oreille ?", ["Gauguin", "Van Gogh", "Munch", "Matisse"], 1, "Van Gogh", "Van Gogh !", "1888."),
])

vf("cerveau_vf", "VRAI OU FAUX", "🧠", ["🧠", "💭", "😴", "💡", "🤯"], "VRAI OU FAUX :\nTON CERVEAU !",
   "Vrai ou faux, spécial cerveau. Ça va chauffer !", [
    ("😴", "On rêve toutes les nuits, même sans s'en souvenir.", True, "Toutes les nuits !", ""),
    ("🧠", "Le cerveau est composé à environ soixante-quinze pour cent d'eau.", True, "Environ trois quarts !", ""),
    ("🎵", "Écouter Mozart rend plus intelligent.", False, "L'effet Mozart est un mythe !", ""),
    ("🙃", "Les yeux voient le monde à l'envers, le cerveau le remet à l'endroit.", True, "Le cerveau corrige !", ""),
    ("🥶", "Manger une glace trop vite peut donner mal à la tête.", True, "Le « brain freeze » !", ""),
    ("👶", "On ne peut pas se chatouiller soi-même.", True, "Le cerveau anticipe le geste !", ""),
    ("🐠", "On a moins d'attention qu'un poisson rouge.", False, "Cette étude n'existe pas !", ""),
    ("😂", "Le rire est contagieux.", True, "Très contagieux !", ""),
    ("🫥", "Les gauchers utilisent seulement le cerveau droit.", False, "On utilise les deux côtés !", ""),
    ("💤", "Le cerveau se nettoie pendant le sommeil.", True, "Le système glymphatique !", ""),
])

emo("films_emojis_2", "QUIZ FILMS", "🍿", ["🍿", "🎬", "🎥", "⭐", "🎞️"], "10 FILMS EN EMOJIS :\nLE RETOUR !",
    "Dix films en émojis, le retour ! Tu les trouves ?", "QUEL EST\nCE FILM ?", [
    ("👽📞🏠", "E.T.", "E.T.", "E.T. ! Téléphone maison !"),
    ("🦈🏖️😱", "Les Dents mer", "LES DENTS\nDE LA MER", "Les Dents de la mer !"),
    ("🕷️🧑🏙️", "Spider-Man", "SPIDER-MAN", "Spider-Man !"),
    ("🧙💍🌋", "Seigneur", "LE SEIGNEUR\nDES ANNEAUX", "Le Seigneur des anneaux !"),
    ("👻🚫🔫", "Ghostbusters", "SOS FANTÔMES", "SOS Fantômes !"),
    ("🦍🏙️✈️", "King Kong", "KING KONG", "King Kong !"),
    ("🚗⏰⚡", "Retour futur", "RETOUR\nVERS LE FUTUR", "Retour vers le futur !"),
    ("🍫🏭🎩", "Charlie", "CHARLIE ET LA\nCHOCOLATERIE", "Charlie et la Chocolaterie !"),
    ("🧑‍🚀🌽🕳️⏳", "Interstellar", "INTERSTELLAR", "Interstellar !"),
    ("🃏🦇🌃", "Dark Knight", "THE DARK\nKNIGHT", "The Dark Knight !"),
])

qcm("jeux_societe_qcm", "JEUX", "🎲", ["🎲", "♟️", "🃏", "🧩", "🎯"], "10 QUESTIONS SUR\nLES JEUX DE SOCIÉTÉ !",
    "Dix questions sur les jeux de société. À toi de jouer !", [
    ("🎲", "Combien de faces a un dé classique ?", ["Quatre", "Six", "Huit", "Douze"], 1, "Six", "Six !", ""),
    ("♟️", "Aux échecs, quelle pièce ne se déplace qu'en L ?", ["Le fou", "La tour", "Le cavalier", "La dame"], 2, "Le cavalier", "Le cavalier !", ""),
    ("🃏", "Combien de cartes dans un jeu classique sans jokers ?", ["Trente-deux", "Cinquante-deux", "Cinquante-quatre", "Soixante"], 1, "52", "Cinquante-deux !", ""),
    ("♟️", "Combien de cases sur un échiquier ?", ["Quarante-neuf", "Soixante-quatre", "Quatre-vingt-un", "Cent"], 1, "64", "Soixante-quatre !", ""),
    ("🔤", "Au Scrabble, combien vaut la lettre Z ?", ["Cinq points", "Huit points", "Dix points", "Douze points"], 2, "10 points", "Dix points !", "Version française."),
    ("⚫", "Combien de pions chaque joueur a-t-il aux dames, sur un damier de cent cases ?", ["Douze", "Quinze", "Vingt", "Vingt-quatre"], 2, "Vingt", "Vingt !", ""),
    ("👑", "Aux échecs, comment s'appelle la fin de partie gagnante ?", ["Le pat", "L'échec et mat", "Le roque", "La promotion"], 1, "Échec et mat", "Échec et mat !", ""),
    ("🎯", "Combien vaut le centre d'une cible de fléchettes ?", ["Vingt-cinq", "Cinquante", "Soixante", "Cent"], 1, "50", "Cinquante !", "Bullseye."),
    ("🧩", "Combien de faces a un Rubik's Cube ?", ["Quatre", "Six", "Huit", "Neuf"], 1, "Six", "Six faces !", ""),
    ("♟️", "Aux échecs, quelle pièce peut faire le roque avec le roi ?", ["Le fou", "Le cavalier", "La tour", "La dame"], 2, "La tour", "La tour !", ""),
])
