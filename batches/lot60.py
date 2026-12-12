import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("far_west_qcm", "FAR WEST", "🤠", ["🤠", "🐎", "🌵", "⭐", "🏜️"], "10 QUESTIONS\nSUR LE FAR WEST !",
    "Dix questions sur le Far West. Selle ton cheval, c'est parti !", [
    ("⭐", "Comment s'appelle le chef de la police d'une petite ville du Far West ?", ["Le shérif", "Le maire", "Le juge", "Le capitaine"], 0, "Shérif", "C'est le shérif !", ""),
    ("🍺", "Comment s'appelle le bar typique des villes de cow-boys ?", ["Le saloon", "Le bistrot", "Le pub", "La taverne"], 0, "Saloon", "C'est le saloon !", ""),
    ("🐎", "Comment s'appelle la grande voiture tirée par des chevaux qui transportait les voyageurs ?", ["La diligence", "Le carrosse", "La charrette", "Le traîneau"], 0, "Diligence", "C'est la diligence !", ""),
    ("⛏️", "Comment appelle-t-on la grande course aux pépites en Californie vers 1850 ?", ["La ruée vers l'or", "La course au trésor", "La chasse à l'argent", "La fièvre du diamant"], 0, "Ruée vers l'or", "C'est la ruée vers l'or !", ""),
    ("🦬", "Quel grand animal à bosse vivait en immenses troupeaux dans les plaines ?", ["Le bison", "Le chameau", "L'éléphant", "Le rhinocéros"], 0, "Bison", "C'est le bison !", ""),
    ("🚂", "Quelle invention a permis de traverser l'Amérique d'est en ouest en quelques jours ?", ["Le chemin de fer", "L'avion", "La voiture", "La fusée"], 0, "Chemin de fer", "Le chemin de fer !", ""),
    ("🌵", "Quelle plante piquante est le symbole des déserts du Far West ?", ["Le cactus", "La rose", "Le sapin", "Le bambou"], 0, "Cactus", "Le cactus !", ""),
    ("👢", "Que portent les cow-boys aux talons de leurs bottes pour faire avancer le cheval ?", ["Des éperons", "Des clochettes", "Des roulettes", "Des clous"], 0, "Éperons", "Ce sont des éperons, pour guider le cheval !", ""),
    ("🐄", "Quel était le travail principal des cow-boys ?", ["Garder et déplacer les troupeaux de vaches", "Construire des maisons", "Pêcher en mer", "Cultiver le riz"], 0, "Garder les vaches", "Garder les troupeaux de vaches !", ""),
    ("🌾", "Comment appelle-t-on les boules d'herbes sèches qui roulent dans le désert ?", ["Les virevoltants", "Les pelotes", "Les foins", "Les buissons volants"], 0, "Virevoltants", "Ce sont les virevoltants !", ""),
])

vf("oeufs_vf", "VRAI OU FAUX", "🥚", ["🥚", "🐣", "🐔", "🍳", "🧺"], "VRAI OU FAUX :\nLES ŒUFS !",
   "Vrai ou faux, spécial œufs. Attention, ça casse !", [
    ("🥚", "La couleur de la coquille dépend de la race de la poule.", True, "Blanc ou roux, l'intérieur est pareil !", ""),
    ("💧", "Un œuf très frais coule au fond d'un verre d'eau.", True, "Un vieil œuf a plus d'air et remonte !", ""),
    ("🐓", "Une poule a besoin d'un coq pour pondre des œufs.", False, "Elle pond sans coq, mais les œufs ne donnent pas de poussin !", ""),
    ("🦤", "L'œuf d'autruche est le plus gros œuf d'oiseau actuel.", True, "Il pèse autant qu'une vingtaine d'œufs de poule !", ""),
    ("🌀", "Un œuf dur tourne plus facilement sur lui-même qu'un œuf cru.", True, "Le liquide de l'œuf cru le freine !", ""),
    ("🐟", "Les poissons pondent aussi des œufs.", True, "Les œufs de poisson s'appellent souvent des œufs ou du frai !", ""),
    ("🍳", "Le blanc d'œuf est blanc même avant la cuisson.", False, "Il est transparent quand il est cru !", ""),
    ("🐣", "Le poussin perce sa coquille grâce à une petite dent sur son bec.", True, "C'est la dent de l'œuf, qui tombe ensuite !", ""),
    ("🥚", "Une poule pond environ un œuf par jour au maximum.", True, "Rarement plus d'un œuf en vingt-quatre heures !", ""),
    ("🧊", "La coquille d'un œuf est complètement imperméable.", False, "Elle a des milliers de petits trous qui laissent passer l'air !", ""),
])

