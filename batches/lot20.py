import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

txt("devinettes_metiers", "QUI SUIS-JE ?", "👷", ["👷", "🩺", "🧑‍🍳", "🧑‍🚒", "🧑‍🏫"], "10 MÉTIERS\nÀ DEVINER !",
    "Dix métiers à deviner. Écoute bien !", "QUEL EST\nMON MÉTIER ?", [
    ("Je soigne les dents.", "Je soigne les dents. Qui suis-je ?", "🦷", "Dentiste", "DENTISTE", "Dentiste !", None),
    ("Je distribue les lettres.", "Je distribue les lettres.", "📬", "Facteur", "FACTEUR", "Facteur !", None),
    ("Je fais le pain la nuit.", "Je fais le pain la nuit.", "🥖", "Boulanger", "BOULANGER", "Boulanger !", None),
    ("Je conduis un avion.", "Je conduis un avion.", "✈️", "Pilote", "PILOTE", "Pilote !", None),
    ("Je répare les fuites d'eau.", "Je répare les fuites d'eau.", "🔧", "Plombier", "PLOMBIER", "Plombier !", None),
    ("Je dessine les plans des maisons.", "Je dessine les plans des maisons.", "📐", "Architecte", "ARCHITECTE", "Architecte !", None),
    ("J'étudie les volcans.", "J'étudie les volcans.", "🌋", "Volcanologue", "VOLCANOLOGUE", "Volcanologue !", None),
    ("Je fabrique et répare les chaussures.", "Je fabrique et répare les chaussures.", "👞", "Cordonnier", "CORDONNIER", "Cordonnier !", None),
    ("J'étudie les insectes.", "J'étudie les insectes.", "🐞", "Entomologiste", "ENTOMOLOGISTE", "Entomologiste !", None),
    ("Je choisis et sers les vins au restaurant.", "Le dernier ! Je choisis et je sers les vins au restaurant.", "🍷", "Sommelier", "SOMMELIER", "Sommelier !", None),
], size=60)

qcm("records_humains_qcm", "RECORDS", "🥇", ["🥇", "🏆", "📏", "⏱️", "🌍"], "10 RECORDS\nHUMAINS FOUS !",
    "Dix records humains complètement fous !", [
    ("🏃", "Quel est le record du cent mètres d'Usain Bolt ?", ["Neuf secondes cinquante-huit", "Neuf secondes quatre-vingt-dix", "Dix secondes", "Neuf secondes vingt"], 0, "9,58 s", "Neuf secondes cinquante-huit !", ""),
    ("🧗", "Qui a gravi l'Everest en premier, en mille neuf cent cinquante-trois ?", ["Hillary et Tensing", "Messner", "Mallory", "Herzog"], 0, "Hillary", "Hillary et Tensing !", ""),
    ("👵", "Quel est l'âge record d'un être humain ?", ["Cent dix ans", "Cent seize ans", "Cent vingt-deux ans", "Cent trente ans"], 2, "122 ans", "Cent vingt-deux ans ! Jeanne Calment !", ""),
    ("🚀", "Quel astronaute français a passé le plus de temps dans l'espace ?", ["Thomas Pesquet", "Jean-Loup Chrétien", "Claudie Haigneré", "Michel Tognini"], 0, "Pesquet", "Thomas Pesquet !", ""),
    ("🏊", "Combien de médailles d'or olympiques a Michael Phelps ?", ["Huit", "Quatorze", "Vingt-trois", "Trente"], 2, "23", "Vingt-trois !", ""),
    ("🧍", "Quelle taille faisait Robert Wadlow, l'homme le plus grand ?", ["Deux mètres quarante", "Deux mètres cinquante-cinq", "Deux mètres soixante-douze", "Trois mètres"], 2, "2,72 m", "Deux mètres soixante-douze !", ""),
    ("⛵", "Combien de temps pour le tour du monde à la voile le plus rapide en solitaire, environ ?", ["Quarante jours", "Quarante-deux jours", "Soixante jours", "Quatre-vingts jours"], 1, "42 jours", "Environ quarante-deux jours ! François Gabart !", "2017, 42 j 16 h."),
    ("⚡", "Quelle vitesse de pointe Usain Bolt a-t-il atteinte ?", ["Vingt-cinq kilomètres-heure", "Trente-cinq kilomètres-heure", "Environ quarante-quatre kilomètres-heure", "Soixante kilomètres-heure"], 2, "~44 km/h", "Environ quarante-quatre kilomètres-heure !", "Berlin 2009."),
    ("🌊", "Quelle profondeur a atteint l'homme dans la fosse des Mariannes ?", ["Cinq mille mètres", "Huit mille mètres", "Près de onze mille mètres", "Quinze mille mètres"], 2, "~11 000 m", "Près de onze mille mètres !", ""),
    ("🧠", "Combien de décimales de pi le record de mémoire dépasse-t-il ?", ["Mille", "Dix mille", "Soixante-dix mille", "Un million"], 2, "70 000", "Plus de soixante-dix mille !", "Records Guinness ~70 000."),
])
