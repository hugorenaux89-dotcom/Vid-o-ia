import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("animaux_qcm", "QUIZ ANIMAUX", "🦁", ["🦁", "🐘", "🐬", "🦒", "🐧"], "10 QUESTIONS ANIMAUX :\nT'ES INCOLLABLE ?",
    "Dix questions sur les animaux. T'es incollable ?", [
    ("🐄", "Comment s'appelle le petit de la vache ?", ["Le poulain", "Le veau", "L'agneau", "Le chevreau"], 1, "Le veau", "Le veau !", "Petit de la vache : le veau."),
    ("🦒", "Quel est l'animal le plus grand ?", ["L'éléphant", "Le chameau", "La girafe", "L'autruche"], 2, "La girafe", "La girafe !", "La girafe dépasse 5 m."),
    ("🐝", "Que fabriquent les abeilles ?", ["Du lait", "De la soie", "De la cire et du miel", "Du sucre"], 2, "Miel et cire", "Du miel et de la cire !", "Abeilles : miel et cire."),
    ("🐙", "Combien de bras a une pieuvre ?", ["Six", "Huit", "Dix", "Douze"], 1, "Huit bras", "Huit bras !", "La pieuvre a 8 bras."),
    ("🐋", "La baleine est...", ["Un poisson", "Un mammifère", "Un reptile", "Un amphibien"], 1, "Un mammifère", "Un mammifère !", "Les cétacés sont des mammifères."),
    ("🐧", "Où vivent les manchots empereurs ?", ["Au pôle Nord", "En Antarctique", "En Islande", "Au Canada"], 1, "Antarctique", "En Antarctique !", "Manchot empereur : Antarctique."),
    ("🐨", "Que mange presque uniquement le koala ?", ["Du bambou", "De l'eucalyptus", "Des insectes", "Des fruits"], 1, "Eucalyptus", "De l'eucalyptus !", "Le koala se nourrit d'eucalyptus."),
    ("🦩", "Pourquoi le flamant est-il rose ?", ["Ses gènes", "Le soleil", "Son alimentation", "Le froid"], 2, "Alimentation", "Son alimentation !", "Pigments (caroténoïdes) des crevettes et algues."),
    ("🐴", "Quel animal peut dormir debout ?", ["Le chat", "Le cheval", "Le lapin", "Le chien"], 1, "Le cheval", "Le cheval !", "Le cheval verrouille ses articulations pour somnoler debout."),
    ("🦈", "Le requin peut-il arrêter de nager ?", ["Aucun", "Certains, oui", "Tous, oui", "Seulement la nuit"], 1, "Certains", "Certains, oui !", "Certains requins (ex. requin-nourrice) respirent immobiles."),
])

vf("corps_humain_vf", "CORPS HUMAIN", "🫀", ["🫀", "🧠", "🦴", "👁️", "💪"], "VRAI OU FAUX :\nTON CORPS !",
   "Vrai ou faux, spécial corps humain. C'est parti !", [
    ("❤️", "Le cœur est un muscle.", True, "C'est un muscle !", "Le myocarde est un muscle."),
    ("🦴", "Le fémur est l'os le plus long du corps.", True, "Le plus long !", "Fémur : os le plus long."),
    ("👃", "On peut éternuer les yeux ouverts.", True, "C'est possible !", "Réflexe de fermeture, mais possible."),
    ("🧠", "On n'utilise que dix pour cent de notre cerveau.", False, "C'est un mythe !", "Mythe : tout le cerveau est utilisé."),
    ("👅", "La langue a des zones pour chaque goût.", False, "Toute la langue goûte tout !", "La carte des goûts est un mythe."),
    ("💅", "Les ongles des mains poussent plus vite que ceux des pieds.", True, "Plus vite !", "Environ 3 mm/mois contre 1 mm."),
    ("🩸", "Le sang dans les veines est bleu.", False, "Il est toujours rouge !", "Le sang est rouge foncé dans les veines."),
    ("👶", "Un bébé a plus d'os qu'un adulte.", True, "Ils fusionnent en grandissant !", "~300 os à la naissance, 206 adulte."),
    ("👁️", "L'œil humain voit plus de nuances de vert que d'autres couleurs.", True, "Le vert !", "Sensibilité maximale vers 555 nm (vert)."),
    ("🦷", "L'émail des dents est la matière la plus dure du corps.", True, "La plus dure !", "L'émail dentaire est le tissu le plus dur."),
])

