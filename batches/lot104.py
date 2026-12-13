import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("mots_familiers_qcm", "LANGAGE", "🗣️", ["🗣️", "📖", "😎", "🎩", "🔤"], "TRADUIS LE\nMOT FAMILIER !",
    "Dix mots familiers, trouve le mot courant. Attention à ton langage !", [
    ("🚗", "Quel est le mot courant pour « bagnole » ?", ["Voiture", "Vélo", "Bateau", "Camion"], 0, "Voiture", "Une bagnole, c'est une voiture !", ""),
    ("💼", "Quel est le mot courant pour « boulot » ?", ["Travail", "Gâteau", "Ballon", "Bureau"], 0, "Travail", "Le boulot, c'est le travail !", ""),
    ("💶", "Quel est le mot courant pour « fric » ?", ["Argent", "Frites", "Froid", "Fromage"], 0, "Argent", "Le fric, c'est l'argent !", ""),
    ("👞", "Quel est le mot courant pour « godasses » ?", ["Chaussures", "Chaussettes", "Gants", "Bonnets"], 0, "Chaussures", "Les godasses, ce sont les chaussures !", ""),
    ("📚", "Quel est le mot courant pour « bouquin » ?", ["Livre", "Bouquet", "Bonbon", "Cahier"], 0, "Livre", "Un bouquin, c'est un livre !", ""),
    ("👦", "Quel est le mot courant pour « frangin » ?", ["Frère", "Cousin", "Voisin", "Copain"], 0, "Frère", "Un frangin, c'est un frère !", ""),
    ("🍽️", "Quel est le mot courant pour « bouffer » ?", ["Manger", "Souffler", "Bouger", "Boire"], 0, "Manger", "Quand on bouffe, on mange !", ""),
    ("😴", "Quel est le mot courant pour « roupiller » ?", ["Dormir", "Rouler", "Courir", "Ronfler"], 0, "Dormir", "Roupiller, c'est dormir !", ""),
    ("🧒", "Quel est le mot courant pour « gamin » ?", ["Enfant", "Gâteau", "Gardien", "Grand-père"], 0, "Enfant", "Un gamin, c'est un enfant !", ""),
    ("🏠", "Quel est le mot courant pour « baraque » ?", ["Maison", "Barque", "Barrière", "Baguette"], 0, "Maison", "Une baraque, c'est une maison !", ""),
])

vf("chameaux_vf", "VRAI OU FAUX", "🐫", ["🐫", "🏜️", "☀️", "💧", "🌵"], "VRAI OU FAUX :\nLES CHAMEAUX !",
   "Vrai ou faux, spécial chameaux. En route dans le désert !", [
    ("💧", "Un chameau peut boire plus de cent litres d'eau en quelques minutes.", True, "Il fait le plein d'un coup !", ""),
    ("👁️", "Le chameau a deux rangées de cils.", True, "Pour protéger ses yeux du sable !", ""),
    ("👃", "Le chameau peut fermer ses narines.", True, "Pour bloquer le sable pendant les tempêtes !", ""),
    ("🌍", "Les chameaux vivent seulement en Afrique.", False, "Le chameau à deux bosses vit en Asie !", ""),
    ("😤", "Un chameau énervé peut cracher.", True, "Un mélange de salive et de nourriture, beurk !", ""),
    ("🥛", "On peut boire du lait de chamelle.", True, "On en boit dans de nombreux pays du désert !", ""),
    ("🥵", "Le chameau transpire beaucoup quand il fait chaud.", False, "Il transpire très peu, pour garder son eau !", ""),
    ("🐴", "Le chameau a des sabots durs, comme le cheval.", False, "Il a de larges coussinets pour ne pas s'enfoncer dans le sable !", ""),
    ("👶", "Le bébé chameau naît sans vraie bosse.", True, "Sa bosse grandit quand il commence à manger !", ""),
    ("🌡️", "La température du chameau change dans la journée.", True, "Ça l'aide à économiser son eau !", ""),
])

r = random.Random(2030)
calcul(21, r)
suites(14, r)
