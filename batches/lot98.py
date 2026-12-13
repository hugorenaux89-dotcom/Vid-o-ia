import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("accents_qcm", "ACCENTS", "✍️", ["✍️", "🎩", "🔤", "📖", "✏️"], "TU CONNAIS\nTES ACCENTS ?",
    "Dix questions sur les accents en français. À tes stylos !", [
    ("☕", "Quel accent porte le e de « café » ?", ["L'accent aigu", "L'accent grave", "L'accent circonflexe", "Le tréma"], 0, "Aigu", "L'accent aigu !", ""),
    ("👩", "Quel accent porte le e de « mère » ?", ["L'accent grave", "L'accent aigu", "L'accent circonflexe", "Le tréma"], 0, "Grave", "L'accent grave !", ""),
    ("🏥", "Quel accent porte le o de « hôpital » ?", ["L'accent circonflexe", "L'accent aigu", "L'accent grave", "Le tréma"], 0, "Circonflexe", "L'accent circonflexe, le petit chapeau !", ""),
    ("👦", "Comment s'appelle le petit crochet sous le c de « garçon » ?", ["La cédille", "Le tréma", "L'apostrophe", "Le tiret"], 0, "Cédille", "C'est la cédille !", ""),
    ("🌽", "Comment s'appellent les deux points sur le i de « maïs » ?", ["Le tréma", "La cédille", "Le circonflexe", "L'accent grave"], 0, "Tréma", "C'est le tréma !", ""),
    ("📍", "Pour parler d'un lieu, quel « ou » écrit-on ?", ["Où, avec un accent", "Ou, sans accent", "Les deux", "Aucun des deux"], 0, "Où avec accent", "Où, avec l'accent grave !", ""),
    ("🌲", "Le circonflexe de « forêt » remplace une lettre disparue. Laquelle ?", ["Le s", "Le t", "Le r", "Le l"], 0, "Le s", "Le s ! On écrivait forest !", ""),
    ("🍰", "Quel mot s'écrit avec un accent circonflexe ?", ["Gâteau", "Bateau", "Chapeau", "Rideau"], 0, "Gâteau", "Gâteau, avec un petit chapeau !", ""),
    ("🎓", "Combien d'accents y a-t-il dans le mot « élève » ?", ["Deux", "Un", "Trois", "Zéro"], 0, "Deux", "Deux : un aigu et un grave !", ""),
    ("🔤", "Sur quelle voyelle met-on l'accent aigu en français ?", ["Le e", "Le a", "Le o", "Le u"], 0, "Le e", "Seulement sur le e !", ""),
])

vf("herissons_vf", "VRAI OU FAUX", "🦔", ["🦔", "🍂", "🌙", "🐛", "🌳"], "VRAI OU FAUX :\nLES HÉRISSONS !",
   "Vrai ou faux, spécial hérissons. Attention, ça pique !", [
    ("📌", "Un hérisson a plusieurs milliers de piquants.", True, "Entre cinq et sept mille piquants !", ""),
    ("🧬", "Les piquants du hérisson sont des poils transformés.", True, "Des poils devenus très durs !", ""),
    ("🎯", "Le hérisson peut lancer ses piquants.", False, "Ça, c'est une légende !", ""),
    ("⚽", "Le hérisson se met en boule quand il a peur.", True, "Une vraie boule de piquants !", ""),
    ("🥛", "Le lait de vache est bon pour les hérissons.", False, "Il les rend malades, donne-leur plutôt de l'eau !", ""),
    ("🐛", "Le hérisson mange des insectes et des vers.", True, "C'est un super allié du jardin !", ""),
    ("❄️", "Le hérisson hiberne pendant l'hiver.", True, "Il dort sous un tas de feuilles !", ""),
    ("👶", "Les bébés hérissons naissent avec des piquants durs.", False, "À la naissance, leurs piquants sont mous et cachés !", ""),
    ("🏊", "Le hérisson sait nager.", True, "Il sait nager, et même grimper !", ""),
    ("👀", "Le hérisson a une excellente vue.", False, "Il voit mal, mais il a un super odorat !", ""),
])

