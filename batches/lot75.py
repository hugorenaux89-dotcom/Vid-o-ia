import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("ecrivains_qcm", "ÉCRIVAINS", "📚", ["📚", "✒️", "📖", "🎭", "🖋️"], "QUI A ÉCRIT\nCES LIVRES ?",
    "Dix livres célèbres. Qui les a écrits ? Ouvre bien ta bibliothèque !", [
    ("🐢", "Qui a écrit les célèbres fables comme « Le Lièvre et la Tortue » ?", ["Jean de La Fontaine", "Molière", "Victor Hugo", "Émile Zola"], 0, "La Fontaine", "Jean de La Fontaine !", ""),
    ("⚔️", "Qui a écrit « Les Trois Mousquetaires » ?", ["Alexandre Dumas", "Jules Verne", "Molière", "Balzac"], 0, "Dumas", "Alexandre Dumas !", ""),
    ("🎭", "Quel auteur de théâtre a écrit « Le Bourgeois gentilhomme » ?", ["Molière", "Racine", "Corneille", "Rostand"], 0, "Molière", "Molière !", ""),
    ("👃", "Qui a écrit « Cyrano de Bergerac », le héros au grand nez ?", ["Edmond Rostand", "Molière", "Alexandre Dumas", "Voltaire"], 0, "Rostand", "Edmond Rostand !", ""),
    ("⛏️", "Qui a écrit « Germinal », sur les mineurs ?", ["Émile Zola", "Victor Hugo", "Jules Verne", "Flaubert"], 0, "Zola", "Émile Zola !", ""),
    ("💔", "Qui a écrit « Roméo et Juliette » ?", ["William Shakespeare", "Charles Dickens", "Molière", "Goethe"], 0, "Shakespeare", "William Shakespeare !", ""),
    ("🎄", "Qui a écrit « Un chant de Noël » avec le grincheux Scrooge ?", ["Charles Dickens", "Shakespeare", "Andersen", "Grimm"], 0, "Dickens", "Charles Dickens !", ""),
    ("🦢", "Qui a écrit le conte « Le Vilain Petit Canard » ?", ["Hans Christian Andersen", "Charles Perrault", "les frères Grimm", "Lewis Carroll"], 0, "Andersen", "Andersen, un Danois !", ""),
    ("🐺", "Qui a écrit « Croc-Blanc », l'histoire d'un chien-loup ?", ["Jack London", "Jules Verne", "Mark Twain", "Kipling"], 0, "Jack London", "Jack London !", ""),
    ("🐯", "Qui a écrit « Le Livre de la jungle » ?", ["Rudyard Kipling", "Jack London", "Dickens", "Andersen"], 0, "Kipling", "Rudyard Kipling !", ""),
])

vf("cheveux_vf", "VRAI OU FAUX", "💇", ["💇", "✂️", "🪮", "👱", "🧑‍🦰"], "VRAI OU FAUX :\nLES CHEVEUX !",
   "Vrai ou faux, spécial cheveux. Attention, ça décoiffe !", [
    ("📏", "Les cheveux poussent d'environ un centimètre par mois.", True, "À peu près un centimètre par mois !", ""),
    ("🔢", "On a environ cent mille cheveux sur la tête.", True, "Entre cent mille et cent cinquante mille !", ""),
    ("🍂", "Perdre quelques dizaines de cheveux par jour est normal.", True, "Ils sont remplacés par de nouveaux !", ""),
    ("✂️", "Couper ses cheveux les fait pousser plus vite.", False, "Ça ne change pas leur vitesse de pousse !", ""),
    ("🧑‍🦰", "Les roux sont la couleur de cheveux naturelle la plus rare.", True, "Environ deux personnes sur cent !", ""),
    ("😱", "Les cheveux peuvent blanchir en une seule nuit à cause d'une grosse peur.", False, "C'est une légende, ça prend beaucoup plus de temps !", ""),
    ("💪", "Un cheveu est très solide pour sa taille.", True, "Il peut supporter le poids d'une pomme !", ""),
    ("🧊", "Les cheveux mouillés sont plus fragiles.", True, "Mieux vaut les démêler doucement !", ""),
    ("🧬", "La couleur des cheveux dépend en partie des parents.", True, "C'est une question de gènes !", ""),
    ("🩸", "On ressent de la douleur quand on coupe ses cheveux.", False, "Les cheveux sont faits de cellules mortes !", ""),
])

