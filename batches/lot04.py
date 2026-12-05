import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

emo("drapeaux_europe", "DRAPEAUX D'EUROPE", "🇪🇺", ["🇪🇺", "🇫🇷", "🇩🇪", "🇮🇹", "🇪🇸"], "10 DRAPEAUX D'EUROPE :\nTU LES CONNAIS ?",
    "Dix drapeaux d'Europe. Tu les connais tous ?", "QUEL EST\nCE PAYS ?", [
    ("🇩🇪", "Allemagne", "ALLEMAGNE", "L'Allemagne !"),
    ("🇪🇸", "Espagne", "ESPAGNE", "L'Espagne !"),
    ("🇬🇧", "Royaume-Uni", "ROYAUME-UNI", "Le Royaume-Uni !"),
    ("🇵🇹", "Portugal", "PORTUGAL", "Le Portugal !"),
    ("🇨🇭", "Suisse", "SUISSE", "La Suisse !"),
    ("🇸🇪", "Suède", "SUÈDE", "La Suède !"),
    ("🇮🇪", "Irlande", "IRLANDE", "L'Irlande ! Pas la Côte d'Ivoire !"),
    ("🇭🇷", "Croatie", "CROATIE", "La Croatie !"),
    ("🇲🇹", "Malte", "MALTE", "Malte !"),
    ("🇱🇹", "Lituanie", "LITUANIE", "La Lituanie !"),
])

emo("drapeaux_afrique", "DRAPEAUX D'AFRIQUE", "🌍", ["🌍", "🇸🇳", "🇲🇦", "🇨🇮", "🇿🇦"], "10 DRAPEAUX D'AFRIQUE :\nCHALLENGE !",
    "Dix drapeaux d'Afrique. Challenge accepté ?", "QUEL EST\nCE PAYS ?", [
    ("🇲🇦", "Maroc", "MAROC", "Le Maroc !"),
    ("🇸🇳", "Sénégal", "SÉNÉGAL", "Le Sénégal !"),
    ("🇩🇿", "Algérie", "ALGÉRIE", "L'Algérie !"),
    ("🇨🇮", "Côte d'Ivoire", "CÔTE D'IVOIRE", "La Côte d'Ivoire !"),
    ("🇹🇳", "Tunisie", "TUNISIE", "La Tunisie !"),
    ("🇿🇦", "Afrique du Sud", "AFRIQUE\nDU SUD", "L'Afrique du Sud !"),
    ("🇨🇲", "Cameroun", "CAMEROUN", "Le Cameroun !"),
    ("🇰🇪", "Kenya", "KENYA", "Le Kenya !"),
    ("🇲🇬", "Madagascar", "MADAGASCAR", "Madagascar !"),
    ("🇧🇫", "Burkina Faso", "BURKINA FASO", "Le Burkina Faso !"),
])

emo("drapeaux_monde", "DRAPEAUX DU MONDE", "🏳️", ["🌎", "🇧🇷", "🇯🇵", "🇮🇳", "🇦🇺"], "10 DRAPEAUX :\nNIVEAU EXPERT ?",
    "Dix drapeaux du monde entier. T'es expert ?", "QUEL EST\nCE PAYS ?", [
    ("🇺🇸", "États-Unis", "ÉTATS-UNIS", "Les États-Unis !"),
    ("🇮🇳", "Inde", "INDE", "L'Inde !"),
    ("🇦🇷", "Argentine", "ARGENTINE", "L'Argentine !"),
    ("🇲🇽", "Mexique", "MEXIQUE", "Le Mexique !"),
    ("🇦🇺", "Australie", "AUSTRALIE", "L'Australie ! Pas la Nouvelle-Zélande !"),
    ("🇻🇳", "Vietnam", "VIETNAM", "Le Vietnam !"),
    ("🇵🇪", "Pérou", "PÉROU", "Le Pérou !"),
    ("🇱🇰", "Sri Lanka", "SRI LANKA", "Le Sri Lanka !"),
    ("🇰🇮", "Kiribati", "KIRIBATI", "Les Kiribati !"),
    ("🇲🇳", "Mongolie", "MONGOLIE", "La Mongolie !"),
])

qcm("capitales_europe", "CAPITALES", "🏛️", ["🏛️", "🇪🇺", "🗺️", "🏰", "📍"], "10 CAPITALES D'EUROPE :\nZÉRO FAUTE ?",
    "Dix capitales d'Europe. Zéro faute ?", [
    ("🇵🇹", "Quelle est la capitale du Portugal ?", ["Porto", "Lisbonne", "Madrid", "Faro"], 1, "Lisbonne", "Lisbonne !", ""),
    ("🇧🇪", "Quelle est la capitale de la Belgique ?", ["Anvers", "Liège", "Bruxelles", "Bruges"], 2, "Bruxelles", "Bruxelles !", ""),
    ("🇳🇱", "Quelle est la capitale des Pays-Bas ?", ["Rotterdam", "Amsterdam", "La Haye", "Utrecht"], 1, "Amsterdam", "Amsterdam !", "Amsterdam (constitutionnelle)."),
    ("🇨🇭", "Quelle est la capitale de la Suisse ?", ["Genève", "Zurich", "Berne", "Lausanne"], 2, "Berne", "Berne ! Pas Genève !", ""),
    ("🇵🇱", "Quelle est la capitale de la Pologne ?", ["Cracovie", "Varsovie", "Gdansk", "Prague"], 1, "Varsovie", "Varsovie !", ""),
    ("🇹🇷", "Quelle est la capitale de la Turquie ?", ["Istanbul", "Ankara", "Izmir", "Antalya"], 1, "Ankara", "Ankara ! Pas Istanbul !", ""),
    ("🇫🇮", "Quelle est la capitale de la Finlande ?", ["Oslo", "Helsinki", "Stockholm", "Tallinn"], 1, "Helsinki", "Helsinki !", ""),
    ("🇭🇺", "Quelle est la capitale de la Hongrie ?", ["Budapest", "Bucarest", "Belgrade", "Vienne"], 0, "Budapest", "Budapest !", ""),
    ("🇸🇮", "Quelle est la capitale de la Slovénie ?", ["Bratislava", "Ljubljana", "Zagreb", "Sarajevo"], 1, "Ljubljana", "Ljubljana !", ""),
    ("🇲🇩", "Quelle est la capitale de la Moldavie ?", ["Chisinau", "Minsk", "Kiev", "Riga"], 0, "Chisinau", "Chisinau !", ""),
])
