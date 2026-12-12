import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("suisse_qcm", "SUISSE", "🇨🇭", ["🇨🇭", "🏔️", "🧀", "⌚", "🍫"], "10 QUESTIONS\nSUR LA SUISSE !",
    "Dix questions sur la Suisse. Grüezi, c'est parti !", [
    ("🔪", "Quel objet pratique à lames multiples porte le nom de la Suisse ?", ["Le couteau suisse", "La cuillère suisse", "Le marteau suisse", "La pince suisse"], 0, "Couteau suisse", "Le couteau suisse !", ""),
    ("⌚", "Quels objets de précision font la célébrité de l'horlogerie suisse ?", ["Les montres", "Les vélos", "Les jouets", "Les chaussures"], 0, "Montres", "Les montres !", ""),
    ("👧", "Quelle petite fille des montagnes suisses est l'héroïne d'un célèbre roman ?", ["Heidi", "Alice", "Matilda", "Fifi Brindacier"], 0, "Heidi", "C'est Heidi !", ""),
    ("➕", "À quoi ressemble le drapeau suisse ?", ["Une croix blanche sur fond rouge", "Trois bandes verticales", "Une étoile jaune", "Un cercle rouge"], 0, "Croix blanche", "Une croix blanche sur fond rouge !", ""),
    ("🏥", "Quelle grande organisation humanitaire a été fondée à Genève ?", ["La Croix-Rouge", "L'UNICEF", "Les Restos du cœur", "Greenpeace"], 0, "Croix-Rouge", "La Croix-Rouge !", ""),
    ("📯", "Comment s'appelle le très long instrument en bois joué dans les montagnes suisses ?", ["Le cor des Alpes", "Le didgeridoo", "La cornemuse", "Le tuba"], 0, "Cor des Alpes", "Le cor des Alpes !", ""),
    ("🥔", "Quel plat suisse est une galette de pommes de terre râpées dorée à la poêle ?", ["Le rösti", "La fondue", "Le gratin", "La purée"], 0, "Rösti", "C'est le rösti !", ""),
    ("🔬", "Comment s'appelle le grand laboratoire de physique près de Genève ?", ["Le CERN", "La NASA", "L'ONU", "L'UNESCO"], 0, "CERN", "C'est le CERN !", ""),
    ("🌍", "Quelle ville suisse au bord d'un lac accueille de nombreuses organisations internationales ?", ["Genève", "Lyon", "Milan", "Munich"], 0, "Genève", "C'est Genève !", ""),
    ("🌐", "La Suisse a-t-elle une mer ?", ["Non, aucune", "Oui, la mer du Nord", "Oui, la Méditerranée", "Oui, la mer Noire"], 0, "Non", "Non, aucune mer !", ""),
])

vf("electricite_vf", "VRAI OU FAUX", "⚡", ["⚡", "🔌", "💡", "🔋", "🌩️"], "VRAI OU FAUX :\nL'ÉLECTRICITÉ !",
   "Vrai ou faux, spécial électricité. Attention, ça décoiffe !", [
    ("🔌", "Il ne faut jamais mettre les doigts dans une prise électrique.", True, "C'est très dangereux, il y a du courant !", ""),
    ("💧", "L'eau et l'électricité font bon ménage.", False, "L'eau conduit le courant : c'est très dangereux !", ""),
    ("🐟", "Certains poissons peuvent produire de l'électricité.", True, "L'anguille électrique peut envoyer de fortes décharges !", ""),
    ("🎈", "Frotter un ballon sur ses cheveux crée de l'électricité statique.", True, "C'est pour ça que les cheveux se dressent !", ""),
    ("🐦", "Un oiseau posé sur un seul fil électrique ne s'électrocute pas.", True, "Le courant ne passe pas à travers lui !", ""),
    ("🔋", "Une pile contient de l'électricité en réserve.", True, "Elle la produit grâce à une réaction chimique !", ""),
    ("🪵", "Le bois conduit très bien l'électricité.", False, "Le bois sec est un isolant, comme le plastique !", ""),
    ("🧲", "Les aimants et l'électricité n'ont aucun lien.", False, "L'électricité peut créer un aimant, c'est l'électroaimant !", ""),
    ("🌩️", "Pendant un orage, il vaut mieux s'abriter sous un arbre isolé.", False, "C'est dangereux : la foudre tombe souvent sur les arbres !", ""),
    ("🧠", "Notre cerveau fonctionne avec de petits signaux électriques.", True, "Nos neurones communiquent grâce à l'électricité !", ""),
])

