import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("pierres_precieuses_qcm", "PIERRES PRÉCIEUSES", "💎", ["💎", "💍", "👑", "✨", "⛏️"], "10 QUESTIONS\nQUI BRILLENT !",
    "Dix questions sur les pierres précieuses. Ça va briller !", [
    ("🔴", "De quelle couleur est un rubis ?", ["Rouge", "Vert", "Bleu", "Jaune"], 0, "Rouge", "Rouge !", ""),
    ("🟢", "Quelle pierre précieuse est verte ?", ["L'émeraude", "Le rubis", "Le saphir", "L'opale"], 0, "Émeraude", "L'émeraude !", ""),
    ("🔵", "Quelle pierre précieuse est le plus souvent bleue ?", ["Le saphir", "Le rubis", "L'émeraude", "L'ambre"], 0, "Saphir", "Le saphir !", ""),
    ("🟣", "De quelle couleur est l'améthyste ?", ["Violette", "Orange", "Blanche", "Noire"], 0, "Violette", "Violette !", ""),
    ("🦟", "Quelle matière dorée peut contenir des insectes très anciens ?", ["L'ambre", "Le jade", "Le quartz", "La perle"], 0, "Ambre", "L'ambre, de la résine fossile !", ""),
    ("🦪", "Quel animal fabrique les perles ?", ["L'huître", "Le crabe", "La méduse", "L'oursin"], 0, "Huître", "L'huître !", ""),
    ("🐉", "Quelle pierre verte est très précieuse en Chine ?", ["Le jade", "Le rubis", "Le saphir", "Le diamant"], 0, "Jade", "Le jade !", ""),
    ("🌈", "Quelle pierre brille de toutes les couleurs comme un arc-en-ciel ?", ["L'opale", "Le charbon", "Le granit", "La craie"], 0, "Opale", "L'opale !", ""),
    ("⚫", "Le diamant est fait du même élément que...", ["Le charbon", "Le fer", "Le sel", "L'or"], 0, "Charbon", "Le charbon, du carbone !", ""),
    ("⚖️", "Comment s'appelle un spécialiste qui taille les pierres précieuses ?", ["Un lapidaire", "Un orfèvre", "Un forgeron", "Un potier"], 0, "Lapidaire", "Un lapidaire !", ""),
])

vf("eau_etats_vf", "VRAI OU FAUX", "💧", ["💧", "🧊", "♨️", "☁️", "🌡️"], "VRAI OU FAUX :\nGLACE, EAU, VAPEUR !",
   "Vrai ou faux, spécial eau, glace et vapeur. Ça va chauffer !", [
    ("🧊", "L'eau gèle à zéro degré.", True, "À zéro degré Celsius !", ""),
    ("🌿", "La rosée du matin vient de la pluie de la nuit.", False, "C'est l'humidité de l'air qui se dépose au froid !", ""),
    ("👕", "Le linge sèche parce que l'eau s'évapore.", True, "L'eau part dans l'air sous forme de vapeur !", ""),
    ("🫖", "Une casserole d'eau avec un couvercle bout plus vite.", True, "Le couvercle garde la chaleur !", ""),
    ("🍼", "Une bouteille pleine d'eau peut éclater au congélateur.", True, "L'eau prend plus de place en gelant !", ""),
    ("🧂", "L'eau salée gèle plus difficilement que l'eau douce.", True, "C'est pour ça qu'on sale les routes l'hiver !", ""),
    ("☁️", "Les nuages sont faits de fumée.", False, "Ils sont faits de minuscules gouttes d'eau ou de glace !", ""),
    ("🪞", "La buée sur un miroir, c'est de la vapeur qui redevient de l'eau.", True, "C'est la condensation !", ""),
    ("🌍", "La plus grande partie de l'eau sur Terre est salée.", True, "Presque toute l'eau est dans les océans !", ""),
    ("🧊", "Le givre se forme quand la vapeur se transforme directement en glace.", True, "Sans passer par l'eau liquide !", ""),
])

