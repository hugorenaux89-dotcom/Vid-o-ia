import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("lacs_monde_qcm", "LACS", "🏞️", ["🏞️", "💧", "🚣", "🐟", "🗺️"], "QUEL\nLAC ?",
    "Dix questions sur les lacs du monde. Mets ton gilet, on rame !", [
    ("🦕", "Dans quel lac écossais vivrait un monstre célèbre ?", ["Le Loch Ness", "Le Loch Lomond", "Le lac Léman", "Le lac Baïkal"], 0, "Loch Ness", "Le Loch Ness, avec Nessie !", ""),
    ("📏", "Quel est le lac le plus profond du monde ?", ["Le lac Baïkal", "Le lac Titicaca", "Le lac Supérieur", "Le lac de Garde"], 0, "Baïkal", "C'est le lac Baïkal, en Russie !", ""),
    ("🏔️", "Quel grand lac se trouve entre le Pérou et la Bolivie ?", ["Le lac Titicaca", "Le lac Victoria", "Le lac Tchad", "Le lac Malawi"], 0, "Titicaca", "C'est le lac Titicaca !", ""),
    ("🇨🇭", "Au bord de quel lac se trouve la ville de Genève ?", ["Le lac Léman", "Le lac de Constance", "Le lac de Côme", "Le lac d'Annecy"], 0, "Léman", "C'est le lac Léman !", ""),
    ("🌊", "Quel immense lac salé est parfois appelé une mer ?", ["La mer Caspienne", "La mer du Nord", "La mer Rouge", "La mer Baltique"], 0, "Caspienne", "C'est la mer Caspienne !", ""),
    ("🇺🇸", "Comment s'appelle le plus grand des Grands Lacs d'Amérique ?", ["Le lac Supérieur", "Le lac Michigan", "Le lac Érié", "Le lac Huron"], 0, "Supérieur", "C'est le lac Supérieur !", ""),
    ("🩷", "Dans quel pays se trouve le lac Rose ?", ["Le Sénégal", "Le Maroc", "Le Kenya", "L'Égypte"], 0, "Sénégal", "Au Sénégal, près de Dakar !", ""),
    ("📐", "Quel est le lac le plus long du monde ?", ["Le lac Tanganyika", "Le lac Baïkal", "Le lac Léman", "Le lac Titicaca"], 0, "Tanganyika", "C'est le lac Tanganyika, en Afrique !", ""),
    ("🇫🇷", "Quel est le plus grand lac naturel entièrement en France ?", ["Le lac du Bourget", "Le lac d'Annecy", "Le lac Léman", "Le lac de Serre-Ponçon"], 0, "Bourget", "C'est le lac du Bourget !", ""),
    ("🏜️", "Quel lac d'Afrique a beaucoup rétréci en cinquante ans ?", ["Le lac Tchad", "Le lac Victoria", "Le lac Malawi", "Le lac Kivu"], 0, "Tchad", "C'est le lac Tchad !", ""),
])

vf("ecureuils_vf", "VRAI OU FAUX", "🐿️", ["🐿️", "🌰", "🌳", "🍂", "❄️"], "VRAI OU FAUX :\nLES ÉCUREUILS !",
   "Vrai ou faux, spécial écureuils. Grimpe vite dans l'arbre !", [
    ("👀", "Un écureuil voit presque derrière lui sans tourner la tête.", True, "Ses yeux sont placés sur les côtés !", ""),
    ("🦷", "Les dents de l'écureuil poussent toute sa vie.", True, "Il les use en rongeant !", ""),
    ("🪂", "Il existe des écureuils qui planent d'arbre en arbre.", True, "Ce sont les écureuils volants !", ""),
    ("⬇️", "L'écureuil peut descendre d'un arbre la tête la première.", True, "Il tourne ses pattes arrière !", ""),
    ("🐿️", "En France, l'écureuil le plus courant est gris.", False, "C'est l'écureuil roux !", ""),
    ("🦚", "L'écureuil se sert de sa queue pour garder l'équilibre.", True, "Elle l'aide aussi à se protéger du froid !", ""),
    ("😴", "L'écureuil roux hiberne tout l'hiver sans jamais se réveiller.", False, "Il se réveille souvent pour manger ses réserves !", ""),
    ("🏠", "Le nid de l'écureuil s'appelle une hutte.", False, "Il s'appelle un nid, ou une boule de branches !", ""),
    ("🏃", "Un écureuil peut faire des bonds de plusieurs mètres.", True, "Jusqu'à cinq ou six mètres !", ""),
    ("🍄", "Certains écureuils font sécher des champignons sur les branches.", True, "Ils les gardent pour l'hiver !", ""),
])

