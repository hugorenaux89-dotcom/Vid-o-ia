import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("metiers_cinema_qcm", "CINÉMA", "🎬", ["🎬", "🎥", "🎞️", "🎙️", "⭐"], "QUI FAIT QUOI\nAU CINÉMA ?",
    "Dix métiers du cinéma, à toi de les reconnaître. Silence, on tourne !", [
    ("✍️", "Qui écrit l'histoire et les dialogues d'un film ?", ["Le scénariste", "Le monteur", "Le perchman", "Le figurant"], 0, "Scénariste", "C'est le scénariste !", ""),
    ("🎙️", "Qui tient le long micro au-dessus des acteurs ?", ["Le perchman", "Le cascadeur", "Le maquilleur", "Le scénariste"], 0, "Perchman", "C'est le perchman !", ""),
    ("🎞️", "Qui assemble les images pour créer le film final ?", ["Le monteur", "Le figurant", "Le bruiteur", "Le producteur"], 0, "Monteur", "C'est le monteur !", ""),
    ("👥", "Comment appelle-t-on les personnes en arrière-plan sans texte ?", ["Les figurants", "Les vedettes", "Les doublures", "Les techniciens"], 0, "Figurants", "Ce sont les figurants !", ""),
    ("🥥", "Qui crée les bruits du film, comme des pas ou des portes ?", ["Le bruiteur", "Le monteur", "Le perchman", "Le réalisateur"], 0, "Bruiteur", "C'est le bruiteur !", ""),
    ("🎬", "Que dit-on quand on frappe le clap ?", ["Le numéro de la prise", "Bonne nuit", "La fin du film", "Le prix du billet"], 0, "Numéro de la prise", "On annonce la prise !", ""),
    ("💰", "Qui trouve l'argent pour fabriquer un film ?", ["Le producteur", "Le monteur", "Le figurant", "Le bruiteur"], 0, "Producteur", "C'est le producteur !", ""),
    ("💄", "Qui transforme le visage des acteurs ?", ["Le maquilleur", "Le monteur", "Le perchman", "Le scénariste"], 0, "Maquilleur", "C'est le maquilleur !", ""),
    ("🟩", "À quoi sert le fond vert sur un tournage ?", ["Remplacer le décor par ordinateur", "Reposer les yeux", "Faire pousser des plantes", "Cacher les câbles"], 0, "Remplacer le décor", "À remplacer le décor par ordinateur !", ""),
    ("🧍", "Comment appelle-t-on la personne qui remplace l'acteur pendant les réglages ?", ["La doublure", "Le figurant", "Le souffleur", "Le monteur"], 0, "Doublure", "C'est la doublure !", ""),
])

vf("hippopotames_vf", "VRAI OU FAUX", "🦛", ["🦛", "🌊", "🌍", "☀️", "🌿"], "VRAI OU FAUX :\nHIPPOPOTAMES !",
   "Vrai ou faux, spécial hippopotames. Attention, ça éclabousse !", [
    ("🏊", "L'hippopotame est un excellent nageur.", False, "Il ne nage pas vraiment, il marche au fond de l'eau !", ""),
    ("☀️", "La peau de l'hippopotame fabrique une sorte de crème solaire.", True, "Un liquide rougeâtre qui la protège !", ""),
    ("🌿", "L'hippopotame mange surtout de l'herbe.", True, "Il broute la nuit, sur la terre !", ""),
    ("🐳", "Le plus proche cousin de l'hippopotame est la baleine.", True, "Étonnant, mais vrai !", ""),
    ("🏃", "Sur terre, l'hippopotame peut courir plus vite qu'un humain.", True, "Il peut atteindre trente kilomètres à l'heure !", ""),
    ("😴", "L'hippopotame peut dormir sous l'eau.", True, "Il remonte respirer sans se réveiller !", ""),
    ("🐷", "Le mot hippopotame veut dire « cochon de rivière ».", False, "Il veut dire « cheval de rivière » !", ""),
    ("👶", "Les bébés hippopotames peuvent naître sous l'eau.", True, "Ils remontent vite respirer !", ""),
    ("🦷", "Les dents de l'hippopotame peuvent mesurer cinquante centimètres.", True, "Ce sont d'énormes défenses !", ""),
    ("🌍", "Les hippopotames sauvages vivent en Amérique du Sud.", False, "Ils vivent en Afrique !", ""),
])

