import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("herbes_aromatiques_qcm", "HERBES", "🌿", ["🌿", "🍃", "🪴", "🍝", "🧄"], "QUELLE\nHERBE ?",
    "Dix questions sur les herbes aromatiques. Ça sent bon !", [
    ("🍬", "Quelle herbe donne leur goût frais à beaucoup de chewing-gums ?", ["La menthe", "Le persil", "Le thym", "L'aneth"], 0, "Menthe", "C'est la menthe !", ""),
    ("🐟", "Quelle herbe aux fines feuilles accompagne souvent le saumon ?", ["L'aneth", "Le romarin", "Le laurier", "La sauge"], 0, "Aneth", "C'est l'anette, l'herbe du saumon !", ""),
    ("🍲", "Quelle feuille met-on entière dans le pot-au-feu ?", ["Le laurier", "Le basilic", "La menthe", "La coriandre"], 0, "Laurier", "C'est le laurier !", ""),
    ("🏆", "Avec quelles feuilles couronnait-on les vainqueurs dans l'Antiquité ?", ["Le laurier", "Le persil", "Le thym", "L'estragon"], 0, "Laurier", "Une couronne de laurier !", ""),
    ("🧅", "Quelle herbe ressemble à de longs brins verts au goût d'oignon ?", ["La ciboulette", "Le romarin", "Le cerfeuil", "L'origan"], 0, "Ciboulette", "C'est la ciboulette !", ""),
    ("🍕", "Quelle herbe saupoudre-t-on souvent sur la pizza ?", ["L'origan", "L'aneth", "La menthe", "Le laurier"], 0, "Origan", "C'est l'origan !", ""),
    ("🌲", "Quelle herbe a des feuilles en forme de petites aiguilles ?", ["Le romarin", "Le basilic", "Le persil", "La sauge"], 0, "Romarin", "C'est le romarin !", ""),
    ("🥘", "Quel mélange d'herbes s'appelle « herbes de … » ?", ["Provence", "Bretagne", "Normandie", "Savoie"], 0, "Provence", "Les herbes de Provence !", ""),
    ("🌮", "Quelle herbe adore la cuisine mexicaine et asiatique ?", ["La coriandre", "Le laurier", "Le thym", "Le romarin"], 0, "Coriandre", "C'est la coriandre !", ""),
    ("🍷", "Quelle herbe parfume la célèbre sauce béarnaise ?", ["L'estragon", "Le basilic", "La menthe", "L'aneth"], 0, "Estragon", "C'est l'estragon !", ""),
])

vf("pandas_vf", "VRAI OU FAUX", "🐼", ["🐼", "🎋", "🇨🇳", "🐻", "🍃"], "VRAI OU FAUX :\nLES PANDAS !",
   "Vrai ou faux, spécial pandas. Tout en noir et blanc !", [
    ("🎋", "Le panda géant mange surtout du bambou.", True, "Presque toute la journée !", ""),
    ("⏱️", "Un panda peut passer plus de douze heures par jour à manger.", True, "Le bambou nourrit très peu !", ""),
    ("🇨🇳", "Les pandas géants vivent à l'état sauvage en Afrique.", False, "Ils vivent dans les montagnes de Chine !", ""),
    ("👶", "Un bébé panda est minuscule à la naissance.", True, "Il est à peu près gros comme une souris !", ""),
    ("🐻", "Le panda géant est un ours.", True, "Il fait bien partie de la famille des ours !", ""),
    ("🦊", "Le panda roux ressemble à un petit renard roux.", True, "Il est petit, roux, avec une longue queue !", ""),
    ("🖐️", "Le panda a une sorte de sixième doigt pour tenir le bambou.", True, "C'est un os du poignet qui l'aide !", ""),
    ("😴", "Les pandas hibernent tout l'hiver.", False, "Ils n'hibernent pas, contrairement à d'autres ours !", ""),
    ("🐼", "Les bébés pandas naissent déjà noir et blanc.", False, "Ils naissent roses, presque sans poils !", ""),
    ("🌳", "Les pandas savent grimper aux arbres.", True, "Ce sont de bons grimpeurs !", ""),
])

