"""Scripts des vidéos 51 à 62 (Histoire Bac, Géographie) -> scripts/NNNN.json"""
from outils_scripts import E, VS, FRISE, ECH, S, L, P, video

COMMUNS_H = ["histoire", "révision", "cours d'histoire", "réviser l'histoire", "fiche de révision", "dates clés"]
COMMUNS_G = ["géographie", "révision", "cours de géographie", "réviser la géographie", "fiche de révision", "histoire géo"]

# ---------------------------------------------------------------- 51 Mai 68
F51 = FRISE(("3 mai", "Sorbonne"), ("10 mai", "barricades"), ("27 mai", "Grenelle"), ("30 mai", "dissolution"))
video(51, "MAI 68 EN 1 MINUTE", [
    "Mai 68 expliqué en 2 minutes (Bac Histoire)",
    "Mai 68 : la plus grande grève de l'histoire de France",
    "Barricades, grève, Grenelle : Mai 68 en 4 dates"], [
    S("titre", "Des millions de grévistes ?", "Question choc : et si, du jour au lendemain, des millions de personnes arrêtaient de travailler ? C'est arrivé en France, en mai mille neuf cent soixante-huit.", E("✊ ❓")),
    S("texte", "Au départ : les étudiants", "Tout commence chez les étudiants. Ils contestent l'autorité, l'université, et la société de consommation.", E("🎓")),
    S("texte", "3 mai : la Sorbonne évacuée", "Le trois mai, la police évacue la Sorbonne, à Paris. La colère éclate.", F51),
    S("texte", "Nuit du 10 au 11 mai : les barricades", "Dans la nuit du dix au onze mai, des barricades sont dressées au Quartier latin. Les affrontements sont violents.", E("🧱 🔥")),
    S("texte", "Puis les ouvriers : grève générale", "Ensuite, les ouvriers rejoignent le mouvement. C'est la plus grande grève de l'histoire de France : sept à dix millions de grévistes.", E("🏭")),
    S("texte", "« Il est interdit d'interdire »", "Les murs se couvrent de slogans, comme : il est interdit d'interdire.", E("🖌️")),
    S("texte", "27 mai : accords de Grenelle", "Le vingt-sept mai, les accords de Grenelle : le salaire minimum augmente de trente-cinq pour cent.", F51),
    S("texte", "30 mai : de Gaulle dissout l'Assemblée", "Le trente mai, le général de Gaulle dissout l'Assemblée. Le soir même, une immense manifestation le soutient sur les Champs-Élysées.", E("🎖️")),
    S("piege", "Juin 68 : les gaullistes GAGNENT", "Le piège : Mai soixante-huit ne renverse pas de Gaulle. En juin, les gaullistes remportent largement les élections. Il ne démissionne qu'en avril soixante-neuf.", E("⚠️")),
    S("texte", "QUIZ : de combien augmente le salaire minimum ?", "À toi ! Avec les accords de Grenelle, de combien augmente le salaire minimum ?", E("🧠")),
    P,
    S("formule", "+ 35 %", "De trente-cinq pour cent.", E("🎉")),
    L("À retenir", ["Étudiants puis ouvriers", "Grève générale historique", "Grenelle, puis victoire gaulliste"],
      "Retiens : d'abord les étudiants, puis les ouvriers. Une grève générale historique. Les accords de Grenelle, et pourtant une victoire gaulliste en juin."),
], "Mai 68 en 2 minutes : la révolte étudiante, la grève générale, les accords de Grenelle et la réponse du général de Gaulle.",
    ["Mai 68 : révolte étudiante puis grève générale (7 à 10 millions de grévistes).", "27 mai : accords de Grenelle, salaire minimum +35 %.", "30 mai : dissolution ; en juin, large victoire des gaullistes ; de Gaulle démissionne en 1969."],
    ["mai 68", "grève générale", "accords de grenelle", "de gaulle", "barricades", "sorbonne", "bac histoire", "histoire terminale", "bac 2027", "1968", *COMMUNS_H],
    ["#Bac", "#Histoire", "#Mai68"], "Tu connaissais le slogan « il est interdit d'interdire » ?",
    ["Accords de Grenelle : SMIG +35 % ; législatives des 23 et 30 juin 1968 ; référendum perdu et démission de De Gaulle le 28 avril 1969."])

