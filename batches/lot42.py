import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("savane_afrique_qcm", "SAVANE", "🦁", ["🦁", "🦒", "🐘", "🦓", "🦏"], "10 QUESTIONS\nSUR LA SAVANE !",
    "Dix questions sur les animaux de la savane. En route pour le safari !", [
    ("🦁", "Dans un groupe de lions, qui chasse le plus souvent ?", ["Les mâles", "Les lionnes", "Les lionceaux", "Personne"], 1, "Les lionnes", "Ce sont surtout les lionnes qui chassent !", ""),
    ("🦒", "De quelle couleur est la langue de la girafe ?", ["Rose", "Bleu foncé", "Jaune", "Blanche"], 1, "Bleu foncé", "Elle est bleu foncé, presque violette !", ""),
    ("🐘", "À quoi servent surtout les grandes oreilles de l'éléphant d'Afrique ?", ["À se rafraîchir", "À voler", "À nager", "À creuser"], 0, "Se rafraîchir", "Elles servent à se rafraîchir !", ""),
    ("🦓", "Chaque zèbre a des rayures...", ["Identiques aux autres", "Uniques", "Seulement sur les pattes", "Qui changent chaque année"], 1, "Uniques", "Ses rayures sont uniques, comme une empreinte !", ""),
    ("🦏", "La corne du rhinocéros est faite de...", ["Os", "Kératine", "Pierre", "Ivoire"], 1, "Kératine", "De la kératine, comme nos ongles !", ""),
    ("🐗", "Quel cochon sauvage de la savane a de grandes défenses recourbées ?", ["Le phacochère", "Le tapir", "Le sanglier d'Europe", "Le cochon d'Inde"], 0, "Phacochère", "C'est le phacochère !", ""),
    ("🦛", "Quel gros animal passe ses journées dans l'eau pour se protéger du soleil ?", ["L'hippopotame", "La girafe", "Le lion", "L'autruche"], 0, "Hippopotame", "C'est l'hippopotame !", ""),
    ("🐃", "Comment s'appelle la grande migration des gnous ?", ["La grande migration", "La grande vague", "Le grand voyage", "La grande course"], 0, "La grande migration", "On l'appelle la grande migration !", ""),
    ("🌳", "Quel arbre géant au tronc énorme pousse dans la savane ?", ["Le sapin", "Le baobab", "Le chêne", "Le bouleau"], 1, "Baobab", "C'est le baobab !", ""),
    ("🦅", "Quel oiseau de la savane nettoie les carcasses ?", ["Le vautour", "Le flamant", "Le colibri", "La mouette"], 0, "Vautour", "C'est le vautour, le nettoyeur de la savane !", ""),
])

vf("boulangerie_vf", "VRAI OU FAUX", "🥐", ["🥐", "🥖", "🍰", "🧁", "🍪"], "VRAI OU FAUX :\nLA BOULANGERIE !",
   "Vrai ou faux, spécial boulangerie. Ça sent bon le pain chaud !", [
    ("🥐", "Un vrai croissant au beurre se fabrique avec une pâte feuilletée levée.", True, "On la plie plusieurs fois avec du beurre !", ""),
    ("🥖", "La baguette est inscrite au patrimoine de l'Unesco.", True, "Depuis deux mille vingt-deux !", ""),
    ("🍞", "La levure est un champignon microscopique.", True, "C'est elle qui fait gonfler la pâte !", ""),
    ("🥨", "Le bretzel vient d'Italie.", False, "Il vient d'Allemagne et d'Alsace !", ""),
    ("🧁", "Le mot éclair vient de la forme d'un éclair d'orage.", False, "On dit qu'il se mange en un éclair, très vite !", ""),
    ("🍰", "Le mille-feuille a vraiment mille feuilles.", False, "Il en a beaucoup, mais pas mille !", ""),
    ("👨‍🍳", "Les boulangers commencent souvent à travailler la nuit.", True, "Pour que le pain soit prêt le matin !", ""),
    ("🍫", "Le pain au chocolat s'appelle chocolatine dans le sud-ouest.", True, "Le grand débat de France !", ""),
    ("🌾", "La farine de blé vient de graines moulues.", True, "On écrase les grains de blé !", ""),
    ("🥯", "Le pain de mie n'a presque pas de croûte.", True, "Il cuit dans un moule fermé !", ""),
])

