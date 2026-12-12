import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("afrique_sud_qcm", "AFRIQUE DU SUD", "🇿🇦", ["🇿🇦", "🦁", "🐧", "🏉", "⛰️"], "10 QUESTIONS SUR\nL'AFRIQUE DU SUD !",
    "Dix questions sur l'Afrique du Sud. C'est parti !", [
    ("⛰️", "Quelle montagne au sommet plat domine la ville du Cap ?", ["La montagne de la Table", "Le Kilimandjaro", "Le mont Blanc", "L'Everest"], 0, "Montagne de la Table", "La montagne de la Table !", ""),
    ("🦁", "Comment appelle-t-on le célèbre parc national sud-africain plein d'animaux sauvages ?", ["Le parc Kruger", "Le parc Astérix", "Central Park", "Le parc de Yellowstone"], 0, "Kruger", "C'est le parc Kruger !", ""),
    ("🐘", "Comment appelle-t-on les cinq grands animaux du safari ?", ["Les Big Five", "Les Fabuleux Cinq", "Les Grands Fauves", "Les Cinq Géants"], 0, "Big Five", "Les Big Five !", ""),
    ("🐧", "Quel animal surprenant vit sur certaines plages d'Afrique du Sud ?", ["Le manchot", "L'ours polaire", "Le phoque moine", "Le morse"], 0, "Manchot", "Le manchot du Cap !", ""),
    ("🦌", "Quelle antilope sautillante a donné son surnom à l'équipe de rugby nationale ?", ["Le springbok", "Le gnou", "L'impala", "Le kudu"], 0, "Springbok", "Le springbok !", ""),
    ("🌊", "Quel cap au sud de l'Afrique est célèbre pour ses tempêtes ?", ["Le cap de Bonne-Espérance", "Le cap Horn", "Le cap Nord", "Le cap Canaveral"], 0, "Bonne-Espérance", "Le cap de Bonne-Espérance !", ""),
    ("🗣️", "Combien de langues officielles compte l'Afrique du Sud ?", ["Douze", "Une", "Trois", "Cinquante"], 0, "Douze", "Douze langues officielles !", ""),
    ("💎", "Quelle pierre précieuse est extraite en grande quantité en Afrique du Sud ?", ["Le diamant", "L'émeraude", "Le rubis", "Le saphir"], 0, "Diamant", "Le diamant !", ""),
    ("⚽", "Quelle compétition sportive mondiale l'Afrique du Sud a-t-elle accueillie en 2010 ?", ["La Coupe du monde de football", "Les Jeux olympiques", "Le Tour de France", "Wimbledon"], 0, "Coupe du monde", "La Coupe du monde de football !", ""),
    ("🎺", "Comment s'appelle la longue trompette bruyante des supporters sud-africains ?", ["Le vuvuzela", "Le cor", "La trompette", "Le didgeridoo"], 0, "Vuvuzela", "C'est le vuvuzela !", ""),
])

vf("rongeurs_vf", "VRAI OU FAUX", "🐹", ["🐹", "🐭", "🐿️", "🦫", "🧀"], "VRAI OU FAUX :\nLES RONGEURS !",
   "Vrai ou faux, spécial rongeurs. Ça grignote !", [
    ("🦷", "Les dents des rongeurs poussent pendant toute leur vie.", True, "Ils doivent ronger pour les user !", ""),
    ("🐹", "Le hamster peut stocker de la nourriture dans ses joues.", True, "Ses joues sont de vraies poches à provisions !", ""),
    ("🧀", "Les souris préfèrent le fromage à toute autre nourriture.", False, "Elles préfèrent les graines et les aliments sucrés !", ""),
    ("🐿️", "Les écureuils oublient où ils ont caché certaines noisettes.", True, "Ce qui aide à planter de nouveaux arbres !", ""),
    ("😴", "La marmotte peut hiberner pendant six mois.", True, "Elle dort presque la moitié de l'année !", ""),
    ("🐇", "Le lapin est un rongeur.", False, "C'est un lagomorphe, une famille différente !", ""),
    ("🦫", "Le capybara est le plus gros rongeur du monde.", True, "Il peut peser plus de cinquante kilos !", ""),
    ("🌙", "Le hamster est surtout actif la nuit.", True, "Il dort le jour et court la nuit dans sa roue !", ""),
    ("🐀", "Les rats sont des animaux très intelligents.", True, "Ils peuvent apprendre à résoudre des labyrinthes !", ""),
    ("🐭", "Une souris peut se faufiler dans un trou de la taille d'un crayon.", True, "Son corps est très souple !", ""),
])