# ---------------------------------------------------------------- 52 Chute du mur
F52 = FRISE((1961, "construction"), (1989, "chute du mur"), (1990, "réunification"), (1991, "fin de l'URSS"))
video(52, "MUR DE BERLIN : VRAI OU FAUX", [
    "Chute du mur de Berlin : 4 vrai ou faux (Bac)",
    "9 novembre 1989 : la conférence de presse qui a tout changé",
    "Mur de Berlin : réunification le même jour ? Faux !"], [
    S("titre", "4 affirmations. Vrai ou faux ?", "Défi direct : quatre affirmations sur la chute du mur de Berlin. Réponds vrai ou faux avant moi !", E("✅ ❌")),
    S("texte", "Le contexte", "Depuis mille neuf cent soixante et un, un mur coupe Berlin en deux, en pleine Guerre froide.", F52),
    S("texte", "1. Le mur entourait Berlin-Ouest", "Un : le mur entourait complètement Berlin-Ouest. Vrai ! Berlin-Ouest était une île au milieu de la RDA communiste.", E("🏝️")),
    S("texte", "2. L'URSS a décidé d'ouvrir le mur", "Deux : c'est l'URSS qui a décidé d'ouvrir le mur. Faux !", E("❌")),
    S("texte", "La vraie histoire : une conférence de presse", "Le neuf novembre mille neuf cent quatre-vingt-neuf, un dirigeant est-allemand, Günter Schabowski, annonce par erreur que les voyages sont autorisés immédiatement.", E("🎤")),
    S("texte", "La foule force les postes-frontières", "Des milliers de Berlinois se pressent aux postes-frontières. Débordés, les gardes finissent par ouvrir.", E("🚶 🚶 🚶")),
    S("texte", "3. Gorbatchev a envoyé les chars", "Trois : Gorbatchev a envoyé les chars soviétiques. Faux ! Il n'intervient pas.", E("🚫")),
    S("texte", "4. Réunification le même jour", "Quatre : l'Allemagne est réunifiée le jour de la chute du mur. Faux ! La réunification a lieu le trois octobre mille neuf cent quatre-vingt-dix.", F52),
    S("piege", "Chute du mur (1989) ≠ réunification (1990)", "Le piège : ne confonds pas la chute du mur, en quatre-vingt-neuf, et la réunification, en quatre-vingt-dix.", E("⚠️")),
    S("texte", "QUIZ : date de la réunification ?", "À toi ! À quelle date l'Allemagne est-elle réunifiée ?", E("🧠")),
    P,
    S("formule", "3 OCTOBRE 1990", "Le trois octobre mille neuf cent quatre-vingt-dix.", E("🎉")),
    L("À retenir", ["9 novembre 1989 : chute du mur", "Pas d'intervention soviétique", "3 octobre 1990 : réunification"],
      "Retiens : le neuf novembre quatre-vingt-neuf, le mur tombe. L'URSS n'intervient pas. Et la réunification, le trois octobre quatre-vingt-dix."),
], "La chute du mur de Berlin en vrai ou faux : la conférence de presse du 9 novembre 1989, le rôle de l'URSS et la réunification.",
    ["Le mur, construit en 1961, entourait Berlin-Ouest.", "9 novembre 1989 : annonce de l'ouverture des frontières, la foule franchit le mur.", "3 octobre 1990 : réunification de l'Allemagne."],
    ["chute du mur de berlin", "9 novembre 1989", "réunification allemande", "guerre froide", "rda", "gorbatchev", "bac histoire", "histoire terminale", "bac 2027", "berlin", *COMMUNS_H],
    ["#Bac", "#Histoire", "#Berlin"], "Combien de bonnes réponses sur les 4 ?",
    ["Conférence de presse de Günter Schabowski le soir du 9 novembre 1989 ; réunification le 3 octobre 1990."])

# ---------------------------------------------------------------- 53 Aires urbaines
video(53, "BANLIEUE ≠ PÉRIURBAIN", [
    "Aires urbaines : l'erreur classique au Brevet de géo",
    "Banlieue ou périurbain ? Ne confonds plus jamais",
    "La ville expliquée comme un œuf au plat"], [
    S("titre", "Erreur : banlieue = périurbain", "L'erreur classique au Brevet : confondre la banlieue et l'espace périurbain. Ce n'est pas du tout pareil !", E("❌")),
    S("texte", "La ville, c'est un œuf au plat", "Imagine un œuf au plat. Le jaune, c'est le centre. Autour, le blanc. Et tout autour, encore une couronne.", E("🍳")),
    S("texte", "1. La ville-centre", "Au centre : la ville-centre. Commerces, administrations, monuments, emplois.", E("🏛️")),
    S("texte", "2. La banlieue : bâti continu", "Autour : la banlieue. Les immeubles et les maisons continuent sans interruption. C'est encore la ville.", E("🏢")),
    S("texte", "Centre + banlieue = pôle urbain", "La ville-centre et sa banlieue forment le pôle urbain.", E("🔵")),
    S("texte", "3. Le périurbain : la campagne… habitée par des citadins", "Plus loin : la couronne périurbaine. Des villages et des lotissements, au milieu des champs. Mais une grande partie des habitants travaille dans le pôle urbain.", E("🏡 🌾")),
    S("texte", "Pôle + couronne = aire urbaine", "Le pôle urbain et sa couronne forment l'aire urbaine. Aujourd'hui, l'Insee parle d'aire d'attraction d'une ville.", E("🗺️")),
    S("texte", "Plus de 9 Français sur 10", "Plus de neuf Français sur dix vivent sous l'influence d'une ville.", E("👥")),
    S("texte", "La périurbanisation : la ville s'étale", "Les villes s'étalent : c'est la périurbanisation. Conséquence : beaucoup de trajets en voiture.", E("🚗")),
    S("piege", "Banlieue : bâti continu. Périurbain : discontinu", "Retiens la différence : en banlieue, le bâti est continu. Dans le périurbain, il est discontinu, entrecoupé de champs.", E("⚠️")),
    S("texte", "QUIZ : un lotissement à 30 km, au milieu des champs ?", "À toi ! Un lotissement à trente kilomètres du centre, au milieu des champs. Banlieue ou périurbain ?", E("🧠")),
    P,
    S("formule", "PÉRIURBAIN", "Périurbain : le bâti n'est pas continu.", E("🎉")),
    L("À retenir", ["Ville-centre + banlieue = pôle urbain", "+ couronne périurbaine = aire urbaine", "Périurbanisation : la ville s'étale"],
      "Retiens : ville-centre plus banlieue, c'est le pôle urbain. Plus la couronne périurbaine, c'est l'aire urbaine. Et la périurbanisation, c'est l'étalement."),
], "Les aires urbaines pour le Brevet : ville-centre, banlieue, couronne périurbaine, et la différence entre banlieue et périurbain.",
    ["Ville-centre + banlieue (bâti continu) = pôle urbain.", "Pôle urbain + couronne périurbaine = aire urbaine (aujourd'hui « aire d'attraction d'une ville » pour l'Insee).", "La périurbanisation est l'étalement des villes."],
    ["aires urbaines", "périurbain", "banlieue", "périurbanisation", "ville-centre", "étalement urbain", "brevet géographie", "géographie 3ème", "brevet 2027", "aire d'attraction", *COMMUNS_G],
    ["#Brevet", "#Géographie", "#Ville"], "Tu habites en ville-centre, en banlieue ou dans le périurbain ?",
    ["Insee (zonage 2020) : 93 % de la population vit dans l'aire d'attraction d'une ville ; le zonage en aires urbaines a été remplacé en 2020."])