emo("pays_emojis", "PAYS EN EMOJIS", "🗺️", ["🗺️", "✈️", "🧳", "🌍", "📍"], "10 PAYS EN EMOJIS :\nTU LES TROUVES ?",
    "Dix pays en émojis. Tu les trouves ?", "QUEL EST\nCE PAYS ?", [
    ("🍕🍝🛵", "Italie", "ITALIE", "L'Italie !"),
    ("🥐🗼🧀", "France", "FRANCE", "La France !"),
    ("🍣🗻🌸", "Japon", "JAPON", "Le Japon !"),
    ("🦘🐨🏄", "Australie", "AUSTRALIE", "L'Australie !"),
    ("🌮🌵🪅", "Mexique", "MEXIQUE", "Le Mexique !"),
    ("🐼🏮🥢", "Chine", "CHINE", "La Chine !"),
    ("🧇🍫🍟", "Belgique", "BELGIQUE", "La Belgique !"),
    ("🫖💂🌧️", "Angleterre", "ANGLETERRE", "L'Angleterre !"),
    ("🌷🚲🧀", "Pays-Bas", "PAYS-BAS", "Les Pays-Bas !"),
    ("🐫🔺☀️", "Égypte", "ÉGYPTE", "L'Égypte !"),
])

txt("proverbes", "PROVERBES", "📜", ["📜", "🗣️", "💬", "🤓", "✍️"], "COMPLÈTE\nCES 10 PROVERBES !",
    "Complète ces dix proverbes. Facile ?", "COMPLÈTE\nLE PROVERBE !", [
    ("Qui vole un œuf...", "Qui vole un œuf...", "🐂", "Vole un bœuf", "VOLE UN BŒUF", "Vole un bœuf !", "Qui vole un œuf\nvole un bœuf"),
    ("Petit à petit...", "Petit à petit...", "🐦", "Fait son nid", "L'OISEAU FAIT\nSON NID", "L'oiseau fait son nid !", "Petit à petit,\nl'oiseau fait son nid"),
    ("L'habit ne fait pas...", "L'habit ne fait pas...", "👘", "Le moine", "LE MOINE", "Le moine !", "L'habit ne fait\npas le moine"),
    ("Il ne faut pas vendre la peau de l'ours...", "Il ne faut pas vendre la peau de l'ours...", "🐻", "Avant tuer", "AVANT DE\nL'AVOIR TUÉ", "Avant de l'avoir tué !", None),
    ("Pierre qui roule...", "Pierre qui roule...", "🪨", "Mousse", "N'AMASSE\nPAS MOUSSE", "N'amasse pas mousse !", "Pierre qui roule\nn'amasse pas mousse"),
    ("Après la pluie...", "Après la pluie...", "☀️", "Le beau temps", "LE BEAU\nTEMPS", "Le beau temps !", "Après la pluie,\nle beau temps"),
    ("Chat échaudé...", "Chat échaudé...", "🐱", "Eau froide", "CRAINT\nL'EAU FROIDE", "Craint l'eau froide !", "Chat échaudé\ncraint l'eau froide"),
    ("Une hirondelle...", "Une hirondelle...", "🐦", "Le printemps", "NE FAIT PAS\nLE PRINTEMPS", "Ne fait pas le printemps !", None),
    ("Il faut battre le fer...", "Il faut battre le fer...", "🔥", "Tant qu'il est", "TANT QU'IL\nEST CHAUD", "Tant qu'il est chaud !", None),
    ("Les chiens aboient...", "Le dernier ! Les chiens aboient...", "🐫", "La caravane", "LA CARAVANE\nPASSE", "La caravane passe !", "Les chiens aboient,\nla caravane passe"),
], size=70)

