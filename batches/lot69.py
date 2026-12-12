import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("origine_mots_qcm", "ORIGINE DES MOTS", "🌍", ["🌍", "📖", "🔤", "🗺️", "💬"], "D'OÙ VIENNENT\nCES MOTS ?",
    "Dix mots français venus d'ailleurs. Devine leur pays d'origine !", [
    ("🍫", "Le mot « chocolat » vient d'une langue de quel continent ?", ["Amérique", "Asie", "Afrique", "Océanie"], 0, "Amérique", "D'Amérique, de la langue des Aztèques !", ""),
    ("🛏️", "Le mot « pyjama » vient de quelle région du monde ?", ["L'Inde et la Perse", "Le Japon", "La Suède", "Le Brésil"], 0, "Inde et Perse", "De l'Inde et de la Perse !", ""),
    ("🤖", "Le mot « robot » a été inventé dans quelle langue ?", ["Le tchèque", "L'anglais", "Le japonais", "L'allemand"], 0, "Tchèque", "En tchèque, il veut dire travail !", ""),
    ("🍕", "Le mot « pizza » vient de quelle langue ?", ["L'italien", "L'espagnol", "Le grec", "L'anglais"], 0, "Italien", "De l'italien !", ""),
    ("🦁", "Le mot « safari » vient de quelle langue d'Afrique ?", ["Le swahili", "Le zoulou", "L'amharique", "Le wolof"], 0, "Swahili", "Du swahili, il veut dire voyage !", ""),
    ("🍅", "Le mot « tomate » vient de la langue de quel peuple ?", ["Les Aztèques", "Les Gaulois", "Les Grecs", "Les Chinois"], 0, "Aztèques", "Des Aztèques !", ""),
    ("⛷️", "Le mot « ski » vient de quelle langue ?", ["Le norvégien", "L'italien", "Le russe", "Le grec"], 0, "Norvégien", "Du norvégien !", ""),
    ("🍊", "Le mot « orange » est venu jusqu'à nous en passant par quelle langue ?", ["L'arabe", "Le russe", "Le latin", "Le breton"], 0, "Arabe", "Par l'arabe, et avant le persan !", ""),
    ("⚽", "Le mot « football » vient de quelle langue ?", ["L'anglais", "Le français", "L'italien", "L'allemand"], 0, "Anglais", "De l'anglais, pied et ballon !", ""),
    ("🧮", "Le mot « algèbre » vient de quelle langue ?", ["L'arabe", "Le grec", "Le latin", "L'hébreu"], 0, "Arabe", "De l'arabe !", ""),
])

vf("papier_vf", "VRAI OU FAUX", "📄", ["📄", "✂️", "📜", "🌳", "♻️"], "VRAI OU FAUX :\nLE PAPIER !",
   "Vrai ou faux, spécial papier. Ne froisse pas ta réponse !", [
    ("🇨🇳", "Le papier a été inventé en Chine.", True, "Il y a environ deux mille ans !", ""),
    ("📜", "Les Égyptiens écrivaient sur du papyrus, fait avec une plante.", True, "Une plante des bords du Nil !", ""),
    ("🌳", "On fabrique la plupart du papier avec du bois.", True, "Avec la pâte de bois des arbres !", ""),
    ("📃", "Il est impossible de plier une feuille de papier plus de cinq fois.", False, "C'est très dur, mais on a réussi à la plier douze fois !", ""),
    ("♻️", "Le papier peut être recyclé plusieurs fois.", True, "Environ cinq à sept fois !", ""),
    ("📏", "Une feuille de papier ordinaire fait environ un dixième de millimètre d'épaisseur.", True, "Il en faut dix pour faire un millimètre !", ""),
    ("💶", "Les billets en euros sont faits en papier de bois.", False, "Ils sont faits en coton !", ""),
    ("🐝", "Les guêpes fabriquent une sorte de papier pour leur nid.", True, "Elles mâchent du bois !", ""),
    ("🔥", "Le papier brûle à exactement zéro degré.", False, "Il s'enflamme vers deux cent trente degrés !", ""),
    ("📏", "Une feuille A4 est deux fois plus petite qu'une feuille A3.", True, "Plie une A3 en deux, et tu obtiens une A4 !", ""),
])

