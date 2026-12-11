import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("royaume_uni_qcm", "ROYAUME-UNI", "🇬🇧", ["🇬🇧", "☕", "🚌", "💂", "🏰"], "10 QUESTIONS\nSUR LE ROYAUME-UNI !",
    "Dix questions sur le Royaume-Uni. Let's go, c'est parti !", [
    ("🚌", "De quelle couleur sont les célèbres bus à étage de Londres ?", ["Rouges", "Jaunes", "Verts", "Bleus"], 0, "Rouges", "Ils sont rouges !", ""),
    ("💂", "Quel chapeau noir et très haut portent les gardes devant Buckingham ?", ["Le bonnet en poil d'ours", "Le béret", "Le sombrero", "La casquette"], 0, "Bonnet en poil", "Un grand bonnet en poil d'ours !", ""),
    ("☕", "Quelle boisson chaude les Britanniques boivent-ils souvent à cinq heures ?", ["Le thé", "Le chocolat", "Le café", "La soupe"], 0, "Le thé", "C'est le thé de cinq heures !", ""),
    ("🏴󠁧󠁢󠁳󠁣󠁴󠁿", "Quel pays du Royaume-Uni est célèbre pour ses kilts et ses cornemuses ?", ["L'Écosse", "Le pays de Galles", "L'Angleterre", "L'Irlande du Nord"], 0, "Écosse", "C'est l'Écosse !", ""),
    ("🐉", "Quel animal figure sur le drapeau du pays de Galles ?", ["Un dragon rouge", "Un lion", "Un aigle", "Une licorne"], 0, "Dragon rouge", "Un dragon rouge !", ""),
    ("🚇", "Comment surnomme-t-on le métro de Londres ?", ["Le Tube", "Le Rail", "Le Train", "La Ligne"], 0, "Le Tube", "On l'appelle le Tube !", ""),
    ("🌊", "Quel tunnel relie la France à l'Angleterre sous la mer ?", ["Le tunnel sous la Manche", "Le tunnel du Mont-Blanc", "Le tunnel du Gothard", "Le tunnel de Fréjus"], 0, "Tunnel sous la Manche", "C'est le tunnel sous la Manche !", ""),
    ("🪨", "Quel mystérieux cercle de pierres géantes se trouve en Angleterre ?", ["Stonehenge", "Carnac", "Uluru", "Les pyramides"], 0, "Stonehenge", "C'est Stonehenge !", ""),
    ("🎡", "Comment s'appelle la grande roue au bord de la Tamise à Londres ?", ["Le London Eye", "La Grande Roue de Vienne", "Le Ferris", "La Roue de Paris"], 0, "London Eye", "C'est le London Eye !", ""),
    ("🐟", "Quel fleuve traverse Londres ?", ["La Tamise", "La Seine", "Le Rhin", "Le Danube"], 0, "La Tamise", "C'est la Tamise !", ""),
])

vf("champignons_vf", "VRAI OU FAUX", "🍄", ["🍄", "🌲", "🍂", "🧺", "🌧️"], "VRAI OU FAUX :\nLES CHAMPIGNONS !",
   "Vrai ou faux, spécial champignons. Prends ton panier !", [
    ("🍄", "Le champignon qu'on cueille n'est qu'une petite partie de l'organisme.", True, "Le reste vit sous terre, en filaments !", ""),
    ("☀️", "Les champignons ont besoin de soleil pour pousser.", False, "Ils n'ont pas de chlorophylle et poussent souvent à l'ombre !", ""),
    ("🐌", "Les limaces aiment manger des champignons.", True, "Elles en raffolent dans les sous-bois !", ""),
    ("🧊", "Les champignons frais se conservent mieux dans un sac en plastique fermé.", False, "Mieux vaut un sac en papier, sinon ils pourrissent !", ""),
    ("🧀", "Certains fromages contiennent des champignons.", True, "Comme les moisissures bleues du roquefort !", ""),
    ("🌲", "Le plus grand être vivant connu est un champignon souterrain.", True, "Il s'étend sur des kilomètres sous une forêt américaine !", ""),
    ("⚠️", "On peut manger tous les champignons qu'on trouve en forêt.", False, "Certains sont mortels, il faut les faire vérifier !", ""),
    ("💡", "Certains champignons brillent dans le noir.", True, "Ils sont bioluminescents !", ""),
    ("🌧️", "Les champignons poussent souvent après la pluie.", True, "Ils aiment l'humidité !", ""),
    ("🐷", "On utilise parfois des cochons pour chercher les truffes.", True, "Leur flair est excellent, comme celui des chiens !", ""),
])

