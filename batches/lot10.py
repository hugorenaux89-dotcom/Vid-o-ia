import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("drapeaux_oceanie_iles", "DRAPEAUX DES ÎLES", "🏝️", ["🏝️", "🌊", "🐚", "🌺", "⛵"], "10 DRAPEAUX D'ÎLES :\nMÊME LES PROS GALÈRENT !",
    "Dix drapeaux d'îles. Même les pros galèrent !", "QUEL EST\nCE PAYS ?", [
    ("🇨🇺", "Cuba", "CUBA", "Cuba !"),
    ("🇯🇲", "Jamaïque", "JAMAÏQUE", "La Jamaïque !"),
    ("🇮🇸", "Islande", "ISLANDE", "L'Islande !"),
    ("🇲🇺", "Maurice", "ÎLE MAURICE", "L'île Maurice !"),
    ("🇫🇯", "Fidji", "FIDJI", "Les Fidji !"),
    ("🇨🇾", "Chypre", "CHYPRE", "Chypre ! La carte est sur le drapeau !"),
    ("🇸🇨", "Seychelles", "SEYCHELLES", "Les Seychelles !"),
    ("🇵🇬", "Papouasie", "PAPOUASIE-\nNOUVELLE-GUINÉE", "La Papouasie-Nouvelle-Guinée !"),
    ("🇻🇺", "Vanuatu", "VANUATU", "Le Vanuatu !"),
    ("🇹🇴", "Tonga", "TONGA", "Les Tonga !"),
])

qcm("monuments_qcm", "MONUMENTS", "🗽", ["🗽", "🗼", "🏛️", "🕌", "🏯"], "10 MONUMENTS :\nOÙ SONT-ILS ?",
    "Dix monuments célèbres. Tu sais où ils sont ?", [
    ("🗼", "Dans quelle ville se trouve la tour Eiffel ?", ["Lyon", "Paris", "Marseille", "Bruxelles"], 1, "Paris", "Paris !", ""),
    ("🗽", "Dans quelle ville se trouve la statue de la Liberté ?", ["Washington", "New York", "Boston", "Chicago"], 1, "New York", "New York !", ""),
    ("🏛️", "Dans quelle ville se trouve le Colisée ?", ["Athènes", "Rome", "Naples", "Florence"], 1, "Rome", "Rome !", ""),
    ("🕌", "Dans quel pays se trouve le Taj Mahal ?", ["Le Pakistan", "L'Inde", "L'Iran", "L'Égypte"], 1, "Inde", "En Inde !", ""),
    ("🗿", "Où se trouvent les statues Moaï ?", ["Hawaï", "L'île de Pâques", "Tahiti", "Madagascar"], 1, "Île de Pâques", "Sur l'île de Pâques !", ""),
    ("⛰️", "Dans quel pays se trouve le Machu Picchu ?", ["Le Mexique", "Le Pérou", "La Bolivie", "Le Chili"], 1, "Pérou", "Au Pérou !", ""),
    ("🏰", "Dans quel pays se trouve le château de Neuschwanstein ?", ["L'Autriche", "L'Allemagne", "La Suisse", "La France"], 1, "Allemagne", "En Allemagne ! En Bavière !", ""),
    ("⛪", "Dans quelle ville se trouve la Sagrada Família ?", ["Madrid", "Séville", "Barcelone", "Valence"], 2, "Barcelone", "À Barcelone !", ""),
    ("🛕", "Dans quel pays se trouve Angkor Vat ?", ["La Thaïlande", "Le Vietnam", "Le Cambodge", "Le Laos"], 2, "Cambodge", "Au Cambodge !", ""),
    ("🏺", "Dans quel pays se trouve la cité de Pétra ?", ["L'Égypte", "La Jordanie", "Israël", "La Syrie"], 1, "Jordanie", "En Jordanie !", ""),
])

vf("argent_vf", "VRAI OU FAUX", "💶", ["💶", "💰", "🪙", "🏦", "💳"], "VRAI OU FAUX :\nSPÉCIAL ARGENT !",
   "Vrai ou faux, spécial argent. Accroche-toi !", [
    ("💶", "L'euro est la monnaie de la France depuis deux mille deux.", True, "Les pièces et billets, en deux mille deux !", "Euro fiduciaire 2002."),
    ("🇬🇧", "Le Royaume-Uni utilise l'euro.", False, "C'est la livre sterling !", ""),
    ("🪙", "Les pièces d'un euro sont identiques dans tous les pays.", False, "Une face change selon le pays !", "Face nationale."),
    ("🇨🇭", "La Suisse utilise le franc suisse.", True, "Le franc suisse !", ""),
    ("💵", "Les billets en euros sont faits en papier de coton.", True, "En fibres de coton !", ""),
    ("🐚", "Des coquillages ont servi de monnaie.", True, "Les cauris !", ""),
    ("🇯🇵", "La monnaie du Japon est le yuan.", False, "C'est le yen !", ""),
    ("💳", "La carte bancaire a été inventée avant la télévision.", False, "Bien après !", "TV années 1920, carte 1950."),
    ("🏦", "Le mot « banque » vient du banc des changeurs italiens.", True, "Du banco italien !", ""),
    ("💶", "Le plus gros billet en euros vaut cinq cents euros.", True, "Il existe encore, mais n'est plus fabriqué !", "Émission arrêtée en 2019."),
])

txt("calcul_mental_3", "CALCUL MENTAL", "🔢", ["🔢", "➗", "✖️", "➕", "🧠"], "10 CALCULS :\nLE DERNIER EST VICIEUX !",
    "Dix calculs. Le dernier est vicieux !", "COMBIEN\nÇA FAIT ?", [
    ("11 + 11 = ?", "Onze plus onze ?", "✅", "22", "22", "Vingt-deux !", "11 + 11 = 22"),
    ("9 × 9 = ?", "Neuf fois neuf ?", "✅", "81", "81", "Quatre-vingt-un !", "9 × 9 = 81"),
    ("72 ÷ 8 = ?", "Soixante-douze divisé par huit ?", "✅", "9", "9", "Neuf !", "72 ÷ 8 = 9"),
    ("35 + 47 = ?", "Trente-cinq plus quarante-sept ?", "✅", "82", "82", "Quatre-vingt-deux !", "35 + 47 = 82"),
    ("Le tiers de 90 ?", "Le tiers de quatre-vingt-dix ?", "✅", "30", "30", "Trente !", "90 ÷ 3 = 30"),
    ("8 + 8 ÷ 8 = ?", "Attention ! Huit plus huit divisé par huit ?", "⚠️", "9", "9", "Neuf ! Pas deux !", "8 + 1 = 9"),
    ("16 × 25 = ?", "Seize fois vingt-cinq ?", "✅", "400", "400", "Quatre cents !", "16 × 25 = 400"),
    ("1000 − 1 − 10 − 100 = ?", "Mille moins un, moins dix, moins cent ?", "✅", "889", "889", "Huit cent quatre-vingt-neuf !", "1000 − 111 = 889"),
    ("2 puissance 10 ?", "Deux puissance dix ?", "🔥", "1024", "1024", "Mille vingt-quatre !", "2¹⁰ = 1024"),
    ("0,1 + 0,2 × 10 = ?", "Le dernier ! Zéro virgule un, plus zéro virgule deux fois dix ?", "🔥", "2,1", "2,1", "Deux virgule un !", "0,1 + 2 = 2,1"),
], size=90)
