import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("espagne_qcm", "ESPAGNE", "🇪🇸", ["🇪🇸", "💃", "🥘", "☀️", "🎸"], "10 QUESTIONS\nSUR L'ESPAGNE !",
    "Dix questions sur l'Espagne. Olé, c'est parti !", [
    ("💃", "Quelle danse espagnole se danse avec des claquements de talons ?", ["Le flamenco", "La valse", "Le tango", "Le rock"], 0, "Flamenco", "C'est le flamenco !", ""),
    ("🏙️", "Quelle est la capitale de la Catalogne, en Espagne ?", ["Barcelone", "Séville", "Bilbao", "Valence"], 0, "Barcelone", "C'est Barcelone !", ""),
    ("🍅", "Comment s'appelle la fête espagnole où l'on se lance des tomates ?", ["La Tomatina", "La Feria", "La Fiesta", "Le Carnaval"], 0, "La Tomatina", "C'est la Tomatina !", ""),
    ("🥣", "Quelle soupe de tomates espagnole se mange froide ?", ["Le gaspacho", "La minestrone", "Le velouté", "Le pot-au-feu"], 0, "Gaspacho", "C'est le gaspacho !", ""),
    ("🎨", "Quel peintre espagnol célèbre a peint des montres molles ?", ["Salvador Dalí", "Monet", "Rembrandt", "Botticelli"], 0, "Dalí", "C'est Salvador Dalí !", ""),
    ("🏝️", "Quel archipel espagnol se trouve au large de l'Afrique ?", ["Les Canaries", "Les Baléares", "La Corse", "Les Açores"], 0, "Canaries", "Ce sont les îles Canaries !", ""),
    ("🍫", "Quels beignets espagnols trempe-t-on dans du chocolat chaud ?", ["Les churros", "Les crêpes", "Les gaufres", "Les donuts"], 0, "Churros", "Ce sont les churros !", ""),
    ("🐂", "Quel animal est un symbole très connu sur les routes d'Espagne ?", ["Le taureau", "Le coq", "L'aigle", "Le lion"], 0, "Taureau", "C'est le taureau noir !", ""),
    ("🌊", "Quelle mer borde l'est de l'Espagne ?", ["La Méditerranée", "La mer du Nord", "La mer Baltique", "La mer Rouge"], 0, "Méditerranée", "C'est la mer Méditerranée !", ""),
    ("🏔️", "Quelles montagnes séparent l'Espagne de la France ?", ["Les Pyrénées", "Les Alpes", "Les Vosges", "Le Jura"], 0, "Pyrénées", "Ce sont les Pyrénées !", ""),
])

vf("hiboux_nuit_vf", "VRAI OU FAUX", "🦉", ["🦉", "🌙", "🦇", "⭐", "🌲"], "VRAI OU FAUX :\nLES ANIMAUX\nDE LA NUIT !",
   "Vrai ou faux, spécial animaux de la nuit. Ouvre bien les yeux !", [
    ("🦉", "Le hibou mange surtout des légumes.", False, "Il chasse des petits rongeurs et des insectes !", ""),
    ("🦇", "Les chauves-souris sont aveugles.", False, "Elles voient, et utilisent aussi l'écho des sons !", ""),
    ("🦔", "Le hérisson est surtout actif la nuit.", True, "Il chasse les insectes et les limaces le soir !", ""),
    ("🦉", "Le vol de la chouette est presque silencieux.", True, "Ses plumes sont faites pour étouffer le bruit !", ""),
    ("🦊", "Le renard ne sort jamais la journée.", False, "Il peut aussi sortir le jour !", ""),
    ("🐱", "Les yeux des chats brillent dans le noir grâce à une couche qui reflète la lumière.", True, "C'est le tapis clair au fond de leurs yeux !", ""),
    ("🪲", "La luciole produit sa propre lumière.", True, "C'est la bioluminescence !", ""),
    ("🦡", "Le blaireau vit dans un terrier.", True, "Il creuse de grands terriers avec plusieurs sorties !", ""),
    ("🦉", "Le hibou et la chouette sont exactement le même animal.", False, "Le hibou a des aigrettes sur la tête, pas la chouette !", ""),
    ("🐭", "Les souris sortent plutôt la nuit.", True, "Elles sont plus discrètes dans l'obscurité !", ""),
])