# ---------------------------------------------------------------- 54 Mondialisation
video(54, "MONDIALISATION : LA MÉTHODE", [
    "La mondialisation : méthode en 3 étapes pour le Brevet",
    "Ton smartphone a fait le tour du monde : la mondialisation",
    "Analyser un document sur la mondialisation"], [
    S("titre", "Sujet : analyse un document", "Situation d'examen : on te donne une carte des échanges mondiaux, et on te demande de montrer que les territoires sont inégalement intégrés à la mondialisation.", E("📝")),
    S("texte", "Mondialisation : relier le monde", "D'abord la définition : la mondialisation, c'est la mise en relation de tous les territoires du monde par les échanges.", E("🌍")),
    L("4 types de flux", ["Marchandises", "Capitaux", "Personnes", "Informations"],
      "Quatre types de flux circulent : des marchandises, des capitaux, des personnes et des informations."),
    S("texte", "Exemple : ton smartphone", "Exemple : un smartphone peut être conçu aux États-Unis, avec des composants venus de plusieurs pays, puis assemblé en Chine.", E("📱 🌏")),
    S("texte", "Les acteurs : FTN, États, organisations", "Les acteurs : les firmes transnationales, les FTN, les États, et des organisations comme l'OMC.", E("🏢")),
    S("texte", "Étape 1 : présenter le document", "Méthode, étape un : présente le document. Sa nature, son auteur, sa date, son sujet.", E("🔍")),
    S("texte", "Étape 2 : relever les informations", "Étape deux : relève les informations. Où sont les flux les plus forts ? Les trois grands pôles : l'Amérique du Nord, l'Europe, l'Asie de l'Est.", E("✏️")),
    S("texte", "Étape 3 : expliquer avec le cours", "Étape trois : explique avec tes connaissances. Certains territoires restent en marge, comme une partie de l'Afrique.", E("💡")),
    S("piege", "Pas de paraphrase !", "Le piège : recopier le document. Il faut expliquer, avec tes connaissances.", E("⚠️")),
    S("texte", "QUIZ : que veut dire FTN ?", "À toi ! Que signifie le sigle F T N ?", E("🧠")),
    P,
    S("formule", "Firme TransNationale", "Firme transnationale : une entreprise présente dans plusieurs pays.", E("🎉")),
    L("La méthode", ["1. Présenter le document", "2. Relever les informations", "3. Expliquer avec le cours"],
      "Retiens les trois étapes : présenter, relever, expliquer."),
], "La mondialisation pour le Brevet : définition, flux, acteurs, et la méthode en 3 étapes pour analyser un document.",
    ["La mondialisation met en relation les territoires par des flux (marchandises, capitaux, personnes, informations).", "Acteurs : FTN, États, organisations internationales (OMC).", "Méthode : présenter le document, relever les informations, expliquer avec le cours."],
    ["mondialisation", "flux", "firme transnationale", "ftn", "omc", "analyse de document", "brevet géographie", "géographie 3ème", "brevet 2027", "échanges mondiaux", *COMMUNS_G],
    ["#Brevet", "#Géographie", "#Mondialisation"], "Tu sais d'où viennent les pièces de ton téléphone ?",
    ["Exemple du smartphone volontairement générique."])

