import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("code_route_qcm", "CODE DE LA ROUTE", "🚦", ["🚦", "🚗", "🚸", "🛑", "🚲"], "10 QUESTIONS\nSUR LA ROUTE !",
    "Dix questions sur le code de la route et la sécurité. Attache ta ceinture !", [
    ("🚦", "Que doit faire un piéton quand le bonhomme est rouge ?", ["Attendre", "Courir", "Traverser", "Siffler"], 0, "Attendre", "Il doit attendre sur le trottoir !", ""),
    ("🚌", "Où doit-on attendre le bus ?", ["À l'arrêt de bus", "Au milieu de la route", "Sur un rond-point", "Sur l'autoroute"], 0, "Arrêt de bus", "À l'arrêt de bus, sur le trottoir !", ""),
    ("🦓", "Comment s'appelle le passage où les piétons traversent la route ?", ["Le passage piéton", "La bretelle", "Le rond-point", "La bande d'arrêt"], 0, "Passage piéton", "C'est le passage piéton !", ""),
    ("🚲", "Quel équipement protège la tête à vélo ?", ["Le casque", "La sonnette", "Le panier", "La béquille"], 0, "Casque", "C'est le casque !", ""),
    ("🔺", "Quelle forme ont la plupart des panneaux de danger en France ?", ["Un triangle", "Un rond", "Un losange", "Une étoile"], 0, "Triangle", "Un triangle rouge et blanc !", ""),
    ("🚑", "Que doit faire une voiture quand une ambulance arrive avec sa sirène ?", ["Lui laisser le passage", "Accélérer", "Klaxonner", "La suivre"], 0, "Laisser passer", "Il faut lui laisser le passage !", ""),
    ("🟡", "Que signifie un feu orange ?", ["S'arrêter si possible", "Accélérer", "Tourner", "Klaxonner"], 0, "S'arrêter", "Il faut s'arrêter si on peut le faire sans danger !", ""),
    ("🔄", "Dans quel sens tourne-t-on dans un rond-point en France ?", ["Sens inverse des aiguilles d'une montre", "Sens des aiguilles d'une montre", "Au choix", "En marche arrière"], 0, "Sens antihoraire", "Dans le sens inverse des aiguilles d'une montre !", ""),
    ("🦺", "Quel vêtement doit-on porter en cas de panne au bord de la route ?", ["Le gilet jaune", "Le manteau noir", "Le pyjama", "Le maillot de bain"], 0, "Gilet jaune", "Le gilet jaune réfléchissant !", ""),
    ("🧒", "À partir de quel âge peut-on conduire une voiture seul en France ?", ["Dix-huit ans", "Douze ans", "Quinze ans", "Vingt-cinq ans"], 0, "18 ans", "À partir de dix-huit ans, avec le permis !", ""),
])

vf("fruits_exotiques_vf", "VRAI OU FAUX", "🥭", ["🥭", "🍍", "🥥", "🐉", "🍌"], "VRAI OU FAUX :\nFRUITS EXOTIQUES !",
   "Vrai ou faux, spécial fruits exotiques. Ça va être juteux !", [
    ("🥥", "La noix de coco peut flotter sur la mer pendant des semaines.", True, "C'est comme ça qu'elle voyage d'île en île !", ""),
    ("🐉", "Le fruit du dragon pousse sur un cactus.", True, "C'est le fruit d'un cactus grimpant !", ""),
    ("🥭", "La mangue est le fruit national de l'Inde.", True, "On y cultive des centaines de variétés !", ""),
    ("🍌", "Les bananes poussent la tête en bas, vers le sol.", False, "Elles poussent vers le haut, vers le soleil !", ""),
    ("🍈", "Le melon est un fruit qui ne pousse que sous les tropiques.", False, "On le cultive aussi en France, comme à Cavaillon !", ""),
    ("🍋", "Le citron vert et le citron jaune sont exactement le même fruit.", False, "Ce sont deux espèces différentes !", ""),
    ("🥝", "Le kiwi vient à l'origine de Chine.", True, "On l'appelait la groseille de Chine !", ""),
    ("🌴", "Les dattes poussent sur des palmiers.", True, "Sur le palmier dattier !", ""),
    ("🫐", "La papaye contient des graines noires au centre.", True, "Elles ressemblent à des petites perles !", ""),
    ("🌰", "Le litchi a une peau rugueuse et rose qu'on enlève avant de le manger.", True, "Dessous, sa chair est blanche et sucrée !", ""),
])