emo("carnaval_emojis", "CARNAVAL", "🎭", ["🎭", "🎊", "🥁", "🪅", "🎉"], "10 TRUCS\nDU CARNAVAL !",
    "Dix choses du carnaval cachées dans les émojis. Tout le monde déguisé !", "QUOI ?", [
    ("🎊🟡🔴", "Confettis", "LES\nCONFETTIS", "Ce sont les confettis !"),
    ("🎉〰️🌈", "Serpentins", "LES\nSERPENTINS", "Ce sont les serpentins !"),
    ("🚚🎨🎉", "Char", "LE CHAR\nDU CARNAVAL", "C'est le char du carnaval !"),
    ("🦸👗🎭", "Déguisement", "LE\nDÉGUISEMENT", "C'est le déguisement !"),
    ("🚶🚶🎶", "Défilé", "LE DÉFILÉ", "C'est le défilé !"),
    ("🥁🎺🎶", "Fanfare", "LA\nFANFARE", "C'est la fanfare !"),
    ("🪶🦚💃", "Plumes", "LES PLUMES\nDE CARNAVAL", "Ce sont les plumes de carnaval !"),
    ("🎨😃🖌️", "Maquillage", "LE\nMAQUILLAGE", "C'est le maquillage !"),
    ("🍩🧂🎉", "Beignets", "LES BEIGNETS\nDE CARNAVAL", "Ce sont les beignets de carnaval !"),
    ("👑🎭🔥", "Roi Carnaval", "LE ROI\nCARNAVAL", "C'est le roi Carnaval !"),
])

qcm("objets_anciens_qcm", "AUTREFOIS", "🕰️", ["🕰️", "📻", "☎️", "✒️", "🕯️"], "À QUOI\nÇA SERVAIT ?",
    "Dix objets d'autrefois, à toi de savoir à quoi ils servaient. Remonte le temps !", [
    ("☕", "À quoi servait un moulin à café ?", ["À moudre les grains de café", "À faire du pain", "À laver le linge", "À couper le bois"], 0, "Moudre le café", "À moudre les grains de café !", ""),
    ("🕯️", "Avec quoi s'éclairait-on avant l'électricité ?", ["Une lampe à pétrole", "Une lampe solaire", "Un écran", "Une ampoule"], 0, "Lampe à pétrole", "Avec une lampe à pétrole, ou des bougies !", ""),
    ("🎶", "Quel appareil jouait de la musique avec un grand pavillon ?", ["Le gramophone", "Le baladeur", "Le micro", "Le synthé"], 0, "Gramophone", "C'est le gramophone !", ""),
    ("⌨️", "Avec quoi tapait-on les lettres avant l'ordinateur ?", ["La machine à écrire", "La tablette", "La photocopieuse", "Le fax"], 0, "Machine à écrire", "Avec la machine à écrire !", ""),
    ("☎️", "Comment composait-on un numéro sur les vieux téléphones ?", ["En tournant un cadran", "En parlant", "Avec un écran tactile", "Avec une carte"], 0, "Un cadran", "En tournant le cadran !", ""),
    ("🧈", "À quoi servait une baratte ?", ["À fabriquer du beurre", "À faire du feu", "À coudre", "À peser"], 0, "Faire du beurre", "À fabriquer du beurre !", ""),
    ("✒️", "Dans quoi trempait-on sa plume pour écrire ?", ["Un encrier", "Un verre d'eau", "Un bol de lait", "Une boîte"], 0, "Encrier", "Dans un encrier !", ""),
    ("🧺", "Où les gens allaient-ils laver leur linge au village ?", ["Au lavoir", "Au moulin", "À la forge", "Au marché"], 0, "Lavoir", "Au lavoir !", ""),
    ("🛏️", "À quoi servait une bassinoire ?", ["À réchauffer le lit", "À faire la soupe", "À arroser", "À ranger les habits"], 0, "Réchauffer le lit", "À réchauffer le lit avec des braises !", ""),
    ("📷", "Que fallait-il faire avant de voir ses photos argentiques ?", ["Développer la pellicule", "Les imprimer en ligne", "Les envoyer par SMS", "Rien du tout"], 0, "Développer la pellicule", "Il fallait développer la pellicule !", ""),
])