# ---------------------------------------------------------------- 55 Faible densité
DENS = ECH(0, 140, [(20, "Creuse ≈ 20"), (120, "France ≈ 120")], couleurs=["#c8e6c9", "#43a047", "#1b5e20"], titre="Habitants par km²", pas=20)
video(55, "LA CAMPAGNE N'EST PAS VIDE", [
    "Espaces de faible densité : l'erreur des élèves (Brevet)",
    "La diagonale des faibles densités expliquée",
    "Campagne vide et en déclin ? Pas si sûr"], [
    S("titre", "Un village de la Creuse", "Voici Léa. Elle a quitté Lyon pour un village de la Creuse. Ici, il n'y a qu'une vingtaine d'habitants par kilomètre carré.", E("🏡 🌳")),
    S("texte", "Densité : habitants par km²", "La densité, c'est le nombre d'habitants par kilomètre carré. La Creuse : environ vingt. La France métropolitaine : environ cent vingt.", DENS),
    S("texte", "Faible densité : moins de 30 hab/km²", "On parle d'espace de faible densité en dessous d'environ trente habitants par kilomètre carré.", E("📉")),
    S("texte", "La diagonale des faibles densités", "En France, ces espaces forment une grande bande, de la Meuse aux Landes : la diagonale des faibles densités.", E("↘️")),
    S("texte", "Erreur : « vide et en déclin »", "L'erreur que beaucoup d'élèves font : dire que ces espaces sont vides et forcément en déclin.", E("❌")),
    S("texte", "Les difficultés existent", "Oui, il y a des difficultés : services publics éloignés, déserts médicaux, peu de transports.", E("🏥 ❓")),
    S("texte", "Mais aussi des atouts", "Mais ils ont aussi des atouts : l'agriculture, le tourisme vert, les parcs naturels, les énergies renouvelables.", E("🌾 🏞️")),
    S("texte", "Certains attirent de nouveaux habitants", "Et certains attirent de nouveaux habitants, comme Léa : des néoruraux, des retraités, des télétravailleurs.", E("💻")),
    S("piege", "Faible densité ≠ forcément en déclin", "Retiens : faible densité ne veut pas dire forcément déclin. Certains espaces gagnent des habitants.", E("⚠️")),
    S("texte", "QUIZ : le nom de cette bande ?", "À toi ! Comment s'appelle la bande d'espaces peu peuplés qui traverse la France ?", E("🧠")),
    P,
    S("formule", "La DIAGONALE des faibles densités", "La diagonale des faibles densités.", E("🎉")),
    L("À retenir", ["Faible densité : < 30 hab/km² environ", "Difficultés : services, santé", "Atouts : nature, tourisme, néoruraux"],
      "Retiens : moins de trente habitants par kilomètre carré environ. Des difficultés, mais aussi des atouts, et parfois de nouveaux habitants."),
], "Les espaces de faible densité pour le Brevet : définition, diagonale des faibles densités, difficultés et atouts.",
    ["Un espace de faible densité compte moins d'environ 30 habitants par km².", "En France : la diagonale des faibles densités, de la Meuse aux Landes.", "Difficultés (services, santé) mais atouts (agriculture, tourisme, néoruraux)."],
    ["espaces de faible densité", "diagonale du vide", "densité de population", "néoruraux", "espaces ruraux", "désert médical", "brevet géographie", "géographie 3ème", "brevet 2027", "campagne", *COMMUNS_G],
    ["#Brevet", "#Géographie", "#Campagne"], "Tu pourrais vivre dans un village de 200 habitants ?",
    ["Densité de la Creuse ≈ 20 hab/km² ; France métropolitaine ≈ 120 hab/km² ; seuil de 30 hab/km² souvent utilisé en classe."])

# ---------------------------------------------------------------- 56 France et UE
video(56, "LA FRANCE DANS L'UE", [
    "La France et l'Union européenne : la seule chose à retenir (Brevet)",
    "France contre UE en chiffres",
    "Schengen, euro, PAC : ce que l'UE change pour la France"], [
    S("titre", "Une seule chose : un pays fondateur et central", "Si tu ne retiens qu'une chose : la France est un pays fondateur, et l'un des poids lourds de l'Union européenne.", E("🇫🇷 🇪🇺")),
    S("texte", "Fondatrice dès 1951", "La France fait partie des six pays fondateurs, dès mille neuf cent cinquante et un.", E("🏛️")),
    S("texte", "France : environ 68 millions d'habitants", "La France compte environ soixante-huit millions d'habitants. C'est le deuxième pays le plus peuplé de l'Union, après l'Allemagne.", VS("🇫🇷", "🇪🇺")),
    S("texte", "UE : 27 pays, environ 450 millions", "L'Union, c'est vingt-sept pays et environ quatre cent cinquante millions d'habitants.", E("👥")),
    S("texte", "2ᵉ économie de l'UE", "La France est aussi la deuxième économie de l'Union, et sa première puissance agricole.", E("🌾")),
    S("texte", "Schengen : circuler librement", "Grâce à l'espace Schengen, on circule sans contrôle systématique aux frontières entre la plupart des pays européens.", E("🚗")),
    S("texte", "L'euro : la même monnaie", "Avec l'euro, la France partage sa monnaie avec une vingtaine de pays.", E("💶")),
    S("texte", "Des aides : PAC et fonds régionaux", "L'Union finance aussi : la PAC aide les agriculteurs, et des fonds européens financent des routes, des écoles ou des réseaux dans les régions.", E("🏗️")),
    S("texte", "Strasbourg : Parlement européen", "Et la France accueille des institutions européennes : le Parlement européen siège à Strasbourg.", E("🏛️")),
    S("piege", "Pas tous les pays de l'UE dans Schengen ou l'euro", "Le piège : tous les pays de l'Union ne sont pas dans l'euro ni dans Schengen. Et certains pays de Schengen, comme la Suisse, ne sont pas dans l'Union.", E("⚠️")),
    S("texte", "QUIZ : où siège le Parlement européen ?", "À toi ! Dans quelle ville française siège le Parlement européen ?", E("🧠")),
    P,
    S("formule", "STRASBOURG", "À Strasbourg.", E("🎉")),
    L("À retenir", ["Pays fondateur (1951)", "2ᵉ population, 2ᵉ économie", "Schengen, euro, PAC, Strasbourg"],
      "Retiens : un pays fondateur, deuxième population et deuxième économie. Schengen, l'euro, la PAC, et Strasbourg."),
], "La France et l'Union européenne pour le Brevet : pays fondateur, poids dans l'UE, Schengen, euro, PAC et institutions.",
    ["La France est l'un des 6 pays fondateurs (1951).", "Elle est le 2e pays le plus peuplé et la 2e économie de l'UE (27 pays).", "Schengen, euro, PAC et fonds régionaux ; le Parlement européen siège à Strasbourg."],
    ["france union européenne", "union européenne", "schengen", "euro", "pac", "parlement européen", "strasbourg", "brevet géographie", "géographie 3ème", "brevet 2027", *COMMUNS_G],
    ["#Brevet", "#Géographie", "#Europe"], "Tu es déjà allé dans un autre pays de l'UE ?",
    ["Population française ≈ 68 millions (2025) ; UE ≈ 450 millions ; la Suisse est dans Schengen sans être dans l'UE."])

