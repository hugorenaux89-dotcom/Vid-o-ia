import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("monnaies_qcm", "MONNAIES", "💱", ["💱", "💴", "💵", "🪙", "🌍"], "QUELLE\nMONNAIE ?",
    "Dix pays, trouve leur monnaie. Sors ton porte-monnaie !", [
    ("🇯🇵", "Quelle est la monnaie du Japon ?", ["Le yen", "Le won", "Le yuan", "Le baht"], 0, "Yen", "C'est le yen !", ""),
    ("🇬🇧", "Quelle est la monnaie du Royaume-Uni ?", ["La livre sterling", "L'euro", "Le dollar", "La couronne"], 0, "Livre sterling", "C'est la livre sterling !", ""),
    ("🇨🇭", "Quelle est la monnaie de la Suisse ?", ["Le franc suisse", "L'euro", "Le mark", "La lire"], 0, "Franc suisse", "C'est le franc suisse !", ""),
    ("🇮🇳", "Quelle est la monnaie de l'Inde ?", ["La roupie", "Le yen", "Le rial", "Le dinar"], 0, "Roupie", "C'est la roupie !", ""),
    ("🇲🇽", "Quelle est la monnaie du Mexique ?", ["Le peso", "Le dollar", "Le real", "Le sol"], 0, "Peso", "C'est le peso !", ""),
    ("🇧🇷", "Quelle est la monnaie du Brésil ?", ["Le réal", "Le peso", "L'escudo", "Le cruzeiro"], 0, "Réal", "C'est le réal !", ""),
    ("🇰🇷", "Quelle est la monnaie de la Corée du Sud ?", ["Le won", "Le yen", "Le yuan", "Le ringgit"], 0, "Won", "C'est le ouone !", ""),
    ("🇨🇳", "Quelle est la monnaie de la Chine ?", ["Le yuan", "Le yen", "Le won", "Le dong"], 0, "Yuan", "C'est le yuane !", ""),
    ("🇿🇦", "Quelle est la monnaie de l'Afrique du Sud ?", ["Le rand", "Le dollar", "Le shilling", "Le naira"], 0, "Rand", "C'est le rand !", ""),
    ("🇸🇪", "Quelle est la monnaie de la Suède ?", ["La couronne", "L'euro", "Le florin", "Le mark"], 0, "Couronne", "C'est la couronne suédoise !", ""),
])

vf("superstitions_vf", "VRAI OU FAUX", "🍀", ["🍀", "🐈‍⬛", "🪞", "🔮", "🧂"], "VRAI OU FAUX :\nSUPERSTITIONS !",
   "Vrai ou faux, spécial superstitions du monde. Croise les doigts !", [
    ("🍀", "Le trèfle à quatre feuilles est censé porter bonheur.", True, "On dit qu'il en existe un pour dix mille !", ""),
    ("🐈‍⬛", "Au Royaume-Uni, un chat noir porte souvent bonheur.", True, "Là-bas, il est plutôt un signe de chance !", ""),
    ("🪞", "Selon la superstition, casser un miroir donne sept ans de malheur.", True, "C'est une croyance très ancienne !", ""),
    ("🔢", "En Italie, c'est souvent le 17 qui porte malheur, pas le 13.", True, "En chiffres romains, 17 rappelle « j'ai vécu » !", ""),
    ("🇯🇵", "Au Japon, le chiffre 4 est évité car il se prononce comme « mort ».", True, "Certains immeubles n'ont pas de quatrième étage !", ""),
    ("🪜", "Passer sous une échelle est censé porter bonheur.", False, "Ça porte malheur, selon la superstition !", ""),
    ("🐴", "Un fer à cheval accroché à la porte est un porte-bonheur.", True, "C'est une tradition très répandue !", ""),
    ("🧂", "Renverser du sel est censé porter malheur.", True, "On en jette une pincée par-dessus l'épaule !", ""),
    ("☂️", "Ouvrir un parapluie dans une maison porte bonheur.", False, "Selon la superstition, ça porte malheur !", ""),
    ("🌠", "On fait un vœu quand on voit une étoile filante.", True, "C'est une tradition partout dans le monde !", ""),
])