emo("vetements_emojis", "VÊTEMENTS", "👕", ["👕", "👗", "🧢", "🧣", "👟"], "10 VÊTEMENTS\nEN EMOJIS !",
    "Dix vêtements et accessoires cachés dans les émojis. Habille-toi bien !", "QUEL\nVÊTEMENT ?", [
    ("🧣❄️", "Écharpe", "L'ÉCHARPE", "C'est l'écharpe pour l'hiver !"),
    ("🧢⚾", "Casquette", "LA\nCASQUETTE", "C'est la casquette !"),
    ("👗💃", "Robe", "LA ROBE", "C'est la robe !"),
    ("🧤🧤", "Gants", "LES GANTS", "Ce sont les gants !"),
    ("👟🏃", "Baskets", "LES BASKETS", "Ce sont les baskets !"),
    ("🩳☀️", "Short", "LE SHORT", "C'est le short !"),
    ("🥾⛰️", "Chaussures de marche", "LES\nCHAUSSURES", "Ce sont les chaussures de randonnée !"),
    ("👒🌻", "Chapeau de paille", "LE CHAPEAU", "C'est le chapeau de paille !"),
    ("🧥🌧️", "Imperméable", "L'IMPER-\nMÉABLE", "C'est l'imperméable contre la pluie !"),
    ("🩱🏊", "Maillot de bain", "LE MAILLOT\nDE BAIN", "C'est le maillot de bain !"),
])

qcm("corps_dents_qcm", "SOURIRE", "🦷", ["🦷", "🪥", "😁", "🍎", "🦷"], "10 QUESTIONS\nSUR LES DENTS !",
    "Dix questions sur les dents et le sourire. Montre tes dents !", [
    ("🦷", "Combien de dents de lait a un enfant ?", ["Vingt", "Dix", "Trente-deux", "Cinquante"], 0, "Vingt", "Un enfant a vingt dents de lait !", ""),
    ("🧑", "Combien de dents a un adulte, avec les dents de sagesse ?", ["Trente-deux", "Vingt", "Quarante", "Douze"], 0, "Trente-deux", "Trente-deux dents en tout !", ""),
    ("🪥", "Combien de fois par jour conseille-t-on de se brosser les dents ?", ["Deux fois", "Une fois par semaine", "Dix fois", "Jamais"], 0, "Deux fois", "Au moins deux fois par jour !", ""),
    ("⏱️", "Combien de temps doit durer un bon brossage de dents ?", ["Deux minutes", "Dix secondes", "Une heure", "Une seconde"], 0, "Deux minutes", "Environ deux minutes !", ""),
    ("🐭", "Quel petit animal passe chercher les dents de lait en France ?", ["La petite souris", "Le lapin", "Le hibou", "Le chat"], 0, "Petite souris", "C'est la petite souris !", ""),
    ("😁", "Comment appelle-t-on les dents pointues sur les côtés de la bouche ?", ["Les canines", "Les molaires", "Les incisives", "Les gencives"], 0, "Canines", "Ce sont les canines !", ""),
    ("🦷", "Comment s'appellent les grosses dents du fond qui écrasent la nourriture ?", ["Les molaires", "Les canines", "Les incisives", "Les crocs"], 0, "Molaires", "Ce sont les molaires !", ""),
    ("🌱", "Vers quel âge les enfants commencent-ils à perdre leurs dents de lait ?", ["Six ans", "Un an", "Quinze ans", "Trente ans"], 0, "Six ans", "Vers six ans !", ""),
    ("🦈", "Quel animal peut avoir des milliers de dents au cours de sa vie ?", ["Le requin", "La vache", "Le poisson rouge", "La tortue"], 0, "Requin", "C'est le requin, ses dents repoussent sans arrêt !", ""),
    ("🧵", "Quel fil sert à nettoyer entre les dents ?", ["Le fil dentaire", "Le fil à coudre", "Le fil de fer", "Le fil électrique"], 0, "Fil dentaire", "C'est le fil dentaire !", ""),
])
