import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("sport_qcm", "QUIZ SPORT", "⚽", ["⚽", "🏀", "🎾", "🏆", "🥇"], "10 QUESTIONS SPORT :\nT'ES UN VRAI FAN ?",
    "Dix questions de sport. T'es un vrai fan ?", [
    ("⚽", "Combien de joueurs par équipe sur un terrain de foot ?", ["Neuf", "Dix", "Onze", "Douze"], 2, "Onze", "Onze !", "11 joueurs."),
    ("🏀", "Combien de points vaut un panier à trois points ?", ["Deux", "Trois", "Quatre", "Cinq"], 1, "Trois", "Trois, évidemment !", "3 points."),
    ("🎾", "Sur quelle surface se joue Roland-Garros ?", ["Gazon", "Terre battue", "Dur", "Sable"], 1, "Terre battue", "Sur terre battue !", "Roland-Garros : terre battue."),
    ("🏅", "Tous les combien d'années ont lieu les Jeux olympiques d'été ?", ["Deux ans", "Trois ans", "Quatre ans", "Cinq ans"], 2, "4 ans", "Tous les quatre ans !", "Olympiade de 4 ans."),
    ("🏉", "Combien de joueurs dans une équipe de rugby à quinze ?", ["Treize", "Quatorze", "Quinze", "Seize"], 2, "Quinze", "Quinze ! C'est dans le nom !", "Rugby à XV."),
    ("🚴", "De quelle couleur est le maillot du leader du Tour de France ?", ["Vert", "Jaune", "Blanc", "À pois"], 1, "Jaune", "Jaune !", "Maillot jaune."),
    ("🏆", "Combien de Coupes du monde la France a-t-elle gagnées en football masculin ?", ["Une", "Deux", "Trois", "Quatre"], 1, "Deux", "Deux ! Quatre-vingt-dix-huit et deux mille dix-huit !", "1998 et 2018."),
    ("🏊", "Quelle nage est la plus rapide ?", ["La brasse", "Le dos", "Le crawl", "Le papillon"], 2, "Le crawl", "Le crawl !", "Nage libre = crawl, la plus rapide."),
    ("🥋", "De quel pays vient le judo ?", ["La Chine", "La Corée", "Le Japon", "La Thaïlande"], 2, "Japon", "Du Japon !", "Créé par Jigoro Kano, 1882."),
    ("🏃", "Combien mesure un marathon ?", ["Quarante kilomètres", "Quarante-deux kilomètres cent quatre-vingt-quinze", "Cinquante kilomètres", "Trente-huit kilomètres"], 1, "42,195 km", "Quarante-deux virgule cent quatre-vingt-quinze kilomètres !", "42,195 km."),
])

qcm("geographie_qcm", "QUIZ GÉO", "🌍", ["🌍", "🏔️", "🌊", "🏜️", "🧭"], "10 QUESTIONS DE GÉO :\nTU CONNAIS LE MONDE ?",
    "Dix questions de géographie. Tu connais le monde ?", [
    ("🌊", "Quel est le plus grand océan ?", ["Atlantique", "Indien", "Pacifique", "Arctique"], 2, "Pacifique", "Le Pacifique !", "Pacifique."),
    ("🏔️", "Quelle est la plus haute montagne du monde ?", ["Le mont Blanc", "L'Everest", "Le K2", "Le Kilimandjaro"], 1, "Everest", "L'Everest !", "8 849 m."),
    ("🌍", "Sur quel continent se trouve le Kenya ?", ["Asie", "Afrique", "Amérique", "Océanie"], 1, "Afrique", "En Afrique !", "Afrique de l'Est."),
    ("🏜️", "Quel est le plus grand désert chaud du monde ?", ["Le Gobi", "Le Sahara", "L'Atacama", "Le Kalahari"], 1, "Sahara", "Le Sahara !", "Sahara, plus grand désert chaud."),
    ("🏞️", "Quel est le plus long fleuve de France ?", ["La Seine", "Le Rhône", "La Loire", "La Garonne"], 2, "La Loire", "La Loire !", "~1 006 km."),
    ("🗺️", "Quel est le plus grand pays du monde ?", ["La Chine", "Le Canada", "La Russie", "Les États-Unis"], 2, "La Russie", "La Russie !", "~17 millions de km²."),
    ("🏙️", "Quel pays compte le plus d'habitants ?", ["La Chine", "L'Inde", "Les États-Unis", "L'Indonésie"], 1, "L'Inde", "L'Inde ! Depuis deux mille vingt-trois !", "ONU : l'Inde dépasse la Chine en 2023."),
    ("🏔️", "Quel est le plus haut sommet d'Europe de l'Ouest ?", ["Le Cervin", "Le mont Blanc", "Le Mont-Rose", "L'Aneto"], 1, "Mont Blanc", "Le mont Blanc !", "~4 806 m."),
    ("🇦🇺", "Quelle est la capitale de l'Australie ?", ["Sydney", "Melbourne", "Canberra", "Perth"], 2, "Canberra", "Canberra ! Pas Sydney !", "Canberra."),
    ("🌐", "Combien de pays dans l'Union européenne ?", ["Vingt-cinq", "Vingt-sept", "Vingt-huit", "Trente"], 1, "27", "Vingt-sept !", "27 depuis le Brexit (2020)."),
])