# ---------------------------------------------------------------- 57 Outre-mer
video(57, "5 DROM EN COMPTE À REBOURS", [
    "Les territoires ultramarins : question de Brevet corrigée",
    "Les 5 DROM en compte à rebours",
    "Outre-mer : atouts et contraintes pour la France"], [
    S("titre", "5, 4, 3, 2, 1 : les DROM !", "Compte à rebours : cinq, quatre, trois, deux, un ! Les cinq départements et régions d'outre-mer, et une question de Brevet corrigée.", E("🏝️")),
    S("texte", "Sujet : atouts ET contraintes", "La question : montre que les territoires ultramarins sont des atouts pour la France, mais qu'ils ont aussi des contraintes.", E("📝")),
    S("texte", "5. Guadeloupe  4. Martinique", "Cinq : la Guadeloupe. Quatre : la Martinique. Toutes deux dans les Antilles.", E("🌴")),
    S("texte", "3. Guyane  2. La Réunion", "Trois : la Guyane, en Amérique du Sud. Deux : La Réunion, dans l'océan Indien.", E("🌋")),
    S("texte", "1. Mayotte (DROM depuis 2011)", "Et un : Mayotte, également dans l'océan Indien, devenue département en deux mille onze.", E("🐢")),
    S("texte", "Il y a aussi les COM", "À côté, il y a des collectivités d'outre-mer, comme la Polynésie française, et la Nouvelle-Calédonie, au statut particulier.", E("🗺️")),
    S("texte", "Atout 1 : une immense ZEE", "Premier atout : grâce à l'outre-mer, la France a l'un des plus grands espaces maritimes du monde, sa zone économique exclusive.", E("🌊")),
    S("texte", "Atout 2 : espace, biodiversité, tourisme", "Autres atouts : le centre spatial de Kourou, en Guyane, une biodiversité exceptionnelle, et le tourisme.", E("🚀")),
    S("texte", "Contraintes : éloignement et risques", "Mais il y a des contraintes : l'éloignement de la métropole, les risques naturels comme les cyclones ou les volcans, un chômage plus élevé et une vie plus chère.", E("🌀")),
    S("piege", "DROM ≠ COM", "Le piège : la Polynésie française n'est pas un DROM. C'est une collectivité d'outre-mer.", E("⚠️")),
    S("texte", "QUIZ : combien de DROM ?", "À toi ! Combien y a-t-il de départements et régions d'outre-mer ?", E("🧠")),
    P,
    S("formule", "5 DROM", "Cinq : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.", E("🎉")),
    L("À retenir", ["5 DROM", "Atouts : ZEE, Kourou, biodiversité", "Contraintes : éloignement, risques"],
      "Retiens : cinq DROM. Des atouts, la ZEE, Kourou, la biodiversité. Et des contraintes, l'éloignement et les risques."),
], "Les territoires ultramarins pour le Brevet : les 5 DROM, les COM, et une question corrigée sur leurs atouts et contraintes.",
    ["5 DROM : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.", "Atouts : immense ZEE, centre spatial de Kourou, biodiversité, tourisme.", "Contraintes : éloignement, risques naturels, chômage et coût de la vie élevés."],
    ["outre-mer", "drom", "territoires ultramarins", "zee", "guyane", "kourou", "la réunion", "brevet géographie", "géographie 3ème", "brevet 2027", *COMMUNS_G],
    ["#Brevet", "#Géographie", "#OutreMer"], "Tu connais un territoire d'outre-mer ?",
    ["ZEE française ≈ 10 à 11 millions de km², parmi les deux plus grandes du monde, dont l'essentiel grâce à l'outre-mer."])