emo("fournitures_ecole_emojis", "ÉCOLE", "✏️", ["✏️", "📚", "📏", "🎒", "🏫"], "10 FOURNITURES\nEN EMOJIS !",
    "Dix fournitures scolaires cachées dans les émojis. Prépare ton sac !", "QU'EST-CE\nQUE C'EST ?", [
    ("✏️🔪🔄", "Taille-crayon", "LE TAILLE-\nCRAYON", "C'est le taille-crayon !"),
    ("✏️❌🧽", "Gomme", "LA GOMME", "C'est la gomme !"),
    ("📏📐", "Règle", "LA RÈGLE", "C'est la règle !"),
    ("⭕📍✏️", "Compas", "LE COMPAS", "C'est le compas !"),
    ("🖊️🖍️👝", "Trousse", "LA TROUSSE", "C'est la trousse !"),
    ("📄📄📓", "Cahier", "LE CAHIER", "C'est le cahier !"),
    ("🔢➕🖩", "Calculatrice", "LA\nCALCULATRICE", "C'est la calculatrice !"),
    ("🫙📄🤝", "Colle", "LE BÂTON\nDE COLLE", "C'est le bâton de colle !"),
    ("🌈🖍️", "Feutres", "LES\nFEUTRES", "Ce sont les feutres de couleur !"),
    ("📅📝📚", "Agenda", "L'AGENDA", "C'est l'agenda, pour noter les devoirs !"),
])

qcm("plats_regions_qcm", "PLATS DE FRANCE", "🍽️", ["🍽️", "🥘", "🧀", "🥖", "🍷"], "10 QUESTIONS\nPLATS DE NOS RÉGIONS !",
    "Dix questions sur les plats de nos régions. À table !", [
    ("🫘", "Quel plat de haricots blancs et de saucisses vient du Sud-Ouest ?", ["Le cassoulet", "La paella", "Le chili", "Le couscous"], 0, "Cassoulet", "C'est le cassoulet !", ""),
    ("🥧", "Quelle tarte aux œufs, crème et lardons vient de l'Est de la France ?", ["La quiche lorraine", "La tarte Tatin", "La pissaladière", "Le clafoutis"], 0, "Quiche lorraine", "C'est la quiche lorraine !", ""),
    ("🍷", "Quel plat de bœuf mijoté au vin rouge vient de Bourgogne ?", ["Le bœuf bourguignon", "Le steak frites", "Le hachis Parmentier", "Le rôti"], 0, "Bourguignon", "C'est le bœuf bourguignon !", ""),
    ("🥔", "Quel plat de pommes de terre à la crème vient du Dauphiné ?", ["Le gratin dauphinois", "La purée", "Les frites", "La tortilla"], 0, "Gratin dauphinois", "C'est le gratin dauphinois !", ""),
    ("🥗", "Quelle salade au thon, olives et œufs porte le nom d'une ville de la Côte d'Azur ?", ["La salade niçoise", "La salade César", "La salade grecque", "Le taboulé"], 0, "Niçoise", "C'est la salade niçoise !", ""),
    ("🧀", "Quelle purée au fromage très filante est une spécialité de l'Aubrac ?", ["L'aligot", "La fondue", "Le gratin", "Le soufflé"], 0, "Aligot", "C'est l'aligot !", ""),
    ("🧈", "Quel gâteau breton très riche en beurre a un nom difficile à prononcer ?", ["Le kouign-amann", "Le far", "Le flan", "Le baba"], 0, "Kouign-amann", "C'est le kouign-amann !", ""),
    ("🔥", "Quelle fine pâte garnie de crème et d'oignons vient d'Alsace ?", ["La tarte flambée", "La pizza", "La crêpe", "La fougasse"], 0, "Tarte flambée", "C'est la tarte flambée !", ""),
    ("🐚", "Quel petit gâteau en forme de coquillage est lié à la ville de Commercy ?", ["La madeleine", "Le macaron", "Le financier", "Le canelé"], 0, "Madeleine", "C'est la madeleine !", ""),
    ("🍮", "Quel petit gâteau caramélisé, mou à l'intérieur, vient de Bordeaux ?", ["Le canelé", "Le flan", "L'éclair", "Le chou"], 0, "Canelé", "C'est le canelé !", ""),
])
