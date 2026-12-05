import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("musique_qcm", "QUIZ MUSIQUE", "🎵", ["🎵", "🎸", "🎹", "🥁", "🎤"], "10 QUESTIONS\nDE MUSIQUE !",
    "Dix questions de musique. Tu as l'oreille ?", [
    ("🎹", "Combien de touches a un piano classique ?", ["Soixante-quatre", "Soixante-seize", "Quatre-vingt-huit", "Cent"], 2, "88", "Quatre-vingt-huit !", ""),
    ("🎸", "Combien de cordes a une guitare classique ?", ["Quatre", "Cinq", "Six", "Sept"], 2, "Six", "Six !", ""),
    ("🎼", "Combien de notes dans la gamme de do majeur ?", ["Cinq", "Sept", "Huit", "Douze"], 1, "Sept", "Sept ! Do, ré, mi, fa, sol, la, si !", ""),
    ("🥁", "Dans quelle famille est la batterie ?", ["Les cordes", "Les vents", "Les percussions", "Les cuivres"], 2, "Percussions", "Les percussions !", ""),
    ("🎻", "Quel est le plus grand instrument de la famille du violon ?", ["L'alto", "Le violoncelle", "La contrebasse", "La viole"], 2, "Contrebasse", "La contrebasse !", ""),
    ("🎺", "La trompette fait partie des...", ["Bois", "Cuivres", "Cordes", "Percussions"], 1, "Cuivres", "Les cuivres !", ""),
    ("🎷", "Le saxophone fait partie des...", ["Cuivres", "Bois", "Cordes", "Claviers"], 1, "Bois", "Des bois ! À cause de l'anche !", "Anche → famille des bois."),
    ("👨‍🎤", "Quel compositeur est devenu sourd ?", ["Mozart", "Beethoven", "Bach", "Chopin"], 1, "Beethoven", "Beethoven !", ""),
    ("🎶", "À quel âge Mozart a-t-il composé ses premières œuvres ?", ["Cinq ans", "Dix ans", "Quinze ans", "Vingt ans"], 0, "5 ans", "Vers cinq ans !", ""),
    ("🇫🇷", "Qui a composé « La Marseillaise » ?", ["Rouget de Lisle", "Berlioz", "Bizet", "Debussy"], 0, "Rouget de Lisle", "Rouget de Lisle !", "1792."),
])

vf("vrai_ou_faux_2", "VRAI OU FAUX", "🤔", ["🤔", "✅", "❌", "💡", "🧐"], "VRAI OU FAUX :\nTU VAS TE FAIRE AVOIR !",
   "Vrai ou faux. Attention, ça piège !", [
    ("🦒", "La girafe a autant de vertèbres au cou que l'humain.", True, "Sept, comme nous !", "7 vertèbres cervicales."),
    ("🐧", "Les manchots vivent au pôle Nord.", False, "Au pôle Sud !", "Hémisphère sud."),
    ("🍯", "Les abeilles dorment.", True, "Elles dorment vraiment !", ""),
    ("🌈", "Un arc-en-ciel a sept couleurs.", True, "Sept, par convention !", "Convention newtonienne."),
    ("🐊", "Un crocodile ne peut pas tirer la langue.", True, "Elle est attachée !", ""),
    ("🧠", "Le cerveau ne ressent pas la douleur.", True, "Il n'a pas de capteurs de douleur !", "Pas de nocicepteurs dans le tissu cérébral."),
    ("🗼", "La tour Eiffel grandit en été.", True, "Le métal se dilate !", "Jusqu'à ~15 cm."),
    ("🐄", "Les vaches ont des meilleures amies.", True, "Elles stressent sans elles !", "Étude sur l'attachement social bovin."),
    ("🍌", "Les bananes sont légèrement radioactives.", True, "À cause du potassium !", "Potassium 40."),
    ("🌍", "Il y a plus d'arbres sur Terre que d'étoiles dans notre galaxie.", True, "Trois mille milliards d'arbres !", "~3 000 milliards d'arbres vs 100-400 milliards d'étoiles."),
])

emo("objets_emojis", "OBJETS MYSTÈRE", "🔎", ["🔎", "🧰", "📦", "🏠", "💡"], "10 OBJETS\nEN EMOJIS !",
    "Dix objets en émojis. Tu les devines ?", "QUEL EST\nCET OBJET ?", [
    ("☀️🕶️", "Lunettes", "LUNETTES\nDE SOLEIL", "Des lunettes de soleil !"),
    ("🧸🛏️", "Doudou", "UN DOUDOU", "Un doudou !"),
    ("⏰🛏️😴", "Réveil", "UN RÉVEIL", "Un réveil !"),
    ("☂️🌧️", "Parapluie", "UN PARAPLUIE", "Un parapluie !"),
    ("🔥🧯", "Extincteur", "UN EXTINCTEUR", "Un extincteur !"),
    ("❄️🥶🧊📦", "Congélateur", "UN CONGÉLATEUR", "Un congélateur !"),
    ("🍞🔥⬆️", "Grille-pain", "UN GRILLE-PAIN", "Un grille-pain !"),
    ("🧥🪝", "Portemanteau", "UN PORTEMANTEAU", "Un portemanteau !"),
    ("🧭🧲", "Boussole", "UNE BOUSSOLE", "Une boussole !"),
    ("⌛🏖️", "Sablier", "UN SABLIER", "Un sablier !"),
])

qcm("nourriture_qcm", "QUIZ BOUFFE", "🍽️", ["🍽️", "🍕", "🧀", "🥐", "🍰"], "10 QUESTIONS\nQUI DONNENT FAIM !",
    "Dix questions qui donnent faim. C'est parti !", [
    ("🍕", "De quel pays vient la pizza ?", ["La France", "L'Italie", "L'Espagne", "La Grèce"], 1, "Italie", "D'Italie !", ""),
    ("🧀", "Avec quel lait fait-on le roquefort ?", ["Vache", "Chèvre", "Brebis", "Bufflonne"], 2, "Brebis", "Au lait de brebis !", ""),
    ("🍣", "De quel pays viennent les sushis ?", ["La Chine", "Le Japon", "La Corée", "La Thaïlande"], 1, "Japon", "Du Japon !", ""),
    ("🥂", "De quelle région vient le champagne ?", ["La Bourgogne", "La Champagne", "L'Alsace", "La Provence"], 1, "Champagne", "La Champagne !", ""),
    ("🥘", "La paella vient de quel pays ?", ["Mexique", "Portugal", "Espagne", "Italie"], 2, "Espagne", "D'Espagne ! De Valence !", ""),
    ("🌶️", "Avec quelle unité mesure-t-on le piquant d'un piment ?", ["Celsius", "Scoville", "Richter", "Newton"], 1, "Scoville", "L'échelle de Scoville !", ""),
    ("🍫", "Le chocolat vient de quelle plante ?", ["Le caféier", "Le cacaoyer", "La vanille", "La canne à sucre"], 1, "Cacaoyer", "Le cacaoyer !", ""),
    ("🥐", "Combien de couches de beurre dans une pâte feuilletée classique ?", ["Trois", "Dix", "Des centaines", "Une seule"], 2, "Des centaines", "Des centaines !", "6 tours → 729 couches."),
    ("🥑", "Quel fruit est la base du guacamole ?", ["La mangue", "L'avocat", "Le citron", "La tomate"], 1, "L'avocat", "L'avocat !", ""),
    ("🍅", "Quelle épice est la plus chère du monde ?", ["Le poivre", "La vanille", "Le safran", "La cannelle"], 2, "Safran", "Le safran !", ""),
])