# ---------------------------------------------------------------- 58 Métropoles
video(58, "LES 3 C DES MÉTROPOLES", [
    "Métropoles mondiales : l'astuce des 3 C (Bac Géo)",
    "Tokyo, New York, Londres, Paris : c'est quoi une ville mondiale ?",
    "Métropolisation expliquée en 2 minutes"], [
    S("titre", "Plus de 30 millions d'habitants !", "Fait surprenant : l'agglomération de Tokyo compte plus de trente millions d'habitants. Plus que beaucoup de pays !", E("🏙️ 😮")),
    S("texte", "Une métropole : une très grande ville", "Mais une métropole, ce n'est pas seulement une très grande ville.", E("🌆")),
    S("texte", "Astuce : les 3 C", "Pour s'en souvenir, une astuce : les trois C. Commander, Concentrer, Connecter.", E("3️⃣")),
    S("texte", "C 1 : Commander", "Commander : une métropole accueille des sièges sociaux, des bourses, des centres de décision politique.", E("🏦")),
    S("texte", "C 2 : Concentrer", "Concentrer : elle rassemble des habitants, des richesses, des universités, des emplois très qualifiés.", E("🧲")),
    S("texte", "C 3 : Connecter", "Connecter : elle est reliée au reste du monde par des aéroports, des ports, Internet.", E("✈️ 🌐")),
    S("texte", "Les villes mondiales", "Les plus puissantes sont les villes mondiales : New York, Londres, Tokyo, Paris.", E("🗽")),
    S("texte", "Métropolisation", "La métropolisation, c'est la concentration croissante des populations et des activités dans les métropoles.", E("📈")),
    S("texte", "Mais aussi des inégalités", "Mais elles ont aussi des problèmes : quartiers très riches et bidonvilles, embouteillages, pollution.", E("⚖️")),
    S("piege", "Taille ≠ puissance", "Le piège : la plus peuplée n'est pas forcément la plus puissante. Une ville très peuplée peut avoir peu de fonctions de commandement.", E("⚠️")),
    S("texte", "QUIZ : les 3 C ?", "À toi ! Quels sont les trois C d'une métropole ?", E("🧠")),
    P,
    S("formule", "Commander, Concentrer, Connecter", "Commander, concentrer, connecter.", E("🎉")),
    L("À retenir", ["Métropole : les 3 C", "Villes mondiales : NY, Londres, Tokyo, Paris", "Taille ≠ puissance"],
      "Retiens les trois C : commander, concentrer, connecter. Les villes mondiales. Et la taille n'est pas la puissance."),
], "Les métropoles mondiales pour le Bac : l'astuce des 3 C, les villes mondiales et la métropolisation.",
    ["Une métropole commande, concentre et connecte (les 3 C).", "Villes mondiales : New York, Londres, Tokyo, Paris.", "La métropolisation renforce la concentration, mais aussi les inégalités."],
    ["métropoles", "métropolisation", "villes mondiales", "mondialisation", "tokyo", "new york", "bac géographie", "géographie terminale", "bac 2027", "astuce géographie", *COMMUNS_G],
    ["#Bac", "#Géographie", "#Métropoles"], "Quelle ville mondiale tu aimerais visiter ?",
    ["Les classements de population d'agglomération varient selon les définitions ; Tokyo dépasse 30 millions d'habitants selon les définitions courantes."])

# ---------------------------------------------------------------- 59 Mers et océans
video(59, "LE VOYAGE D'UN CONTENEUR", [
    "Mers et océans : la fiche flash du Bac Géo",
    "Le voyage d'un conteneur de Shanghai au Havre",
    "Maritimisation, détroits, ZEE : tout comprendre"], [
    S("titre", "L'histoire d'un conteneur", "Je suis un conteneur. Je pars de Shanghai, rempli de vêtements, direction Le Havre. Voici mon voyage.", E("📦 🚢")),
    S("texte", "Environ 80 % du commerce par la mer", "Comme moi, environ quatre-vingts pour cent des marchandises échangées dans le monde voyagent par la mer. C'est la maritimisation.", E("🌊")),
    S("texte", "Des navires géants", "Je voyage sur un porte-conteneurs géant, qui peut transporter plus de vingt mille conteneurs.", E("🚢")),
    S("texte", "Passage 1 : le détroit de Malacca", "Premier passage : le détroit de Malacca, entre l'océan Indien et le Pacifique. Un des plus fréquentés du monde.", E("📍")),
    S("texte", "Passage 2 : le canal de Suez", "Puis le canal de Suez, qui évite le tour de l'Afrique.", E("🏜️")),
    S("texte", "Les points de passage stratégiques", "Ces détroits et canaux sont stratégiques : s'ils se bloquent, tout le commerce mondial ralentit.", E("⚠️")),
    S("texte", "La ZEE : 200 milles marins", "Les mers sont aussi partagées. Chaque État côtier possède une zone économique exclusive, jusqu'à deux cents milles marins, environ trois cent soixante-dix kilomètres.", E("🗺️")),
    S("texte", "Des ressources et des tensions", "On y exploite la pêche, le pétrole, le gaz. D'où des tensions, comme en mer de Chine méridionale.", E("🛢️ 🐟")),
    S("piege", "ZEE = ressources, pas souveraineté totale", "Le piège : dans sa ZEE, l'État contrôle les ressources, mais les navires étrangers peuvent y naviguer librement.", E("⚠️")),
    S("texte", "QUIZ : jusqu'où va une ZEE ?", "À toi ! Jusqu'à quelle distance des côtes s'étend une zone économique exclusive ?", E("🧠")),
    P,
    S("formule", "200 MILLES MARINS", "Deux cents milles marins, environ trois cent soixante-dix kilomètres.", E("🎉")),
    L("À retenir", ["~80 % du commerce par la mer", "Détroits et canaux stratégiques", "ZEE : 200 milles marins"],
      "Retiens : environ quatre-vingts pour cent du commerce par la mer. Des détroits stratégiques. Et la ZEE, deux cents milles marins."),
], "Les mers et océans en fiche flash : maritimisation, porte-conteneurs, détroits stratégiques et zones économiques exclusives.",
    ["Environ 80 % du commerce mondial en volume passe par la mer (maritimisation).", "Détroits et canaux (Malacca, Suez, Ormuz, Panama) sont stratégiques.", "ZEE : jusqu'à 200 milles marins (convention de Montego Bay, 1982)."],
    ["mers et océans", "maritimisation", "zee", "détroits", "porte-conteneurs", "canal de suez", "bac géographie", "géographie première", "bac 2027", "commerce maritime", *COMMUNS_G],
    ["#Bac", "#Géographie", "#Océans"], "Tu savais que tes vêtements avaient fait ce voyage ?",
    ["Estimation CNUCED : environ 80 % du commerce mondial en volume par voie maritime ; 200 milles marins ≈ 370 km."])

