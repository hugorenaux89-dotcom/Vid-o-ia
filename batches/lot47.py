import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("fleuves_rivieres_qcm", "FLEUVES", "🏞️", ["🏞️", "🌊", "🚣", "🐟", "🌉"], "10 QUESTIONS\nSUR LES FLEUVES !",
    "Dix questions sur les fleuves et les rivières du monde. Embarque avec nous !", [
    ("🦁", "Quel fleuve passe par la ville de Lyon avec la Saône ?", ["Le Rhône", "La Seine", "La Loire", "La Garonne"], 0, "Le Rhône", "C'est le Rhône, qui rejoint la Saône à Lyon !", ""),
    ("🗼", "Quel fleuve traverse Paris ?", ["La Seine", "La Loire", "Le Rhin", "La Dordogne"], 0, "La Seine", "C'est la Seine qui traverse Paris !", ""),
    ("🇷🇺", "Quel est le plus long fleuve d'Europe ?", ["La Volga", "Le Rhin", "La Seine", "Le Tage"], 0, "La Volga", "C'est la Volga, en Russie !", ""),
    ("🐊", "Quel grand fleuve traverse l'Égypte ?", ["Le Nil", "Le Congo", "Le Niger", "Le Zambèze"], 0, "Le Nil", "C'est le Nil, qui traverse l'Égypte !", ""),
    ("🛕", "Quel fleuve est sacré pour les hindous en Inde ?", ["Le Gange", "Le Mékong", "L'Indus", "Le Yangtsé"], 0, "Le Gange", "C'est le Gange, le fleuve sacré !", ""),
    ("🚢", "Comment appelle-t-on l'endroit où un fleuve se jette dans la mer ?", ["L'embouchure", "La source", "Le méandre", "Le barrage"], 0, "Embouchure", "C'est l'embouchure du fleuve !", ""),
    ("⛰️", "Comment appelle-t-on l'endroit où naît une rivière ?", ["La source", "Le delta", "L'estuaire", "La crue"], 0, "La source", "C'est la source de la rivière !", ""),
    ("🇨🇳", "Quel est le plus long fleuve de Chine ?", ["Le Yangtsé", "Le fleuve Jaune", "Le Mékong", "L'Amour"], 0, "Yangtsé", "C'est le Yangtsé, le fleuve Bleu !", ""),
    ("🌀", "Comment appelle-t-on les grandes boucles que fait une rivière ?", ["Des méandres", "Des cascades", "Des vagues", "Des marées"], 0, "Méandres", "Ce sont des méandres !", ""),
    ("🇩🇪", "Quel fleuve forme une partie de la frontière entre la France et l'Allemagne ?", ["Le Rhin", "Le Danube", "La Meuse", "La Moselle"], 0, "Le Rhin", "C'est le Rhin qui sépare les deux pays !", ""),
])

vf("chevaux_vf", "VRAI OU FAUX", "🐴", ["🐴", "🐎", "🥕", "🏇", "🌾"], "VRAI OU FAUX :\nLES CHEVAUX !",
   "Vrai ou faux, spécial chevaux. En selle !", [
    ("🐴", "Un cheval a besoin de se coucher pour avoir un sommeil profond.", True, "Il somnole debout, mais rêve couché !", ""),
    ("👀", "Les yeux du cheval sont parmi les plus grands des animaux terrestres.", True, "Ils lui permettent de voir presque tout autour !", ""),
    ("🦷", "On peut estimer l'âge d'un cheval en regardant ses dents.", True, "Elles s'usent avec les années !", ""),
    ("🤮", "Le cheval peut vomir facilement.", False, "Il en est presque incapable !", ""),
    ("🐎", "Un poulain peut se tenir debout peu après sa naissance.", True, "En général en moins d'une heure !", ""),
    ("🌈", "Les chevaux voient toutes les couleurs exactement comme nous.", False, "Ils voient moins bien le rouge !", ""),
    ("🦶", "Le sabot du cheval correspond à un seul doigt.", True, "Il marche sur le bout d'un doigt !", ""),
    ("🫁", "Le cheval respire uniquement par le nez.", True, "Il ne respire pas par la bouche !", ""),
    ("🦓", "Le zèbre est un cousin du cheval.", True, "Ils font partie de la même famille !", ""),
    ("🧲", "Le fer à cheval sert à porter bonheur aux chevaux.", False, "Il protège leurs sabots de l'usure !", ""),
])

