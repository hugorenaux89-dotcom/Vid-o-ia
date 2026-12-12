import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("roches_qcm", "ROCHES", "🪨", ["🪨", "⛰️", "🌋", "💎", "⛏️"], "10 QUESTIONS\nSUR LES ROCHES !",
    "Dix questions sur les roches et les cailloux. Solide comme un roc !", [
    ("🏠", "Quelle roche grise et plate recouvre souvent les toits en Bretagne ?", ["L'ardoise", "Le marbre", "Le sable", "La craie"], 0, "Ardoise", "L'ardoise !", ""),
    ("🗿", "Dans quelle roche blanche et lisse sculptait-on les statues antiques ?", ["Le marbre", "Le charbon", "L'argile", "Le sel"], 0, "Marbre", "Le marbre !", ""),
    ("🛁", "Quelle roche volcanique est si légère qu'elle flotte sur l'eau ?", ["La pierre ponce", "Le granit", "Le marbre", "L'ardoise"], 0, "Pierre ponce", "La pierre ponce !", ""),
    ("⬇️", "Comment s'appelle la colonne de calcaire qui pend du plafond d'une grotte ?", ["La stalactite", "La stalagmite", "La colonne", "Le pilier"], 0, "Stalactite", "La stalactite, elle tombe du plafond !", ""),
    ("⬆️", "Et celle qui monte depuis le sol de la grotte ?", ["La stalagmite", "La stalactite", "La racine", "La cheminée"], 0, "Stalagmite", "La stalagmite, elle monte !", ""),
    ("🖤", "Quelle roche volcanique noire et brillante ressemble à du verre ?", ["L'obsidienne", "La craie", "Le calcaire", "Le grès"], 0, "Obsidienne", "L'obsidienne !", ""),
    ("🏖️", "En quoi se transforment les roches usées par la mer pendant très longtemps ?", ["En sable", "En sel", "En lave", "En boue"], 0, "En sable", "En sable !", ""),
    ("🏺", "Quelle terre molle utilise-t-on pour faire des pots en céramique ?", ["L'argile", "Le marbre", "Le basalte", "Le quartz"], 0, "Argile", "L'argile !", ""),
    ("🌋", "Comment s'appelle la roche fondue qui sort d'un volcan ?", ["La lave", "Le sable", "La craie", "L'ardoise"], 0, "Lave", "La lave !", ""),
    ("🏜️", "Quelle roche est faite de grains de sable collés ensemble ?", ["Le grès", "Le marbre", "L'obsidienne", "L'ardoise"], 0, "Grès", "Le grès !", ""),
])

vf("glaciers_vf", "VRAI OU FAUX", "🏔️", ["🏔️", "🧊", "❄️", "🌡️", "🌍"], "VRAI OU FAUX :\nLES GLACIERS !",
   "Vrai ou faux, spécial glaciers. Couvre-toi bien !", [
    ("❄️", "Un glacier est formé de neige tassée pendant des années.", True, "La neige se transforme peu à peu en glace !", ""),
    ("🐌", "Les glaciers bougent, comme des rivières de glace très lentes.", True, "Ils glissent lentement vers le bas !", ""),
    ("🇫🇷", "La Mer de Glace est un célèbre glacier des Alpes françaises.", True, "Près de Chamonix, au pied du mont Blanc !", ""),
    ("💧", "La plupart de l'eau douce de la Terre est gelée dans les glaces.", True, "Surtout en Antarctique et au Groenland !", ""),
    ("🌡️", "De nombreux glaciers fondent et reculent aujourd'hui.", True, "À cause du réchauffement du climat !", ""),
    ("🔵", "La glace des glaciers peut paraître bleue.", True, "La glace très tassée absorbe le rouge et renvoie le bleu !", ""),
    ("🏜️", "Il n'existe aucun glacier en Afrique.", False, "Il y en a sur le Kilimandjaro, même s'ils rétrécissent !", ""),
    ("🧱", "Les glaciers peuvent creuser des vallées entières.", True, "Ils creusent des vallées en forme de U !", ""),
    ("🧊", "On trouve parfois de l'air très ancien piégé dans la glace.", True, "Des bulles d'air vieilles de milliers d'années !", ""),
    ("☀️", "Les glaciers n'existent qu'aux pôles.", False, "On en trouve aussi dans les hautes montagnes !", ""),
])