emo("sports_ballon_emojis", "SPORTS", "🏐", ["🏐", "🏀", "🏈", "🎾", "🏓"], "10 SPORTS\nEN EMOJIS !",
    "Dix sports cachés dans les émojis. Échauffe-toi bien !", "QUEL\nSPORT ?", [
    ("🤽🏊", "Water-polo", "LE\nWATER-POLO", "C'est le water-polo !"),
    ("⚾🧢", "Baseball", "LE BASEBALL", "C'est le baseball !"),
    ("🏈🇺🇸", "Football américain", "FOOT\nAMÉRICAIN", "C'est le football américain !"),
    ("🎱🟢", "Billard", "LE BILLARD", "C'est le billard !"),
    ("🎳🎳", "Bowling", "LE BOWLING", "C'est le bowling !"),
    ("⚪🔴", "Pétanque", "LA\nPÉTANQUE", "C'est la pétanque, avec ses boules !"),
    ("🏸🪶", "Badminton", "LE\nBADMINTON", "C'est le badminton !"),
    ("🤾🥅", "Handball", "LE HANDBALL", "C'est le handball !"),
    ("🥏🐕", "Frisbee", "LE FRISBEE", "C'est le frisbee !"),
    ("🎯🍺", "Fléchettes", "LES\nFLÉCHETTES", "Ce sont les fléchettes !"),
])

qcm("grece_moderne_qcm", "GRÈCE", "🇬🇷", ["🇬🇷", "🏛️", "🫒", "⛵", "☀️"], "10 QUESTIONS\nSUR LA GRÈCE !",
    "Dix questions sur la Grèce d'aujourd'hui. Kalimera, c'est parti !", [
    ("🍯", "Quel yaourt épais est une spécialité grecque, souvent servi avec du miel ?", ["Le yaourt grec", "Le yaourt bulgare", "Le skyr", "Le kéfir"], 0, "Yaourt grec", "C'est le yaourt grec !", ""),
    ("🫒", "Quel arbre est très présent en Grèce et donne une huile célèbre ?", ["L'olivier", "Le sapin", "Le bouleau", "Le baobab"], 0, "Olivier", "C'est l'olivier !", ""),
    ("🥗", "Quel fromage blanc et salé met-on dans la salade grecque ?", ["La feta", "Le camembert", "Le comté", "La mozzarella"], 0, "Feta", "C'est la feta !", ""),
    ("🏝️", "Quelle île grecque est célèbre pour ses maisons blanches aux toits bleus ?", ["Santorin", "La Sicile", "Malte", "Majorque"], 0, "Santorin", "C'est Santorin !", ""),
    ("🇬🇷", "Quelles sont les couleurs du drapeau grec ?", ["Bleu et blanc", "Rouge et vert", "Jaune et noir", "Orange et violet"], 0, "Bleu et blanc", "Bleu et blanc !", ""),
    ("🥙", "Quel sandwich grec contient de la viande grillée et de la sauce tzatziki ?", ["Le gyros", "Le hot-dog", "Le croque-monsieur", "Le burrito"], 0, "Gyros", "C'est le gyros !", ""),
    ("🏃", "Dans quel pays ont eu lieu les premiers Jeux olympiques modernes en 1896 ?", ["La Grèce", "La France", "Les États-Unis", "L'Angleterre"], 0, "La Grèce", "En Grèce, à Athènes !", ""),
    ("🔤", "Quelle est la première lettre de l'alphabet grec ?", ["Alpha", "Oméga", "Bêta", "Delta"], 0, "Alpha", "C'est alpha !", ""),
    ("🫓", "Comment s'appelle le pain plat et rond utilisé pour le gyros ?", ["La pita", "La baguette", "Le croissant", "La brioche"], 0, "Pita", "C'est la pita !", ""),
    ("💃", "Quelle danse grecque célèbre se danse en ligne en se tenant par les épaules ?", ["Le sirtaki", "La salsa", "Le tango", "La polka"], 0, "Sirtaki", "C'est le sirtaki !", ""),
])
