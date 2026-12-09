import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("transports_qcm", "TRANSPORTS", "🚄", ["🚄", "✈️", "🚗", "🚢", "🚀"], "10 QUESTIONS\nSUR LES TRANSPORTS !",
    "Dix questions sur les transports. Attache ta ceinture !", [
    ("🚄", "Que veut dire TGV ?", ["Train à grande vitesse", "Train général de voyage", "Transport grande ville", "Train grand voyageur"], 0, "Grande vitesse", "Train à grande vitesse !", ""),
    ("✈️", "Qui a fait le premier vol motorisé en avion ?", ["Les frères Wright", "Blériot", "Lindbergh", "Ader"], 0, "Frères Wright", "Les frères Wright ! Ou Clément Ader, selon les Français !", "1903 ; Ader 1890 discuté."),
    ("🚗", "De quel côté roule-t-on au Royaume-Uni ?", ["À droite", "À gauche", "Au milieu", "Ça dépend"], 1, "À gauche", "À gauche !", ""),
    ("🚢", "Quel paquebot célèbre a coulé en mille neuf cent douze ?", ["Le Queen Mary", "Le Titanic", "Le Normandie", "Le France"], 1, "Titanic", "Le Titanic !", ""),
    ("🛩️", "Qui a traversé la Manche en avion en premier ?", ["Lindbergh", "Louis Blériot", "Roland Garros", "Saint-Exupéry"], 1, "Blériot", "Louis Blériot ! En mille neuf cent neuf !", ""),
    ("🚇", "Dans quelle ville a été construit le premier métro ?", ["Paris", "Londres", "New York", "Berlin"], 1, "Londres", "Londres ! En mille huit cent soixante-trois !", ""),
    ("🚄", "Quel est le record de vitesse du TGV ?", ["Trois cents kilomètres-heure", "Quatre cents kilomètres-heure", "Cinq cent soixante-quatorze kilomètres-heure", "Sept cents kilomètres-heure"], 2, "574,8 km/h", "Cinq cent soixante-quatorze kilomètres-heure !", "2007."),
    ("🌉", "Quel tunnel relie la France et l'Angleterre ?", ["Le tunnel du Mont-Blanc", "Le tunnel sous la Manche", "Le tunnel du Fréjus", "Le Gothard"], 1, "Sous la Manche", "Le tunnel sous la Manche !", ""),
    ("✈️", "Quel avion supersonique franco-britannique a volé jusqu'en deux mille trois ?", ["L'Airbus A380", "Le Concorde", "Le Caravelle", "Le Mirage"], 1, "Concorde", "Le Concorde !", ""),
    ("🚀", "Quelle fusée européenne décolle de Guyane ?", ["Saturn", "Ariane", "Falcon", "Soyouz seulement"], 1, "Ariane", "Ariane !", ""),
])

vf("oiseaux_vf", "VRAI OU FAUX", "🐦", ["🐦", "🦜", "🦅", "🦉", "🐧"], "VRAI OU FAUX :\nSPÉCIAL OISEAUX !",
   "Vrai ou faux, spécial oiseaux. Ça vole haut !", [
    ("🐧", "Le manchot est un oiseau.", True, "Un oiseau qui ne vole pas !", ""),
    ("🦜", "Certains perroquets peuvent vivre plus de cinquante ans.", True, "Parfois plus de quatre-vingts !", ""),
    ("🦉", "Les chouettes voient très bien la nuit.", True, "Elles chassent la nuit !", ""),
    ("🦢", "Tous les cygnes sont blancs.", False, "Il existe des cygnes noirs !", ""),
    ("🐓", "La poule descend des dinosaures.", True, "Comme tous les oiseaux !", ""),
    ("🦅", "L'aigle peut voir une proie à plusieurs kilomètres.", True, "Jusqu'à trois kilomètres !", ""),
    ("🐦", "Les oiseaux ont des dents.", False, "Aucun oiseau actuel !", ""),
    ("🦩", "Le flamant rose dort sur une patte.", True, "Pour garder sa chaleur !", ""),
    ("🕊️", "Les pigeons voyageurs retrouvent leur maison à des centaines de kilomètres.", True, "Des centaines !", ""),
    ("🐤", "L'autruche cache sa tête dans le sable quand elle a peur.", False, "C'est un mythe !", ""),
])

txt("vrai_mot_definitions", "DÉFINITIONS", "📖", ["📖", "🔤", "🤓", "💡", "✍️"], "DEVINE LE MOT\nGRÂCE À SA DÉFINITION !",
    "Devine le mot grâce à sa définition. Dix mots !", "QUEL EST\nCE MOT ?", [
    ("Personne qui écrit des livres.", "Personne qui écrit des livres.", "✍️", "Écrivain", "ÉCRIVAIN", "Écrivain ! Ou auteur !", None),
    ("Grande étendue d'eau salée.", "Grande étendue d'eau salée.", "🌊", "Mer", "LA MER", "La mer ! Ou l'océan !", None),
    ("Peur des araignées.", "Comment s'appelle la peur des araignées ?", "🕷️", "Arachnophobie", "ARACHNOPHOBIE", "Arachnophobie !", None),
    ("Animal qui mange de tout.", "Un animal qui mange de tout est...", "🐻", "Omnivore", "OMNIVORE", "Omnivore !", None),
    ("Mot qui se lit pareil dans les deux sens.", "Un mot qui se lit pareil dans les deux sens.", "🔁", "Palindrome", "PALINDROME", "Palindrome ! Comme kayak !", None),
    ("Peur d'être enfermé.", "La peur d'être enfermé.", "🚪", "Claustrophobie", "CLAUSTROPHOBIE", "Claustrophobie !", None),
    ("Qui vit la nuit.", "Un animal qui vit la nuit est...", "🦉", "Nocturne", "NOCTURNE", "Nocturne !", None),
    ("Science qui étudie les tremblements de terre.", "La science des tremblements de terre.", "🌍", "Sismologie", "SISMOLOGIE", "Sismologie !", None),
    ("Mot de sens contraire.", "Un mot de sens contraire, c'est un...", "↔️", "Antonyme", "ANTONYME", "Antonyme !", None),
    ("Mot qui se prononce pareil qu'un autre mais s'écrit différemment.", "Le dernier ! Un mot qui se prononce pareil qu'un autre, mais s'écrit autrement.", "🗣️", "Homophone", "HOMOPHONE", "Homophone ! Comme vert et verre !", None),
], size=58)
