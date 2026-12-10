import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("villes_france_qcm", "VILLES DE FRANCE", "🇫🇷", ["🇫🇷", "🏙️", "🥐", "🗼", "🧀"], "10 QUESTIONS SUR\nLES VILLES DE FRANCE !",
    "Dix questions sur les villes de France. C'est parti !", [
    ("🗼", "Dans quelle ville se trouve la tour Eiffel ?", ["Lyon", "Paris", "Marseille", "Lille"], 1, "Paris", "Paris !", ""),
    ("⚓", "Quelle ville est le plus grand port de France sur la Méditerranée ?", ["Marseille", "Nice", "Brest", "Bordeaux"], 0, "Marseille", "Marseille !", ""),
    ("🍷", "Quelle ville est célèbre pour son vin et sa place de la Bourse ?", ["Bordeaux", "Dijon", "Reims", "Tours"], 0, "Bordeaux", "Bordeaux !", ""),
    ("💡", "Quelle ville organise la fête des Lumières ?", ["Lyon", "Lille", "Nantes", "Rennes"], 0, "Lyon", "Lyon !", ""),
    ("🚀", "Quelle ville est surnommée la ville rose ?", ["Toulouse", "Montpellier", "Albi", "Pau"], 0, "Toulouse", "Toulouse !", ""),
    ("🇪🇺", "Quelle ville accueille le Parlement européen ?", ["Strasbourg", "Metz", "Nancy", "Colmar"], 0, "Strasbourg", "Strasbourg !", ""),
    ("🥂", "Quelle ville est la capitale du champagne ?", ["Reims", "Troyes", "Amiens", "Rouen"], 0, "Reims", "Reims !", ""),
    ("🐘", "Dans quelle ville se trouve le Grand Éléphant mécanique ?", ["Nantes", "Angers", "Brest", "Caen"], 0, "Nantes", "Nantes !", ""),
    ("🔥", "Dans quelle ville Jeanne d'Arc a-t-elle été brûlée ?", ["Orléans", "Rouen", "Reims", "Paris"], 1, "Rouen", "Rouen ! En mille quatre cent trente et un !", ""),
    ("🌹", "Quelle ville a le plus d'habitants après Paris ?", ["Lyon", "Marseille", "Toulouse", "Nice"], 1, "Marseille", "Marseille !", ""),
])

txt("couleurs_melanges", "MÉLANGE DE COULEURS", "🎨", ["🎨", "🖌️", "🌈", "🖍️", "🎨"], "10 MÉLANGES\nDE COULEURS !",
    "Dix mélanges de couleurs en peinture. Quelle couleur on obtient ?", "QUELLE\nCOULEUR ?", [
    ("🟦 + 🟨", "Bleu plus jaune ?", "🟩", "Vert", "VERT", "Vert !", "Bleu + Jaune = Vert"),
    ("🟥 + 🟨", "Rouge plus jaune ?", "🟧", "Orange", "ORANGE", "Orange !", "Rouge + Jaune = Orange"),
    ("🟥 + 🟦", "Rouge plus bleu ?", "🟪", "Violet", "VIOLET", "Violet !", "Rouge + Bleu = Violet"),
    ("🟥 + ⬜", "Rouge plus blanc ?", "🌸", "Rose", "ROSE", "Rose !", "Rouge + Blanc = Rose"),
    ("⬛ + ⬜", "Noir plus blanc ?", "🐘", "Gris", "GRIS", "Gris !", "Noir + Blanc = Gris"),
    ("🟦 + ⬜", "Bleu plus blanc ?", "💧", "Bleu clair", "BLEU CLAIR", "Bleu clair !", "Bleu + Blanc = Bleu clair"),
    ("🟧 + ⬛", "Orange plus noir ?", "🟫", "Marron", "MARRON", "Marron !", "Orange + Noir = Marron"),
    ("🟥 + 🟩", "Rouge plus vert ?", "🟫", "Marron", "MARRON", "Marron ! Des couleurs complémentaires !", "Rouge + Vert = Marron"),
    ("🟨 + ⬜", "Jaune plus blanc ?", "🟨", "Jaune pâle", "JAUNE PÂLE", "Ça donne un jaune tout pâle, presque crème !", "Jaune + Blanc = Jaune pâle"),
    ("🟦 + 🟨 + 🟥", "Le dernier ! Les trois couleurs primaires ?", "🟫", "Marron", "MARRON", "Un marron foncé, presque noir !", "Les 3 primaires = Marron foncé"),
], size=110)

