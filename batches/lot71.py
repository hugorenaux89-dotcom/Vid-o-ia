import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("epices_qcm", "ÉPICES", "🌶️", ["🌶️", "🧄", "🫚", "🧂", "🍛"], "10 QUESTIONS\nPLEINES D'ÉPICES !",
    "Dix questions sur les épices. Attention, ça pique !", [
    ("🟡", "Quelle épice jaune donne sa couleur au curry ?", ["Le curcuma", "Le poivre", "La cannelle", "Le clou de girofle"], 0, "Curcuma", "Le curcuma !", ""),
    ("🫚", "Quelle racine piquante est souvent servie avec les sushis ?", ["Le gingembre", "La carotte", "Le radis", "Le navet"], 0, "Gingembre", "Le gingembre !", ""),
    ("🪵", "Quelle épice est en fait l'écorce d'un arbre ?", ["La cannelle", "Le poivre", "Le cumin", "Le sel"], 0, "Cannelle", "La cannelle !", ""),
    ("⚫", "De quelle couleur sont les grains de poivre les plus courants ?", ["Noirs", "Bleus", "Violets", "Orange"], 0, "Noirs", "Noirs !", ""),
    ("🌸", "Quelle épice très chère vient d'une fleur, le crocus ?", ["Le safran", "La muscade", "Le paprika", "L'anis"], 0, "Safran", "Le safran !", ""),
    ("⭐", "Quelle épice a la forme d'une étoile ?", ["La badiane", "Le cumin", "Le gingembre", "La moutarde"], 0, "Badiane", "La badiane, l'anis étoilé !", ""),
    ("🔨", "Quelle épice ressemble à un petit clou ?", ["Le clou de girofle", "La muscade", "Le safran", "La cannelle"], 0, "Clou de girofle", "Le clou de girofle !", ""),
    ("🥔", "Quelle noix râpée parfume souvent la purée ?", ["La muscade", "La noix de coco", "La noisette", "L'amande"], 0, "Muscade", "La noix de muscade !", ""),
    ("🌶️", "De quelle région vient le célèbre piment d'Espelette ?", ["Le Pays basque", "La Bretagne", "L'Alsace", "La Normandie"], 0, "Pays basque", "Du Pays basque !", ""),
    ("⛵", "Pourquoi les grands explorateurs cherchaient-ils la route des Indes ?", ["Pour les épices", "Pour la neige", "Pour le fromage", "Pour le vin"], 0, "Les épices", "Pour les épices, qui valaient très cher !", ""),
])

vf("prehistoire_vf", "VRAI OU FAUX", "🦣", ["🦣", "🔥", "🪨", "🏹", "🖐️"], "VRAI OU FAUX :\nLA PRÉHISTOIRE !",
   "Vrai ou faux, spécial préhistoire. On remonte le temps !", [
    ("🦖", "Les hommes préhistoriques chassaient les dinosaures.", False, "Les dinosaures avaient disparu bien avant !", ""),
    ("🖐️", "La grotte de Lascaux est célèbre pour ses peintures d'animaux.", True, "Des chevaux, des taureaux, des cerfs !", ""),
    ("🪨", "Le silex servait à fabriquer des outils tranchants.", True, "On le taillait pour faire des lames !", ""),
    ("🔥", "Les hommes préhistoriques savaient faire du feu.", True, "Avec du silex ou en frottant du bois !", ""),
    ("🏠", "Tous les hommes préhistoriques vivaient dans des grottes.", False, "Beaucoup vivaient dans des huttes ou des tentes !", ""),
    ("🐕", "Le chien a été le premier animal domestiqué.", True, "Il y a plus de quinze mille ans !", ""),
    ("🌾", "L'agriculture est apparue à la fin de la préhistoire.", True, "Au néolithique, il y a environ dix mille ans !", ""),
    ("🎣", "Les hommes préhistoriques pêchaient avec des harpons en os.", True, "Taillés dans des bois de rennes !", ""),
    ("📝", "Les hommes préhistoriques écrivaient des livres.", False, "L'écriture marque justement la fin de la préhistoire !", ""),
    ("🧥", "Ils fabriquaient des vêtements avec des peaux de bêtes.", True, "Cousues avec des aiguilles en os !", ""),
])

