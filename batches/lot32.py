import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chimie_qcm", "CHIMIE", "🧪", ["🧪", "⚗️", "🔬", "⚛️", "💧"], "10 QUESTIONS\nDE CHIMIE !",
    "Dix questions de chimie. Attention, ça mousse !", [
    ("💧", "Quelle est la formule de l'eau ?", ["CO2", "H2O", "O2", "NaCl"], 1, "H2O", "H deux O !", ""),
    ("🧂", "Quel est le nom chimique du sel de cuisine ?", ["Chlorure de sodium", "Carbonate de calcium", "Sulfate de fer", "Nitrate"], 0, "NaCl", "Le chlorure de sodium !", ""),
    ("🫁", "Quel gaz respirons-nous pour vivre ?", ["L'azote", "L'oxygène", "L'hélium", "Le néon"], 1, "Oxygène", "L'oxygène !", ""),
    ("🌍", "Quel gaz est le plus abondant dans l'air ?", ["L'oxygène", "L'azote", "Le CO2", "L'argon"], 1, "Azote", "L'azote ! Environ soixante-dix-huit pour cent !", ""),
    ("🎈", "Quel gaz fait flotter les ballons de fête ?", ["L'hélium", "L'oxygène", "L'azote", "Le chlore"], 0, "Hélium", "L'hélium !", ""),
    ("🥇", "Quel est le symbole chimique de l'or ?", ["Or", "Au", "Ag", "Go"], 1, "Au", "A U ! Du latin aurum !", ""),
    ("🥈", "Quel est le symbole chimique de l'argent ?", ["Ar", "Ag", "Au", "Sn"], 1, "Ag", "A G ! Du latin argentum !", ""),
    ("🍋", "Le jus de citron est...", ["Acide", "Basique", "Neutre", "Salé"], 0, "Acide", "Acide !", ""),
    ("🧊", "À quelle température l'eau gèle-t-elle ?", ["Zéro degré", "Dix degrés", "Moins dix degrés", "Quatre degrés"], 0, "0 °C", "Zéro degré !", ""),
    ("⚛️", "Quel élément est le premier du tableau périodique ?", ["L'hélium", "L'hydrogène", "Le carbone", "L'oxygène"], 1, "Hydrogène", "L'hydrogène !", ""),
])

vf("fleurs_vf", "VRAI OU FAUX", "🌷", ["🌷", "🌹", "🌻", "🌼", "💐"], "VRAI OU FAUX :\nLES FLEURS !",
   "Vrai ou faux, spécial fleurs. Ça sent bon !", [
    ("🌷", "La tulipe vient à l'origine des Pays-Bas.", False, "Elle vient d'Asie centrale et de Turquie !", ""),
    ("🌹", "Les roses ont des épines.", True, "Techniquement, des aiguillons !", ""),
    ("🐝", "Les abeilles butinent les fleurs pour le nectar.", True, "Pour faire du miel !", ""),
    ("🌻", "Le cœur du tournesol est fait de centaines de petites fleurs.", True, "Des centaines de fleurs !", ""),
    ("🌼", "La marguerite est le symbole de l'amour : il m'aime un peu, beaucoup...", True, "On l'effeuille !", ""),
    ("💙", "Les roses bleues existent naturellement.", False, "Elles sont teintes ou modifiées !", ""),
    ("🌺", "Certaines fleurs s'ouvrent seulement la nuit.", True, "Comme la belle-de-nuit !", ""),
    ("🪷", "Le lotus est sacré en Inde.", True, "Symbole de pureté !", ""),
    ("🌸", "Le cerisier en fleurs est un symbole du Japon.", True, "Le sakura !", ""),
    ("🌵", "Les cactus ne fleurissent jamais.", False, "Ils fleurissent, parfois magnifiquement !", ""),
])

emo("fruits_emojis_2", "FRUITS EN EMOJIS", "🍓", ["🍓", "🍍", "🥝", "🍒", "🍉"], "10 EXPRESSIONS\nFRUITÉES !",
    "Dix expressions avec des fruits et légumes, en émojis. Tu trouves ?", "QUELLE\nEXPRESSION ?", [
    ("🍐🪑🧀", "Poire fromage", "ENTRE LA POIRE\nET LE FROMAGE", "Entre la poire et le fromage !"),
    ("🍌😁", "Avoir la banane", "AVOIR\nLA BANANE", "Avoir la banane !"),
    ("🍒🎂", "Cerise sur le gâteau", "LA CERISE\nSUR LE GÂTEAU", "La cerise sur le gâteau !"),
    ("🍋🫳", "Presser comme un citron", "PRESSÉ COMME\nUN CITRON", "Pressé comme un citron !"),
    ("🍎🍐", "Couper la poire", "COUPER LA POIRE\nEN DEUX", "Couper la poire en deux !"),
    ("🥕🥕✅", "Les carottes sont cuites", "LES CAROTTES\nSONT CUITES", "Les carottes sont cuites !"),
    ("🍅😳", "Rouge comme une tomate", "ROUGE COMME\nUNE TOMATE", "Rouge comme une tomate !"),
    ("🫛🫛", "Comme deux petits pois", "COMME DEUX\nPETITS POIS", "Comme deux petits pois !"),
    ("🍑💪", "Avoir la pêche", "AVOIR\nLA PÊCHE", "Avoir la pêche !"),
    ("🍓🙋", "Ramener sa fraise", "RAMENER\nSA FRAISE", "Ramener sa fraise !"),
])
