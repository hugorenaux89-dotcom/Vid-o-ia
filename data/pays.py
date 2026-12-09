# (code ISO, nom, article [la|le|l'|les|""], capitale, continent, difficulté 1-4)
PAYS = [
("FR","France","la","Paris","Europe",1),("DE","Allemagne","l'","Berlin","Europe",1),("IT","Italie","l'","Rome","Europe",1),
("ES","Espagne","l'","Madrid","Europe",1),("GB","Royaume-Uni","le","Londres","Europe",1),("PT","Portugal","le","Lisbonne","Europe",1),
("BE","Belgique","la","Bruxelles","Europe",1),("CH","Suisse","la","Berne","Europe",2),("NL","Pays-Bas","les","Amsterdam","Europe",2),
("GR","Grèce","la","Athènes","Europe",1),("IE","Irlande","l'","Dublin","Europe",2),("SE","Suède","la","Stockholm","Europe",2),
("NO","Norvège","la","Oslo","Europe",2),("DK","Danemark","le","Copenhague","Europe",2),("FI","Finlande","la","Helsinki","Europe",2),
("PL","Pologne","la","Varsovie","Europe",2),("AT","Autriche","l'","Vienne","Europe",2),("CZ","Tchéquie","la","Prague","Europe",3),
("HU","Hongrie","la","Budapest","Europe",3),("RO","Roumanie","la","Bucarest","Europe",3),("HR","Croatie","la","Zagreb","Europe",2),
("UA","Ukraine","l'","Kiev","Europe",2),("RU","Russie","la","Moscou","Europe",1),("TR","Turquie","la","Ankara","Asie",2),
("IS","Islande","l'","Reykjavik","Europe",3),("LU","Luxembourg","le","Luxembourg","Europe",3),("SK","Slovaquie","la","Bratislava","Europe",4),
("SI","Slovénie","la","Ljubljana","Europe",4),("BG","Bulgarie","la","Sofia","Europe",3),("RS","Serbie","la","Belgrade","Europe",3),
("EE","Estonie","l'","Tallinn","Europe",4),("LV","Lettonie","la","Riga","Europe",4),("LT","Lituanie","la","Vilnius","Europe",4),
("AL","Albanie","l'","Tirana","Europe",4),("MT","Malte","","La Valette","Europe",4),("CY","Chypre","","Nicosie","Europe",4),
("MC","Monaco","","Monaco","Europe",3),("BA","Bosnie-Herzégovine","la","Sarajevo","Europe",4),("MK","Macédoine du Nord","la","Skopje","Europe",4),
("BY","Biélorussie","la","Minsk","Europe",4),("MD","Moldavie","la","Chisinau","Europe",4),("ME","Monténégro","le","Podgorica","Europe",4),
("US","États-Unis","les","Washington","Amérique",1),("CA","Canada","le","Ottawa","Amérique",1),("MX","Mexique","le","Mexico","Amérique",1),
("BR","Brésil","le","Brasilia","Amérique",1),("AR","Argentine","l'","Buenos Aires","Amérique",2),("CL","Chili","le","Santiago","Amérique",3),
("CO","Colombie","la","Bogota","Amérique",3),("PE","Pérou","le","Lima","Amérique",3),("VE","Venezuela","le","Caracas","Amérique",3),
("CU","Cuba","","La Havane","Amérique",3),("JM","Jamaïque","la","Kingston","Amérique",2),("UY","Uruguay","l'","Montevideo","Amérique",4),
("BO","Bolivie","la","Sucre","Amérique",4),("EC","Équateur","l'","Quito","Amérique",4),("PY","Paraguay","le","Asuncion","Amérique",4),
("PA","Panama","le","Panama","Amérique",3),("CR","Costa Rica","le","San José","Amérique",4),("GT","Guatemala","le","Guatemala","Amérique",4),
("HT","Haïti","","Port-au-Prince","Amérique",3),("DO","République dominicaine","la","Saint-Domingue","Amérique",4),
("CN","Chine","la","Pékin","Asie",1),("JP","Japon","le","Tokyo","Asie",1),("IN","Inde","l'","New Delhi","Asie",1),
("KR","Corée du Sud","la","Séoul","Asie",2),("TH","Thaïlande","la","Bangkok","Asie",2),("VN","Vietnam","le","Hanoï","Asie",2),
("ID","Indonésie","l'","Jakarta","Asie",3),("PH","Philippines","les","Manille","Asie",3),("MY","Malaisie","la","Kuala Lumpur","Asie",3),
("SG","Singapour","","Singapour","Asie",3),("PK","Pakistan","le","Islamabad","Asie",3),("SA","Arabie saoudite","l'","Riyad","Asie",3),
("IL","Israël","","Jérusalem","Asie",3),("IR","Iran","l'","Téhéran","Asie",3),("IQ","Irak","l'","Bagdad","Asie",3),
("AE","Émirats arabes unis","les","Abou Dabi","Asie",3),("QA","Qatar","le","Doha","Asie",3),("KZ","Kazakhstan","le","Astana","Asie",4),
("MN","Mongolie","la","Oulan-Bator","Asie",4),("NP","Népal","le","Katmandou","Asie",3),("BT","Bhoutan","le","Thimphou","Asie",4),
("LK","Sri Lanka","le","Sri Jayawardenapura Kotte","Asie",4),("BD","Bangladesh","le","Dacca","Asie",4),("KH","Cambodge","le","Phnom Penh","Asie",4),
("LA","Laos","le","Vientiane","Asie",4),("AF","Afghanistan","l'","Kaboul","Asie",4),("JO","Jordanie","la","Amman","Asie",4),
("LB","Liban","le","Beyrouth","Asie",3),("SY","Syrie","la","Damas","Asie",4),("UZ","Ouzbékistan","l'","Tachkent","Asie",4),
("MA","Maroc","le","Rabat","Afrique",1),("DZ","Algérie","l'","Alger","Afrique",1),("TN","Tunisie","la","Tunis","Afrique",2),
("EG","Égypte","l'","Le Caire","Afrique",1),("SN","Sénégal","le","Dakar","Afrique",2),("CI","Côte d'Ivoire","la","Yamoussoukro","Afrique",2),
("ZA","Afrique du Sud","l'","Pretoria","Afrique",2),("NG","Nigeria","le","Abuja","Afrique",3),("KE","Kenya","le","Nairobi","Afrique",3),
("CM","Cameroun","le","Yaoundé","Afrique",2),("ML","Mali","le","Bamako","Afrique",3),("MG","Madagascar","","Antananarivo","Afrique",3),
("ET","Éthiopie","l'","Addis-Abeba","Afrique",3),("GH","Ghana","le","Accra","Afrique",3),("CD","RD Congo","la","Kinshasa","Afrique",3),
("BF","Burkina Faso","le","Ouagadougou","Afrique",3),("GN","Guinée","la","Conakry","Afrique",4),("NE","Niger","le","Niamey","Afrique",4),
("TD","Tchad","le","N'Djaména","Afrique",4),("RW","Rwanda","le","Kigali","Afrique",4),("TZ","Tanzanie","la","Dodoma","Afrique",4),
("AO","Angola","l'","Luanda","Afrique",4),("GA","Gabon","le","Libreville","Afrique",4),("BJ","Bénin","le","Porto-Novo","Afrique",4),
("TG","Togo","le","Lomé","Afrique",4),("MU","Maurice","","Port-Louis","Afrique",4),("LY","Libye","la","Tripoli","Afrique",4),
("SD","Soudan","le","Khartoum","Afrique",4),("MR","Mauritanie","la","Nouakchott","Afrique",4),("UG","Ouganda","l'","Kampala","Afrique",4),
("AU","Australie","l'","Canberra","Océanie",1),("NZ","Nouvelle-Zélande","la","Wellington","Océanie",2),("FJ","Fidji","les","Suva","Océanie",4),
("PG","Papouasie-Nouvelle-Guinée","la","Port Moresby","Océanie",4),
]


def flag(code):
    return "".join(chr(0x1F1E6 + ord(c) - 65) for c in code)


def nom_article(p):
    art, n = p[2], p[1]
    if not art:
        return n
    return (art.capitalize() + n) if art == "l'" else f"{art.capitalize()} {n}"


def de(p):
    art, n = p[2], p[1]
    if art == "la": return f"de la {n}"
    if art == "le": return f"du {n}"
    if art == "les": return f"des {n}"
    if art == "l'": return f"de l'{n}"
    return f"de {n}" if n[0].lower() not in "aeiouyéèh" else f"d'{n}"
