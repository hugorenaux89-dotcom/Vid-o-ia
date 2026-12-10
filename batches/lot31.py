import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("bebes_animaux_qcm", "BÉBÉS ANIMAUX", "🐣", ["🐣", "🐥", "🐻", "🐴", "🐰"], "COMMENT S'APPELLENT\nLES BÉBÉS ?",
    "Dix questions sur les bébés des animaux. Trop mignon !", [
    ("🐴", "Comment s'appelle le petit du cheval ?", ["Le poulain", "Le veau", "L'agneau", "Le chevreau"], 0, "Poulain", "Le poulain !", ""),
    ("🐑", "Comment s'appelle le petit de la brebis ?", ["Le cabri", "L'agneau", "Le marcassin", "Le faon"], 1, "Agneau", "L'agneau !", ""),
    ("🐄", "Comment s'appelle le petit de la vache ?", ["Le veau", "Le poulain", "Le porcelet", "Le lapereau"], 0, "Veau", "Le veau !", ""),
    ("🦌", "Comment s'appelle le petit de la biche ?", ["Le faon", "Le louveteau", "Le renardeau", "Le chevreau"], 0, "Faon", "Le faon !", ""),
    ("🐗", "Comment s'appelle le petit du sanglier ?", ["Le porcelet", "Le marcassin", "Le goret", "Le lionceau"], 1, "Marcassin", "Le marcassin !", ""),
    ("🐐", "Comment s'appelle le petit de la chèvre ?", ["Le chevreau", "L'ânon", "Le veau", "L'agneau"], 0, "Chevreau", "Le chevreau !", ""),
    ("🐸", "Comment s'appelle le petit de la grenouille ?", ["La larve", "Le têtard", "L'alevin", "La chenille"], 1, "Têtard", "Le têtard !", ""),
    ("🦅", "Comment s'appelle le petit de l'aigle ?", ["L'aiglon", "Le poussin", "Le caneton", "Le pigeonneau"], 0, "Aiglon", "L'aiglon !", ""),
    ("🐟", "Comment s'appelle un bébé poisson ?", ["Le têtard", "L'alevin", "Le naissain", "Le poisseau"], 1, "Alevin", "L'alevin !", ""),
    ("🐇", "Comment s'appelle le petit du lièvre ?", ["Le lapereau", "Le levraut", "Le lièvreau", "Le lapin"], 1, "Levraut", "Le levraut !", ""),
])

qcm("cris_animaux_qcm", "CRIS DES ANIMAUX", "🦁", ["🦁", "🐘", "🐸", "🐍", "🦉"], "QUEL ANIMAL\nFAIT CE CRI ?",
    "Dix questions sur les cris des animaux. Tends l'oreille !", [
    ("🐱", "Le chat...", ["aboie", "miaule", "hennit", "brait"], 1, "Miaule", "Il miaule !", ""),
    ("🐴", "Le cheval...", ["hennit", "mugit", "bêle", "barrit"], 0, "Hennit", "Il hennit !", ""),
    ("🐑", "Le mouton...", ["bêle", "meugle", "glousse", "rugit"], 0, "Bêle", "Il bêle !", ""),
    ("🦁", "Le lion...", ["rugit", "barrit", "brame", "jappe"], 0, "Rugit", "Il rugit !", ""),
    ("🐘", "L'éléphant...", ["rugit", "barrit", "beugle", "siffle"], 1, "Barrit", "Il barrit !", ""),
    ("🐍", "Le serpent...", ["siffle", "coasse", "croasse", "hulule"], 0, "Siffle", "Il siffle !", ""),
    ("🐸", "La grenouille...", ["croasse", "coasse", "caquette", "glapit"], 1, "Coasse", "Elle coasse !", ""),
    ("🐦", "Le corbeau...", ["coasse", "croasse", "roucoule", "piaille"], 1, "Croasse", "Le corbeau croasse ! Croâ, croâ !", ""),
    ("🦌", "Le cerf...", ["brame", "barrit", "bêle", "grogne"], 0, "Brame", "Il brame !", ""),
    ("🐄", "La vache...", ["meugle", "bêle", "brait", "hennit"], 0, "Meugle", "Elle meugle !", ""),
])

