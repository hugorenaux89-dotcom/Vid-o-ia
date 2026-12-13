import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("gestes_cuisine_qcm", "EN CUISINE", "👩‍🍳", ["👩‍🍳", "🥕", "🍳", "🧈", "🥄"], "LES GESTES\nDE CUISINE !",
    "Dix gestes de cuisine, à toi de les reconnaître. Tablier sur le dos !", [
    ("🥕", "Que fait-on quand on enlève la peau d'une carotte ?", ["On l'épluche", "On la râpe", "On la fouette", "On la pétrit"], 0, "Éplucher", "On l'épluche !", ""),
    ("🍞", "Comment appelle-t-on le geste de travailler la pâte à pain avec les mains ?", ["Pétrir", "Fouetter", "Tamiser", "Égoutter"], 0, "Pétrir", "On pétrit la pâte !", ""),
    ("🧀", "Quel geste transforme le fromage en petits filaments ?", ["Râper", "Bouillir", "Pétrir", "Égoutter"], 0, "Râper", "On le râpe !", ""),
    ("🍝", "Que fait-on aux pâtes cuites pour enlever l'eau ?", ["On les égoutte", "On les pétrit", "On les râpe", "On les épluche"], 0, "Égoutter", "On les égoutte !", ""),
    ("🍋", "Que fait-on à un citron pour récupérer son jus ?", ["On le presse", "On le râpe", "On le pétrit", "On l'égoutte"], 0, "Presser", "On le presse !", ""),
    ("🌾", "Pourquoi tamise-t-on la farine ?", ["Pour enlever les grumeaux", "Pour la colorer", "Pour la saler", "Pour la chauffer"], 0, "Enlever les grumeaux", "Pour enlever les grumeaux !", ""),
    ("🧈", "Que fait-on au beurre pour qu'il devienne liquide ?", ["On le fait fondre", "On le râpe", "On le pétrit", "On le tamise"], 0, "Le faire fondre", "On le fait fondre !", ""),
    ("🧅", "Que veut dire « faire revenir » des oignons ?", ["Les dorer à la poêle", "Les rapporter au magasin", "Les congeler", "Les laver"], 0, "Les dorer", "Les faire dorer à la poêle !", ""),
    ("🥗", "Quelle expression veut dire mélanger la salade avec sa sauce ?", ["La fatiguer", "La réveiller", "La coucher", "La gronder"], 0, "La fatiguer", "On dit fatiguer la salade !", ""),
    ("🍰", "Comment vérifier qu'un gâteau est cuit ?", ["On plante un couteau", "On le secoue", "On le pèse", "On l'écoute"], 0, "Planter un couteau", "On plante la lame d'un couteau !", ""),
])

vf("ours_vf", "VRAI OU FAUX", "🐻", ["🐻", "🐻‍❄️", "🍯", "🌲", "🐾"], "VRAI OU FAUX :\nLES OURS !",
   "Vrai ou faux, spécial ours. Attention aux griffes !", [
    ("🐻‍❄️", "Sous ses poils, l'ours polaire a la peau noire.", True, "Sa peau noire capte la chaleur du soleil !", ""),
    ("❄️", "Les poils de l'ours polaire sont blancs comme la neige.", False, "Ils sont transparents et reflètent la lumière !", ""),
    ("👃", "L'ours brun peut sentir la nourriture à des kilomètres.", True, "Son odorat est incroyable !", ""),
    ("🏠", "Les oursons naissent en plein hiver, dans la tanière.", True, "Bien au chaud contre leur maman !", ""),
    ("⚖️", "À la naissance, un ourson brun pèse plus lourd qu'un chat.", False, "Il pèse moins d'un demi-kilo !", ""),
    ("🌲", "Les ours sont incapables de grimper aux arbres.", False, "Beaucoup d'ours grimpent très bien !", ""),
    ("🏊", "L'ours polaire est un excellent nageur.", True, "Il peut nager pendant des heures !", ""),
    ("🥩", "Les ours mangent seulement de la viande.", False, "Ils mangent aussi des baies et des racines !", ""),
    ("🕶️", "L'ours à lunettes vit en Amérique du Sud.", True, "Dans les montagnes des Andes !", ""),
    ("🧍", "Un ours peut se tenir debout sur ses pattes arrière.", True, "Pour mieux voir et mieux sentir !", ""),
])