vf("metiers_vf", "VRAI OU FAUX", "👷", ["👷", "👩‍⚕️", "👨‍🍳", "👮", "👩‍🚀"], "VRAI OU FAUX :\nLES MÉTIERS !",
   "Vrai ou faux, spécial métiers. Au boulot !", [
    ("👨‍🍳", "La toque d'un chef cuisinier a souvent cent plis.", True, "Selon la tradition, pour cent façons de cuire un œuf !", ""),
    ("🦷", "Un orthodontiste soigne les pieds.", False, "Il redresse les dents !", ""),
    ("🐴", "Un maréchal-ferrant pose des fers aux chevaux.", True, "Exactement !", ""),
    ("🌍", "Un cartographe dessine des cartes.", True, "Des cartes géographiques !", ""),
    ("🍯", "Un apiculteur élève des abeilles.", True, "Pour le miel !", ""),
    ("👟", "Un cordonnier fabrique des cordes.", False, "Il répare les chaussures !", ""),
    ("🦴", "Un paléontologue étudie les fossiles.", True, "Comme les dinosaures !", ""),
    ("👁️", "Un ophtalmologue soigne les oreilles.", False, "Il soigne les yeux !", ""),
    ("🍇", "Un viticulteur cultive la vigne.", True, "Pour le raisin et le vin !", ""),
    ("🎻", "Un luthier fabrique des instruments à cordes.", True, "Violons, guitares !", ""),
])

qcm("calendrier_qcm", "CALENDRIER", "📅", ["📅", "⏰", "🗓️", "⌛", "🌗"], "10 QUESTIONS\nSUR LE CALENDRIER !",
    "Dix questions sur le temps et le calendrier. Top chrono !", [
    ("📅", "Combien y a-t-il de mois dans une année ?", ["10", "11", "12", "13"], 2, "12", "Douze !", ""),
    ("🗓️", "Combien de jours compte une année bissextile ?", ["364", "365", "366", "367"], 2, "366", "Trois cent soixante-six !", ""),
    ("⏰", "Combien de minutes y a-t-il dans une heure ?", ["30", "60", "100", "120"], 1, "60", "Soixante !", ""),
    ("❄️", "Quel est le mois le plus court ?", ["Janvier", "Février", "Avril", "Novembre"], 1, "Février", "Février !", ""),
    ("☀️", "En quel mois commence l'été ?", ["Mai", "Juin", "Juillet", "Août"], 1, "Juin", "Juin ! Le vingt et un environ !", ""),
    ("🗓️", "Combien de semaines y a-t-il environ dans une année ?", ["48", "50", "52", "56"], 2, "52", "Cinquante-deux !", ""),
    ("⌛", "Combien de secondes dans une heure ?", ["600", "3600", "6000", "360"], 1, "3600", "Trois mille six cents !", ""),
    ("🌗", "Combien de jours dure environ un cycle de la Lune ?", ["7", "15", "29", "40"], 2, "29", "Environ vingt-neuf jours et demi !", ""),
    ("🏛️", "Quel empereur a donné son nom au mois de juillet ?", ["Auguste", "Jules César", "Néron", "Trajan"], 1, "Jules César", "Jules César !", ""),
    ("📆", "Combien d'heures y a-t-il dans une semaine ?", ["148", "168", "178", "186"], 1, "168", "Cent soixante-huit !", "7 × 24 = 168"),
])