emo("bijoux_emojis", "BIJOUX", "💍", ["💍", "📿", "💎", "⌚", "✨"], "10 BIJOUX\nEN EMOJIS !",
    "Dix bijoux et accessoires cachés dans les émojis. Ça brille !", "QUEL\nBIJOU ?", [
    ("💍💒", "Alliance", "L'ALLIANCE", "C'est l'alliance des mariés !"),
    ("📿🦢", "Collier", "LE\nCOLLIER", "C'est le collier !"),
    ("👂💎", "Boucles d'oreilles", "LES BOUCLES\nD'OREILLES", "Ce sont les boucles d'oreilles !"),
    ("💪⭕✨", "Bracelet", "LE\nBRACELET", "C'est le bracelet !"),
    ("⌚✋", "Montre", "LA\nMONTRE", "C'est la montre !"),
    ("🦶⭕", "Chaîne de cheville", "LA CHAÎNE\nDE CHEVILLE", "C'est la chaîne de cheville !"),
    ("👃⭕", "Piercing", "LE\nPIERCING", "C'est le piercing !"),
    ("🔒❤️📸", "Médaillon", "LE\nMÉDAILLON", "C'est le médaillon !"),
    ("👕📌🌸", "Broche", "LA\nBROCHE", "C'est la broche !"),
    ("👸💎👑", "Diadème", "LE\nDIADÈME", "C'est le diadème !"),
])

qcm("fleurs_qcm", "FLEURS", "🌷", ["🌷", "🌹", "🌼", "🌸", "💐"], "10 QUESTIONS\nSUR LES FLEURS !",
    "Dix questions sur les fleurs. Ça sent bon !", [
    ("💜", "Quelle fleur violette parfume les champs de Provence ?", ["La lavande", "La rose", "Le muguet", "La violette"], 0, "Lavande", "La lavande !", ""),
    ("🔴", "Quelle fleur rouge pousse souvent au bord des champs de blé ?", ["Le coquelicot", "La tulipe", "Le bleuet", "L'œillet"], 0, "Coquelicot", "Le coquelicot !", ""),
    ("🏔️", "Quelle fleur blanche et duveteuse pousse en haute montagne ?", ["L'edelweiss", "La rose", "Le lys", "Le jasmin"], 0, "Edelweiss", "C'est l'édelvaïsse, la fleur des montagnes !", ""),
    ("🌹", "Quelle fleur a des épines sur sa tige ?", ["La rose", "La tulipe", "La marguerite", "La pâquerette"], 0, "Rose", "La rose !", ""),
    ("💨", "Sur quelle fleur souffle-t-on pour envoler ses graines ?", ["Le pissenlit", "La rose", "Le muguet", "L'orchidée"], 0, "Pissenlit", "Le pissenlit !", ""),
    ("⚜️", "Quelle fleur est le symbole des rois de France ?", ["Le lys", "La rose", "Le coquelicot", "La tulipe"], 0, "Lys", "La fleur de lys !", ""),
    ("🔵", "Quelle petite fleur bleue pousse dans les champs de céréales ?", ["Le bleuet", "Le coquelicot", "Le tournesol", "La jonquille"], 0, "Bleuet", "Le bleuet !", ""),
    ("🌼", "Quelle fleur jaune annonce le printemps ?", ["La jonquille", "Le chrysanthème", "Le houx", "Le gui"], 0, "Jonquille", "La jonquille !", ""),
    ("🦋", "Quelle fleur exotique est très appréciée en pot dans les maisons ?", ["L'orchidée", "Le chardon", "L'ortie", "Le trèfle"], 0, "Orchidée", "L'orchidée !", ""),
    ("🌸", "Comment s'appellent les parties colorées d'une fleur ?", ["Les pétales", "Les racines", "Les épines", "Les bourgeons"], 0, "Pétales", "Les pétales !", ""),
])
