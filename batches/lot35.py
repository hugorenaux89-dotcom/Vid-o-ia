import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("geometrie_qcm", "GÉOMÉTRIE", "📐", ["📐", "🔺", "⭕", "🟦", "📏"], "10 QUESTIONS\nDE GÉOMÉTRIE !",
    "Dix questions de géométrie. Sors ton compas !", [
    ("🔺", "Combien de côtés a un triangle ?", ["2", "3", "4", "5"], 1, "3", "Trois côtés, évidemment !", ""),
    ("🟦", "Combien d'angles droits a un carré ?", ["2", "3", "4", "0"], 2, "4", "Quatre angles droits !", ""),
    ("⬡", "Combien de côtés a un hexagone ?", ["5", "6", "7", "8"], 1, "6", "Six côtés, comme les alvéoles des abeilles !", ""),
    ("🛑", "Quelle forme a le panneau stop ?", ["Hexagone", "Octogone", "Cercle", "Losange"], 1, "Octogone", "C'est un octogone, huit côtés !", ""),
    ("📐", "Combien mesure un angle droit ?", ["45°", "90°", "180°", "360°"], 1, "90°", "Quatre-vingt-dix degrés !", ""),
    ("⭕", "Comment s'appelle la distance du centre au bord d'un cercle ?", ["Le diamètre", "Le rayon", "Le périmètre", "L'arc"], 1, "Le rayon", "C'est le rayon !", ""),
    ("🔺", "Quelle est la somme des angles d'un triangle ?", ["90°", "180°", "270°", "360°"], 1, "180°", "Cent quatre-vingts degrés, toujours !", ""),
    ("🎲", "Combien de faces a un cube ?", ["4", "6", "8", "12"], 1, "6", "Six faces, comme un dé !", ""),
    ("🔷", "Combien de sommets a un cube ?", ["6", "8", "10", "12"], 1, "8", "Huit sommets !", ""),
    ("🥧", "Quel nombre utilise-t-on pour calculer le périmètre d'un cercle ?", ["Pi", "Phi", "Zéro", "Dix"], 0, "Pi", "Le nombre pi, environ trois virgule quatorze !", ""),
])

vf("jeux_video_vf", "VRAI OU FAUX", "🎮", ["🎮", "🕹️", "👾", "🏆", "💾"], "VRAI OU FAUX :\nLES JEUX VIDÉO !",
   "Vrai ou faux, spécial jeux vidéo. Appuie sur start !", [
    ("🕹️", "Les premiers jeux vidéo datent des années cinquante.", True, "Vrai ! Dès la fin des années cinquante !", ""),
    ("🏓", "L'un des premiers jeux d'arcade célèbres imitait le tennis de table.", True, "Vrai ! Un simple jeu de raquettes !", ""),
    ("🏆", "Il existe des compétitions de jeux vidéo avec des millions de dollars à gagner.", True, "Vrai ! C'est l'e-sport !", ""),
    ("👀", "Jouer aux jeux vidéo rend forcément aveugle.", False, "Faux ! Mais il faut faire des pauses pour les yeux !", ""),
    ("🎮", "La manette a été inventée avant le jeu vidéo.", False, "Faux ! Elle est arrivée avec les consoles !", ""),
    ("💾", "Les anciennes cartouches de jeu ne contenaient presque pas de mémoire.", True, "Vrai ! Quelques kilo-octets seulement !", ""),
    ("🧠", "Certains jeux vidéo peuvent améliorer les réflexes.", True, "Vrai ! Selon plusieurs études !", ""),
    ("🇯🇵", "Le Japon est un grand pays du jeu vidéo.", True, "Vrai ! De nombreuses consoles y sont nées !", ""),
    ("📱", "Aujourd'hui, la majorité des joueurs jouent sur téléphone.", True, "Vrai ! Le mobile est numéro un !", ""),
    ("👾", "Le mot pixel vient de l'anglais picture element.", True, "Vrai ! Élément d'image !", ""),
])

qcm("ecole_qcm", "SPÉCIAL ÉCOLE", "🏫", ["🏫", "✏️", "📚", "🎒", "📏"], "T'AS BIEN SUIVI\nÀ L'ÉCOLE ?",
    "Dix questions de l'école primaire. T'avais bien suivi ?", [
    ("📏", "Combien de centimètres dans un mètre ?", ["10", "100", "1000", "50"], 1, "100", "Cent centimètres !", ""),
    ("⚖️", "Combien de grammes dans un kilogramme ?", ["100", "500", "1000", "10000"], 2, "1000", "Mille grammes !", ""),
    ("🔤", "Combien de lettres compte l'alphabet français ?", ["24", "25", "26", "28"], 2, "26", "Vingt-six lettres !", ""),
    ("🅰️", "Combien de voyelles dans l'alphabet, avec le Y ?", ["5", "6", "7", "8"], 1, "6", "Six voyelles, avec le Y !", ""),
    ("✖️", "Combien font sept fois huit ?", ["54", "56", "58", "64"], 1, "56", "Cinquante-six !", ""),
    ("🌍", "Quel est le plus grand océan du monde ?", ["Atlantique", "Indien", "Pacifique", "Arctique"], 2, "Pacifique", "L'océan Pacifique !", ""),
    ("📖", "Comment appelle-t-on un mot qui veut dire le contraire ?", ["Un synonyme", "Un antonyme", "Un homonyme", "Un pronom"], 1, "Antonyme", "Un antonyme !", ""),
    ("🧪", "À quelle température l'eau bout-elle au niveau de la mer ?", ["50°", "90°", "100°", "120°"], 2, "100°", "Cent degrés !", ""),
    ("🗺️", "Combien de continents compte-t-on habituellement en France ?", ["4", "5", "6", "7"], 1, "5", "Cinq continents, comme les anneaux olympiques !", ""),
    ("⏳", "Combien d'années dans un siècle ?", ["10", "50", "100", "1000"], 2, "100", "Cent ans !", ""),
])

emo("sports_emojis_2", "SPORTS EN EMOJIS", "🏅", ["🏅", "⚽", "🏀", "🎾", "🥊"], "10 SPORTS\nEN EMOJIS !",
    "Dix sports cachés dans les émojis. À toi de jouer !", "QUEL\nSPORT ?", [
    ("🏊‍♂️🚴‍♂️🏃‍♂️", "Triathlon", "LE TRIATHLON", "C'est le triathlon !"),
    ("🏓🏠", "Ping-pong", "TENNIS\nDE TABLE", "C'est le tennis de table !"),
    ("🏔️🎿", "Ski", "LE SKI", "C'est le ski !"),
    ("🪂☁️", "Parachutisme", "PARACHUTISME", "C'est le parachutisme !"),
    ("🥋🤼", "Judo", "LE JUDO", "C'est le judo !"),
    ("⛸️💃", "Patinage", "PATINAGE\nARTISTIQUE", "Le patinage artistique !"),
    ("🏋️💪", "Haltérophilie", "HALTÉROPHILIE", "C'est l'haltérophilie !"),
    ("🧗🪨", "Escalade", "L'ESCALADE", "C'est l'escalade !"),
    ("🏉🥚", "Rugby", "LE RUGBY", "C'est le rugby, avec son ballon ovale !"),
    ("🛹🛣️", "Skateboard", "LE SKATE", "C'est le skateboard !"),
])