emo("mots_composes_emojis", "MOTS COMPOSÉS", "🧩", ["🧩", "🔤", "➕", "💡", "✏️"], "10 MOTS COMPOSÉS\nEN EMOJIS !",
    "Dix mots composés cachés dans les émojis. Assemble les morceaux !", "QUEL\nMOT ?", [
    ("🥬🌸", "Chou-fleur", "LE CHOU-\nFLEUR", "C'est le chou-fleur !"),
    ("🚪💶", "Porte-monnaie", "LE PORTE-\nMONNAIE", "C'est le porte-monnaie !"),
    ("⚪❄️", "Boule de neige", "LA BOULE\nDE NEIGE", "C'est la boule de neige !"),
    ("💂👗", "Garde-robe", "LA GARDE-\nROBE", "C'est la garde-robe !"),
    ("🍎🌍", "Pomme de terre", "LA POMME\nDE TERRE", "C'est la pomme de terre !"),
    ("🌹⬇️👄", "Bouche-à-oreille", "LE BOUCHE-\nÀ-OREILLE", "C'est le bouche-à-oreille !"),
    ("🔴🐦", "Rouge-gorge", "LE ROUGE-\nGORGE", "C'est le rouge-gorge !"),
    ("🏭🏙️☁️", "Gratte-ciel", "LE GRATTE-\nCIEL", "C'est le gratte-ciel !"),
    ("🐞🙏", "Bête à bon Dieu", "LA BÊTE À\nBON DIEU", "C'est la bête à bon Dieu, la coccinelle !"),
    ("🚗🛡️💨", "Pare-brise", "LE PARE-\nBRISE", "C'est le pare-brise !"),
])

qcm("metiers_anciens_qcm", "MÉTIERS D'AUTREFOIS", "🕯️", ["🕯️", "⚒️", "🐴", "🧺", "🏚️"], "10 MÉTIERS\nD'AUTREFOIS !",
    "Dix métiers d'autrefois. Retour au temps de nos arrière-grands-parents !", [
    ("🔥", "Qui travaillait le fer chaud avec un marteau et une enclume ?", ["Le forgeron", "Le boulanger", "Le meunier", "Le potier"], 0, "Forgeron", "Le forgeron !", ""),
    ("🌾", "Qui transformait le blé en farine dans un moulin ?", ["Le meunier", "Le berger", "Le tailleur", "Le pêcheur"], 0, "Meunier", "Le meunier !", ""),
    ("🧺", "Comment s'appelait la femme qui lavait le linge à la rivière ?", ["La lavandière", "La couturière", "La fermière", "La dentellière"], 0, "Lavandière", "La lavandière !", ""),
    ("🏮", "Qui allumait les lampes des rues chaque soir ?", ["L'allumeur de réverbères", "Le pompier", "Le facteur", "Le veilleur"], 0, "Allumeur", "L'allumeur de réverbères !", ""),
    ("🏠", "Qui grimpait sur les toits pour nettoyer les cheminées ?", ["Le ramoneur", "Le couvreur", "Le maçon", "Le vitrier"], 0, "Ramoneur", "Le ramoneur !", ""),
    ("🛢️", "Qui fabriquait des tonneaux en bois ?", ["Le tonnelier", "Le menuisier", "Le charpentier", "Le bûcheron"], 0, "Tonnelier", "Le tonnelier !", ""),
    ("🔪", "Qui passait dans les rues pour aiguiser les couteaux ?", ["Le rémouleur", "Le boucher", "Le forgeron", "Le coutelier"], 0, "Rémouleur", "Le rémouleur !", ""),
    ("👞", "Qui fabriquait des chaussures en bois ?", ["Le sabotier", "Le cordonnier", "Le tailleur", "Le menuisier"], 0, "Sabotier", "Le sabotier !", ""),
    ("📢", "Qui annonçait les nouvelles en criant sur la place du village ?", ["Le crieur public", "Le maire", "Le curé", "Le maître d'école"], 0, "Crieur public", "Le crieur public !", ""),
    ("🛞", "Qui fabriquait les roues et les charrettes ?", ["Le charron", "Le cocher", "Le forgeron", "Le meunier"], 0, "Charron", "Le charron !", ""),
])
