import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("pays_bas_qcm", "PAYS-BAS", "🇳🇱", ["🇳🇱", "🚲", "🌷", "🧀", "🧡"], "10 QUESTIONS\nSUR LES PAYS-BAS !",
    "Dix questions sur les Pays-Bas. Hup, c'est parti !", [
    ("🧡", "Quelle couleur portent les supporters néerlandais ?", ["L'orange", "Le vert", "Le violet", "Le marron"], 0, "Orange", "L'orange !", ""),
    ("🧀", "Quel fromage néerlandais rond est souvent couvert de cire rouge ?", ["L'édam", "Le roquefort", "Le comté", "La feta"], 0, "Édam", "C'est l'édame, le fromage hollandais !", ""),
    ("🌊", "Comment les Néerlandais protègent-ils leurs terres de la mer ?", ["Avec des digues", "Avec des murs de sable", "Avec des bateaux", "Avec des filets"], 0, "Digues", "Avec des digues !", ""),
    ("📉", "Quelle particularité a une grande partie des Pays-Bas ?", ["Elle est sous le niveau de la mer", "Elle est en haute montagne", "Elle est désertique", "Elle est volcanique"], 0, "Sous la mer", "Elle est sous le niveau de la mer !", ""),
    ("🧇", "Quelle fine gaufre fourrée au caramel vient des Pays-Bas ?", ["Le stroopwafel", "Le waffle de Liège", "La crêpe", "Le cookie"], 0, "Stroopwafel", "C'est le stroopwafel !", ""),
    ("👟", "Quelles chaussures en bois sont un symbole des Pays-Bas ?", ["Les sabots", "Les tongs", "Les babouches", "Les bottes"], 0, "Sabots", "Les sabots !", ""),
    ("🛶", "Quelle ville néerlandaise est célèbre pour ses nombreux canaux et ses maisons étroites ?", ["Amsterdam", "Bruxelles", "Berlin", "Copenhague"], 0, "Amsterdam", "C'est Amsterdam !", ""),
    ("🌷", "Quel immense jardin de fleurs néerlandais accueille des millions de tulipes ?", ["Keukenhof", "Versailles", "Giverny", "Kew"], 0, "Keukenhof", "C'est le Keukenhof !", ""),
    ("🚢", "Quelle ville néerlandaise possède le plus grand port d'Europe ?", ["Rotterdam", "La Haye", "Utrecht", "Eindhoven"], 0, "Rotterdam", "C'est Rotterdam !", ""),
    ("📏", "Les Néerlandais sont connus pour être...", ["Parmi les plus grands du monde", "Parmi les plus petits du monde", "Tous blonds", "Tous gauchers"], 0, "Très grands", "Parmi les plus grands du monde !", ""),
])

vf("crustaces_vf", "VRAI OU FAUX", "🦀", ["🦀", "🦞", "🦐", "🌊", "🐚"], "VRAI OU FAUX :\nLES CRUSTACÉS !",
   "Vrai ou faux, spécial crustacés. Attention aux pinces !", [
    ("🦞", "Le homard vivant est bleu ou brun, pas rouge.", True, "Il ne devient rouge qu'en cuisant !", ""),
    ("🐚", "Le bernard-l'ermite vit dans une coquille vide qu'il change en grandissant.", True, "Il déménage quand il est à l'étroit !", ""),
    ("🦀", "Le crabe peut faire repousser une pince perdue.", True, "Elle repousse après plusieurs mues !", ""),
    ("🦐", "Les crevettes ont le cœur dans la tête.", True, "Leur cœur se trouve juste derrière la tête !", ""),
    ("🦴", "Les crustacés ont un squelette à l'intérieur du corps, comme nous.", False, "Leur squelette est une carapace à l'extérieur !", ""),
    ("🏔️", "Le crabe-araignée géant du Japon peut mesurer près de quatre mètres pattes écartées.", True, "C'est le plus grand crustacé du monde !", ""),
    ("🌊", "Tous les crustacés vivent dans la mer.", False, "Les écrevisses vivent en eau douce, et les cloportes sur terre !", ""),
    ("👂", "Les crevettes peuvent faire du bruit en claquant leur pince.", True, "La crevette pistolet fait un bruit très fort !", ""),
    ("⏳", "Un homard peut vivre plus de cinquante ans.", True, "Certains seraient même centenaires !", ""),
    ("🐛", "Le cloporte du jardin est un insecte.", False, "C'est un crustacé terrestre !", ""),
])

