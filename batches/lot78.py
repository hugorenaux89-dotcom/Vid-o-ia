import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("anglicismes_qcm", "EN FRANÇAIS !", "🇫🇷", ["🇫🇷", "🇬🇧", "💬", "📖", "🔤"], "DIS-LE\nEN FRANÇAIS !",
    "Dix mots anglais très utilisés. Comment les dire en français ?", [
    ("📧", "Comment dit-on « e-mail » en bon français ?", ["Un courriel", "Un télégramme", "Un colis", "Un mémo"], 0, "Courriel", "Un courriel !", ""),
    ("#️⃣", "Comment dit-on « hashtag » en français ?", ["Un mot-dièse", "Un mot-croix", "Un mot-grille", "Un mot-clé-dièse"], 0, "Mot-dièse", "Un mot-dièse !", ""),
    ("🙊", "Comment dit-on « spoiler » une histoire, en français québécois ?", ["Divulgâcher", "Raconter", "Abîmer", "Résumer"], 0, "Divulgâcher", "Divulgâcher, divulguer et gâcher !", ""),
    ("🧠", "Comment dit-on « brainstorming » en français ?", ["Un remue-méninges", "Un casse-tête", "Un tourne-cerveau", "Un mal de tête"], 0, "Remue-méninges", "Un remue-méninges !", ""),
    ("📰", "Comment dit-on « newsletter » en français ?", ["Une infolettre", "Une gazette", "Une affiche", "Un tract"], 0, "Infolettre", "Une infolettre !", ""),
    ("🍿", "Comment dit-on « fast-food » en français ?", ["La restauration rapide", "La cuisine lente", "Le repas pressé", "La nourriture volante"], 0, "Restauration rapide", "La restauration rapide !", ""),
    ("💻", "Comment dit-on « software » en français ?", ["Un logiciel", "Un clavier", "Un écran", "Un câble"], 0, "Logiciel", "Un logiciel !", ""),
    ("🎧", "Comment dit-on « podcast » en français ?", ["Un balado", "Un disque", "Une cassette", "Une radio"], 0, "Balado", "Un balado, au Québec !", ""),
    ("🏷️", "Comment dit-on « discount » en français ?", ["Une remise", "Un impôt", "Une facture", "Un pourboire"], 0, "Remise", "Une remise, ou un rabais !", ""),
    ("📱", "Comment dit-on « selfie » en français québécois ?", ["Un égoportrait", "Un autoportrait volant", "Un photomaton", "Un miroir"], 0, "Égoportrait", "Un égoportrait !", ""),
])

vf("toilettes_histoire_vf", "VRAI OU FAUX", "🚽", ["🚽", "🧻", "🏛️", "🚿", "😂"], "VRAI OU FAUX :\nL'HISTOIRE DES TOILETTES !",
   "Vrai ou faux, spécial histoire des toilettes. Ça va être drôle !", [
    ("🏛️", "Les Romains avaient des toilettes publiques où l'on s'asseyait côte à côte.", True, "Et ils discutaient ensemble !", ""),
    ("🧽", "Les Romains utilisaient une éponge sur un bâton à la place du papier.", True, "Le tersorium, partagé par tout le monde !", ""),
    ("🏰", "Dans les châteaux forts, les toilettes donnaient parfois directement dans le vide.", True, "Ça tombait dans les douves !", ""),
    ("🪟", "Au Moyen Âge, on vidait parfois les pots de chambre par la fenêtre.", True, "Gare à toi si tu passais en dessous !", ""),
    ("👑", "Le roi Louis XIV recevait parfois des visiteurs assis sur sa chaise percée.", True, "C'était un honneur d'être reçu ainsi !", ""),
    ("🚽", "La chasse d'eau a été inventée il y a moins de cinquante ans.", False, "Les premières datent de plus de quatre cents ans !", ""),
    ("📅", "Il existe une journée mondiale des toilettes.", True, "Le dix-neuf novembre !", ""),
    ("🌍", "Tout le monde sur Terre a accès à des toilettes.", False, "Des millions de personnes n'en ont pas encore !", ""),
    ("🛰️", "Les astronautes utilisent des toilettes qui aspirent comme un aspirateur.", True, "Sans gravité, il faut aspirer !", ""),
    ("🧻", "Le rouleau de papier toilette s'utilise dans le même sens partout.", False, "Les gens se disputent toujours : par-dessus ou par-dessous !", ""),
])