emo("menage_emojis", "MÉNAGE", "🧹", ["🧹", "🧽", "🧺", "🫧", "🧼"], "10 OBJETS\nDU MÉNAGE !",
    "Dix objets du ménage cachés dans les émojis. On fait le grand nettoyage !", "QUEL\nOBJET ?", [
    ("🧹🍂", "Balai", "LE\nBALAI", "C'est le balai !"),
    ("🪣🧽💦", "Serpillière", "LA\nSERPILLIÈRE", "C'est la serpillière !"),
    ("🌀🔌💨", "Aspirateur", "L'ASPIRA-\nTEUR", "C'est l'aspirateur !"),
    ("👕🔥📐", "Fer à repasser", "LE FER À\nREPASSER", "C'est le fer à repasser !"),
    ("👚🪢🦀", "Pince à linge", "LA PINCE\nÀ LINGE", "C'est la pince à linge !"),
    ("🧺👕", "Panier à linge", "LE PANIER\nÀ LINGE", "C'est le panier à linge !"),
    ("🪶🧹", "Plumeau", "LE\nPLUMEAU", "C'est le plumeau !"),
    ("🍽️💦🫧", "Lave-vaisselle", "LE LAVE-\nVAISSELLE", "C'est le lave-vaisselle !"),
    ("🗑️♻️", "Poubelle", "LA\nPOUBELLE", "C'est la poubelle !"),
    ("🧤🧼", "Gants de ménage", "LES GANTS\nDE MÉNAGE", "Ce sont les gants de ménage !"),
])

qcm("bonjour_monde_qcm", "BONJOUR DU MONDE", "👋", ["👋", "🌍", "🗣️", "😊", "🌐"], "DIS BONJOUR\nDANS 10 LANGUES !",
    "Dix façons de dire bonjour dans le monde. Devine la langue !", [
    ("🇩🇪", "Comment dit-on bonjour en allemand ?", ["Guten Tag", "Buongiorno", "Bom dia", "Dzień dobry"], 0, "Guten Tag", "Guten Tag !", ""),
    ("🇮🇹", "Comment dit-on bonjour le matin en italien ?", ["Buongiorno", "Guten Morgen", "Bom dia", "Goedemorgen"], 0, "Buongiorno", "C'est bouone djorno, en italien !", ""),
    ("🇧🇷", "Comment dit-on bonjour le matin en portugais ?", ["Bom dia", "Buenos días", "Buongiorno", "God morgon"], 0, "Bom dia", "Bom dia !", ""),
    ("🇮🇳", "Quel salut se dit les mains jointes en Inde ?", ["Namasté", "Aloha", "Shalom", "Jambo"], 0, "Namasté", "Namasté !", ""),
    ("🌺", "Quel mot sert à dire bonjour à Hawaï ?", ["Aloha", "Salam", "Hallo", "Merhaba"], 0, "Aloha", "Aloha !", ""),
    ("🇰🇪", "Quel mot swahili veut dire bonjour au Kenya ?", ["Jambo", "Hej", "Ahoj", "Sawubona"], 0, "Jambo", "Jambo !", ""),
    ("🇷🇺", "Quel mot familier veut dire salut en russe ?", ["Privet", "Merhaba", "Hej", "Ahoj"], 0, "Privet", "Privet !", ""),
    ("🇸🇪", "Quel petit mot veut dire salut en suédois ?", ["Hej", "Hola", "Ciao", "Salut"], 0, "Hej", "Hej, qui se prononce hé !", ""),
    ("🇹🇷", "Comment dit-on bonjour en turc ?", ["Merhaba", "Namasté", "Aloha", "Privet"], 0, "Merhaba", "Merhaba !", ""),
    ("🇮🇱", "Quel mot hébreu veut dire à la fois bonjour et paix ?", ["Shalom", "Salam", "Jambo", "Aloha"], 0, "Shalom", "Shalom !", ""),
])
