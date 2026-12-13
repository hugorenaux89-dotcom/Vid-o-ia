import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("cartes_geo_qcm", "CARTES", "🗺️", ["🗺️", "🧭", "🌐", "📍", "🛰️"], "SAIS-TU LIRE\nUNE CARTE ?",
    "Dix questions sur les cartes et la géographie. Sors ta boussole !", [
    ("🌐", "Quelle ligne imaginaire coupe la Terre en deux, nord et sud ?", ["L'équateur", "Le méridien", "Le tropique", "Le cercle polaire"], 0, "Équateur", "C'est l'équateur !", ""),
    ("🇬🇧", "Par quelle ville anglaise passe le méridien zéro ?", ["Greenwich", "Oxford", "Liverpool", "Manchester"], 0, "Greenwich", "C'est Greenwich, près de Londres !", ""),
    ("🧭", "Comment s'appelle le dessin qui montre le nord, le sud, l'est et l'ouest ?", ["La rose des vents", "La légende", "L'échelle", "Le relief"], 0, "Rose des vents", "C'est la rose des vents !", ""),
    ("📏", "Sur une carte, que sert à mesurer l'échelle ?", ["Les distances", "La température", "L'altitude", "L'heure"], 0, "Les distances", "Les distances réelles !", ""),
    ("🔑", "Comment s'appelle l'encadré qui explique les symboles d'une carte ?", ["La légende", "Le titre", "L'index", "La boussole"], 0, "Légende", "C'est la légende !", ""),
    ("↕️", "La latitude indique la position…", ["Nord ou sud", "Est ou ouest", "En hauteur", "Sous la mer"], 0, "Nord ou sud", "Nord ou sud de l'équateur !", ""),
    ("☀️", "Comment s'appelle la ligne au nord de l'équateur où le soleil passe au zénith ?", ["Le tropique du Cancer", "Le tropique du Capricorne", "Le cercle arctique", "Le méridien"], 0, "Tropique du Cancer", "C'est le tropique du Cancer !", ""),
    ("🏔️", "Sur une carte, que montrent les courbes de niveau ?", ["Le relief", "Les routes", "Les villes", "Les frontières"], 0, "Le relief", "Elles montrent le relief !", ""),
    ("🌍", "Comment appelle-t-on une moitié de la Terre ?", ["Un hémisphère", "Un continent", "Un pôle", "Un fuseau"], 0, "Hémisphère", "Un hémisphère !", ""),
    ("🕐", "En combien de fuseaux horaires principaux divise-t-on la Terre ?", ["24", "12", "36", "48"], 0, "24", "Vingt-quatre, comme les heures !", ""),
])

vf("meduses_vf", "VRAI OU FAUX", "🪼", ["🪼", "🌊", "💡", "🐢", "🌀"], "VRAI OU FAUX :\nLES MÉDUSES !",
   "Vrai ou faux, spécial méduses. Attention aux piqûres !", [
    ("🧠", "Les méduses n'ont pas de cerveau.", True, "Ni cerveau, ni cœur, ni os !", ""),
    ("💧", "Une méduse est composée à plus de quatre-vingt-quinze pour cent d'eau.", True, "Elle est presque transparente !", ""),
    ("🦕", "Les méduses existaient déjà avant les dinosaures.", True, "Depuis des centaines de millions d'années !", ""),
    ("♾️", "Il existe une méduse qui peut redevenir jeune.", True, "On la surnomme la méduse immortelle !", ""),
    ("💡", "Certaines méduses brillent dans le noir.", True, "C'est la bioluminescence !", ""),
    ("🐢", "Les tortues de mer mangent des méduses.", True, "C'est un de leurs plats préférés !", ""),
    ("🏊", "Les méduses nagent très vite pour chasser.", False, "Elles se laissent surtout porter par le courant !", ""),
    ("🐟", "La méduse est un poisson.", False, "Ce n'est pas du tout un poisson !", ""),
    ("📏", "Certaines méduses ont des filaments de plus de trente mètres.", True, "Plus long qu'une baleine bleue !", ""),
    ("🏖️", "Une méduse échouée sur la plage ne peut plus piquer.", False, "Elle peut encore piquer, ne la touche pas !", ""),
])