vf("animaux_vf", "VRAI OU FAUX", "🐾", ["🐾", "🐶", "🐱", "🦉", "🐢"], "VRAI OU FAUX :\nSPÉCIAL ANIMAUX !",
   "Vrai ou faux, spécial animaux. On y va !", [
    ("🐶", "Le chien descend du loup.", True, "Il descend du loup !", "Canis lupus familiaris."),
    ("🐟", "Le poisson rouge a une mémoire de trois secondes.", False, "Il se souvient pendant des mois !", "Études : mémoire de plusieurs mois."),
    ("🐘", "L'éléphant a peur des souris.", False, "C'est une légende !", "Aucune preuve scientifique."),
    ("🦉", "La chouette peut tourner la tête à deux cent soixante-dix degrés.", True, "Deux cent soixante-dix degrés !", "Jusqu'à 270°."),
    ("🐄", "Les vaches ont quatre estomacs.", False, "Un seul estomac à quatre poches !", "Un estomac à 4 compartiments (souvent dit « 4 estomacs »)."),
    ("🐢", "La tortue peut sortir de sa carapace.", False, "Sa carapace fait partie de son squelette !", "Carapace soudée aux vertèbres et côtes."),
    ("🦈", "Les requins existaient avant les dinosaures.", True, "Bien avant !", "Requins ~450 Ma, dinosaures ~230 Ma."),
    ("🐌", "L'escargot a des milliers de dents.", True, "Des milliers !", "Radula portant des milliers de denticules."),
    ("🦇", "La chauve-souris est un oiseau.", False, "C'est un mammifère !", "Mammifère volant."),
    ("🐙", "La pieuvre a trois cœurs.", True, "Trois cœurs !", "Deux branchiaux + un systémique."),
])

emo("metiers_emojis", "MÉTIERS EN EMOJIS", "👷", ["👷", "🩺", "🔧", "🎨", "🍳"], "10 MÉTIERS EN EMOJIS :\nTU DEVINES ?",
    "Dix métiers en émojis. Tu devines ?", "QUEL EST\nCE MÉTIER ?", [
    ("🦷🪥😁", "Dentiste", "DENTISTE", "Dentiste !"),
    ("🍞🥖🌅", "Boulanger", "BOULANGER", "Boulanger !"),
    ("🔥🚒🧯", "Pompier", "POMPIER", "Pompier !"),
    ("🐶🐱💉", "Vétérinaire", "VÉTÉRINAIRE", "Vétérinaire !"),
    ("✂️💇🪞", "Coiffeur", "COIFFEUR", "Coiffeur !"),
    ("✈️👨‍✈️☁️", "Pilote", "PILOTE", "Pilote de ligne !"),
    ("⚖️👨‍⚖️📜", "Juge", "JUGE", "Juge !"),
    ("🐝🍯👨‍🌾", "Apiculteur", "APICULTEUR", "Apiculteur !"),
    ("🔭⭐📝", "Astronome", "ASTRONOME", "Astronome !"),
    ("🗺️⛰️📏", "Cartographe", "CARTOGRAPHE", "Cartographe !"),
])