vf("football_vf", "VRAI OU FAUX", "⚽", ["⚽", "🥅", "🏟️", "🏆", "👟"], "VRAI OU FAUX :\nLE FOOTBALL !",
   "Vrai ou faux, spécial foot. Coup d'envoi !", [
    ("⚽", "Une équipe de foot compte onze joueurs sur le terrain.", True, "Gardien compris !", ""),
    ("⏱️", "Un match dure quatre-vingt-dix minutes, hors arrêts de jeu.", True, "Deux mi-temps de quarante-cinq !", ""),
    ("🟥", "Un carton jaune signifie l'exclusion.", False, "C'est le carton rouge !", ""),
    ("🏆", "La France a gagné deux Coupes du monde.", True, "En quatre-vingt-dix-huit et deux mille dix-huit !", ""),
    ("🧤", "Le gardien peut prendre le ballon à la main partout sur le terrain.", False, "Seulement dans sa surface !", ""),
    ("🇧🇷", "Le Brésil a gagné cinq Coupes du monde.", True, "C'est le record !", ""),
    ("🥅", "Un penalty se tire à onze mètres du but.", True, "Onze mètres !", ""),
    ("🌍", "La première Coupe du monde a eu lieu en Uruguay.", True, "En mille neuf cent trente !", ""),
    ("🚩", "Un hors-jeu peut être sifflé sur une touche.", False, "Pas de hors-jeu sur une touche !", ""),
    ("⚽", "Le ballon officiel pèse plus d'un kilo.", False, "Environ quatre cent cinquante grammes !", ""),
])

txt("dictons", "DICTONS", "🌦️", ["🌦️", "🌱", "❄️", "🌞", "📜"], "COMPLÈTE\nCES 10 DICTONS !",
    "Dix dictons populaires à compléter. Tu les connais ?", "COMPLÈTE\nLE DICTON !", [
    ("En avril,\nne te découvre\npas d'un…", "En avril, ne te découvre pas d'un…", "🧵", "Fil", "FIL", "Fil ! En mai, fais ce qu'il te plaît !", None),
    ("Noël au balcon,\nPâques au…", "Noël au balcon, Pâques au…", "🔥", "Tison", "TISON", "Tison !", None),
    ("Une hirondelle\nne fait pas\nle…", "Une hirondelle ne fait pas le…", "🌸", "Printemps", "PRINTEMPS", "Printemps !", None),
    ("Pluie du matin\nn'arrête pas\nle…", "Pluie du matin n'arrête pas le…", "🚶", "Pèlerin", "PÈLERIN", "Pèlerin !", None),
    ("Qui sème le vent\nrécolte la…", "Qui sème le vent récolte la…", "🌪️", "Tempête", "TEMPÊTE", "Tempête !", None),
    ("Mieux vaut\ntard que…", "Mieux vaut tard que…", "⏰", "Jamais", "JAMAIS", "Jamais !", None),
    ("Tel père,\ntel…", "Tel père, tel…", "👦", "Fils", "FILS", "Fils !", None),
    ("Qui va à la chasse\nperd sa…", "Qui va à la chasse perd sa…", "🪑", "Place", "PLACE", "Qui va à la chasse perd sa place !", None),
    ("Les chiens\nne font pas\ndes…", "Les chiens ne font pas des…", "🐱", "Chats", "CHATS", "Chats !", None),
    ("Rien ne sert\nde courir, il faut\npartir à…", "Le dernier ! Rien ne sert de courir, il faut partir à…", "🐢", "Point", "POINT", "Point !", None),
], size=72)