emo("appareils_maison_emojis", "MAISON", "🏠", ["🏠", "🔌", "🧺", "🍽️", "🧹"], "10 APPAREILS\nEN EMOJIS !",
    "Dix appareils de la maison cachés dans les émojis. Branche ton cerveau !", "QUEL\nAPPAREIL ?", [
    ("👕🫧🌀", "Lave-linge", "LE\nLAVE-LINGE", "C'est le lave-linge !"),
    ("🍽️🫧🚿", "Lave-vaisselle", "LE LAVE-\nVAISSELLE", "C'est le lave-vaisselle !"),
    ("👔🔥📐", "Fer à repasser", "LE FER À\nREPASSER", "C'est le fer à repasser !"),
    ("💇💨🔥", "Sèche-cheveux", "LE SÈCHE-\nCHEVEUX", "C'est le sèche-cheveux !"),
    ("🍓🍌🌪️", "Mixeur", "LE MIXEUR", "C'est le mixeur !"),
    ("💧🔥☕", "Bouilloire", "LA\nBOUILLOIRE", "C'est la bouilloire !"),
    ("🥖🔥🍗", "Four", "LE FOUR", "C'est le four !"),
    ("🔥🏠❄️", "Radiateur", "LE\nRADIATEUR", "C'est le radiateur !"),
    ("☕⚙️", "Cafetière", "LA\nCAFETIÈRE", "C'est la cafetière !"),
    ("🍳🔥🔵", "Plaque de cuisson", "LA PLAQUE\nDE CUISSON", "C'est la plaque de cuisson !"),
])

qcm("patisseries_qcm", "PÂTISSERIES", "🧁", ["🧁", "🍰", "🥐", "🍮", "🎂"], "10 QUESTIONS\nSUR LES PÂTISSERIES !",
    "Dix questions sur les pâtisseries. Miam, c'est parti !", [
    ("⚡", "Quelle pâtisserie allongée fourrée de crème porte un nom lié à l'orage ?", ["L'éclair", "Le tonnerre", "La tornade", "La tempête"], 0, "Éclair", "C'est l'éclair !", ""),
    ("🚴", "Quelle pâtisserie en forme de roue a été créée en hommage à une course cycliste ?", ["Le paris-brest", "Le saint-honoré", "Le baba", "Le flan"], 0, "Paris-brest", "C'est le paris-brest !", ""),
    ("⛪", "Quelle pâtisserie à deux choux superposés rappelle une sœur en habit ?", ["La religieuse", "La duchesse", "La princesse", "La marquise"], 0, "Religieuse", "C'est la religieuse !", ""),
    ("🍎", "Quelle tarte aux pommes se cuit à l'envers, avec le caramel en dessous ?", ["La tarte Tatin", "La tarte au citron", "La tarte bourdaloue", "La tarte normande"], 0, "Tatin", "La tarte Tatin !", ""),
    ("🍫", "Comment s'appellent les petits choux garnis de glace et nappés de chocolat chaud ?", ["Les profiteroles", "Les chouquettes", "Les meringues", "Les macarons"], 0, "Profiteroles", "Les profiteroles !", ""),
    ("🥚", "Quelle pâtisserie légère est faite de blancs d'œufs battus avec du sucre ?", ["La meringue", "La brioche", "Le cake", "Le crumble"], 0, "Meringue", "La meringue !", ""),
    ("🍬", "Quels petits choux sont recouverts de grains de sucre ?", ["Les chouquettes", "Les éclairs", "Les cannelés", "Les financiers"], 0, "Chouquettes", "Les chouquettes !", ""),
    ("🍰", "Quel gâteau aux couches de biscuit, café et chocolat porte le nom d'un lieu de spectacle ?", ["L'opéra", "Le théâtre", "Le cinéma", "Le cirque"], 0, "Opéra", "C'est l'opéra !", ""),
    ("🍮", "Quel dessert à la crème a une fine croûte de sucre caramélisé à casser ?", ["La crème catalane", "La mousse au chocolat", "Le riz au lait", "L'île flottante"], 0, "Crème catalane", "La crème catalane, cousine de la crème brûlée !", ""),
    ("🍋", "Quelle tarte est garnie de crème au citron et de meringue ?", ["La tarte au citron meringuée", "La tarte aux fraises", "La tarte aux poires", "La tarte au sucre"], 0, "Citron meringuée", "La tarte au citron meringuée !", ""),
])
