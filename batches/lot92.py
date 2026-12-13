import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("mers_monde_qcm", "MERS", "🌊", ["🌊", "🐠", "⛵", "🗺️", "🐚"], "QUELLE\nMER ?",
    "Dix questions sur les mers du monde. Hisse les voiles !", [
    ("🌿", "Quelle mer, au milieu de l'Atlantique, n'a aucune côte ?", ["La mer des Sargasses", "La mer Rouge", "La mer Noire", "La mer du Nord"], 0, "Sargasses", "La mer des Sargasses !", ""),
    ("🏜️", "Quelle mer d'Asie centrale a presque disparu ?", ["La mer d'Aral", "La mer Caspienne", "La mer de Chine", "La mer Noire"], 0, "Aral", "La mer d'Aral !", ""),
    ("🐠", "Quelle mer abrite la Grande Barrière de corail ?", ["La mer de Corail", "La mer Rouge", "La mer Baltique", "La mer du Nord"], 0, "Corail", "La mer de Corail !", ""),
    ("🇪🇬", "Quelle mer sépare l'Afrique de la péninsule Arabique ?", ["La mer Rouge", "La mer Noire", "La mer Égée", "La mer d'Arabie"], 0, "Rouge", "La mer Rouge !", ""),
    ("🇹🇷", "Quelle mer borde le nord de la Turquie ?", ["La mer Noire", "La mer Rouge", "La mer Morte", "La mer Blanche"], 0, "Noire", "La mer Noire !", ""),
    ("🇬🇷", "Quelle mer est parsemée d'îles grecques ?", ["La mer Égée", "La mer du Nord", "La mer Baltique", "La mer de Corail"], 0, "Égée", "La mer Égée !", ""),
    ("🇮🇹", "Quelle mer se trouve entre l'Italie et la Croatie ?", ["La mer Adriatique", "La mer Égée", "La mer Noire", "La mer Ligure"], 0, "Adriatique", "La mer Adriatique !", ""),
    ("❄️", "Quelle mer du nord de la Russie porte le nom d'une couleur ?", ["La mer Blanche", "La mer Rouge", "La mer Jaune", "La mer Noire"], 0, "Blanche", "La mer Blanche !", ""),
    ("🇨🇳", "Quelle mer, entre la Chine et la Corée, porte le nom d'une couleur ?", ["La mer Jaune", "La mer Rouge", "La mer Verte", "La mer Bleue"], 0, "Jaune", "La mer Jaune !", ""),
    ("🏴‍☠️", "Quelle mer est célèbre pour les pirates des Antilles ?", ["La mer des Caraïbes", "La mer du Nord", "La mer Baltique", "La mer Noire"], 0, "Caraïbes", "La mer des Caraïbes !", ""),
])

vf("crocodiles_vf", "VRAI OU FAUX", "🐊", ["🐊", "🌊", "🦷", "🥚", "☀️"], "VRAI OU FAUX :\nLES CROCODILES !",
   "Vrai ou faux, spécial crocodiles. Garde tes distances !", [
    ("🪨", "Les crocodiles avalent parfois des pierres.", True, "Ça les aide à digérer et à plonger !", ""),
    ("🌡️", "Le crocodile ouvre la gueule au soleil pour se rafraîchir.", True, "C'est un peu comme transpirer !", ""),
    ("🦷", "Un crocodile peut remplacer ses dents des dizaines de fois.", True, "Une dent tombée repousse !", ""),
    ("🥚", "La température du nid décide si les bébés seront mâles ou femelles.", True, "Plus chaud ou plus froid, ça change tout !", ""),
    ("🏊", "Un crocodile peut retenir son souffle plus d'une heure.", True, "S'il reste bien calme sous l'eau !", ""),
    ("🐊", "L'alligator a un museau plus large et arrondi que le crocodile.", True, "En forme de U, alors que le crocodile l'a en V !", ""),
    ("🍽️", "Un crocodile peut rester des mois sans manger.", True, "Il dépense très peu d'énergie !", ""),
    ("🧊", "Les crocodiles aiment le froid.", False, "Ils ont besoin de chaleur pour réchauffer leur corps !", ""),
    ("👶", "La maman crocodile transporte ses petits dans sa gueule.", True, "Très délicatement !", ""),
    ("🧂", "Certains crocodiles vivent dans l'eau de mer.", True, "Comme le crocodile marin !", ""),
])

