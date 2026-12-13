import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("animaux_caches_qcm", "ANIMAUX CACHÉS", "🔍", ["🔍", "🐱", "🐺", "🐀", "🔤"], "QUEL ANIMAL SE\nCACHE DANS LE MOT ?",
    "Dix mots, et dans chacun un animal caché. Ouvre l'œil !", [
    ("🤭", "Quel animal se cache dans le mot « chatouille » ?", ["Le chat", "Le chien", "Le loup", "Le rat"], 0, "Chat", "Le chat ! Chat-ouille !", ""),
    ("🔍", "Quel animal se cache dans le mot « loupe » ?", ["Le loup", "Le pou", "Le lion", "L'ours"], 0, "Loup", "Le loup ! Loup-e !", ""),
    ("🏃", "Quel animal se cache dans le mot « rattraper » ?", ["Le rat", "Le chat", "Le cerf", "Le coq"], 0, "Rat", "Le rat ! Rat-traper !", ""),
    ("🤪", "Quel animal se cache dans le mot « ânerie » ?", ["L'âne", "Le lapin", "Le canard", "Le cheval"], 0, "Âne", "C'est l'âne, caché dans ânerie !", ""),
    ("🌿", "Quel animal se cache dans le mot « chiendent » ?", ["Le chien", "Le chat", "Le loup", "Le phoque"], 0, "Chien", "Le chien ! Chien-dent !", ""),
    ("👍", "Quel animal se cache dans le mot « pouce » ?", ["Le pou", "Le lion", "Le coq", "Le hibou"], 0, "Pou", "Le pou ! Pou-ce !", ""),
    ("➰", "Quel animal se cache dans le mot « boucle » ?", ["Le bouc", "Le loup", "Le bœuf", "Le daim"], 0, "Bouc", "Le bouc ! Bouc-le !", ""),
    ("🟫", "Quel animal se cache dans le mot « carpette » ?", ["La carpe", "La truite", "Le thon", "La sole"], 0, "Carpe", "La carpe ! Carpe-ette !", ""),
    ("🧹", "Quel animal se cache dans le mot « cochonnerie » ?", ["Le cochon", "Le mouton", "Le lapin", "Le rat"], 0, "Cochon", "Le cochon !", ""),
    ("🐮", "Quel animal se cache dans le mot « vachement » ?", ["La vache", "La chèvre", "La poule", "La brebis"], 0, "Vache", "La vache ! Vache-ment !", ""),
])

vf("perroquets_vf", "VRAI OU FAUX", "🦜", ["🦜", "🌴", "🗣️", "🌈", "🥜"], "VRAI OU FAUX :\nLES PERROQUETS !",
   "Vrai ou faux, spécial perroquets. Répète après moi !", [
    ("🗣️", "Certains perroquets peuvent imiter la voix humaine.", True, "Ils répètent des mots et des sons !", ""),
    ("🦶", "Les perroquets ont deux doigts devant et deux derrière.", True, "Parfait pour grimper et attraper !", ""),
    ("🥩", "Le perroquet mange surtout de la viande.", False, "Il mange des graines, des fruits et des noix !", ""),
    ("🇳🇿", "Le kakapo est un perroquet qui ne sait pas voler.", True, "Il vit en Nouvelle-Zélande !", ""),
    ("🪝", "Les perroquets se servent de leur bec pour grimper.", True, "Comme une troisième patte !", ""),
    ("🌍", "Les perroquets vivent seulement en Afrique.", False, "Il y en a aussi en Amérique, en Asie et en Australie !", ""),
    ("🩶", "Le gris du Gabon est un champion pour parler.", True, "Il peut apprendre des centaines de mots !", ""),
    ("🌈", "Les perroquets voient les couleurs.", True, "Ils voient même des couleurs invisibles pour nous !", ""),
    ("🧠", "Un perroquet comprend tout ce qu'il dit.", False, "Il imite surtout, sans tout comprendre !", ""),
    ("❤️", "Les aras sont de grands perroquets très colorés.", True, "Rouge, bleu, jaune et vert !", ""),
])

emo("cirque_emojis", "CIRQUE", "🎪", ["🎪", "🤹", "🦁", "🔥", "🎩"], "10 ARTISTES\nDU CIRQUE !",
    "Dix trucs du cirque cachés dans les émojis. Mesdames et messieurs !", "QUOI ?", [
    ("🤹⚪⚪⚪", "Jongleur", "LE\nJONGLEUR", "C'est le jongleur !"),
    ("🤸⬆️🔄", "Acrobate", "L'ACROBATE", "C'est l'acrobate !"),
    ("🦁🪑🧑", "Dompteur", "LE\nDOMPTEUR", "C'est le dompteur !"),
    ("🧍➖⬆️", "Funambule", "LE\nFUNAMBULE", "C'est le funambule, sur son fil !"),
    ("🎪⛺🔴", "Chapiteau", "LE\nCHAPITEAU", "C'est le chapiteau !"),
    ("🔥👄🧑", "Cracheur de feu", "LE CRACHEUR\nDE FEU", "C'est le cracheur de feu !"),
    ("🧍🪵🪵⬆️", "Échasses", "LES\nÉCHASSES", "Ce sont les échasses !"),
    ("⭕🔄🧒", "Cerceau", "LE\nCERCEAU", "C'est le cerceau !"),
    ("🥁🥁🥁", "Roulement de tambour", "ROULEMENT\nDE TAMBOUR", "C'est le roulement de tambour !"),
    ("🎡1️⃣🚲", "Monocycle", "LE\nMONOCYCLE", "C'est le monocycle !"),
])