emo("hotel_emojis", "HÔTEL", "🏨", ["🏨", "🛎️", "🔑", "🧳", "🛏️"], "10 TRUCS\nDE L'HÔTEL !",
    "Dix choses de l'hôtel cachées dans les émojis. Bienvenue à la réception !", "QUOI ?", [
    ("🛎️🧑‍💼🏨", "Réception", "LA\nRÉCEPTION", "C'est la réception !"),
    ("🔑🚪🔢", "Clé de chambre", "LA CLÉ DE\nCHAMBRE", "C'est la clé de la chambre !"),
    ("🧳👨‍💼🛗", "Bagagiste", "LE\nBAGAGISTE", "C'est le bagagiste !"),
    ("🛏️🍫🌙", "Chocolat sur l'oreiller", "LE CHOCOLAT\nSUR L'OREILLER", "C'est le chocolat sur l'oreiller !"),
    ("🧖🛁🤍", "Peignoir", "LE\nPEIGNOIR", "C'est le peignoir !"),
    ("🍽️🚪🛒", "Service en chambre", "LE SERVICE\nEN CHAMBRE", "C'est le service en chambre !"),
    ("🚫🔔🚪", "Ne pas déranger", "NE PAS\nDÉRANGER", "C'est la pancarte ne pas déranger !"),
    ("🥐☕🍳", "Petit-déjeuner buffet", "LE BUFFET DU\nPETIT-DÉJ", "C'est le buffet du petit-déjeuner !"),
    ("🧴🧼🎁", "Savonnettes", "LES PETITS\nSAVONS", "Ce sont les petits savons !"),
    ("⭐⭐⭐⭐⭐", "Cinq étoiles", "CINQ\nÉTOILES", "C'est un hôtel cinq étoiles !"),
])

qcm("langage_sms_qcm", "LANGAGE SMS", "📱", ["📱", "💬", "😂", "⌨️", "📲"], "QUE VEUT\nDIRE CE SMS ?",
    "Dix abréviations de SMS à décoder. Tu parles le texto ?", [
    ("😂", "Que veut dire « MDR » ?", ["Mort de rire", "Merci de répondre", "Mise de rien", "Mon dernier rendez-vous"], 0, "Mort de rire", "Ça veut dire mort de rire !", ""),
    ("🙏", "Que veut dire « STP » ?", ["S'il te plaît", "Sans te presser", "Sois très poli", "Sur ta page"], 0, "S'il te plaît", "Ça veut dire s'il te plaît !", ""),
    ("😌", "Que veut dire « TKT » ?", ["T'inquiète", "Tu kiffes trop", "Tout le temps", "Ton koala"], 0, "T'inquiète", "Ça veut dire t'inquiète !", ""),
    ("🤷", "Que veut dire « JSP » ?", ["Je sais pas", "Je suis parti", "J'ai sommeil", "Jamais sans portable"], 0, "Je sais pas", "Ça veut dire je sais pas !", ""),
    ("😔", "Que veut dire « DSL » ?", ["Désolé", "Dis salut", "Deux sous", "De sortie là"], 0, "Désolé", "Ça veut dire désolé !", ""),
    ("👋", "Que veut dire « SLT » ?", ["Salut", "Sans lait", "Sale temps", "Ça le tue"], 0, "Salut", "Ça veut dire salut !", ""),
    ("➕", "Que veut dire « BCP » ?", ["Beaucoup", "Bon courage pote", "Bientôt chez papa", "Bien compris"], 0, "Beaucoup", "Ça veut dire beaucoup !", ""),
    ("❓", "Que veut dire « PK » ?", ["Pourquoi", "Parking", "Petit kiwi", "Pas cool"], 0, "Pourquoi", "Ça veut dire pourquoi !", ""),
    ("⏳", "Que veut dire « ASAP » ?", ["Dès que possible", "À samedi après-midi", "Assez parlé", "À ses amis"], 0, "Dès que possible", "Ça veut dire dès que possible !", ""),
    ("👍", "Que veut dire « OKLM » ?", ["Au calme", "Okay, le mec", "On kiffe la musique", "Oh, quel matin"], 0, "Au calme", "Ça veut dire au calme !", ""),
])
