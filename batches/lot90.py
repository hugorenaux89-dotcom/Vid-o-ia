import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("metiers_insolites_qcm", "MÉTIERS", "🧑‍🔧", ["🧑‍🔧", "👃", "🦅", "🧗", "🔥"], "QUEL\nMÉTIER ?",
    "Dix métiers étonnants, à toi de les reconnaître. Tu connais celui-là ?", [
    ("👃", "Comment appelle-t-on l'expert qui invente des parfums ?", ["Un nez", "Un œil", "Une oreille", "Une langue"], 0, "Un nez", "On l'appelle un nez !", ""),
    ("🧗", "Quel ouvrier travaille suspendu à des cordes sur les façades ?", ["Le cordiste", "Le grimpeur", "Le couvreur", "Le grutier"], 0, "Cordiste", "C'est le cordiste !", ""),
    ("🔥", "Quel artisan façonne le verre en soufflant dans une canne ?", ["Le souffleur de verre", "Le vitrier", "Le potier", "Le forgeron"], 0, "Souffleur de verre", "C'est le souffleur de verre !", ""),
    ("🦅", "Quel métier consiste à dresser des rapaces ?", ["Fauconnier", "Ornithologue", "Éleveur", "Garde forestier"], 0, "Fauconnier", "C'est le fauconnier !", ""),
    ("🎙️", "Qui prête sa voix aux acteurs étrangers dans les films ?", ["Le comédien de doublage", "Le chanteur", "Le présentateur", "Le souffleur"], 0, "Doublage", "Le comédien de doublage !", ""),
    ("⌚", "Quel artisan répare les montres et les horloges ?", ["L'horloger", "Le bijoutier", "L'orfèvre", "Le serrurier"], 0, "Horloger", "C'est l'horloger !", ""),
    ("🍫", "Comment s'appelle l'expert qui goûte le chocolat pour juger sa qualité ?", ["Un dégustateur", "Un cuisinier", "Un confiseur", "Un boulanger"], 0, "Dégustateur", "C'est un dégustateur !", ""),
    ("🛢️", "Comment s'appelle l'artisan qui fabrique des tonneaux ?", ["Le tonnelier", "Le luthier", "Le charpentier", "Le potier"], 0, "Tonnelier", "C'est le tonnelier !", ""),
    ("🛟", "Qui surveille les nageurs à la plage ?", ["Le sauveteur", "Le marin", "Le pêcheur", "Le capitaine"], 0, "Sauveteur", "C'est le sauveteur !", ""),
    ("🌳", "Quel métier consiste à soigner et tailler les grands arbres ?", ["Élagueur", "Fleuriste", "Bûcheron", "Paysagiste"], 0, "Élagueur", "C'est l'élagueur !", ""),
])

vf("tigres_vf", "VRAI OU FAUX", "🐅", ["🐅", "🌿", "🇮🇳", "🐾", "🌊"], "VRAI OU FAUX :\nLES TIGRES !",
   "Vrai ou faux, spécial tigres. Attention, il rôde !", [
    ("🦓", "Chaque tigre a des rayures uniques.", True, "Comme nos empreintes digitales !", ""),
    ("🌊", "Les tigres adorent nager.", True, "Ils peuvent traverser des rivières !", ""),
    ("🐅", "Le tigre est le plus grand des félins.", True, "Plus grand que le lion !", ""),
    ("🦁", "Les tigres vivent en grands groupes comme les lions.", False, "Ils vivent surtout seuls !", ""),
    ("🧡", "Même la peau du tigre est rayée.", True, "Les rayures sont aussi sur sa peau !", ""),
    ("🌍", "On trouve des tigres sauvages en Afrique.", False, "Ils vivent seulement en Asie !", ""),
    ("🐾", "Les tigres chassent surtout la nuit.", True, "Ce sont des chasseurs nocturnes !", ""),
    ("🇮🇳", "Le tigre est l'animal national de l'Inde.", True, "Le tigre du Bengale !", ""),
    ("😺", "Le tigre peut ronronner comme un chat.", False, "Il ne ronronne pas, mais il rugit !", ""),
    ("👶", "Les bébés tigres naissent aveugles.", True, "Ils ouvrent les yeux après une ou deux semaines !", ""),
])