emo("bureau_emojis", "AU BUREAU", "🗂️", ["🗂️", "📎", "🖨️", "💼", "✏️"], "10 OBJETS\nDE BUREAU !",
    "Dix objets de bureau cachés dans les émojis. Au travail !", "QUEL\nOBJET ?", [
    ("📄📄🔩", "Agrafeuse", "L'AGRAFEUSE", "C'est l'agrafeuse !"),
    ("📎", "Trombone", "LE\nTROMBONE", "C'est le trombone !"),
    ("📄🕳️🕳️", "Perforatrice", "LA PERFORA-\nTRICE", "C'est la perforatrice !"),
    ("🟨📝", "Post-it", "LE\nPOST-IT", "C'est le post-it !"),
    ("🗂️📄", "Classeur", "LE\nCLASSEUR", "C'est le classeur !"),
    ("📄🖨️", "Imprimante", "L'IMPRI-\nMANTE", "C'est l'imprimante !"),
    ("🎞️✂️📦", "Ruban adhésif", "LE RUBAN\nADHÉSIF", "C'est le ruban adhésif !"),
    ("🖋️🔴📄", "Tampon", "LE\nTAMPON", "C'est le tampon !"),
    ("🪑🔄", "Chaise de bureau", "LA CHAISE\nPIVOTANTE", "C'est la chaise pivotante !"),
    ("🖱️💻", "Souris", "LA\nSOURIS", "C'est la souris de l'ordinateur !"),
])

qcm("pates_qcm", "PÂTES", "🍝", ["🍝", "🇮🇹", "🧀", "🍅", "🥄"], "10 QUESTIONS\nSUR LES PÂTES !",
    "Dix questions sur les pâtes. Al dente, s'il vous plaît !", [
    ("🦋", "Quelles pâtes ont la forme de petits papillons ?", ["Les farfalle", "Les penne", "Les spaghetti", "Les coquillettes"], 0, "Farfalle", "Les farfalle !", ""),
    ("🖊️", "Quelles pâtes ressemblent à de petits tubes coupés en biais ?", ["Les penne", "Les farfalle", "Les lasagnes", "Les raviolis"], 0, "Penne", "Ce sont les pènné, de petits tubes !", ""),
    ("🦷", "Que veut dire « al dente » pour des pâtes ?", ["Encore un peu fermes", "Très molles", "Brûlées", "Crues"], 0, "Un peu fermes", "Encore un peu fermes sous la dent !", ""),
    ("🥔", "Avec quel légume fait-on souvent les gnocchis ?", ["La pomme de terre", "La carotte", "Le poireau", "Le chou"], 0, "Pomme de terre", "La pomme de terre !", ""),
    ("🧱", "Quelles grandes feuilles de pâtes empile-t-on au four ?", ["Les lasagnes", "Les penne", "Les spaghetti", "Les farfalle"], 0, "Lasagnes", "Les lasagnes !", ""),
    ("🥟", "Quelles pâtes carrées sont farcies ?", ["Les raviolis", "Les penne", "Les spaghetti", "Les tagliatelles"], 0, "Raviolis", "Les raviolis !", ""),
    ("🌯", "Quels gros tubes de pâtes farcit-on avant de les gratiner ?", ["Les cannellonis", "Les farfalle", "Les coquillettes", "Les vermicelles"], 0, "Cannellonis", "Les cannellonis !", ""),
    ("🐚", "Quelles petites pâtes courbées les enfants mangent souvent avec du jambon ?", ["Les coquillettes", "Les lasagnes", "Les cannellonis", "Les gnocchis"], 0, "Coquillettes", "Les coquillettes !", ""),
    ("⏲️", "Combien de temps cuisent environ des spaghetti ?", ["Dix minutes", "Une minute", "Une heure", "Trois heures"], 0, "10 minutes", "Environ dix minutes !", ""),
    ("🎀", "Quelles longues pâtes plates ressemblent à des rubans ?", ["Les tagliatelles", "Les penne", "Les raviolis", "Les gnocchis"], 0, "Tagliatelles", "Les tagliatelles !", ""),
])
