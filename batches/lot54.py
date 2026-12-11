import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("allemagne_qcm", "ALLEMAGNE", "🇩🇪", ["🇩🇪", "🥨", "🏰", "🚗", "🌭"], "10 QUESTIONS\nSUR L'ALLEMAGNE !",
    "Dix questions sur l'Allemagne. Achtung, c'est parti !", [
    ("🚙", "Quelle marque de voitures allemande signifie « voiture du peuple » ?", ["Volkswagen", "Renault", "Fiat", "Toyota"], 0, "Volkswagen", "C'est Volkswagen !", ""),
    ("🏛️", "Quel monument à colonnes surmonté d'un char est le symbole de Berlin ?", ["La porte de Brandebourg", "L'arc de Triomphe", "Le Colisée", "Big Ben"], 0, "Porte de Brandebourg", "C'est la porte de Brandebourg !", ""),
    ("🌭", "Quelle saucisse allemande se mange coupée en morceaux avec une sauce au curry ?", ["La currywurst", "Le chorizo", "Le hot-dog", "La merguez"], 0, "Currywurst", "C'est la currywurst !", ""),
    ("⭐", "Quelle marque de voitures allemande a pour logo une étoile à trois branches ?", ["Mercedes", "Peugeot", "Ferrari", "Volvo"], 0, "Mercedes", "C'est Mercedes !", ""),
    ("🛣️", "Comment s'appellent les autoroutes allemandes, parfois sans limite de vitesse ?", ["Les Autobahns", "Les highways", "Les autostradas", "Les périphériques"], 0, "Autobahn", "Ce sont les Autobahns !", ""),
    ("🌲", "Quelle grande forêt du sud-ouest de l'Allemagne a donné son nom à un gâteau ?", ["La Forêt-Noire", "La forêt Verte", "La forêt Blanche", "La forêt Rouge"], 0, "Forêt-Noire", "C'est la Forêt-Noire !", ""),
    ("🥬", "Quel plat de chou fermenté mange-t-on en Allemagne et en Alsace ?", ["La choucroute", "La ratatouille", "La paella", "Le couscous"], 0, "Choucroute", "C'est la choucroute !", ""),
    ("🏞️", "Quel grand fleuve allemand sert en partie de frontière avec la France ?", ["Le Rhin", "La Loire", "Le Pô", "La Tamise"], 0, "Le Rhin", "C'est le Rhin !", ""),
    ("🐻", "Quel animal est le symbole de la ville de Berlin ?", ["L'ours", "Le lion", "L'aigle", "Le loup"], 0, "L'ours", "C'est l'ours !", ""),
    ("🗺️", "Combien de pays voisins ont une frontière avec l'Allemagne ?", ["Neuf", "Trois", "Cinq", "Douze"], 0, "Neuf", "Elle a neuf pays voisins !", ""),
])

vf("reptiles_vf", "VRAI OU FAUX", "🦎", ["🦎", "🐍", "🐢", "🐊", "🦖"], "VRAI OU FAUX :\nLES REPTILES !",
   "Vrai ou faux, spécial reptiles. Attention, ça mord !", [
    ("🦎", "Certains lézards peuvent perdre leur queue pour échapper à un prédateur.", True, "Et elle repousse ensuite !", ""),
    ("🐍", "Les serpents ont des paupières pour cligner des yeux.", False, "Leurs yeux sont protégés par une écaille transparente !", ""),
    ("🐍", "Un serpent peut avaler une proie plus grosse que sa tête.", True, "Sa mâchoire s'écarte énormément !", ""),
    ("🌡️", "Les reptiles ont le sang froid : ils se réchauffent au soleil.", True, "Leur température dépend de l'extérieur !", ""),
    ("🦎", "Les geckos peuvent marcher au plafond.", True, "Leurs pattes ont des millions de poils minuscules qui collent !", ""),
    ("🐊", "Le crocodile pleure quand il est triste.", False, "Ses larmes servent juste à humidifier ses yeux !", ""),
    ("🐍", "Les serpents sentent les odeurs avec leur langue.", True, "Leur langue fourchue capte les odeurs dans l'air !", ""),
    ("🥚", "La plupart des reptiles pondent des œufs.", True, "Mais quelques serpents et lézards font des petits vivants !", ""),
    ("🐢", "Certaines tortues peuvent vivre plus de cent ans.", True, "Les tortues géantes battent des records de longévité !", ""),
    ("🐢", "Les tortues de mer reviennent pondre sur la plage où elles sont nées.", True, "Même après des milliers de kilomètres de voyage !", ""),
])

