import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("habitants_qcm", "HABITANTS", "🏘️", ["🏘️", "🗺️", "🏙️", "🇫🇷", "👥"], "COMMENT\nON LES APPELLE ?",
    "Dix villes et pays, trouve le nom de leurs habitants. Pas si facile !", [
    ("🏙️", "Comment s'appellent les habitants de Marseille ?", ["Les Marseillais", "Les Marsiens", "Les Marseillois", "Les Marsois"], 0, "Marseillais", "Ce sont les Marseillais !", ""),
    ("🦁", "Comment s'appellent les habitants de Lyon ?", ["Les Lyonnais", "Les Lyonois", "Les Lionceaux", "Les Lyonnins"], 0, "Lyonnais", "Ce sont les Lyonnais !", ""),
    ("🍷", "Comment s'appellent les habitants de Bordeaux ?", ["Les Bordelais", "Les Bordiens", "Les Bordois", "Les Bordeautins"], 0, "Bordelais", "Ce sont les Bordelais !", ""),
    ("🌹", "Comment s'appellent les habitants de Toulouse ?", ["Les Toulousains", "Les Toulousiens", "Les Toulois", "Les Toulousais"], 0, "Toulousains", "Ce sont les Toulousains !", ""),
    ("🏰", "Comment s'appellent les habitants de Saint-Étienne ?", ["Les Stéphanois", "Les Saint-Étiennois", "Les Étiennais", "Les Stéphaniens"], 0, "Stéphanois", "Ce sont les Stéphanois !", ""),
    ("🐘", "Comment s'appellent les habitants de Nantes ?", ["Les Nantais", "Les Nantois", "Les Nantiens", "Les Nanteurs"], 0, "Nantais", "Ce sont les Nantais !", ""),
    ("🌊", "Comment s'appellent les habitants de Monaco ?", ["Les Monégasques", "Les Monacois", "Les Monaciens", "Les Monacains"], 0, "Monégasques", "Ce sont les Monégasques !", ""),
    ("🏔️", "Comment s'appellent les habitants de Chamonix ?", ["Les Chamoniards", "Les Chamoniens", "Les Chamois", "Les Chamonais"], 0, "Chamoniards", "Ce sont les Chamoniards !", ""),
    ("🧀", "Comment s'appellent les habitants de Madagascar ?", ["Les Malgaches", "Les Madagascariens", "Les Madécasses", "Les Malgaçois"], 0, "Malgaches", "Ce sont les Malgaches !", ""),
    ("🌴", "Comment s'appellent les habitants de Chypre ?", ["Les Chypriotes", "Les Chypriens", "Les Chyprois", "Les Chypréens"], 0, "Chypriotes", "Ce sont les Chypriotes !", ""),
])

vf("feu_vf", "VRAI OU FAUX", "🔥", ["🔥", "🕯️", "🧯", "🌋", "⭐"], "VRAI OU FAUX :\nLE FEU !",
   "Vrai ou faux, spécial feu. Attention, ça chauffe !", [
    ("🔥", "Un feu a besoin d'oxygène pour brûler.", True, "Sans oxygène, la flamme s'éteint !", ""),
    ("🕯️", "La partie bleue d'une flamme est la plus chaude.", True, "Le bleu chauffe plus que le jaune !", ""),
    ("🚀", "Sur la Lune, on peut allumer un feu de camp.", False, "Il n'y a pas d'oxygène dans l'air de la Lune !", ""),
    ("🧯", "On peut éteindre un feu d'huile avec de l'eau.", False, "Surtout pas, ça projette l'huile en feu !", ""),
    ("🦴", "Les humains maîtrisent le feu depuis des centaines de milliers d'années.", True, "C'est une des plus vieilles découvertes !", ""),
    ("🧊", "Il existe une glace qui peut brûler.", True, "Elle contient du gaz piégé à l'intérieur !", ""),
    ("🌲", "Certaines graines ont besoin du feu pour germer.", True, "Certains pins s'ouvrent seulement avec la chaleur !", ""),
    ("🛰️", "Dans l'espace, une flamme forme une boule.", True, "Sans gravité, elle devient ronde et bleue !", ""),
    ("🪵", "Le bois mouillé brûle mieux que le bois sec.", False, "Le bois sec brûle bien mieux !", ""),
    ("🐉", "Le bombardier est un insecte qui projette un liquide brûlant.", True, "Il peut dépasser cent degrés !", ""),
])