qcm("langue_francaise", "QUIZ FRANÇAIS", "✍️", ["✍️", "📖", "🔤", "📝", "🇫🇷"], "10 PIÈGES\nDE LA LANGUE FRANÇAISE !",
    "Dix pièges de la langue française. Zéro faute ?", [
    ("📝", "Quelle est la bonne orthographe ?", ["Événement", "Évènnement", "Évenement", "Évenemment"], 0, "Événement", "Événement !", "« Événement » (et « évènement » accepté depuis 1990)."),
    ("🔤", "Combien de voyelles dans l'alphabet français ?", ["Cinq", "Six", "Sept", "Huit"], 1, "Six", "Six ! Avec le Y !", "a e i o u y."),
    ("📖", "Quel est le pluriel de cheval ?", ["Chevals", "Chevaux", "Chevauxs", "Chevales"], 1, "Chevaux", "Chevaux !", "Chevaux."),
    ("✍️", "Le féminin de « loup » ?", ["Loupe", "Louve", "Loupette", "Louse"], 1, "Louve", "Louve !", "Louve."),
    ("🤔", "Quel est le pluriel de « bijou » ?", ["Bijous", "Bijoux", "Bijouxs", "Bijou"], 1, "Bijoux", "Bijoux ! Avec un X !", "Bijou, caillou, chou, genou, hibou, joujou, pou : -x."),
    ("📝", "Comment écrit-on ce mot ?", ["Parmis", "Parmi", "Parmit", "Parmie"], 1, "Parmi", "Parmi ! Sans S !", "« Parmi » ne prend jamais de s."),
    ("🔠", "Lequel de ces mots est le plus long ?", ["Anticonstitutionnellement", "Constitutionnellement", "Désinstitutionnalisation", "Incompréhensibilité"], 0, "Anticonstit.", "Anticonstitutionnellement !", "25 lettres, mot courant le plus long cité."),
    ("✏️", "« Je m'en suis souvenu » ou « je m'en suis rappelé » ?", ["Les deux", "Souvenu seulement", "Rappelé seulement", "Aucun"], 0, "Les deux", "Les deux sont corrects !", "Les deux formes sont correctes."),
    ("🧐", "Quel est le pluriel de « œil » ?", ["Œils", "Yeux", "Œillets", "Œux"], 1, "Yeux", "Des yeux !", "Œil → yeux."),
    ("📚", "Combien de temps compte la conjugaison française, à peu près ?", ["Huit", "Douze", "Vingt", "Trente"], 2, "Une vingtaine", "Une vingtaine !", "Environ 20 temps tous modes confondus (selon le décompte)."),
])

txt("calcul_mental_2", "CALCUL MENTAL", "🧮", ["🧮", "➕", "✖️", "🧠", "🔢"], "10 CALCULS :\nTÊTE OU CALCULATRICE ?",
    "Dix calculs de tête. Pas de calculatrice !", "COMBIEN\nÇA FAIT ?", [
    ("9 + 6 = ?", "Neuf plus six ?", "✅", "15", "15", "Quinze !", "9 + 6 = 15"),
    ("8 × 5 = ?", "Huit fois cinq ?", "✅", "40", "40", "Quarante !", "8 × 5 = 40"),
    ("50 − 18 = ?", "Cinquante moins dix-huit ?", "✅", "32", "32", "Trente-deux !", "50 − 18 = 32"),
    ("12 × 12 = ?", "Douze fois douze ?", "✅", "144", "144", "Cent quarante-quatre !", "12 × 12 = 144"),
    ("Le double de 75 ?", "Le double de soixante-quinze ?", "✅", "150", "150", "Cent cinquante !", "75 × 2 = 150"),
    ("10 − 2 × 3 = ?", "Attention au piège ! Dix moins deux fois trois ?", "⚠️", "4", "4", "Quatre ! Et pas vingt-quatre !", "10 − 6 = 4"),
    ("19 × 5 = ?", "Dix-neuf fois cinq ?", "✅", "95", "95", "Quatre-vingt-quinze !", "19 × 5 = 95"),
    ("25 % de 80 ?", "Vingt-cinq pour cent de quatre-vingts ?", "✅", "20", "20", "Vingt !", "80 / 4 = 20"),
    ("999 + 999 = ?", "Neuf cent quatre-vingt-dix-neuf plus neuf cent quatre-vingt-dix-neuf ?", "🔥", "1998", "1998", "Mille neuf cent quatre-vingt-dix-huit !", "999 + 999 = 1998"),
    ("√144 + √81 = ?", "Le dernier ! Racine de cent quarante-quatre, plus racine de quatre-vingt-un ?", "🔥", "21", "21", "Vingt et un !", "12 + 9 = 21"),
], size=100)