emo("maisons_animaux_emojis", "MAISONS D'ANIMAUX", "🏠", ["🏠", "🐝", "🐴", "🐔", "🐶"], "OÙ VIVENT\nCES ANIMAUX ?",
    "Dix maisons d'animaux cachées dans les émojis. Toc, toc, qui est là ?", "QUOI ?", [
    ("🐝🏠🍯", "Ruche", "LA\nRUCHE", "C'est la ruche !"),
    ("🐶🏠🦴", "Niche", "LA\nNICHE", "C'est la niche !"),
    ("🐴🏠🌾", "Écurie", "L'ÉCURIE", "C'est l'écurie !"),
    ("🐄🏠🥛", "Étable", "L'ÉTABLE", "C'est l'étable !"),
    ("🐔🏠🥚", "Poulailler", "LE\nPOULAILLER", "C'est le poulailler !"),
    ("🐇🏠🥕", "Clapier", "LE\nCLAPIER", "C'est le clapier, la maison des lapins !"),
    ("🐷🏠🟤", "Porcherie", "LA\nPORCHERIE", "C'est la porcherie !"),
    ("🐑🏠🧶", "Bergerie", "LA\nBERGERIE", "C'est la bergerie !"),
    ("🕷️🕸️🏠", "Toile", "LA\nTOILE", "C'est la toile de l'araignée !"),
    ("🐟🏠💧", "Aquarium", "L'AQUARIUM", "C'est l'aquarium !"),
])

qcm("fruits_secs_qcm", "FRUITS SECS", "🌰", ["🌰", "🥜", "🥥", "🍇", "🌲"], "SPÉCIAL\nFRUITS SECS !",
    "Dix questions sur les noix et les fruits secs. Crac, crac !", [
    ("🌰", "De quel arbre tombe la châtaigne ?", ["Le châtaignier", "Le chêne", "Le pommier", "Le sapin"], 0, "Châtaignier", "Du châtaignier !", ""),
    ("🟢", "Quel fruit sec est vert à l'intérieur ?", ["La pistache", "L'amande", "La noisette", "La noix"], 0, "Pistache", "La pistache !", ""),
    ("🍫", "Quel fruit sec se marie avec le chocolat dans les pâtes à tartiner ?", ["La noisette", "La pistache", "La noix de coco", "La châtaigne"], 0, "Noisette", "La noisette !", ""),
    ("🧠", "Quel fruit sec ressemble à un petit cerveau ?", ["La noix", "L'amande", "La pistache", "La noisette"], 0, "Noix", "C'est la noix !", ""),
    ("🍇", "Que devient le raisin quand on le fait sécher ?", ["Un raisin sec", "Un pruneau", "Une figue", "Une datte"], 0, "Raisin sec", "Un raisin sec !", ""),
    ("🟣", "Quel fruit séché était une prune ?", ["Le pruneau", "Le raisin sec", "L'abricot sec", "La figue"], 0, "Pruneau", "C'est le pruneau !", ""),
    ("🥥", "Quel gros fruit à coque pousse sur un palmier des plages ?", ["La noix de coco", "La noix", "La châtaigne", "Le melon"], 0, "Noix de coco", "La noix de coco !", ""),
    ("🍪", "Avec quelle poudre de fruit sec fait-on les macarons ?", ["D'amande", "De noix", "De pistache", "De châtaigne"], 0, "Amande", "Avec de la poudre d'amande !", ""),
    ("🌲", "Quelles petites graines se cachent dans les pommes de pin ?", ["Les pignons", "Les noisettes", "Les pistaches", "Les amandes"], 0, "Pignons", "Ce sont les pignons de pin !", ""),
    ("🔥", "Que vend-on grillé dans la rue en hiver ?", ["Des marrons chauds", "Des pistaches", "Des noix de coco", "Des dattes"], 0, "Marrons chauds", "Des marrons chauds !", ""),
])
