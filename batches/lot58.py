import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("russie_qcm", "RUSSIE", "🇷🇺", ["🇷🇺", "❄️", "🐻", "🩰", "🏰"], "10 QUESTIONS\nSUR LA RUSSIE !",
    "Dix questions sur la Russie. Mets ta chapka, c'est parti !", [
    ("🏰", "Comment s'appelle la célèbre forteresse au cœur de Moscou ?", ["Le Kremlin", "Le Louvre", "L'Alhambra", "La Bastille"], 0, "Kremlin", "C'est le Kremlin !", ""),
    ("🟥", "Comment s'appelle la grande place devant le Kremlin ?", ["La place Rouge", "La place Bleue", "La place Verte", "La place Dorée"], 0, "Place Rouge", "C'est la place Rouge !", ""),
    ("🕌", "Quelle cathédrale de Moscou a des dômes colorés en forme de bulbes ?", ["Saint-Basile", "Notre-Dame", "Saint-Pierre", "Westminster"], 0, "Saint-Basile", "C'est Saint-Basile !", ""),
    ("🩰", "Quel compositeur russe a écrit le ballet Le Lac des cygnes ?", ["Tchaïkovski", "Mozart", "Bach", "Debussy"], 0, "Tchaïkovski", "C'est Tchaïkovski !", ""),
    ("🔤", "Comment s'appelle l'alphabet utilisé pour écrire le russe ?", ["L'alphabet cyrillique", "L'alphabet latin", "L'alphabet grec", "Les hiéroglyphes"], 0, "Cyrillique", "C'est l'alphabet cyrillique !", ""),
    ("🧢", "Comment s'appelle le chapeau de fourrure à rabats porté en Russie ?", ["La chapka", "Le béret", "Le bob", "Le panama"], 0, "Chapka", "C'est la chapka !", ""),
    ("🥣", "Quelle soupe rouge à la betterave est typique de Russie et d'Ukraine ?", ["Le bortsch", "Le gaspacho", "La bouillabaisse", "Le minestrone"], 0, "Bortsch", "C'est le bortsch !", ""),
    ("🌉", "Quelle grande ville russe aux nombreux canaux fut longtemps la capitale des tsars ?", ["Saint-Pétersbourg", "Kiev", "Varsovie", "Prague"], 0, "Saint-Pétersbourg", "C'est Saint-Pétersbourg !", ""),
    ("🪕", "Quel instrument à cordes en forme de triangle est typique de la musique russe ?", ["La balalaïka", "Le banjo", "La harpe", "Le ukulélé"], 0, "Balalaïka", "C'est la balalaïka !", ""),
    ("🐻", "Quel animal est souvent considéré comme le symbole de la Russie ?", ["L'ours brun", "Le kangourou", "Le lion", "Le coq"], 0, "L'ours brun", "C'est l'ours brun !", ""),
])

vf("yeux_vision_vf", "VRAI OU FAUX", "👁️", ["👁️", "👓", "🌈", "🔦", "😴"], "VRAI OU FAUX :\nNOS YEUX !",
   "Vrai ou faux, spécial yeux et vision. Ouvre bien les mirettes !", [
    ("👁️", "Nos yeux voient le monde à l'envers, et c'est le cerveau qui le remet à l'endroit.", True, "L'image se forme à l'envers au fond de l'œil !", ""),
    ("📏", "Nos yeux continuent de grandir jusqu'à la fin de notre vie.", False, "Ils atteignent presque leur taille adulte pendant l'enfance !", ""),
    ("🌑", "La pupille grandit quand il fait sombre.", True, "Elle s'ouvre pour laisser entrer plus de lumière !", ""),
    ("👶", "Les bébés naissent en voyant parfaitement bien.", False, "Leur vue est floue au début et s'améliore en quelques mois !", ""),
    ("🎨", "Certaines personnes confondent le rouge et le vert.", True, "C'est le daltonisme, plus fréquent chez les garçons !", ""),
    ("📖", "Lire avec peu de lumière abîme les yeux pour toujours.", False, "Ça fatigue les yeux, mais sans dégât durable !", ""),
    ("💧", "Les larmes protègent et nettoient nos yeux.", True, "Elles enlèvent poussières et microbes !", ""),
    ("🔵", "Tous les bébés ont les yeux marron à la naissance.", False, "Beaucoup naissent avec des yeux clairs qui changent ensuite !", ""),
    ("📺", "Regarder la télé de trop près rend aveugle.", False, "Ça fatigue les yeux, mais ça ne rend pas aveugle !", ""),
    ("🧠", "Chaque œil a un petit point aveugle que le cerveau comble.", True, "Le cerveau devine ce qui manque !", ""),
])