emo("salle_sport_emojis", "SALLE DE SPORT", "🏋️", ["🏋️", "💪", "🚴", "🧘", "⏱️"], "10 OBJETS DE LA\nSALLE DE SPORT !",
    "Dix objets de la salle de sport cachés dans les émojis. On transpire !", "QUEL\nOBJET ?", [
    ("🏋️⚫⚫", "Haltères", "LES\nHALTÈRES", "Ce sont les haltères !"),
    ("🏃🔁⬛", "Tapis de course", "LE TAPIS\nDE COURSE", "C'est le tapis de course !"),
    ("🚴🏠", "Vélo d'appartement", "LE VÉLO\nD'APPARTEMENT", "C'est le vélo d'appartement !"),
    ("🧘🟪", "Tapis de yoga", "LE TAPIS\nDE YOGA", "C'est le tapis de yoga !"),
    ("⚽🟦🧘", "Ballon de gym", "LE BALLON\nDE GYM", "C'est le gros ballon de gym !"),
    ("⏱️🏁", "Chronomètre", "LE CHRONO-\nMÈTRE", "C'est le chronomètre !"),
    ("😗🎵📣", "Sifflet", "LE\nSIFFLET", "C'est le sifflet du coach !"),
    ("🥊🥊", "Gants de boxe", "LES GANTS\nDE BOXE", "Ce sont les gants de boxe !"),
    ("🧗🧱", "Mur d'escalade", "LE MUR\nD'ESCALADE", "C'est le mur d'escalade !"),
    ("🚣🏠", "Rameur", "LE\nRAMEUR", "C'est le rameur !"),
])

qcm("maths_curiosites_qcm", "MATHS MAGIQUES", "🧮", ["🧮", "➗", "📐", "🔢", "🎲"], "10 CURIOSITÉS\nDES MATHS !",
    "Dix curiosités des mathématiques. Ça va faire chauffer tes neurones !", [
    ("🎲", "Sur un dé classique, combien font deux faces opposées additionnées ?", ["7", "6", "10", "12"], 0, "7", "Toujours sept !", ""),
    ("💯", "Combien de centaines y a-t-il dans mille ?", ["10", "100", "5", "1"], 0, "10", "Dix centaines !", ""),
    ("🍕", "Comment s'appelle la moitié d'une moitié ?", ["Un quart", "Un tiers", "Un demi", "Un double"], 0, "Un quart", "Un quart !", ""),
    ("🇮🇳", "Dans quel pays le chiffre zéro a-t-il été inventé comme un vrai nombre ?", ["En Inde", "En France", "Au Brésil", "En Norvège"], 0, "Inde", "C'est en Inde, il y a très longtemps !", ""),
    ("🔢", "Quel est le plus petit nombre entier positif ?", ["1", "0,5", "10", "2"], 0, "1", "Un !", ""),
    ("➕", "Comment s'appelle le résultat d'une addition ?", ["La somme", "Le produit", "Le quotient", "La différence"], 0, "Somme", "La somme !", ""),
    ("✖️", "Comment s'appelle le résultat d'une multiplication ?", ["Le produit", "La somme", "Le reste", "La différence"], 0, "Produit", "Le produit !", ""),
    ("➗", "Comment s'appelle le résultat d'une division ?", ["Le quotient", "La somme", "Le produit", "Le total"], 0, "Quotient", "Le quotient !", ""),
    ("1️⃣1️⃣", "Que donne onze fois onze ?", ["121", "111", "112", "1111"], 0, "121", "Cent vingt et un !", ""),
    ("✨", "Que donne 111 fois 111 ?", ["12 321", "11 111", "12 221", "13 331"], 0, "12 321", "Douze mille trois cent vingt et un, un nombre miroir !", ""),
])