emo("inventions_emojis", "INVENTIONS", "💡", ["💡", "⚙️", "🔬", "📱", "🚀"], "10 INVENTIONS\nEN EMOJIS !",
    "Dix grandes inventions cachées dans les émojis. À toi de trouver !", "QUELLE\nINVENTION ?", [
    ("🛞🪨", "La roue", "LA ROUE", "C'est la roue !"),
    ("📖🖨️", "L'imprimerie", "L'IMPRIMERIE", "C'est l'imprimerie !"),
    ("☎️🗣️", "Le téléphone", "LE\nTÉLÉPHONE", "C'est le téléphone !"),
    ("🔭⭐", "La lunette astronomique", "LA LUNETTE\nASTRONOMIQUE", "C'est la lunette astronomique !"),
    ("🪂☁️", "Le parachute", "LE\nPARACHUTE", "C'est le parachute !"),
    ("💉🦠", "Le vaccin", "LE VACCIN", "C'est le vaccin !"),
    ("📷🖼️", "L'appareil photo", "L'APPAREIL\nPHOTO", "C'est l'appareil photo !"),
    ("🌐💻", "Internet", "INTERNET", "C'est Internet !"),
    ("✈️👨‍✈️", "L'avion", "L'AVION", "C'est l'avion !"),
    ("📺📡", "La télévision", "LA\nTÉLÉVISION", "C'est la télévision !"),
])

qcm("coree_qcm", "CORÉE DU SUD", "🇰🇷", ["🇰🇷", "🎤", "🥢", "🥋", "📱"], "10 QUESTIONS SUR\nLA CORÉE DU SUD !",
    "Dix questions sur la Corée du Sud. C'est parti !", [
    ("🎤", "Comment appelle-t-on la musique pop coréenne célèbre dans le monde entier ?", ["La K-pop", "La J-pop", "Le reggae", "La salsa"], 0, "K-pop", "C'est la K-pop !", ""),
    ("🥋", "Quel art martial avec beaucoup de coups de pied vient de Corée ?", ["Le taekwondo", "Le judo", "Le karaté", "La boxe"], 0, "Taekwondo", "C'est le taekwondo !", ""),
    ("👘", "Comment s'appelle la tenue traditionnelle coréenne aux couleurs vives ?", ["Le hanbok", "Le kimono", "Le sari", "Le kilt"], 0, "Hanbok", "C'est le hanbok !", ""),
    ("🍚", "Quel plat coréen est un bol de riz garni de légumes, d'un œuf et de sauce piquante ?", ["Le bibimbap", "Le sushi", "Le pad thaï", "Le risotto"], 0, "Bibimbap", "C'est le bibimbap !", ""),
    ("🔤", "Comment s'appelle l'alphabet coréen ?", ["Le hangeul", "Le cyrillique", "Le latin", "Les kanjis"], 0, "Hangeul", "C'est le hangeul !", ""),
    ("🥢", "En quelle matière sont souvent les baguettes en Corée ?", ["En métal", "En chocolat", "En verre", "En papier"], 0, "Métal", "En métal !", ""),
    ("📱", "Quelle grande marque de téléphones et d'écrans est coréenne ?", ["Samsung", "Apple", "Nokia", "Sony"], 0, "Samsung", "C'est Samsung !", ""),
    ("🏅", "Quelle ville coréenne a accueilli les Jeux olympiques d'hiver en 2018 ?", ["Pyeongchang", "Tokyo", "Pékin", "Sapporo"], 0, "Pyeongchang", "C'est Pyeongchang !", ""),
    ("🌸", "Quelle fleur est l'emblème national de la Corée du Sud ?", ["L'hibiscus de Syrie", "La rose", "La tulipe", "Le tournesol"], 0, "Hibiscus", "L'hibiscus de Syrie !", ""),
    ("🇰🇵", "Quel pays voisin se trouve juste au nord de la Corée du Sud ?", ["La Corée du Nord", "Le Japon", "La Russie", "Le Vietnam"], 0, "Corée du Nord", "La Corée du Nord !", ""),
])