emo("verbes_emojis", "VERBES", "🏃", ["🏃", "💃", "🎤", "😴", "👏"], "10 VERBES\nEN ÉMOJIS !",
    "Dix verbes d'action cachés dans les émojis. À toi de jouer !", "QUOI ?", [
    ("🤧💨", "Éternuer", "ÉTERNUER", "C'est éternuer ! À tes souhaits !"),
    ("🥱😮", "Bâiller", "BÂILLER", "C'est bâiller !"),
    ("👏👏🎉", "Applaudir", "APPLAUDIR", "C'est applaudir !"),
    ("😴💤🐗", "Ronfler", "RONFLER", "C'est ronfler, très fort !"),
    ("🤫👂🗣️", "Chuchoter", "CHUCHOTER", "C'est chuchoter, tout bas !"),
    ("😢💧", "Pleurer", "PLEURER", "C'est pleurer !"),
    ("💃🎶🕺", "Danser", "DANSER", "C'est danser !"),
    ("🎤🎵😃", "Chanter", "CHANTER", "C'est chanter !"),
    ("🧗⬆️🌳", "Grimper", "GRIMPER", "C'est grimper !"),
    ("😴💭🦄", "Rêver", "RÊVER", "C'est rêver !"),
])

qcm("familles_mots_qcm", "FAMILLES DE MOTS", "🌳", ["🌳", "🔤", "📖", "✏️", "👨‍👩‍👧"], "LES FAMILLES\nDE MOTS !",
    "Dix questions sur les familles de mots. Cherche le bon cousin !", [
    ("🌍", "Quel mot vient de la même famille que « terre » ?", ["Terrain", "Tarte", "Terreur", "Tirer"], 0, "Terrain", "C'est terrain !", ""),
    ("🌊", "Quel mot vient de la même famille que « mer » ?", ["Marin", "Mère", "Merci", "Mercredi"], 0, "Marin", "C'est marin !", ""),
    ("🦷", "Quel mot vient de la même famille que « dent » ?", ["Dentiste", "Dentelle", "Danser", "Dedans"], 0, "Dentiste", "C'est dentiste !", ""),
    ("🌸", "Quel mot vient de la même famille que « fleur » ?", ["Fleuriste", "Fleuve", "Flûte", "Flamme"], 0, "Fleuriste", "C'est fleuriste !", ""),
    ("🍞", "Quel mot vient de la même famille que « pain » ?", ["Panier", "Panneau", "Panique", "Pantalon"], 0, "Panier", "C'est panier, autrefois pour le pain !", ""),
    ("🌙", "Quel mot vient de la même famille que « lune » ?", ["Lunaire", "Lunettes", "Lundi", "Lutin"], 0, "Lunaire", "C'est lunaire !", ""),
    ("💧", "Quel mot vient de la même famille que « eau » ?", ["Aquatique", "Eaux-fortes", "Oiseau", "Bateau"], 0, "Aquatique", "C'est aquatique, du latin aqua !", ""),
    ("🎵", "Quel mot vient de la même famille que « chant » ?", ["Chanteur", "Chandail", "Champ", "Chantier"], 0, "Chanteur", "C'est chanteur !", ""),
    ("🐟", "Quel mot vient de la même famille que « poisson » ?", ["Poissonnerie", "Poison", "Poisseux", "Poinçon"], 0, "Poissonnerie", "C'est poissonnerie !", ""),
    ("⏰", "Quel mot vient de la même famille que « jour » ?", ["Journal", "Jouet", "Joueur", "Jour férié"], 0, "Journal", "C'est journal, les nouvelles du jour !", ""),
])
