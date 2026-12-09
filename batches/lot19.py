import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("corps_sante_qcm", "SANTÉ", "🩺", ["🩺", "💊", "🍎", "🏃", "😴"], "10 QUESTIONS\nSANTÉ ET CORPS !",
    "Dix questions sur la santé. Docteur, à toi de jouer !", [
    ("💧", "Combien de litres d'eau boire par jour, environ ?", ["Un demi-litre", "Un litre et demi", "Cinq litres", "Dix litres"], 1, "1,5 L", "Environ un litre et demi !", ""),
    ("😴", "Combien d'heures de sommeil pour un adulte, en général ?", ["Quatre", "Sept à neuf", "Douze", "Quinze"], 1, "7 à 9 h", "Sept à neuf heures !", ""),
    ("🍊", "Quelle vitamine trouve-t-on beaucoup dans l'orange ?", ["La vitamine A", "La vitamine C", "La vitamine D", "La vitamine K"], 1, "Vitamine C", "La vitamine C !", ""),
    ("☀️", "Quelle vitamine le corps fabrique-t-il grâce au soleil ?", ["La vitamine B", "La vitamine C", "La vitamine D", "La vitamine E"], 2, "Vitamine D", "La vitamine D !", ""),
    ("❤️", "Combien de battements par minute pour un cœur au repos, environ ?", ["Vingt", "Soixante à cent", "Cent cinquante", "Deux cents"], 1, "60 à 100", "Soixante à cent !", ""),
    ("🌡️", "Quelle est la température normale du corps ?", ["Trente-cinq degrés", "Trente-sept degrés", "Trente-neuf degrés", "Quarante et un degrés"], 1, "37 °C", "Environ trente-sept degrés !", ""),
    ("🦴", "Quel minéral rend les os solides ?", ["Le fer", "Le calcium", "Le sodium", "Le zinc"], 1, "Calcium", "Le calcium !", ""),
    ("🩸", "Quel groupe sanguin est donneur universel ?", ["A positif", "B négatif", "AB positif", "O négatif"], 3, "O négatif", "O négatif !", ""),
    ("🧠", "Quelle partie du corps consomme le plus d'énergie au repos ?", ["Les muscles", "Le cerveau", "Le cœur", "L'estomac"], 1, "Cerveau", "Le cerveau, avec le foie !", "Cerveau ~20 %, foie ~20 %."),
    ("🦠", "Qui a découvert les microbes responsables de maladies et la pasteurisation ?", ["Pasteur", "Fleming", "Koch", "Jenner"], 0, "Pasteur", "Louis Pasteur !", ""),
])

emo("desserts_emojis", "DESSERTS", "🍰", ["🍰", "🍩", "🍫", "🍪", "🧁"], "10 DESSERTS\nEN EMOJIS !",
    "Dix desserts en émojis. Ça donne faim !", "QUEL EST\nCE DESSERT ?", [
    ("🍫🎂", "Gâteau choco", "GÂTEAU AU\nCHOCOLAT", "Le gâteau au chocolat !"),
    ("🍎🥧", "Tarte pommes", "TARTE\nAUX POMMES", "La tarte aux pommes !"),
    ("🥞🍫", "Crêpe", "CRÊPE\nAU CHOCOLAT", "La crêpe au chocolat !"),
    ("🍮🔥", "Crème brûlée", "CRÈME BRÛLÉE", "La crème brûlée !"),
    ("☕🍰🇮🇹", "Tiramisu", "TIRAMISU", "Le tiramisu !"),
    ("🍓🍰🇫🇷", "Fraisier", "FRAISIER", "Le fraisier !"),
    ("🥚☁️🍮", "Île flottante", "ÎLE FLOTTANTE", "L'île flottante !"),
    ("🪵🎄🍫", "Bûche", "BÛCHE DE NOËL", "La bûche de Noël !"),
    ("👑🎂🫘", "Galette", "GALETTE\nDES ROIS", "La galette des rois !"),
    ("🍐🍫🍨", "Poire Belle", "POIRE\nBELLE-HÉLÈNE", "La poire Belle-Hélène !"),
])

vf("langue_vf", "VRAI OU FAUX", "🔤", ["🔤", "📖", "🗣️", "✍️", "🇫🇷"], "VRAI OU FAUX :\nLA LANGUE FRANÇAISE !",
   "Vrai ou faux, la langue française. Ça va piéger !", [
    ("🔤", "L'alphabet français a vingt-six lettres.", True, "Vingt-six !", ""),
    ("🍕", "Le mot « pizza » est entré dans le dictionnaire français.", True, "Depuis longtemps !", ""),
    ("🇬🇧", "Beaucoup de mots anglais viennent du français.", True, "Environ un tiers !", "Influence normande."),
    ("📖", "Le mot le plus long du dictionnaire est « anticonstitutionnellement ».", False, "Il y a plus long, mais c'est le plus connu !", "Ex. intergouvernementalisation."),
    ("✍️", "« Oignon » peut s'écrire « ognon ».", True, "Depuis la réforme de quatre-vingt-dix !", ""),
    ("🗣️", "Le français est une langue officielle de l'ONU.", True, "Une des six !", ""),
    ("🔠", "La lettre la plus utilisée en français est le A.", False, "C'est le E !", ""),
    ("💬", "« Aïe » est une interjection.", True, "Une interjection !", ""),
    ("🌍", "Le français est la langue la plus parlée au monde.", False, "Plutôt la cinquième !", ""),
    ("📚", "Le dictionnaire de l'Académie française a été commencé au dix-septième siècle.", True, "En seize cent trente-cinq !", ""),
])