emo("objets_magiques_emojis", "MAGIE", "🪄", ["🪄", "✨", "🔮", "🧙", "📜"], "10 OBJETS MAGIQUES\nEN EMOJIS !",
    "Dix objets magiques des contes cachés dans les émojis. Abracadabra !", "QUEL OBJET\nMAGIQUE ?", [
    ("👠💎🕛", "La pantoufle de verre", "LA PANTOUFLE\nDE VERRE", "C'est la pantoufle de verre de Cendrillon !"),
    ("🧶✈️🏜️", "Le tapis volant", "LE TAPIS\nVOLANT", "C'est le tapis volant !"),
    ("🪞👑🗣️", "Le miroir magique", "LE MIROIR\nMAGIQUE", "C'est le miroir magique !"),
    ("🍎☠️😴", "La pomme empoisonnée", "LA POMME\nEMPOISONNÉE", "C'est la pomme empoisonnée !"),
    ("🫘🌱☁️", "Le haricot magique", "LE HARICOT\nMAGIQUE", "C'est le haricot magique !"),
    ("👢7️⃣🏃", "Les bottes de sept lieues", "LES BOTTES DE\nSEPT LIEUES", "Ce sont les bottes de sept lieues !"),
    ("🧹🧙‍♀️🌙", "Le balai volant", "LE BALAI\nVOLANT", "C'est le balai volant de la sorcière !"),
    ("🔮👁️", "La boule de cristal", "LA BOULE\nDE CRISTAL", "C'est la boule de cristal !"),
    ("⚔️🪨👑", "L'épée dans le rocher", "L'ÉPÉE DANS\nLE ROCHER", "C'est l'épée dans le rocher, Excalibur !"),
    ("🧪✨💪", "La potion magique", "LA POTION\nMAGIQUE", "C'est la potion magique !"),
])

qcm("paris_qcm", "PARIS", "🗼", ["🗼", "🥐", "🎨", "🚇", "⛪"], "10 QUESTIONS\nSUR PARIS !",
    "Dix questions sur Paris. Bonjour la capitale, c'est parti !", [
    ("⛪", "Quelle basilique blanche domine Paris au sommet de Montmartre ?", ["Le Sacré-Cœur", "Notre-Dame", "La Madeleine", "Saint-Sulpice"], 0, "Sacré-Cœur", "Le Sacré-Cœur !", ""),
    ("🏛️", "Quel monument se dresse en haut de l'avenue des Champs-Élysées ?", ["L'Arc de Triomphe", "La tour Eiffel", "Le Louvre", "L'Opéra"], 0, "Arc de Triomphe", "L'Arc de Triomphe !", ""),
    ("🔢", "Combien Paris compte-t-il d'arrondissements ?", ["Vingt", "Dix", "Douze", "Trente"], 0, "Vingt", "Vingt arrondissements !", ""),
    ("🎨", "Quel quartier perché de Paris est célèbre pour ses peintres et la place du Tertre ?", ["Montmartre", "La Défense", "Bercy", "Belleville"], 0, "Montmartre", "Montmartre !", ""),
    ("💀", "Comment s'appellent les galeries souterraines de Paris remplies d'ossements ?", ["Les catacombes", "Les égouts", "Les caves", "Les grottes"], 0, "Catacombes", "Les catacombes !", ""),
    ("🏢", "Quel quartier d'affaires plein de gratte-ciel se trouve à l'ouest de Paris ?", ["La Défense", "Le Marais", "Montparnasse", "Pigalle"], 0, "La Défense", "La Défense !", ""),
    ("🪖", "Quel monument au dôme doré abrite le tombeau de Napoléon ?", ["Les Invalides", "Le Panthéon", "Le Sacré-Cœur", "La Sainte-Chapelle"], 0, "Invalides", "Les Invalides !", ""),
    ("🏗️", "Quel musée moderne a ses tuyaux colorés à l'extérieur ?", ["Le Centre Pompidou", "Le musée d'Orsay", "Le Grand Palais", "Le Louvre"], 0, "Pompidou", "Le Centre Pompidou !", ""),
    ("🚂", "Le musée d'Orsay est installé dans une ancienne...", ["Gare", "Usine", "Prison", "École"], 0, "Gare", "Une ancienne gare !", ""),
    ("🌳", "Quel grand jardin se trouve à côté du Louvre ?", ["Le jardin des Tuileries", "Le bois de Boulogne", "Le parc Monceau", "Les Buttes-Chaumont"], 0, "Tuileries", "Le jardin des Tuileries !", ""),
])