emo("chantier_emojis", "CHANTIER", "🏗️", ["🏗️", "🚧", "👷", "🧱", "🔨"], "10 TRUCS DU\nCHANTIER !",
    "Dix machines et outils du chantier cachés dans les émojis. Casque obligatoire !", "QUOI ?", [
    ("🏗️⬆️📦", "Grue", "LA GRUE", "C'est la grue de chantier !"),
    ("🌀🪨💧", "Bétonnière", "LA\nBÉTONNIÈRE", "C'est la bétonnière !"),
    ("👷⛑️🟡", "Casque", "LE CASQUE\nDE CHANTIER", "C'est le casque de chantier !"),
    ("🔨💥🪨", "Marteau-piqueur", "LE MARTEAU-\nPIQUEUR", "C'est le marteau-piqueur !"),
    ("🚜🕳️⛏️", "Pelleteuse", "LA\nPELLETEUSE", "C'est la pelleteuse !"),
    ("🪜🧱🏢", "Échafaudage", "L'ÉCHAFAUDAGE", "C'est l'échafaudage !"),
    ("🧱🔺🥄", "Truelle", "LA\nTRUELLE", "C'est la truelle du maçon !"),
    ("🫧📏➖", "Niveau à bulle", "LE NIVEAU\nÀ BULLE", "C'est le niveau à bulle !"),
    ("🚚🪨⬇️", "Camion benne", "LE CAMION\nBENNE", "C'est le camion benne !"),
    ("🚧🔶⚠️", "Barrière", "LA BARRIÈRE\nDE CHANTIER", "C'est la barrière de chantier !"),
])

qcm("alphabet_qcm", "ALPHABET", "🔤", ["🔤", "🅰️", "✍️", "📖", "🔠"], "QUE SAIS-TU\nDE L'ALPHABET ?",
    "Dix questions sur les lettres de l'alphabet. À vos ABC !", [
    ("🐍", "Quelle lettre a la forme d'un serpent ?", ["S", "Z", "C", "L"], 0, "S", "C'est le s !", ""),
    ("🍵", "Quelle lettre se prononce comme une boisson chaude ?", ["T", "K", "B", "P"], 0, "T", "Le t, comme le thé !", ""),
    ("🏁", "Quelle est la dernière lettre de l'alphabet ?", ["Z", "Y", "X", "W"], 0, "Z", "C'est le z !", ""),
    ("📊", "Quelle lettre est la plus utilisée en français ?", ["E", "A", "S", "I"], 0, "E", "C'est le e !", ""),
    ("🇬🇷", "D'où vient le mot « alphabet » ?", ["Du grec", "Du latin", "De l'arabe", "Du chinois"], 0, "Grec", "Du grec, alpha et bêta !", ""),
    ("🔍", "Quelle lettre est la moins utilisée en français ?", ["W", "Z", "K", "X"], 0, "W", "C'est le double vé !", ""),
    ("⌨️", "Par quelles lettres commence un clavier français ?", ["AZERTY", "QWERTY", "ABCDEF", "QWERTZ"], 0, "AZERTY", "C'est azerty !", ""),
    ("🇬🇷", "Quelle est la dernière lettre de l'alphabet grec ?", ["Oméga", "Alpha", "Delta", "Zêta"], 0, "Oméga", "C'est l'oméga !", ""),
    ("✍️", "Comment appelle-t-on une lettre écrite en grand ?", ["Une majuscule", "Une minuscule", "Une italique", "Une capitale romaine"], 0, "Majuscule", "C'est une majuscule !", ""),
    ("📝", "Comment s'appelle une phrase qui utilise toutes les lettres de l'alphabet ?", ["Un pangramme", "Un palindrome", "Un anagramme", "Un acrostiche"], 0, "Pangramme", "C'est un pangramme !", ""),
])
