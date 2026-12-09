import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("noel_qcm", "QUIZ NOËL", "🎄", ["🎄", "🎅", "🎁", "⛄", "🦌"], "10 QUESTIONS\nSPÉCIAL NOËL !",
    "Dix questions spécial Noël. Ho ho ho !", [
    ("🎅", "De quelle couleur est le costume du Père Noël ?", ["Vert", "Rouge et blanc", "Bleu", "Jaune"], 1, "Rouge", "Rouge et blanc !", ""),
    ("🦌", "Comment s'appelle le renne au nez rouge ?", ["Tornade", "Rudolph", "Comète", "Éclair"], 1, "Rudolph", "Rudolph !", ""),
    ("📅", "Quel jour fête-t-on Noël ?", ["Le vingt-quatre", "Le vingt-cinq décembre", "Le premier janvier", "Le six janvier"], 1, "25 décembre", "Le vingt-cinq décembre !", ""),
    ("🎄", "Quel pays a popularisé le sapin de Noël ?", ["La France", "L'Allemagne", "L'Italie", "La Suède"], 1, "Allemagne", "L'Allemagne !", ""),
    ("🍫", "Quel calendrier fait patienter jusqu'à Noël ?", ["Le calendrier lunaire", "Le calendrier de l'Avent", "Le calendrier maya", "Le calendrier grégorien"], 1, "De l'Avent", "Le calendrier de l'Avent !", ""),
    ("🪵", "Quel dessert de Noël a la forme d'un tronc ?", ["La galette", "La bûche", "Le pudding", "Le panettone"], 1, "La bûche", "La bûche !", ""),
    ("🌍", "Dans quel pays vit le Père Noël, selon la tradition finlandaise ?", ["Au Canada", "En Finlande", "En Islande", "En Russie"], 1, "Finlande", "En Finlande ! En Laponie !", ""),
    ("🦌", "Combien de rennes tirent le traîneau, sans Rudolph ?", ["Quatre", "Six", "Huit", "Dix"], 2, "Huit", "Huit !", ""),
    ("🇮🇹", "Quelle sorcière apporte les cadeaux en Italie ?", ["Baba Yaga", "La Befana", "Morgane", "Circé"], 1, "La Befana", "La Befana !", "6 janvier."),
    ("🎶", "En quelle langue a été écrit à l'origine « Douce nuit » ?", ["Anglais", "Allemand", "Français", "Latin"], 1, "Allemand", "En allemand ! Stille Nacht !", "1818, Autriche."),
])

vf("legendes_vf", "VRAI OU FAUX", "🕵️", ["🕵️", "❓", "🤫", "🧐", "💥"], "LÉGENDES :\nVRAI OU FAUX ?",
   "Légendes et idées reçues. Vrai ou faux ?", [
    ("🍬", "Le sucre rend les enfants hyperactifs.", False, "Les études ne le montrent pas !", ""),
    ("🥕", "Les carottes améliorent la vue la nuit.", False, "C'était de la propagande de guerre !", ""),
    ("⚡", "On peut survivre à la foudre.", True, "La plupart des victimes survivent !", ""),
    ("🐂", "Le rouge énerve les taureaux.", False, "Ils voient mal le rouge, c'est le mouvement !", ""),
    ("🍫", "Le chocolat donne des boutons.", False, "Aucun lien prouvé !", ""),
    ("💧", "Il faut attendre deux heures après manger pour se baigner.", False, "Aucune règle scientifique !", ""),
    ("🧠", "On a cinq sens seulement.", False, "Bien plus : équilibre, chaleur…", ""),
    ("🦴", "Craquer ses doigts donne de l'arthrose.", False, "Aucun lien prouvé !", ""),
    ("🐛", "Un ver de terre coupé en deux donne deux vers.", False, "Le plus souvent, non !", ""),
    ("🌙", "La pleine lune fait naître plus de bébés.", False, "Les statistiques disent non !", ""),
])

emo("pays_emojis_2", "PAYS EN EMOJIS", "🧳", ["🧳", "✈️", "🌍", "📍", "🗺️"], "10 PAYS EN EMOJIS :\nLE RETOUR !",
    "Dix pays en émojis, le retour ! Tu les trouves ?", "QUEL EST\nCE PAYS ?", [
    ("🍁🏒🫎", "Canada", "CANADA", "Le Canada !"),
    ("🍺🥨🏰", "Allemagne", "ALLEMAGNE", "L'Allemagne !"),
    ("💃🥘🐂", "Espagne", "ESPAGNE", "L'Espagne !"),
    ("🗽🍔🏈", "États-Unis", "ÉTATS-UNIS", "Les États-Unis !"),
    ("⚽☕🎭🌴", "Brésil", "BRÉSIL", "Le Brésil !"),
    ("🏔️🧀⌚", "Suisse", "SUISSE", "La Suisse !"),
    ("🐨🦘🏝️", "Australie", "AUSTRALIE", "L'Australie !"),
    ("🕌🐪🫖", "Maroc", "MAROC", "Le Maroc !"),
    ("🐘🛕🍛", "Inde", "INDE", "L'Inde !"),
    ("🌋🧊🐴", "Islande", "ISLANDE", "L'Islande !"),
])