# ---------------------------------------------------------------- 60 Démographie
POP = ECH(0, 12, [(8, "2022 : 8 milliards"), (10.3, "pic ≈ 10,3")], couleurs=["#bbdefb", "#1e88e5", "#0d47a1"], titre="Population mondiale (milliards)", pas=2)
video(60, "LA POPULATION VA S'ARRÊTER", [
    "Dynamiques démographiques : le mythe à casser (Bac Géo)",
    "La population mondiale ne va pas exploser à l'infini",
    "Transition démographique en 1 minute chrono"], [
    S("titre", "Mythe : la population va exploser sans fin", "Mythe à casser : la population mondiale va augmenter sans jamais s'arrêter. Faux ! Défi chrono : tout comprendre en une minute.", E("👥 ❌")),
    S("texte", "2022 : 8 milliards d'humains", "En deux mille vingt-deux, nous avons dépassé les huit milliards d'humains.", POP),
    S("texte", "Pic attendu : environ 10,3 milliards", "Mais selon l'ONU, la population devrait atteindre un pic d'environ dix virgule trois milliards dans les années deux mille quatre-vingt, puis baisser légèrement.", POP),
    S("texte", "Pourquoi ? La transition démographique", "Pourquoi ? À cause de la transition démographique.", E("🔄")),
    L("Les 4 phases", ["1. Natalité et mortalité fortes", "2. La mortalité baisse", "3. La natalité baisse", "4. Les deux sont faibles"],
      "Quatre phases. Un : natalité et mortalité fortes. Deux : la mortalité baisse, la population explose. Trois : la natalité baisse à son tour. Quatre : les deux sont faibles."),
    S("formule", "Renouvellement : 2,1 enfants par femme", "Le seuil de renouvellement des générations, c'est environ deux virgule un enfants par femme.", E("👶")),
    S("texte", "Des situations très différentes", "Aujourd'hui, l'Europe et le Japon vieillissent, avec peu de naissances. L'Afrique subsaharienne, elle, a encore une forte croissance.", VS("👴", "👶")),
    S("texte", "L'Inde, 1er pays le plus peuplé", "Et depuis deux mille vingt-trois, l'Inde a dépassé la Chine : c'est le pays le plus peuplé du monde.", E("🇮🇳")),
    S("piege", "Croissance ≠ partout pareil", "Le piège : il n'y a pas une seule dynamique mondiale. Certains pays perdent des habitants pendant que d'autres en gagnent beaucoup.", E("⚠️")),
    S("texte", "QUIZ : seuil de renouvellement ?", "Défi chrono ! Quel est le seuil de renouvellement des générations ?", E("⏱️")),
    P,
    S("formule", "≈ 2,1 ENFANTS PAR FEMME", "Environ deux virgule un enfants par femme.", E("🎉")),
    L("À retenir", ["8 milliards en 2022", "Pic ≈ 10,3 milliards (ONU)", "Transition démographique en 4 phases"],
      "Retiens : huit milliards en deux mille vingt-deux, un pic vers dix virgule trois milliards, et la transition démographique en quatre phases."),
], "Les dynamiques démographiques pour le Bac : transition démographique, seuil de renouvellement et projections de l'ONU.",
    ["La population mondiale a dépassé 8 milliards en 2022 ; l'ONU prévoit un pic vers 10,3 milliards.", "Transition démographique : baisse de la mortalité, puis de la natalité.", "Seuil de renouvellement : environ 2,1 enfants par femme."],
    ["démographie", "transition démographique", "population mondiale", "fécondité", "vieillissement", "seuil de renouvellement", "bac géographie", "géographie seconde", "bac 2027", "onu", *COMMUNS_G],
    ["#Bac", "#Géographie", "#Démographie"], "Tu pensais aussi que la population augmenterait toujours ?",
    ["ONU, World Population Prospects 2024 : pic d'environ 10,3 milliards au milieu des années 2080 ; 8 milliards atteints le 15 novembre 2022."])

