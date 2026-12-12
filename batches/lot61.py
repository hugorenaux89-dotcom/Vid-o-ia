import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("tennis_qcm", "TENNIS", "🎾", ["🎾", "🏆", "🏟️", "👟", "🥇"], "10 QUESTIONS\nSUR LE TENNIS !",
    "Dix questions sur le tennis. Jeu, set et match, c'est parti !", [
    ("🌿", "Sur quelle surface se joue le tournoi de Wimbledon ?", ["Le gazon", "La terre battue", "Le sable", "La glace"], 0, "Gazon", "Sur le gazon !", ""),
    ("👕", "De quelle couleur doivent être les tenues des joueurs à Wimbledon ?", ["Blanches", "Rouges", "Noires", "Jaunes"], 0, "Blanches", "Toutes blanches !", ""),
    ("🍓", "Quel dessert mange-t-on traditionnellement à Wimbledon ?", ["Des fraises à la crème", "Des crêpes", "Des macarons", "Une glace à la vanille"], 0, "Fraises crème", "Des fraises à la crème !", ""),
    ("🎾", "Comment appelle-t-on un service gagnant que l'adversaire ne touche pas ?", ["Un ace", "Un smash", "Un lob", "Un revers"], 0, "Ace", "C'est un ace !", ""),
    ("⬆️", "Comment s'appelle la balle envoyée très haut au-dessus de l'adversaire ?", ["Le lob", "Le slice", "Le volley", "Le drop"], 0, "Lob", "C'est le lob !", ""),
    ("0️⃣", "Comment dit-on zéro point au tennis ?", ["Zéro, aussi appelé love en anglais", "Nul", "Rien du tout", "Vide"], 0, "Love", "On dit love en anglais !", ""),
    ("🔢", "Combien de tournois forment le Grand Chelem ?", ["Quatre", "Deux", "Six", "Dix"], 0, "Quatre", "Quatre tournois !", ""),
    ("🧒", "Comment appelle-t-on les jeunes qui ramassent les balles pendant les matchs ?", ["Les ramasseurs de balles", "Les arbitres", "Les coachs", "Les supporters"], 0, "Ramasseurs", "Les ramasseurs de balles !", ""),
    ("🟰", "Comment appelle-t-on l'égalité à quarante partout ?", ["Égalité", "Match nul", "Ex aequo", "Pat"], 0, "Égalité", "On dit égalité !", ""),
    ("👥", "Comment s'appelle un match à deux contre deux ?", ["Un double", "Un simple", "Un duel", "Un tournoi"], 0, "Double", "C'est un double !", ""),
])

vf("jungle_vf", "VRAI OU FAUX", "🌴", ["🌴", "🐒", "🦜", "🐆", "🐍"], "VRAI OU FAUX :\nLA JUNGLE !",
   "Vrai ou faux, spécial jungle. Attention aux lianes !", [
    ("🌧️", "Il pleut presque tous les jours dans une forêt tropicale.", True, "C'est pour ça qu'on l'appelle aussi forêt humide !", ""),
    ("🐟", "Le piranha est un poisson à dents très tranchantes.", True, "Mais il attaque rarement l'homme !", ""),
    ("🐆", "Le jaguar déteste l'eau et ne sait pas nager.", False, "C'est un excellent nageur qui chasse même dans les rivières !", ""),
    ("🐍", "L'anaconda est l'un des serpents les plus lourds du monde.", True, "Il peut peser plus de deux cents kilos !", ""),
    ("🐸", "Certaines petites grenouilles colorées de la jungle sont très venimeuses.", True, "Leurs couleurs vives signifient : ne me mange pas !", ""),
    ("🐦", "Le toucan utilise son grand bec pour se rafraîchir.", True, "Son bec évacue la chaleur comme un radiateur !", ""),
    ("🌳", "La jungle couvre la plus grande partie de l'Europe.", False, "Les jungles se trouvent près de l'équateur !", ""),
    ("🐒", "Les singes hurleurs s'entendent à plusieurs kilomètres.", True, "Ce sont parmi les animaux les plus bruyants !", ""),
    ("💊", "De nombreux médicaments viennent de plantes de la forêt tropicale.", True, "La jungle est une vraie pharmacie naturelle !", ""),
    ("🐜", "Il y a très peu d'insectes dans la jungle.", False, "Il y en a des millions d'espèces !", ""),
])

