import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("sigles_qcm", "SIGLES", "🔠", ["🔠", "🚆", "🛸", "🚲", "📱"], "10 SIGLES\nÀ DÉCODER !",
    "Dix sigles de tous les jours. Que veulent dire ces lettres ?", [
    ("🛸", "Que veut dire OVNI ?", ["Objet volant non identifié", "Oiseau volant non invité", "Organe vivant naturel inconnu", "Ordinateur volant numérique intelligent"], 0, "Objet volant", "Objet volant non identifié !", ""),
    ("🚲", "Que veut dire VTT ?", ["Vélo tout terrain", "Voiture très tranquille", "Vitesse tout temps", "Vélo très technique"], 0, "Vélo tout terrain", "Vélo tout terrain !", ""),
    ("📚", "Que veut dire BD ?", ["Bande dessinée", "Bonne direction", "Belle dictée", "Bloc de dessin"], 0, "Bande dessinée", "Bande dessinée !", ""),
    ("🧬", "Que veut dire ADN ?", ["Acide désoxyribonucléique", "Âge de naissance", "Analyse du nez", "Air de nuit"], 0, "Acide désoxyribo...", "Acide désoxyribonucléique, ouf !", ""),
    ("🏅", "Que veulent dire les lettres JO ?", ["Jeux olympiques", "Jours ouverts", "Jeunes orateurs", "Joueurs officiels"], 0, "Jeux olympiques", "Jeux olympiques !", ""),
    ("🚆", "Que veut dire SNCF ?", ["Société nationale des chemins de fer français", "Service national des cars français", "Syndicat national des conducteurs fous", "Société navale des côtes françaises"], 0, "Chemins de fer", "Société nationale des chemins de fer français !", ""),
    ("🇪🇺", "Que veut dire UE ?", ["Union européenne", "Univers étoilé", "Usine électrique", "Unité d'élèves"], 0, "Union européenne", "Union européenne !", ""),
    ("💼", "Que veut dire PDG ?", ["Président-directeur général", "Petit directeur gentil", "Professeur des grandes écoles", "Premier dirigeant de Gaule"], 0, "Président-directeur", "Président-directeur général !", ""),
    ("🆘", "Que veut dire le signal SOS, d'après la légende populaire en anglais ?", ["Save our souls", "Stop our ship", "Send our soup", "Sea or sky"], 0, "Save our souls", "Save our souls, sauvez nos âmes !", ""),
    ("🏥", "Que veut dire CHU ?", ["Centre hospitalier universitaire", "Club des handballeurs unis", "Centre d'habitation urbaine", "Chemin hors d'usage"], 0, "Centre hospitalier", "Centre hospitalier universitaire !", ""),
])

vf("anniversaires_vf", "VRAI OU FAUX", "🎂", ["🎂", "🎈", "🎁", "🕯️", "🎉"], "VRAI OU FAUX :\nLES ANNIVERSAIRES !",
   "Vrai ou faux, spécial anniversaires. Souffle bien tes bougies !", [
    ("🕯️", "On souffle les bougies en faisant un vœu.", True, "Et il ne faut pas le dire, sinon il ne se réalise pas !", ""),
    ("🍜", "En Chine, on mange parfois de longues nouilles pour son anniversaire.", True, "Elles symbolisent une longue vie !", ""),
    ("👂", "Au Canada et dans certains pays, on tire gentiment les oreilles le jour de l'anniversaire.", True, "Une fois par année de vie !", ""),
    ("📅", "Les personnes nées un vingt-neuf février fêtent leur vrai anniversaire tous les ans.", False, "Seulement tous les quatre ans, les années bissextiles !", ""),
    ("🎵", "La chanson « Joyeux anniversaire » vient d'une chanson américaine.", True, "« Happy birthday to you » !", ""),
    ("🧈", "Au Canada atlantique, on beurre parfois le nez de celui qui fête son anniversaire.", True, "Pour lui porter chance !", ""),
    ("🇯🇵", "Au Japon, on fête spécialement les enfants de trois, cinq et sept ans.", True, "C'est la fête du Shichi-Go-San !", ""),
    ("👶", "On fête son premier anniversaire le jour de sa naissance.", False, "On le fête un an après !", ""),
    ("🎂", "Le mot « anniversaire » vient du latin et veut dire « qui revient chaque année ».", True, "Annus veut dire année !", ""),
    ("👑", "Au Royaume-Uni, le roi a deux anniversaires officiels.", True, "Son vrai anniversaire et un anniversaire officiel en été !", ""),
])