emo("bibliotheque_emojis", "BIBLIOTHÈQUE", "📚", ["📚", "📖", "🤫", "🔖", "🗂️"], "10 TRUCS DE LA\nBIBLIOTHÈQUE !",
    "Dix choses de la bibliothèque cachées dans les émojis. Chut, on lit !", "QUOI ?", [
    ("📚🪵📏", "Étagère", "L'ÉTAGÈRE", "C'est l'étagère !"),
    ("🔖📖🎀", "Marque-page", "LE MARQUE-\nPAGE", "C'est le marque-page !"),
    ("🧑‍💼📚👓", "Bibliothécaire", "LE BIBLIO-\nTHÉCAIRE", "C'est le bibliothécaire !"),
    ("💳📚🧑", "Carte de bibliothèque", "LA CARTE DE\nBIBLIOTHÈQUE", "C'est la carte de bibliothèque !"),
    ("🤫📚🔇", "Silence", "LE SILENCE", "C'est le silence, on lit !"),
    ("📕🔤📖", "Dictionnaire", "LE DICTION-\nNAIRE", "C'est le dictionnaire !"),
    ("📚🌍🧠", "Encyclopédie", "L'ENCYCLO-\nPÉDIE", "C'est l'encyclopédie !"),
    ("📅📚↩️", "Date de retour", "LA DATE\nDE RETOUR", "C'est la date de retour !"),
    ("🧸📖👶", "Coin des enfants", "LE COIN DES\nENFANTS", "C'est le coin des enfants !"),
    ("💡📖🌙", "Lampe de lecture", "LA LAMPE DE\nLECTURE", "C'est la lampe de lecture !"),
])

qcm("phares_qcm", "PHARES", "🗼", ["🗼", "🌊", "💡", "⛵", "🌙"], "QUE SAIS-TU\nDES PHARES ?",
    "Dix questions sur les phares. Allume la lumière !", [
    ("👑", "Quel phare français est surnommé le roi des phares ?", ["Cordouan", "Eckmühl", "Ar-Men", "Le Créac'h"], 0, "Cordouan", "C'est le phare de Cordouan !", ""),
    ("🧑", "Comment s'appelle la personne qui s'occupe d'un phare ?", ["Le gardien de phare", "Le capitaine", "Le matelot", "Le pilote"], 0, "Gardien de phare", "Le gardien de phare !", ""),
    ("💡", "À quoi sert un phare ?", ["Guider les bateaux la nuit", "Éclairer la plage", "Chauffer le port", "Attirer les poissons"], 0, "Guider les bateaux", "À guider les bateaux !", ""),
    ("🔦", "Comment s'appelle la grande loupe qui concentre la lumière du phare ?", ["La lentille de Fresnel", "Le miroir de Newton", "La loupe de Galilée", "Le prisme d'Euclide"], 0, "Lentille de Fresnel", "La lentille de Fresnel !", ""),
    ("🌫️", "Que fait un phare quand il y a du brouillard ?", ["Il émet un son de corne", "Il s'éteint", "Il change de couleur", "Il tourne plus vite"], 0, "Son de corne", "Il fait sonner une corne de brume !", ""),
    ("🔄", "Pourquoi chaque phare a-t-il un rythme de clignotement différent ?", ["Pour qu'on le reconnaisse", "Pour faire joli", "Pour économiser", "Par hasard"], 0, "Pour le reconnaître", "Pour qu'on le reconnaisse !", ""),
    ("🏛️", "Combien de marches compte environ le phare de Cordouan ?", ["Environ 300", "Environ 30", "Environ 3 000", "Environ 10"], 0, "300", "Environ trois cents marches !", ""),
    ("🇫🇷", "Dans quelle région française y a-t-il le plus de phares ?", ["La Bretagne", "La Provence", "L'Alsace", "La Bourgogne"], 0, "Bretagne", "La Bretagne !", ""),
    ("🌊", "Comment appelle-t-on un phare construit en pleine mer sur un rocher ?", ["Un enfer", "Un paradis", "Un purgatoire", "Un refuge"], 0, "Un enfer", "Les gardiens l'appelaient un enfer !", ""),
    ("🤖", "Aujourd'hui, la plupart des phares fonctionnent…", ["Automatiquement", "À la bougie", "Au charbon", "À la main"], 0, "Automatiquement", "Automatiquement, sans gardien !", ""),
])