emo("jouets_emojis", "JOUETS", "🧸", ["🧸", "🪀", "🪁", "🎲", "🚂"], "10 JOUETS\nEN EMOJIS !",
    "Dix jouets cachés dans les émojis. Retour en enfance !", "QUEL\nJOUET ?", [
    ("🧸🛏️", "Nounours", "LE NOUNOURS", "C'est le nounours, l'ours en peluche !"),
    ("🪁🌬️", "Cerf-volant", "LE\nCERF-VOLANT", "C'est le cerf-volant !"),
    ("🪀↕️", "Yoyo", "LE YOYO", "C'est le yoyo !"),
    ("🚂🛤️", "Train électrique", "LE TRAIN\nÉLECTRIQUE", "C'est le train électrique !"),
    ("🧱🏠", "Briques de construction", "LES BRIQUES", "Ce sont les briques de construction !"),
    ("🪆🪆", "Poupées russes", "LES POUPÉES\nRUSSES", "Ce sont les poupées russes !"),
    ("🛹🛞", "Skateboard", "LE SKATE", "C'est le skateboard !"),
    ("🫧💨", "Bulles de savon", "LES BULLES", "Ce sont les bulles de savon !"),
    ("🎈🐶", "Ballon sculpté", "LE BALLON\nSCULPTÉ", "C'est le ballon sculpté en forme de chien !"),
    ("🔫💦", "Pistolet à eau", "LE PISTOLET\nÀ EAU", "C'est le pistolet à eau !"),
])

qcm("deserts_qcm", "DÉSERTS", "🏜️", ["🏜️", "🐪", "🌵", "☀️", "🦂"], "10 QUESTIONS\nSUR LES DÉSERTS !",
    "Dix questions sur les déserts du monde. Prends ta gourde !", [
    ("🇦🇺", "Comment appelle-t-on l'immense région sèche au centre de l'Australie ?", ["L'Outback", "La pampa", "La taïga", "La savane"], 0, "Outback", "C'est l'Outback australien !", ""),
    ("🐪", "Combien de bosses a un dromadaire ?", ["Une", "Deux", "Trois", "Aucune"], 0, "Une bosse", "Le dromadaire a une seule bosse !", ""),
    ("🌵", "Quelle plante stocke l'eau dans ses tiges épaisses ?", ["Le cactus", "Le sapin", "Le nénuphar", "Le bambou"], 0, "Cactus", "C'est le cactus, une vraie réserve d'eau !", ""),
    ("💧", "Comment s'appelle un point d'eau avec des palmiers dans le désert ?", ["Une oasis", "Un lagon", "Un fjord", "Une mangrove"], 0, "Oasis", "C'est une oasis !", ""),
    ("🦂", "Quel animal du désert porte un dard venimeux au bout de sa queue ?", ["Le scorpion", "La fourmi", "Le lézard", "Le hérisson"], 0, "Scorpion", "C'est le scorpion !", ""),
    ("🌙", "Comment est la température dans le désert la nuit ?", ["Elle peut être très froide", "Toujours brûlante", "Toujours tiède", "Elle ne change jamais"], 0, "Très froide", "La nuit, il peut faire très froid dans le désert !", ""),
    ("🏔️", "Comment s'appellent les collines de sable formées par le vent ?", ["Les dunes", "Les falaises", "Les volcans", "Les récifs"], 0, "Dunes", "Ce sont les dunes de sable !", ""),
    ("👁️", "Comment appelle-t-on l'illusion d'eau qu'on croit voir au loin dans le désert ?", ["Un mirage", "Un arc-en-ciel", "Une aurore", "Un éclair"], 0, "Mirage", "C'est un mirage !", ""),
    ("🦊", "Quel petit renard aux grandes oreilles vit dans le Sahara ?", ["Le fennec", "Le renard roux", "Le renard polaire", "Le loup"], 0, "Fennec", "C'est le fennec !", ""),
    ("🇲🇳", "Dans quels pays se trouve le désert de Gobi ?", ["La Mongolie et la Chine", "Le Maroc et l'Algérie", "L'Australie", "Le Mexique"], 0, "Mongolie et Chine", "Il s'étend sur la Mongolie et la Chine !", ""),
])