emo("theatre_emojis", "THÉÂTRE", "🎭", ["🎭", "🎟️", "💡", "👏", "🪑"], "10 TRUCS\nDU THÉÂTRE !",
    "Dix choses du théâtre cachées dans les émojis. Lever de rideau !", "QUOI ?", [
    ("🎭🟥⬆️", "Rideau rouge", "LE RIDEAU\nROUGE", "C'est le rideau rouge !"),
    ("🪵🎭🧍", "Scène", "LA SCÈNE", "C'est la scène !"),
    ("🚪🎭🤫", "Coulisses", "LES\nCOULISSES", "Ce sont les coulisses !"),
    ("💡🔦🎭", "Projecteur", "LE\nPROJECTEUR", "C'est le projecteur !"),
    ("👏👏🎉", "Applaudissements", "LES APPLAU-\nDISSEMENTS", "Ce sont les applaudissements !"),
    ("⏸️🍦🎭", "Entracte", "L'ENTRACTE", "C'est l'entracte !"),
    ("🔨3️⃣🎭", "Trois coups", "LES TROIS\nCOUPS", "Ce sont les trois coups !"),
    ("🪞💄🚪", "Loge", "LA LOGE\nDE L'ACTEUR", "C'est la loge de l'acteur !"),
    ("🧵🧍🎎", "Marionnette", "LA\nMARIONNETTE", "C'est la marionnette !"),
    ("🙇🎭👏", "Révérence", "LA\nRÉVÉRENCE", "C'est la révérence !"),
])

qcm("inventions_quotidien_qcm", "INVENTIONS", "💡", ["💡", "🖊️", "📝", "🔥", "🧷"], "D'OÙ VIENT\nCET OBJET ?",
    "Dix histoires d'objets du quotidien. Tu vas être surpris !", [
    ("🌿", "Quelle plante a inspiré l'invention du Velcro ?", ["La bardane", "La rose", "Le cactus", "Le lierre"], 0, "Bardane", "La bardane, qui s'accroche aux poils !", ""),
    ("📝", "Le post-it est né d'une colle…", ["Ratée, qui collait mal", "Super forte", "Comestible", "Magnétique"], 0, "Ratée", "D'une colle ratée qui collait mal !", ""),
    ("🖊️", "De quel pays venait l'inventeur du stylo à bille, László Biro ?", ["La Hongrie", "La France", "Les États-Unis", "Le Japon"], 0, "Hongrie", "De Hongrie !", ""),
    ("🧷", "Quel petit objet a été inventé pour tenir les vêtements sans se piquer ?", ["L'épingle à nourrice", "Le trombone", "La punaise", "L'aiguille"], 0, "Épingle à nourrice", "L'épingle à nourrice !", ""),
    ("🔥", "Que fallait-il frotter pour allumer les premières allumettes ?", ["Une surface rugueuse", "De l'eau", "Un aimant", "De la glace"], 0, "Surface rugueuse", "Une surface rugueuse !", ""),
    ("🥫", "Quel objet a été inventé avant l'ouvre-boîte ?", ["La boîte de conserve", "Le frigo", "Le micro-ondes", "Le grille-pain"], 0, "Boîte de conserve", "La boîte de conserve, des dizaines d'années avant !", ""),
    ("🫧", "Comment est né le papier bulle au départ ?", ["Comme un papier peint raté", "Comme un jouet", "Comme un emballage", "Comme un vêtement"], 0, "Papier peint raté", "Comme un papier peint raté !", ""),
    ("🍦", "Selon l'histoire, comment est né le cornet de glace ?", ["Avec une gaufre roulée", "Avec du pain", "Avec du papier", "Avec une feuille"], 0, "Gaufre roulée", "Avec une gaufre roulée !", ""),
    ("🧽", "En quoi étaient faites les premières éponges ?", ["En animal marin", "En plastique", "En papier", "En coton"], 0, "Animal marin", "Les éponges sont des animaux marins !", ""),
    ("🥤", "En quoi étaient faites les premières pailles ?", ["En tige de plante", "En plastique", "En métal", "En verre"], 0, "Tige de plante", "En tige de plante, comme le seigle !", ""),
])