qcm("espace_qcm", "QUIZ ESPACE", "🚀", ["🚀", "🪐", "🌙", "⭐", "☄️"], "10 QUESTIONS\nSUR L'ESPACE !",
    "Dix questions sur l'espace. Prêt au décollage ?", [
    ("🌍", "Quelle est la planète la plus proche du Soleil ?", ["Vénus", "Mercure", "Mars", "Terre"], 1, "Mercure", "Mercure !", "Mercure."),
    ("🔴", "Quelle planète est surnommée la planète rouge ?", ["Jupiter", "Vénus", "Mars", "Saturne"], 2, "Mars", "Mars !", "Mars."),
    ("🌙", "Qui a marché le premier sur la Lune ?", ["Youri Gagarine", "Buzz Aldrin", "Neil Armstrong", "Thomas Pesquet"], 2, "Armstrong", "Neil Armstrong !", "1969, Apollo 11."),
    ("🪐", "Combien de planètes dans le système solaire ?", ["Sept", "Huit", "Neuf", "Dix"], 1, "Huit", "Huit !", "Pluton déclassée en 2006."),
    ("☀️", "Combien de temps met la lumière du Soleil pour nous atteindre ?", ["Huit secondes", "Huit minutes", "Huit heures", "Un jour"], 1, "8 minutes", "Environ huit minutes !", "~8 min 20 s."),
    ("🪐", "Quelle planète a les anneaux les plus visibles ?", ["Jupiter", "Uranus", "Saturne", "Neptune"], 2, "Saturne", "Saturne !", "Saturne."),
    ("🔥", "Quelle est la planète la plus chaude ?", ["Mercure", "Vénus", "Mars", "Jupiter"], 1, "Vénus", "Vénus ! Pas Mercure !", "Effet de serre : ~460 °C."),
    ("🌌", "Comment s'appelle notre galaxie ?", ["Andromède", "La Voie lactée", "Orion", "Le Grand Nuage"], 1, "Voie lactée", "La Voie lactée !", "Voie lactée."),
    ("🧑‍🚀", "Quel pays a envoyé le premier homme dans l'espace ?", ["Les États-Unis", "L'URSS", "La Chine", "La France"], 1, "L'URSS", "L'URSS ! Gagarine, en 1961 !", "Gagarine, 12 avril 1961."),
    ("🌕", "La Lune s'éloigne de la Terre chaque année d'environ...", ["Quatre millimètres", "Quatre centimètres", "Quatre mètres", "Quarante mètres"], 1, "4 cm", "Quatre centimètres !", "~3,8 cm/an mesuré par laser."),
])

vf("nourriture_vf", "VRAI OU FAUX", "🍔", ["🍔", "🍫", "🍓", "🥑", "🍯"], "VRAI OU FAUX :\nSPÉCIAL BOUFFE !",
   "Vrai ou faux, spécial bouffe. T'es prêt ?", [
    ("🍯", "Le miel peut se conserver des milliers d'années.", True, "Il ne périme presque pas !", "Miel comestible retrouvé dans des tombes égyptiennes."),
    ("🍓", "La fraise est une baie.", False, "Botaniquement, non !", "Faux-fruit ; les akènes sont les vrais fruits."),
    ("🍌", "La banane est une baie.", True, "C'est une baie !", "Botaniquement, la banane est une baie."),
    ("🥕", "Les carottes ont toujours été orange.", False, "Elles étaient violettes ou jaunes !", "Carottes orange sélectionnées vers le XVIIe siècle."),
    ("🍫", "Le chocolat est dangereux pour les chiens.", True, "À cause de la théobromine !", "Théobromine toxique pour le chien."),
    ("🥑", "L'avocat est un fruit.", True, "C'est un fruit !", "Fruit (baie) de l'avocatier."),
    ("🍅", "La tomate est un légume.", False, "C'est un fruit !", "Botaniquement un fruit."),
    ("🥜", "La cacahuète est une noix.", False, "C'est une légumineuse !", "Arachide : légumineuse."),
    ("🍿", "Le pop-corn existe depuis des milliers d'années.", True, "Des milliers d'années !", "Traces de maïs éclaté au Pérou il y a ~6 000 ans."),
    ("🥐", "Le croissant vient d'Autriche.", True, "Le kipferl autrichien !", "Inspiré du kipferl viennois."),
])