emo("sports_hiver_emojis", "SPORTS D'HIVER", "⛷️", ["⛷️", "🏂", "⛸️", "🏒", "❄️"], "10 SPORTS D'HIVER\nEN EMOJIS !",
    "Dix sports et activités d'hiver cachés dans les émojis. Enfile ton bonnet !", "QUEL\nSPORT ?", [
    ("🏂🏔️", "Snowboard", "LE\nSNOWBOARD", "C'est le snowboard !"),
    ("⛸️💃", "Patinage artistique", "PATINAGE\nARTISTIQUE", "C'est le patinage artistique !"),
    ("🐕🛷", "Chiens de traîneau", "CHIENS DE\nTRAÎNEAU", "C'est la course de chiens de traîneau !"),
    ("🧗🧊", "Escalade sur glace", "ESCALADE\nSUR GLACE", "C'est l'escalade sur glace !"),
    ("🥌🧹", "Curling", "LE CURLING", "C'est le curling, avec ses balais !"),
    ("🛷💨", "Luge", "LA LUGE", "C'est la luge, à toute vitesse !"),
    ("⛷️🚩", "Slalom", "LE SLALOM", "C'est le slalom, entre les portes !"),
    ("⛄🧤", "Bonhomme de neige", "BONHOMME\nDE NEIGE", "C'est le bonhomme de neige !"),
    ("🎿🦘", "Saut à ski", "SAUT\nÀ SKI", "C'est le saut à ski !"),
    ("❄️⚪🤾", "Bataille de boules de neige", "BATAILLE\nDE BOULES\nDE NEIGE", "C'est la bataille de boules de neige !"),
])

qcm("fromages_france_qcm", "FROMAGES", "🧀", ["🧀", "🐄", "🐐", "🐑", "🥖"], "10 QUESTIONS\nSUR LES FROMAGES !",
    "Dix questions sur les fromages de France. Ça va sentir fort !", [
    ("🧀", "De quelle région vient le camembert ?", ["La Normandie", "La Bretagne", "L'Alsace", "La Corse"], 0, "Normandie", "Le camembert vient de Normandie !", ""),
    ("🐐", "Le crottin de Chavignol est fait avec du lait de...", ["Vache", "Chèvre", "Brebis", "Bufflonne"], 1, "Chèvre", "C'est du lait de chèvre !", ""),
    ("🏔️", "Quel fromage fond-on pour faire une raclette ?", ["Le brie", "La raclette", "Le roquefort", "Le chèvre"], 1, "La raclette", "Le fromage à raclette, bien sûr !", ""),
    ("🫕", "Avec quel fromage fait-on souvent la fondue savoyarde ?", ["Le comté et le beaufort", "Le camembert", "La mozzarella", "Le roquefort"], 0, "Comté et beaufort", "Avec du comté et du beaufort !", ""),
    ("🍕", "La mozzarella vient de quel pays ?", ["De France", "D'Italie", "D'Espagne", "De Suisse"], 1, "Italie", "La mozzarella vient d'Italie !", ""),
    ("🕳️", "Quel fromage est célèbre pour ses trous ?", ["L'emmental", "Le brie", "Le cantal", "Le reblochon"], 0, "Emmental", "C'est l'emmental et ses trous !", ""),
    ("👑", "Quel fromage est surnommé le roi des fromages ?", ["Le brie de Meaux", "Le cantal", "Le comté", "La tomme"], 0, "Brie de Meaux", "C'est le brie de Meaux, près de Paris !", ""),
    ("🐄", "Combien de litres de lait faut-il environ pour un camembert ?", ["Deux litres", "Dix litres", "Vingt litres", "Cent litres"], 0, "Deux litres", "Environ deux litres de lait !", ""),
    ("🍊", "Quel fromage du nord a une croûte orange ?", ["La mimolette", "Le brie", "Le chèvre", "La feta"], 0, "Mimolette", "C'est la mimolette, toute orange !", ""),
    ("🧀", "Comment s'appelle la personne qui vend du fromage ?", ["Un fromager", "Un boucher", "Un caviste", "Un primeur"], 0, "Fromager", "C'est le fromager !", ""),
])
