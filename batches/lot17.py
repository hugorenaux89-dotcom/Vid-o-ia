import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("chiffres_qcm", "QUIZ CHIFFRES", "🔢", ["🔢", "📊", "🧮", "📏", "⏱️"], "10 QUESTIONS\nDE CHIFFRES !",
    "Dix questions de chiffres. Fais travailler ta tête !", [
    ("📅", "Combien de jours dans une année bissextile ?", ["Trois cent soixante-cinq", "Trois cent soixante-six", "Trois cent soixante", "Trois cent soixante-quatre"], 1, "366", "Trois cent soixante-six !", ""),
    ("⏱️", "Combien de secondes dans une heure ?", ["Six cents", "Trois mille six cents", "Six mille", "Trente-six mille"], 1, "3 600", "Trois mille six cents !", ""),
    ("🕸️", "Combien de pattes ont trois araignées ?", ["Dix-huit", "Vingt-quatre", "Trente", "Trente-six"], 1, "24", "Vingt-quatre !", ""),
    ("📏", "Combien de centimètres dans un kilomètre ?", ["Mille", "Dix mille", "Cent mille", "Un million"], 2, "100 000", "Cent mille !", ""),
    ("🗓️", "Combien de semaines dans une année ?", ["Quarante-huit", "Cinquante", "Cinquante-deux", "Cinquante-six"], 2, "52", "Cinquante-deux !", ""),
    ("🔺", "Quelle est la somme des angles d'un triangle ?", ["Quatre-vingt-dix degrés", "Cent quatre-vingts degrés", "Trois cent soixante degrés", "Ça dépend"], 1, "180°", "Cent quatre-vingts degrés !", ""),
    ("🥧", "Quelles sont les premières décimales de pi ?", ["Trois virgule quatorze", "Trois virgule quarante et un", "Deux virgule soixante-douze", "Un virgule soixante et un"], 0, "3,14", "Trois virgule quatorze !", ""),
    ("🔢", "Quel est le seul nombre premier pair ?", ["Zéro", "Un", "Deux", "Quatre"], 2, "2", "Deux !", ""),
    ("♾️", "Combien font zéro fois l'infini, en maths ?", ["Zéro", "L'infini", "Un", "Ce n'est pas défini"], 3, "Indéfini", "Ce n'est pas défini !", "Forme indéterminée."),
    ("🧮", "Combien de zéros dans un milliard ?", ["Six", "Neuf", "Douze", "Quinze"], 1, "Neuf", "Neuf zéros !", ""),
])

emo("marques_metiers_emojis", "LIEUX EN EMOJIS", "📍", ["📍", "🏥", "🏫", "🏦", "🏟️"], "10 LIEUX\nEN EMOJIS !",
    "Dix lieux cachés en émojis. Tu les trouves ?", "QUEL EST\nCE LIEU ?", [
    ("🩺🛏️🚑", "Hôpital", "HÔPITAL", "L'hôpital !"),
    ("📚✏️👩‍🏫", "École", "ÉCOLE", "L'école !"),
    ("🍞🥐☕", "Boulangerie", "BOULANGERIE", "La boulangerie !"),
    ("🐘🦁🦒", "Zoo", "ZOO", "Le zoo !"),
    ("✈️🧳🛂", "Aéroport", "AÉROPORT", "L'aéroport !"),
    ("🎢🎡🍭", "Fête foraine", "FÊTE FORAINE", "La fête foraine !"),
    ("🏛️🖼️🗿", "Musée", "MUSÉE", "Le musée !"),
    ("🔭🌌⭐", "Observatoire", "OBSERVATOIRE", "L'observatoire !"),
    ("⚖️👨‍⚖️🔨", "Tribunal", "TRIBUNAL", "Le tribunal !"),
    ("🐟🦈🐢🪟", "Aquarium", "AQUARIUM", "L'aquarium !"),
])

vf("chats_chiens_vf", "VRAI OU FAUX", "🐾", ["🐱", "🐶", "🐾", "🦴", "🧶"], "VRAI OU FAUX :\nCHATS ET CHIENS !",
   "Vrai ou faux, spécial chats et chiens. Team chat ou team chien ?", [
    ("🐱", "Un chat retombe presque toujours sur ses pattes.", True, "Grâce à son réflexe de redressement !", ""),
    ("🐶", "Les chiens voient en noir et blanc.", False, "Ils voient le bleu et le jaune !", ""),
    ("😺", "Le ronronnement du chat peut aider à se calmer.", True, "Ça apaise !", ""),
    ("🐕", "La truffe d'un chien est unique, comme une empreinte digitale.", True, "Unique !", ""),
    ("🥛", "Le lait est bon pour les chats.", False, "La plupart digèrent mal le lactose !", ""),
    ("🐶", "Un an de chien égale exactement sept ans humains.", False, "C'est plus compliqué !", ""),
    ("🐱", "Les chats dorment environ quinze heures par jour.", True, "De douze à seize heures !", ""),
    ("👃", "Le flair du chien est des milliers de fois meilleur que le nôtre.", True, "Des milliers de fois !", ""),
    ("🐈", "Les chats ne sentent pas le goût sucré.", True, "Ils n'ont pas le récepteur !", ""),
    ("🐕", "Le chien transpire surtout par la langue.", False, "Il halète, mais transpire par les coussinets !", ""),
])

qcm("orthographe_qcm", "ZÉRO FAUTE", "📝", ["📝", "✍️", "📖", "🔤", "🧐"], "ORTHOGRAPHE :\n90 % SE TROMPENT !",
    "Orthographe. Quatre-vingt-dix pour cent se trompent !", [
    ("✍️", "Quelle est la bonne orthographe ?", ["Language", "Langage", "Langague", "Lenguage"], 1, "Langage", "Langage ! Sans U !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Dilemme", "Dilemne", "Dillemme", "Dilème"], 0, "Dilemme", "Dilemme ! Deux M !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Connection", "Connexion", "Conexion", "Connéxion"], 1, "Connexion", "Connexion ! Avec un X !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Développer", "Dévellopper", "Déveloper", "Dévelloper"], 0, "Développer", "Développer ! Un L, deux P !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Apparemment", "Apparament", "Apparamment", "Aparemment"], 0, "Apparemment", "Apparemment !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Rhythme", "Rythme", "Rytme", "Ryhtme"], 1, "Rythme", "Rythme !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Occurence", "Occurrence", "Ocurrence", "Occurance"], 1, "Occurrence", "Occurrence ! Deux C, deux R !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Abbréviation", "Abréviation", "Abrévation", "Abréviassion"], 1, "Abréviation", "Abréviation ! Un seul B !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Plupart", "Pluspart", "Plus part", "Pluppart"], 0, "Plupart", "La plupart ! Sans S !", ""),
    ("✍️", "Quelle est la bonne orthographe ?", ["Quatre-vingts euros", "Quatre-vingt euros", "Quatre vingts euros", "Quatres-vingts euros"], 0, "80 = vingts", "Quatre-vingts ! Avec un S !", ""),
])