emo("couture_emojis", "COUTURE", "🧵", ["🧵", "🪡", "✂️", "🧶", "👗"], "10 OBJETS DE\nCOUTURE EN EMOJIS !",
    "Dix objets de couture cachés dans les émojis. Tu as du fil ?", "QUEL\nOBJET ?", [
    ("🪡🧵", "Aiguille", "L'AIGUILLE", "C'est l'aiguille !"),
    ("🧵🌀", "Bobine", "LA BOBINE\nDE FIL", "C'est la bobine de fil !"),
    ("👆🛡️🪡", "Dé à coudre", "LE DÉ\nÀ COUDRE", "C'est le dé à coudre !"),
    ("🧶🥢", "Tricot", "LE\nTRICOT", "C'est le tricot !"),
    ("📏🌀", "Mètre ruban", "LE MÈTRE\nRUBAN", "C'est le mètre ruban !"),
    ("👕🔘", "Bouton", "LE\nBOUTON", "C'est le bouton !"),
    ("⚙️🧵👗", "Machine à coudre", "LA MACHINE\nÀ COUDRE", "C'est la machine à coudre !"),
    ("📍📍🧷", "Épingles", "LES\nÉPINGLES", "Ce sont les épingles !"),
    ("👖⬆️⬇️", "Fermeture éclair", "LA FERMETURE\nÉCLAIR", "C'est la fermeture éclair !"),
    ("🧍👗🪡", "Mannequin", "LE\nMANNEQUIN", "C'est le mannequin de couture !"),
])

qcm("heure_horloge_qcm", "L'HEURE", "🕰️", ["🕰️", "⏰", "⌛", "🌞", "🌙"], "10 QUESTIONS\nSUR L'HEURE !",
    "Dix questions sur l'heure et le temps qui passe. Tic tac, c'est parti !", [
    ("🕛", "Comment appelle-t-on douze heures de la nuit ?", ["Minuit", "Midi", "L'aube", "Le soir"], 0, "Minuit", "Minuit !", ""),
    ("⏱️", "Combien y a-t-il de secondes dans une heure ?", ["3 600", "600", "1 000", "6 000"], 0, "3 600", "Trois mille six cents !", ""),
    ("🕰️", "Comment s'appelle la grande aiguille d'une horloge ?", ["L'aiguille des minutes", "L'aiguille des heures", "L'aiguille des jours", "L'aiguille des mois"], 0, "Minutes", "L'aiguille des minutes !", ""),
    ("🏃", "Quel objet mesure précisément le temps d'une course ?", ["Le chronomètre", "Le baromètre", "Le thermomètre", "Le compas"], 0, "Chronomètre", "Le chronomètre !", ""),
    ("💧", "Comment s'appelle une horloge à eau de l'Antiquité ?", ["La clepsydre", "Le sablier", "La pendule", "Le chronomètre"], 0, "Clepsydre", "La clepsydre !", ""),
    ("🐦", "Quelle horloge fait sortir un petit oiseau ?", ["Le coucou", "Le réveil", "La montre", "Le carillon"], 0, "Coucou", "L'horloge à coucou !", ""),
    ("🕞", "Que veut dire « trois heures et quart » ?", ["3 h 15", "3 h 45", "3 h 25", "3 h 04"], 0, "3 h 15", "Trois heures quinze !", ""),
    ("🌍", "Quand il est midi à Paris, quelle heure est-il environ à New York ?", ["6 heures du matin", "Midi", "6 heures du soir", "Minuit"], 0, "6 h du matin", "Six heures du matin !", ""),
    ("⏰", "Que veut dire l'abréviation « a.m. » sur une montre anglaise ?", ["Le matin", "Le soir", "Midi", "La nuit"], 0, "Matin", "Le matin, avant midi !", ""),
    ("🕒", "Combien de minutes dure un quart d'heure ?", ["15", "25", "4", "30"], 0, "15", "Quinze minutes !", ""),
])