emo("fete_foraine_emojis", "FÊTE FORAINE", "🎡", ["🎡", "🎢", "🍭", "🎠", "🎯"], "10 TRUCS DE LA\nFÊTE FORAINE !",
    "Dix attractions et gourmandises de la fête foraine cachées dans les émojis. En piste !", "QUOI ?", [
    ("🎡⭕🔝", "Grande roue", "LA GRANDE\nROUE", "C'est la grande roue !"),
    ("🎢⬇️😱", "Montagnes russes", "LES MONTAGNES\nRUSSES", "Ce sont les montagnes russes !"),
    ("🐴🎶🔄", "Manège", "LE MANÈGE", "C'est le manège !"),
    ("🍬☁️🩷", "Barbe à papa", "LA BARBE\nÀ PAPA", "C'est la barbe à papa !"),
    ("🍎🍬🔴", "Pomme d'amour", "LA POMME\nD'AMOUR", "C'est la pomme d'amour !"),
    ("🚗💥🚙", "Autos tamponneuses", "LES AUTOS\nTAMPONNEUSES", "Ce sont les autos tamponneuses !"),
    ("🎯🔫🧸", "Stand de tir", "LE STAND\nDE TIR", "C'est le stand de tir !"),
    ("🦆🎣💧", "Pêche aux canards", "LA PÊCHE\nAUX CANARDS", "C'est la pêche aux canards !"),
    ("👻🏚️🚃", "Train fantôme", "LE TRAIN\nFANTÔME", "C'est le train fantôme !"),
    ("🍩🥞🍫", "Gaufre", "LA GAUFRE", "C'est la gaufre !"),
])

qcm("poste_courrier_qcm", "LA POSTE", "✉️", ["✉️", "📮", "📦", "🏤", "📬"], "QUE SAIS-TU\nDU COURRIER ?",
    "Dix questions sur les lettres et le courrier. Timbre-toi bien !", [
    ("📮", "De quelle couleur sont les boîtes aux lettres en France ?", ["Jaunes", "Rouges", "Bleues", "Vertes"], 0, "Jaunes", "Elles sont jaunes !", ""),
    ("🇬🇧", "De quelle couleur sont les boîtes aux lettres au Royaume-Uni ?", ["Rouges", "Jaunes", "Noires", "Bleues"], 0, "Rouges", "Elles sont rouges !", ""),
    ("👑", "Qui figurait sur le premier timbre du monde ?", ["La reine Victoria", "Napoléon", "Louis XIV", "George Washington"], 0, "Reine Victoria", "C'est la reine Victoria, en 1840 !", ""),
    ("🔢", "Combien de chiffres compte un code postal français ?", ["5", "4", "6", "3"], 0, "5", "Il en compte cinq !", ""),
    ("🖼️", "Dans quel pays la carte postale a-t-elle été inventée ?", ["L'Autriche", "La France", "Les États-Unis", "Le Japon"], 0, "Autriche", "C'est en Autriche, en 1869 !", ""),
    ("🐎", "Comment s'appelait le service de courrier à cheval de l'Ouest américain ?", ["Le Pony Express", "Le Horse Mail", "Le Cheval Rapide", "Le Galop Post"], 0, "Pony Express", "C'est le Pony Express !", ""),
    ("🎅", "À quelle adresse les enfants écrivent-ils au père Noël en France ?", ["Au pôle Nord", "À Paris", "Au Groenland", "À la mairie"], 0, "Pôle Nord", "Au pôle Nord, et ils reçoivent une réponse !", ""),
    ("✍️", "Comment appelle-t-on quelqu'un qui collectionne les timbres ?", ["Un philatéliste", "Un numismate", "Un cartophile", "Un bibliophile"], 0, "Philatéliste", "C'est un philatéliste !", ""),
    ("📨", "Que signifie « PS » à la fin d'une lettre ?", ["Post-scriptum", "Par sécurité", "Petit souvenir", "Pour suivre"], 0, "Post-scriptum", "C'est post-scriptum, écrit après !", ""),
    ("🍾", "Comment appelle-t-on un message jeté à la mer ?", ["Une bouteille à la mer", "Un colis flottant", "Une lettre marine", "Un pli d'eau"], 0, "Bouteille à la mer", "C'est une bouteille à la mer !", ""),
])