emo("boissons_emojis", "BOISSONS", "🥤", ["🥤", "☕", "🧃", "🍵", "🥛"], "10 BOISSONS\nEN EMOJIS !",
    "Dix boissons cachées dans les émojis. Santé, et c'est parti !", "QUELLE\nBOISSON ?", [
    ("🍊🧃", "Jus d'orange", "JUS\nD'ORANGE", "C'est le jus d'orange !"),
    ("🍫🥛🔥", "Chocolat chaud", "CHOCOLAT\nCHAUD", "C'est le chocolat chaud !"),
    ("🍋💧🧊", "Citronnade", "LA\nCITRONNADE", "C'est la citronnade !"),
    ("🍓🍌🥤", "Smoothie", "LE\nSMOOTHIE", "C'est le smoothie !"),
    ("🍵🇯🇵💚", "Thé vert", "THÉ\nVERT", "C'est le thé vert !"),
    ("🥛🍓", "Lait fraise", "LAIT\nFRAISE", "C'est le lait à la fraise !"),
    ("🍎🧃", "Jus de pomme", "JUS DE\nPOMME", "C'est le jus de pomme !"),
    ("☕🥛☁️", "Cappuccino", "LE\nCAPPUCCINO", "C'est le cappuccino !"),
    ("🥥💧", "Eau de coco", "EAU DE\nCOCO", "C'est l'eau de coco !"),
    ("🧋⚫", "Thé aux perles", "THÉ AUX\nPERLES", "C'est le thé aux perles !"),
])

qcm("bresil_qcm", "BRÉSIL", "🇧🇷", ["🇧🇷", "⚽", "🦜", "🌴", "🎭"], "10 QUESTIONS\nSUR LE BRÉSIL !",
    "Dix questions sur le Brésil. Vamos, c'est parti !", [
    ("🗣️", "Quelle langue parle-t-on au Brésil ?", ["Le portugais", "L'espagnol", "Le français", "L'anglais"], 0, "Portugais", "On y parle portugais !", ""),
    ("🎨", "Quelles sont les deux couleurs principales du drapeau brésilien ?", ["Vert et jaune", "Rouge et blanc", "Bleu et rouge", "Noir et orange"], 0, "Vert et jaune", "Vert et jaune !", ""),
    ("🗿", "Quelle immense statue domine la ville de Rio, les bras ouverts ?", ["Le Christ Rédempteur", "La statue de la Liberté", "Le Sphinx", "Le Colosse"], 0, "Christ Rédempteur", "C'est le Christ Rédempteur !", ""),
    ("🏙️", "Quelle est la plus grande ville du Brésil ?", ["São Paulo", "Lisbonne", "Lima", "Bogota"], 0, "São Paulo", "C'est São Paulo !", ""),
    ("💦", "Quelles chutes d'eau géantes se trouvent entre le Brésil et l'Argentine ?", ["Les chutes d'Iguaçu", "Les chutes du Niagara", "Les chutes Victoria", "Les chutes du Rhin"], 0, "Iguaçu", "Ce sont les chutes d'Iguaçu !", ""),
    ("🏆", "Combien de Coupes du monde de football le Brésil a-t-il gagnées ?", ["Cinq", "Deux", "Trois", "Huit"], 0, "Cinq", "Il en a gagné cinq, un record !", ""),
    ("⚽", "Quel joueur brésilien surnommé le Roi a gagné trois Coupes du monde ?", ["Pelé", "Zidane", "Maradona", "Messi"], 0, "Pelé", "C'est Pelé !", ""),
    ("🏖️", "Quelle célèbre plage de Rio a donné son nom à une chanson ?", ["Copacabana", "Malibu", "La Croisette", "Waikiki"], 0, "Copacabana", "C'est Copacabana !", ""),
    ("🕺", "Quelle danse brésilienne mélange combat et acrobaties en musique ?", ["La capoeira", "Le flamenco", "La valse", "Le twist"], 0, "Capoeira", "C'est la capoeira !", ""),
    ("☕", "De quel produit le Brésil est-il le premier producteur mondial ?", ["Le café", "Le riz", "Le blé", "La vanille"], 0, "Le café", "C'est le café !", ""),
])