qcm("histoire_france", "HISTOIRE", "🏰", ["🏰", "👑", "⚔️", "📜", "🇫🇷"], "10 QUESTIONS\nD'HISTOIRE DE FRANCE !",
    "Dix questions d'histoire de France. Tu tiens le coup ?", [
    ("🏰", "En quelle année a eu lieu la prise de la Bastille ?", ["1789", "1815", "1848", "1914"], 0, "1789", "Mille sept cent quatre-vingt-neuf !", "14 juillet 1789."),
    ("👑", "Quel roi était surnommé le Roi-Soleil ?", ["Louis XIV", "Louis XVI", "Henri IV", "François Ier"], 0, "Louis XIV", "Louis Quatorze !", "Louis XIV."),
    ("⚔️", "Qui a délivré Orléans en 1429 ?", ["Napoléon", "Jeanne d'Arc", "Charlemagne", "Vercingétorix"], 1, "Jeanne d'Arc", "Jeanne d'Arc !", "Siège d'Orléans, 1429."),
    ("🎩", "Où Napoléon est-il mort ?", ["À l'île d'Elbe", "À Sainte-Hélène", "À Paris", "En Corse"], 1, "Ste-Hélène", "À Sainte-Hélène !", "1821, Sainte-Hélène."),
    ("🗼", "Pour quel événement la tour Eiffel a-t-elle été construite ?", ["Les Jeux olympiques", "L'Exposition universelle", "La fin d'une guerre", "Le sacre d'un roi"], 1, "Expo 1889", "L'Exposition universelle !", "Exposition universelle de 1889."),
    ("🛡️", "Qui a été battu à Alésia ?", ["Clovis", "Vercingétorix", "Charlemagne", "Attila"], 1, "Vercingétorix", "Vercingétorix !", "Alésia, 52 av. J.-C."),
    ("🗳️", "En quelle année les Françaises ont-elles voté pour la première fois ?", ["1848", "1918", "1945", "1968"], 2, "1945", "En mille neuf cent quarante-cinq !", "Ordonnance de 1944, premier vote 1945."),
    ("👑", "Qui fut le premier roi des Francs baptisé ?", ["Clovis", "Pépin", "Hugues Capet", "Dagobert"], 0, "Clovis", "Clovis !", "Baptême vers 496-508."),
    ("📜", "Combien de temps a duré la guerre de Cent Ans ?", ["Cent ans", "Quatre-vingt-dix-neuf ans", "Cent seize ans", "Cent trente ans"], 2, "116 ans", "Cent seize ans !", "1337-1453."),
    ("🏛️", "Quelle République est la France aujourd'hui ?", ["La Troisième", "La Quatrième", "La Cinquième", "La Sixième"], 2, "La 5e", "La Cinquième !", "Ve République depuis 1958."),
])

txt("devinettes_2", "DEVINETTES", "🧩", ["🧩", "🤔", "💡", "❓", "🔍"], "10 DEVINETTES :\nT'ES PLUS MALIN ?",
    "Dix nouvelles devinettes. T'es plus malin que moi ?", "QUI SUIS-JE ?", [
    ("Plus j'ai de gardiens, moins je suis gardé.", "Plus j'ai de gardiens, moins je suis gardé. Qui suis-je ?", "🤫", "Un secret", "UN SECRET", "Un secret !", None),
    ("J'ai des aiguilles, mais je ne couds pas.", "J'ai des aiguilles, mais je ne couds pas.", "⏰", "Une horloge", "UNE HORLOGE", "Une horloge !", None),
    ("Je monte et je descends sans jamais bouger.", "Je monte et je descends sans jamais bouger.", "🪜", "Un escalier", "UN ESCALIER", "Un escalier !", None),
    ("Plus je sèche, plus je suis mouillée.", "Plus je sèche, plus je suis mouillée.", "🧻", "Une serviette", "UNE SERVIETTE", "Une serviette !", None),
    ("J'ai une tête et une queue, mais pas de corps.", "J'ai une tête et une queue, mais pas de corps.", "🪙", "Une pièce", "UNE PIÈCE", "Une pièce de monnaie !", None),
    ("On me casse avant de m'utiliser.", "On me casse avant de m'utiliser.", "🥚", "Un œuf", "UN ŒUF", "Un œuf !", None),
    ("J'ai des villes sans maisons, des forêts sans arbres.", "J'ai des villes sans maisons, des forêts sans arbres.", "🗺️", "Une carte", "UNE CARTE", "Une carte !", None),
    ("Je suis toujours devant toi, mais tu ne me vois jamais.", "Je suis toujours devant toi, mais tu ne me vois jamais.", "📅", "L'avenir", "L'AVENIR", "L'avenir !", None),
    ("Je parle toutes les langues sans en avoir appris aucune.", "Je parle toutes les langues sans en avoir appris aucune.", "🏔️", "L'écho", "L'ÉCHO", "L'écho !", None),
    ("J'ai des touches, mais je n'ouvre aucune porte.", "Le dernier ! J'ai des touches, mais je n'ouvre aucune porte.", "🎹", "Un piano", "UN PIANO", "Un piano !", None),
], size=56)