emo("creatures_legendes_emojis", "LÉGENDES", "🐉", ["🐉", "🔥", "🌕", "🐙", "🦄"], "10 CRÉATURES\nEN EMOJIS !",
    "Dix créatures légendaires cachées dans les émojis. Frissons garantis !", "QUELLE\nCRÉATURE ?", [
    ("🐦🔥🔄", "Le phénix", "LE\nPHÉNIX", "C'est le phénix, qui renaît de ses cendres !"),
    ("🧍🐎🏹", "Le centaure", "LE\nCENTAURE", "C'est le centaure, mi-homme mi-cheval !"),
    ("🐴🪽☁️", "Pégase", "PÉGASE", "C'est Pégase, le cheval ailé !"),
    ("🏔️❄️👣", "Le yéti", "LE YÉTI", "C'est le yéti, l'abominable homme des neiges !"),
    ("🌕🐺🧍", "Le loup-garou", "LE\nLOUP-GAROU", "C'est le loup-garou !"),
    ("🐙🌊🚢", "Le kraken", "LE\nKRAKEN", "C'est le kraken, le monstre des mers !"),
    ("👁️🧍‍♂️🏔️", "Le cyclope", "LE\nCYCLOPE", "C'est le cyclope, le géant à un seul œil !"),
    ("🐂🧍🌀", "Le Minotaure", "LE\nMINOTAURE", "C'est le Minotaure, dans son labyrinthe !"),
    ("🦅🦁", "Le griffon", "LE\nGRIFFON", "C'est le griffon, mi-aigle mi-lion !"),
    ("🧛🦇🩸", "Le vampire", "LE\nVAMPIRE", "C'est le vampire !"),
])

qcm("maroc_qcm", "MAROC", "🇲🇦", ["🇲🇦", "🫖", "🐪", "🌴", "🏜️"], "10 QUESTIONS\nSUR LE MAROC !",
    "Dix questions sur le Maroc. Marhaba, c'est parti !", [
    ("🍲", "Comment s'appelle le plat mijoté dans un pot en terre à couvercle pointu ?", ["Le tajine", "La paella", "Le risotto", "Le goulash"], 0, "Tajine", "C'est le tajine !", ""),
    ("🫖", "Quelle boisson chaude et sucrée sert-on pour accueillir les invités au Maroc ?", ["Le thé à la menthe", "Le café au lait", "Le chocolat chaud", "La tisane de camomille"], 0, "Thé à la menthe", "C'est le thé à la menthe !", ""),
    ("⛰️", "Quelle grande chaîne de montagnes traverse le Maroc ?", ["L'Atlas", "Les Alpes", "Les Andes", "L'Himalaya"], 0, "L'Atlas", "C'est l'Atlas !", ""),
    ("🩴", "Comment s'appellent les chaussons en cuir typiques du Maroc ?", ["Les babouches", "Les tongs", "Les sabots", "Les mocassins"], 0, "Babouches", "Ce sont les babouches !", ""),
    ("🔵", "Quelle ville marocaine est célèbre pour ses rues toutes peintes en bleu ?", ["Chefchaouen", "Agadir", "Tanger", "Fès"], 0, "Chefchaouen", "C'est Chefchaouen, la ville bleue !", ""),
    ("🌊", "Quel détroit sépare le Maroc de l'Espagne ?", ["Le détroit de Gibraltar", "Le détroit de Béring", "Le pas de Calais", "Le Bosphore"], 0, "Gibraltar", "C'est le détroit de Gibraltar !", ""),
    ("💰", "Quelle est la monnaie du Maroc ?", ["Le dirham", "L'euro", "Le dollar", "Le yen"], 0, "Dirham", "C'est le dirham !", ""),
    ("🐍", "Sur quelle grande place de Marrakech voit-on des charmeurs de serpents ?", ["Jemaa el-Fna", "La place Rouge", "Times Square", "La Grand-Place"], 0, "Jemaa el-Fna", "C'est la place Jemaa el-Fna !", ""),
    ("🧥", "Comment s'appelle la longue robe à capuche portée au Maroc ?", ["La djellaba", "Le kimono", "Le kilt", "Le poncho"], 0, "Djellaba", "C'est la djellaba !", ""),
    ("🛍️", "Comment appelle-t-on les marchés traditionnels aux ruelles animées ?", ["Les souks", "Les galeries", "Les halles", "Les braderies"], 0, "Souks", "Ce sont les souks !", ""),
])