vf("sciences_vf", "VRAI OU FAUX", "🔬", ["🔬", "⚗️", "🧲", "💡", "🧪"], "VRAI OU FAUX :\nSPÉCIAL SCIENCES !",
   "Vrai ou faux, spécial sciences. T'es prêt ?", [
    ("💧", "L'eau bout à cent degrés au niveau de la mer.", True, "Cent degrés !", "100 °C à 1 atm."),
    ("🌍", "La Terre est parfaitement ronde.", False, "Elle est aplatie aux pôles !", "Ellipsoïde légèrement aplati."),
    ("⚡", "La foudre est plus chaude que la surface du Soleil.", True, "Environ cinq fois plus !", "~30 000 °C contre ~5 500 °C."),
    ("🧲", "Un aimant attire l'aluminium.", False, "L'aluminium n'est pas magnétique !", "Aluminium non ferromagnétique."),
    ("🔊", "Le son voyage plus vite dans l'eau que dans l'air.", True, "Environ quatre fois plus vite !", "~1 480 m/s contre ~343 m/s."),
    ("🧊", "L'eau chaude peut geler plus vite que l'eau froide.", True, "C'est l'effet Mpemba !", "Effet Mpemba observé dans certaines conditions."),
    ("💎", "Le diamant est fait de carbone.", True, "Du carbone pur !", "Carbone cristallisé."),
    ("🌙", "On voit toujours la même face de la Lune.", True, "Toujours la même !", "Rotation synchrone."),
    ("🌡️", "Le zéro absolu, c'est moins cent degrés.", False, "C'est moins deux cent soixante-treize !", "−273,15 °C."),
    ("🧬", "L'humain partage environ soixante pour cent de ses gènes avec la banane.", True, "Environ soixante pour cent !", "Chiffre souvent cité (gènes homologues)."),
])

emo("dessins_animes_emojis", "DESSINS ANIMÉS", "📺", ["📺", "🎬", "🍿", "⭐", "🎨"], "10 DESSINS ANIMÉS\nEN EMOJIS !",
    "Dix dessins animés en émojis. Tu les reconnais ?", "QUEL EST CE\nDESSIN ANIMÉ ?", [
    ("🦸👨‍👩‍👧‍👦🔥", "Indestructible", "LES INDES-\nTRUCTIBLES", "Les Indestructibles !"),
    ("❄️👸⛄", "Reine neiges", "LA REINE\nDES NEIGES", "La Reine des neiges !"),
    ("🚗⚡🏁", "Cars", "CARS", "Cars !"),
    ("🐘👂🎪", "Dumbo", "DUMBO", "Dumbo !"),
    ("🤖🌱❤️", "Wall-E", "WALL-E", "Wall-E !"),
    ("🧜‍♀️🦀🔱", "Petite Sirène", "LA PETITE\nSIRÈNE", "La Petite Sirène !"),
    ("🐉🔥🧑", "Dragons", "DRAGONS", "Dragons !"),
    ("💀🎸🌼", "Coco", "COCO", "Coco !"),
    ("🧠😀😢😡", "Vice-versa", "VICE-VERSA", "Vice-versa !"),
    ("🐼🥋🍜", "Kung Fu Panda", "KUNG FU\nPANDA", "Kung Fu Panda !"),
])