emo("parc_jeux_emojis", "AIRE DE JEUX", "🛝", ["🛝", "🎠", "🧒", "🏖️", "🌳"], "10 JEUX DU\nPARC !",
    "Dix jeux de l'aire de jeux cachés dans les émojis. Tous dehors !", "QUOI ?", [
    ("🧒⬆️⬇️🪢", "Balançoire", "LA\nBALANÇOIRE", "C'est la balançoire !"),
    ("🔄🧒🧒", "Tourniquet", "LE\nTOURNIQUET", "C'est le tourniquet !"),
    ("🏖️🪣🧒", "Bac à sable", "LE BAC\nÀ SABLE", "C'est le bac à sable !"),
    ("🐿️🔲🧗", "Cage à écureuil", "LA CAGE\nÀ ÉCUREUIL", "C'est la cage à écureuil !"),
    ("🧒➡️🪢🌳", "Tyrolienne", "LA\nTYROLIENNE", "C'est la tyrolienne !"),
    ("🐴🌀🧒", "Jeu à ressort", "LE JEU\nÀ RESSORT", "C'est le jeu à ressort !"),
    ("⚖️🧒🧒", "Bascule", "LA\nBASCULE", "C'est la bascule !"),
    ("🧗🪨🎨", "Mur d'escalade", "LE MUR\nD'ESCALADE", "C'est le mur d'escalade !"),
    ("🕸️🧗🧒", "Filet à grimper", "LE FILET\nÀ GRIMPER", "C'est le filet à grimper !"),
    ("🪑🌳👨‍👩‍👧", "Banc des parents", "LE BANC\nDES PARENTS", "C'est le banc des parents !"),
])

qcm("conjugaison_qcm", "CONJUGAISON", "✏️", ["✏️", "📝", "📚", "⏳", "🧠"], "BIEN\nCONJUGUÉ ?",
    "Dix verbes à conjuguer. Attention aux pièges !", [
    ("🚶", "Complète : « Hier, nous … au parc. »", ["sommes allés", "avons allé", "sommes allé", "avons allés"], 0, "Sommes allés", "Nous sommes allés !", ""),
    ("🍽️", "Complète au futur : « Demain, je … une pizza. »", ["mangerai", "mangerais", "mangeait", "mange"], 0, "Mangerai", "Je mangerai !", ""),
    ("🏃", "Complète au présent : « Vous … très vite. »", ["courez", "courrez", "courrais", "court"], 0, "Courez", "Vous courez !", ""),
    ("👀", "Complète au présent : « Ils … la mer. »", ["voient", "voyent", "voit", "voyons"], 0, "Voient", "Ils voient la mer !", ""),
    ("🎨", "Complète au présent : « Vous … un dessin. »", ["faites", "faisez", "fesez", "faite"], 0, "Faites", "Vous faites !", ""),
    ("📢", "Complète au présent : « Vous … la vérité. »", ["dites", "disez", "dits", "disiez"], 0, "Dites", "Vous dites !", ""),
    ("⏳", "Quel temps est utilisé dans « Il était une fois » ?", ["L'imparfait", "Le futur", "Le présent", "Le passé simple"], 0, "Imparfait", "C'est l'imparfait !", ""),
    ("👑", "Complète au passé simple : « Le roi … un grand festin. »", ["donna", "donnat", "donnait", "donné"], 0, "Donna", "Le roi donna !", ""),
    ("📦", "Complète au présent : « Je … un cadeau. »", ["reçois", "recois", "reçoit", "reçoie"], 0, "Reçois", "Je reçois, avec une cédille !", ""),
    ("🏠", "Complète : « Elles sont … à la maison. »", ["rentrées", "rentré", "rentrés", "rentrer"], 0, "Rentrées", "Elles sont rentrées !", ""),
])