emo("camping_emojis", "CAMPING", "⛺", ["⛺", "🔥", "🌲", "🔦", "🗺️"], "10 OBJETS\nDU CAMPING !",
    "Dix objets du camping cachés dans les émojis. On part à l'aventure !", "QUEL\nOBJET ?", [
    ("⛺🌲", "Tente", "LA\nTENTE", "C'est la tente !"),
    ("🛌🌙🏕️", "Sac de couchage", "LE SAC DE\nCOUCHAGE", "C'est le sac de couchage !"),
    ("🔦🧠", "Lampe frontale", "LA LAMPE\nFRONTALE", "C'est la lampe frontale !"),
    ("🔥🪵🌙", "Feu de camp", "LE FEU\nDE CAMP", "C'est le feu de camp !"),
    ("💧🎒", "Gourde", "LA\nGOURDE", "C'est la gourde !"),
    ("🗺️🧭", "Carte", "LA CARTE\nDE RANDO", "C'est la carte de randonnée !"),
    ("🎒🥾", "Sac à dos", "LE SAC\nÀ DOS", "C'est le sac à dos !"),
    ("🔥🍳⛺", "Réchaud", "LE\nRÉCHAUD", "C'est le réchaud !"),
    ("🦟🚫🧴", "Anti-moustique", "L'ANTI-\nMOUSTIQUE", "C'est l'anti-moustique !"),
    ("🪑🔽", "Chaise pliante", "LA CHAISE\nPLIANTE", "C'est la chaise pliante !"),
])

qcm("medecins_qcm", "MÉDECINS", "🩺", ["🩺", "🏥", "💊", "🦷", "👁️"], "10 SPÉCIALISTES\nDE LA SANTÉ !",
    "Dix métiers de la santé. Qui soigne quoi ?", [
    ("👶", "Quel médecin soigne les enfants ?", ["Le pédiatre", "Le dentiste", "Le cardiologue", "Le chirurgien"], 0, "Pédiatre", "Le pédiatre !", ""),
    ("👁️", "Quel médecin soigne les yeux ?", ["L'ophtalmologue", "Le pédiatre", "Le dermatologue", "Le dentiste"], 0, "Ophtalmologue", "L'ophtalmologue !", ""),
    ("❤️", "Quel médecin soigne le cœur ?", ["Le cardiologue", "Le dentiste", "Le pédiatre", "L'ophtalmologue"], 0, "Cardiologue", "Le cardiologue !", ""),
    ("🧴", "Quel médecin soigne la peau ?", ["Le dermatologue", "Le cardiologue", "Le kiné", "Le radiologue"], 0, "Dermatologue", "Le dermatologue !", ""),
    ("🦴", "Quel spécialiste fait des radios pour voir les os ?", ["Le radiologue", "Le dentiste", "Le pédiatre", "Le pharmacien"], 0, "Radiologue", "Le radiologue !", ""),
    ("🔪", "Qui opère les patients au bloc opératoire ?", ["Le chirurgien", "Le pharmacien", "Le secrétaire", "Le kiné"], 0, "Chirurgien", "Le chirurgien !", ""),
    ("😴", "Qui endort le patient avant une opération ?", ["L'anesthésiste", "Le dentiste", "Le pédiatre", "L'infirmier"], 0, "Anesthésiste", "L'anesthésiste !", ""),
    ("🤱", "Qui aide les mamans à mettre leur bébé au monde ?", ["La sage-femme", "La pharmacienne", "La dentiste", "La radiologue"], 0, "Sage-femme", "La sage-femme !", ""),
    ("💪", "Qui aide à rééduquer les muscles après une blessure ?", ["Le kinésithérapeute", "Le cardiologue", "Le dentiste", "Le dermatologue"], 0, "Kiné", "Le kinésithérapeute !", ""),
    ("🦷", "Quel spécialiste pose des appareils pour redresser les dents ?", ["L'orthodontiste", "Le podologue", "L'ophtalmologue", "Le cardiologue"], 0, "Orthodontiste", "L'orthodontiste !", ""),
])