emo("sports_nautiques_emojis", "SPORTS NAUTIQUES", "🏄", ["🏄", "🚣", "⛵", "🌊", "🪁"], "10 SPORTS\nNAUTIQUES !",
    "Dix sports nautiques cachés dans les émojis. Tous à l'eau !", "QUEL SPORT ?", [
    ("🏄🛶🧍", "Paddle", "LE\nPADDLE", "C'est le paddle !"),
    ("🪁🏄💨", "Kitesurf", "LE\nKITESURF", "C'est le kitesurf !"),
    ("🚣🚣🏁", "Aviron", "L'AVIRON", "C'est l'aviron !"),
    ("⛵🏄🌬️", "Planche à voile", "LA PLANCHE\nÀ VOILE", "C'est la planche à voile !"),
    ("🚤🎿🌊", "Ski nautique", "LE SKI\nNAUTIQUE", "C'est le ski nautique !"),
    ("🛶🌊🪨", "Rafting", "LE\nRAFTING", "C'est le rafting !"),
    ("🤿🐠🫧", "Snorkeling", "LE\nSNORKELING", "C'est le snorkeling, avec un tuba !"),
    ("🚤🏂🌊", "Wakeboard", "LE\nWAKEBOARD", "C'est le ouèkbord !"),
    ("🩱🎶💧", "Natation artistique", "LA NATATION\nARTISTIQUE", "C'est la natation artistique !"),
    ("🏄🌊🟨", "Bodyboard", "LE\nBODYBOARD", "C'est le bodybord !"),
])

qcm("mesures_anciennes_qcm", "MESURES", "📏", ["📏", "⚖️", "🦶", "🧭", "⛵"], "MESURES\nD'AUTREFOIS !",
    "Dix questions sur les mesures d'autrefois. Remonte le temps !", [
    ("💪", "Quelle mesure ancienne correspondait à la longueur de l'avant-bras ?", ["La coudée", "La toise", "La lieue", "Le pied"], 0, "Coudée", "C'est la coudée !", ""),
    ("🧍", "Quelle mesure correspondait à la hauteur d'un homme, environ deux mètres ?", ["La toise", "La coudée", "Le pouce", "L'once"], 0, "Toise", "C'est la toise !", ""),
    ("🚶", "Quelle distance correspondait à environ une heure de marche ?", ["La lieue", "Le mille", "La toise", "L'arpent"], 0, "Lieue", "C'est la lieue, environ quatre kilomètres !", ""),
    ("⛵", "En mer, on mesure la vitesse des bateaux en…", ["Nœuds", "Kilomètres", "Lieues", "Brasses"], 0, "Nœuds", "On compte en nœuds, comme les marins !", ""),
    ("🌊", "Combien mesure environ un mille marin ?", ["1 852 mètres", "1 000 mètres", "500 mètres", "3 000 mètres"], 0, "1 852 m", "Mille huit cent cinquante-deux mètres !", ""),
    ("🦶", "Combien mesure environ un pied anglais ?", ["30 centimètres", "1 mètre", "10 centimètres", "50 centimètres"], 0, "30 cm", "Environ trente centimètres !", ""),
    ("🌾", "Quelle ancienne mesure servait pour la surface des champs ?", ["L'arpent", "La lieue", "La pinte", "L'once"], 0, "Arpent", "C'est l'arpent !", ""),
    ("🇫🇷", "Quel pays a inventé le système métrique ?", ["La France", "L'Angleterre", "L'Allemagne", "L'Italie"], 0, "France", "La France, à la Révolution !", ""),
    ("⚖️", "Une livre ancienne pesait environ…", ["Un demi-kilo", "Un kilo", "Dix grammes", "Cinq kilos"], 0, "Un demi-kilo", "Environ un demi-kilo !", ""),
    ("🏊", "Au départ, que mesurait une brasse ?", ["L'écart des bras tendus", "La longueur d'une piscine", "Un pas", "Un doigt"], 0, "Bras tendus", "L'écart entre les bras tendus !", ""),
])
