import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("drapeaux_asie", "DRAPEAUX D'ASIE", "🌏", ["🌏", "🇯🇵", "🇨🇳", "🇮🇳", "🇹🇭"], "10 DRAPEAUX D'ASIE :\nTU LES TROUVES ?",
    "Dix drapeaux d'Asie. Tu les trouves ?", "QUEL EST\nCE PAYS ?", [
    ("🇨🇳", "Chine", "CHINE", "La Chine !"),
    ("🇰🇷", "Corée du Sud", "CORÉE DU SUD", "La Corée du Sud !"),
    ("🇹🇭", "Thaïlande", "THAÏLANDE", "La Thaïlande !"),
    ("🇮🇩", "Indonésie", "INDONÉSIE", "L'Indonésie ! Pas Monaco !"),
    ("🇵🇭", "Philippines", "PHILIPPINES", "Les Philippines !"),
    ("🇸🇦", "Arabie saoudite", "ARABIE\nSAOUDITE", "L'Arabie saoudite !"),
    ("🇵🇰", "Pakistan", "PAKISTAN", "Le Pakistan !"),
    ("🇲🇾", "Malaisie", "MALAISIE", "La Malaisie !"),
    ("🇱🇦", "Laos", "LAOS", "Le Laos !"),
    ("🇧🇹", "Bhoutan", "BHOUTAN", "Le Bhoutan !"),
])

emo("drapeaux_ameriques", "DRAPEAUX D'AMÉRIQUE", "🌎", ["🌎", "🇺🇸", "🇧🇷", "🇨🇦", "🇲🇽"], "10 DRAPEAUX\nDES AMÉRIQUES !",
    "Dix drapeaux des Amériques. On y va !", "QUEL EST\nCE PAYS ?", [
    ("🇨🇦", "Canada", "CANADA", "Le Canada !"),
    ("🇧🇷", "Brésil", "BRÉSIL", "Le Brésil !"),
    ("🇯🇲", "Jamaïque", "JAMAÏQUE", "La Jamaïque !"),
    ("🇨🇴", "Colombie", "COLOMBIE", "La Colombie !"),
    ("🇨🇱", "Chili", "CHILI", "Le Chili ! Pas le Texas !"),
    ("🇨🇺", "Cuba", "CUBA", "Cuba !"),
    ("🇺🇾", "Uruguay", "URUGUAY", "L'Uruguay !"),
    ("🇻🇪", "Venezuela", "VENEZUELA", "Le Venezuela !"),
    ("🇧🇴", "Bolivie", "BOLIVIE", "La Bolivie !"),
    ("🇬🇹", "Guatemala", "GUATEMALA", "Le Guatemala !"),
])

vf("histoire_vf", "VRAI OU FAUX", "📜", ["📜", "🏛️", "⚔️", "👑", "🗿"], "VRAI OU FAUX :\nSPÉCIAL HISTOIRE !",
   "Vrai ou faux, spécial histoire. Tu vas te faire piéger !", [
    ("🏛️", "Les pyramides de Gizeh ont été construites par les Égyptiens.", True, "Par les Égyptiens !", ""),
    ("🦖", "Les hommes préhistoriques ont côtoyé les dinosaures.", False, "Soixante millions d'années d'écart !", "Dinosaures non aviens éteints il y a 66 Ma."),
    ("⚔️", "Les Vikings portaient des casques à cornes.", False, "C'est une invention du dix-neuvième siècle !", "Image romantique XIXe."),
    ("🎩", "Napoléon était très petit.", False, "Il était dans la moyenne de son époque !", "~1,69 m, confusion pouces français/anglais."),
    ("🗽", "La statue de la Liberté a été offerte par la France.", True, "Un cadeau de la France !", "1886."),
    ("🧱", "La Grande Muraille de Chine se voit de la Lune à l'œil nu.", False, "C'est un mythe !", "Invisible à l'œil nu depuis la Lune."),
    ("👑", "Cléopâtre a vécu plus près de l'invention de l'iPhone que de la construction des pyramides.", True, "C'est vrai !", "Pyramides ~2560 av. J.-C., Cléopâtre ~30 av. J.-C."),
    ("🍰", "Marie-Antoinette a vraiment dit : « Qu'ils mangent de la brioche ».", False, "Aucune preuve !", "Attribution apocryphe."),
    ("🦣", "Des mammouths vivaient encore quand les pyramides ont été construites.", True, "Sur l'île Wrangel !", "Jusqu'à ~2000 av. J.-C."),
    ("🏰", "La guerre de Cent Ans a duré exactement cent ans.", False, "Cent seize ans !", "1337-1453."),
])

emo("animaux_emojis", "ANIMAUX MYSTÈRE", "🐾", ["🐾", "🦓", "🦜", "🐊", "🦔"], "10 ANIMAUX\nEN EMOJIS !",
    "Dix animaux cachés dans des émojis. Tu les trouves ?", "QUEL EST\nCET ANIMAL ?", [
    ("🦓➖⚫⚪", "Zèbre", "ZÈBRE", "Le zèbre !"),
    ("🐝👑", "Reine abeille", "LA REINE\nDES ABEILLES", "La reine des abeilles !"),
    ("🐟⭐", "Étoile de mer", "ÉTOILE\nDE MER", "L'étoile de mer !"),
    ("🐄🌊", "Vache marine", "LE LAMANTIN", "Le lamantin ! La vache marine !"),
    ("🐴🌊", "Hippocampe", "HIPPOCAMPE", "L'hippocampe ! Le cheval de mer !"),
    ("🐷🦔", "Porc-épic", "PORC-ÉPIC", "Le porc-épic !"),
    ("🐟🗡️", "Espadon", "ESPADON", "L'espadon !"),
    ("🐻🐼🎋", "Panda", "PANDA", "Le panda !"),
    ("🦁🌊", "Lion de mer", "LION DE MER", "Le lion de mer ! L'otarie !"),
    ("🐟🔨", "Requin-marteau", "REQUIN-\nMARTEAU", "Le requin-marteau !"),
])