emo("plats_monde_emojis", "PLATS DU MONDE", "🍲", ["🍲", "🍕", "🌮", "🍜", "🥘"], "10 PLATS\nEN EMOJIS !",
    "Dix plats célèbres cachés dans les émojis. Bon appétit !", "QUEL\nPLAT ?", [
    ("🍝🍅", "Spaghetti bolognaise", "LES\nSPAGHETTI", "Ce sont les spaghetti à la bolognaise !"),
    ("🍕🔥", "Pizza au feu de bois", "LA PIZZA", "C'est la pizza cuite au feu de bois !"),
    ("🍞🧀🍖", "Croque-monsieur", "LE CROQUE-\nMONSIEUR", "C'est le croque-monsieur !"),
    ("🥔🧀🥓", "Tartiflette", "LA\nTARTIFLETTE", "C'est la tartiflette savoyarde !"),
    ("🥞🍁", "Pancakes", "LES\nPANCAKES", "Ce sont les pancakes au sirop d'érable !"),
    ("🍲🥩🥕", "Pot-au-feu", "LE\nPOT-AU-FEU", "C'est le pot-au-feu !"),
    ("🐟🍟🇬🇧", "Fish and chips", "FISH AND\nCHIPS", "C'est le fish and chips anglais !"),
    ("🍣🍱", "Bento", "LE BENTO", "C'est le bento, la boîte-repas japonaise !"),
    ("🧅🍲🧀", "Soupe à l'oignon", "SOUPE À\nL'OIGNON", "C'est la soupe à l'oignon gratinée !"),
    ("🥙🔥", "Kebab", "LE KEBAB", "C'est le kebab !"),
])

qcm("japon_qcm", "JAPON", "🗾", ["🗾", "🌸", "🗻", "🍱", "🎎"], "10 QUESTIONS\nSUR LE JAPON !",
    "Dix questions sur le Japon, le pays du soleil levant. Konnichiwa !", [
    ("🐟", "Comment s'appelle le poisson cru servi en fines tranches au Japon ?", ["Le sashimi", "Le carpaccio", "Le ceviche", "Le tartare"], 0, "Sashimi", "C'est le sashimi !", ""),
    ("🦢", "Quel oiseau en papier plié est un symbole de paix au Japon ?", ["La grue", "Le pigeon", "Le perroquet", "Le hibou"], 0, "La grue", "C'est la grue en origami !", ""),
    ("⛩️", "Comment s'appelle le grand portail rouge à l'entrée des sanctuaires japonais ?", ["Le torii", "L'arc de triomphe", "Le pont-levis", "La pagode"], 0, "Torii", "C'est le torii !", ""),
    ("🚄", "Comment s'appelle le train à grande vitesse japonais ?", ["Le Shinkansen", "L'Eurostar", "Le Thalys", "L'Orient-Express"], 0, "Shinkansen", "C'est le Shinkansen !", ""),
    ("🍜", "Quelle soupe de nouilles est un plat très populaire au Japon ?", ["Les ramens", "Le gaspacho", "La bouillabaisse", "Le borchtch"], 0, "Ramens", "Ce sont les ramens !", ""),
    ("🍵", "Comment s'appelle le thé vert en poudre japonais ?", ["Le matcha", "Le chaï", "Le rooibos", "Le maté"], 0, "Matcha", "C'est le matcha !", ""),
    ("👘", "Comment s'appelle la longue robe traditionnelle japonaise ?", ["Le kimono", "Le sari", "Le kilt", "Le poncho"], 0, "Kimono", "C'est le kimono !", ""),
    ("🤼", "Quel sport japonais oppose deux lutteurs très lourds ?", ["Le sumo", "Le karaté", "Le kendo", "L'aïkido"], 0, "Sumo", "C'est le sumo !", ""),
    ("📚", "Comment appelle-t-on les bandes dessinées japonaises ?", ["Les mangas", "Les comics", "Les fumetti", "Les albums"], 0, "Mangas", "Ce sont les mangas !", ""),
    ("🏝️", "Le Japon est composé de combien d'îles principales ?", ["Quatre", "Une", "Douze", "Cent"], 0, "Quatre", "Quatre îles principales, et des milliers de petites !", ""),
])