# ---------------------------------------------------------------- 61 Développement durable
video(61, "UNE PLANÈTE NE SUFFIT PAS", [
    "Ressources et développement durable expliqués (Bac Géo)",
    "Jour du dépassement : on vit à crédit sur la planète",
    "Les 3 piliers du développement durable"], [
    S("titre", "On consomme plus qu'une planète ?", "Question choc : chaque année, vers la fin juillet, l'humanité a déjà consommé tout ce que la planète peut renouveler en un an. Le reste, on le prend à crédit.", E("🌍 ⏳")),
    S("texte", "C'est le jour du dépassement", "C'est ce qu'on appelle le jour du dépassement.", E("📅")),
    S("texte", "2 types de ressources", "Il existe deux types de ressources.", VS("♻️", "⛽")),
    S("texte", "Renouvelables", "Les ressources renouvelables se reconstituent : le soleil, le vent, la forêt si on ne la surexploite pas.", E("☀️ 🌬️")),
    S("texte", "Non renouvelables", "Les ressources non renouvelables s'épuisent : le pétrole, le gaz, le charbon, les minerais.", E("🛢️")),
    S("texte", "Le développement durable", "La réponse : le développement durable. Répondre aux besoins du présent, sans compromettre ceux des générations futures.", E("🌱")),
    L("Les 3 piliers", ["Économique : produire des richesses", "Social : réduire les inégalités", "Environnemental : protéger la planète"],
      "Trois piliers : économique, produire des richesses. Social, réduire les inégalités. Environnemental, protéger la planète."),
    S("texte", "Exemple : l'eau", "Exemple : l'eau. Elle est très inégalement répartie, et certaines régions manquent d'eau douce.", E("💧")),
    S("texte", "La transition énergétique", "Autre exemple : la transition énergétique, remplacer peu à peu les énergies fossiles par des énergies renouvelables.", E("⚡")),
    S("piege", "Durable = les 3 piliers, pas seulement l'écologie", "Le piège : le développement durable, ce n'est pas que l'environnement. Il faut les trois piliers à la fois.", E("⚠️")),
    S("texte", "QUIZ : les 3 piliers ?", "À toi ! Quels sont les trois piliers du développement durable ?", E("🧠")),
    P,
    S("formule", "Économique, social, environnemental", "Économique, social, environnemental.", E("🎉")),
    L("À retenir", ["Ressources renouvelables ou non", "Développement durable (Brundtland, 1987)", "3 piliers : éco, social, environnement"],
      "Retiens : des ressources renouvelables ou non. Le développement durable, défini en mille neuf cent quatre-vingt-sept. Et ses trois piliers."),
], "Ressources et développement durable pour le Bac : jour du dépassement, ressources renouvelables, et les 3 piliers du développement durable.",
    ["Ressources renouvelables (soleil, vent) et non renouvelables (pétrole, minerais).", "Développement durable (rapport Brundtland, 1987) : répondre aux besoins présents sans compromettre ceux des générations futures.", "3 piliers : économique, social, environnemental."],
    ["développement durable", "ressources", "jour du dépassement", "énergies renouvelables", "transition énergétique", "rapport brundtland", "bac géographie", "géographie seconde", "bac 2027", "environnement", *COMMUNS_G],
    ["#Bac", "#Géographie", "#DéveloppementDurable"], "Tu savais pour le jour du dépassement ?",
    ["Le jour du dépassement (Global Footprint Network) tombe fin juillet ou début août ces dernières années."])

# ---------------------------------------------------------------- 62 Frontières
video(62, "FRONTIÈRES : VRAI OU FAUX", [
    "Les frontières : 4 vrai ou faux (Bac Géo)",
    "Schengen a-t-il supprimé les frontières ? Vrai ou faux",
    "Frontière : barrière ou interface ?"], [
    S("titre", "4 affirmations. Vrai ou faux ?", "Défi direct : quatre affirmations sur les frontières. Vrai ou faux ? Réponds avant moi !", E("✅ ❌")),
    S("texte", "Frontière : limite entre deux États", "D'abord, une frontière, c'est la limite qui sépare deux États souverains.", E("🚧")),
    S("texte", "1. Les frontières sont naturelles", "Un : les frontières suivent toujours des fleuves ou des montagnes. Faux ! Beaucoup ont été tracées par les hommes, parfois à la règle, comme en Afrique lors de la colonisation.", E("📏")),
    S("texte", "2. Une frontière peut être une interface", "Deux : une frontière peut être une zone d'échanges. Vrai ! C'est une interface. Des milliers de frontaliers vont travailler chaque jour en Suisse ou au Luxembourg.", E("🤝")),
    S("texte", "3. Schengen a supprimé les frontières", "Trois : l'espace Schengen a supprimé les frontières. Faux ! Il a supprimé les contrôles systématiques. Les frontières existent toujours.", E("🛂")),
    S("texte", "4. Il existe des frontières en mer", "Quatre : il existe des frontières en mer. Vrai ! Les eaux territoriales, jusqu'à douze milles marins, et les zones économiques exclusives.", E("🌊")),
    S("texte", "Barrière ou interface ?", "Une frontière peut donc être une barrière, fermée, surveillée, avec des murs. Ou une interface, ouverte aux échanges.", VS("🧱", "🤝")),
    S("texte", "Exemple de barrière : États-Unis / Mexique", "Exemple de barrière : la frontière entre les États-Unis et le Mexique, en partie fermée par un mur.", E("🧱")),
    S("piege", "Supprimer les contrôles ≠ supprimer la frontière", "Retiens : supprimer les contrôles, ce n'est pas supprimer la frontière.", E("⚠️")),
    S("texte", "QUIZ : barrière ou interface ?", "À toi ! Des milliers de Français vont travailler chaque jour au Luxembourg. Cette frontière est-elle une barrière ou une interface ?", E("🧠")),
    P,
    S("formule", "Une INTERFACE", "Une interface : elle favorise les échanges.", E("🎉")),
    L("À retenir", ["Frontière : limite entre 2 États", "Barrière ou interface", "Schengen : contrôles supprimés, pas frontières"],
      "Retiens : une limite entre deux États. Barrière ou interface. Et Schengen supprime les contrôles, pas les frontières."),
], "Les frontières en vrai ou faux : définition, frontières naturelles ou tracées, barrière ou interface, Schengen et frontières maritimes.",
    ["Une frontière est la limite entre deux États souverains.", "Elle peut être une barrière ou une interface.", "Schengen supprime les contrôles systématiques, pas les frontières ; il existe aussi des frontières maritimes."],
    ["frontières", "interface", "barrière", "schengen", "frontaliers", "eaux territoriales", "bac géographie", "géographie terminale", "bac 2027", "vrai ou faux", *COMMUNS_G],
    ["#Bac", "#Géographie", "#Frontières"], "Combien de bonnes réponses sur les 4 ?",
    ["Mer territoriale : 12 milles marins ; ZEE : 200 milles marins."])