emo("onomatopees_emojis", "ONOMATOPÉES", "💥", ["💥", "🔔", "🤧", "🐱", "🚗"], "10 BRUITS\nEN EMOJIS !",
    "Dix bruits et onomatopées cachés dans les émojis. Tends l'oreille !", "QUEL\nBRUIT ?", [
    ("🤧👃", "Atchoum", "ATCHOUM !", "Atchoum ! À tes souhaits !"),
    ("🐱🥛", "Miaou", "MIAOU !", "Miaou, fait le chat !"),
    ("🐓🌅", "Cocorico", "COCORICO !", "Cocorico, fait le coq !"),
    ("⏰⏱️", "Tic-tac", "TIC-TAC", "Tic-tac, fait l'horloge !"),
    ("🚪🔔", "Ding-dong", "DING-DONG", "Ding-dong, fait la sonnette !"),
    ("💧🍼", "Glouglou", "GLOUGLOU", "Glouglou, quand on boit !"),
    ("🏎️💨", "Vroum", "VROUM !", "Vroum vroum, fait la voiture !"),
    ("🌊🏊", "Plouf", "PLOUF !", "Plouf, dans la piscine !"),
    ("😴💤", "Ronflement", "RON PSHHH", "Ron pshhh, quelqu'un ronfle !"),
    ("🐶🦴", "Ouaf", "OUAF !", "Ouaf, ouaf ! C'est le chien qui aboie !"),
])

qcm("turquie_qcm", "TURQUIE", "🇹🇷", ["🇹🇷", "🕌", "🎈", "☕", "🧿"], "10 QUESTIONS\nSUR LA TURQUIE !",
    "Dix questions sur la Turquie. C'est parti !", [
    ("🎈", "Quelle région turque est célèbre pour ses vols en montgolfière au-dessus de cheminées de fée ?", ["La Cappadoce", "La Toscane", "La Provence", "La Bavière"], 0, "Cappadoce", "C'est la Cappadoce !", ""),
    ("🍬", "Quelle confiserie moelleuse saupoudrée de sucre glace vient de Turquie ?", ["Le loukoum", "Le nougat", "Le chamallow", "La praline"], 0, "Loukoum", "C'est le loukoum !", ""),
    ("🌍", "Sur combien de continents s'étend la ville d'Istanbul ?", ["Deux, l'Europe et l'Asie", "Un seul", "Trois", "Aucun, c'est une île"], 0, "Deux", "Deux : l'Europe et l'Asie !", ""),
    ("🧿", "Comment s'appelle le porte-bonheur bleu en forme d'œil, très courant en Turquie ?", ["L'œil de Nazar", "Le trèfle", "Le fer à cheval", "La patte de lapin"], 0, "Œil de Nazar", "C'est l'œil de Nazar !", ""),
    ("🛍️", "Comment s'appelle l'immense marché couvert d'Istanbul ?", ["Le Grand Bazar", "Le Grand Souk", "Le Grand Magasin", "Les Halles"], 0, "Grand Bazar", "C'est le Grand Bazar !", ""),
    ("☕", "Comment prépare-t-on le café turc ?", ["Bouilli avec le marc dans une petite casserole", "Avec une capsule", "Glacé avec de la crème", "Avec du lait de coco"], 0, "Avec le marc", "On le fait bouillir avec le marc !", ""),
    ("🕌", "Comment s'appelle la célèbre mosquée d'Istanbul surnommée la mosquée bleue ?", ["La mosquée Sultan Ahmed", "La mosquée de Cordoue", "La mosquée de Paris", "Le Taj Mahal"], 0, "Sultan Ahmed", "La mosquée Sultan Ahmed !", ""),
    ("🛁", "Comment s'appelle le bain de vapeur traditionnel turc ?", ["Le hammam", "Le sauna", "Le jacuzzi", "Le spa"], 0, "Hammam", "C'est le hammam !", ""),
    ("🥐", "Quelle pâtisserie feuilletée au miel et aux pistaches est populaire en Turquie ?", ["Le baklava", "Le croissant", "Le strudel", "Le mille-feuille"], 0, "Baklava", "C'est le baklava !", ""),
    ("🌙", "Que voit-on en blanc sur le drapeau rouge de la Turquie ?", ["Un croissant de lune et une étoile", "Un soleil", "Un aigle", "Une croix"], 0, "Croissant et étoile", "Un croissant de lune et une étoile !", ""),
])
