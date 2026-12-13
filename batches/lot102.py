import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("comparaisons_qcm", "EXPRESSIONS", "🐒", ["🐒", "🦚", "🐌", "🐂", "🗣️"], "COMPLÈTE\nL'EXPRESSION !",
    "Dix expressions avec des animaux à compléter. Malin comme... toi ?", [
    ("🐒", "Complète : « Malin comme un… »", ["Singe", "Poisson", "Mouton", "Hibou"], 0, "Singe", "Malin comme un singe !", ""),
    ("🫏", "Complète : « Têtu comme une… »", ["Mule", "Poule", "Vache", "Chèvre"], 0, "Mule", "Têtu comme une mule !", ""),
    ("🦚", "Complète : « Fier comme un… »", ["Paon", "Canard", "Lapin", "Chat"], 0, "Paon", "Fier comme un paon !", ""),
    ("🐦", "Complète : « Bavard comme une… »", ["Pie", "Carpe", "Taupe", "Tortue"], 0, "Pie", "Bavard comme une pie !", ""),
    ("🐑", "Complète : « Doux comme un… »", ["Agneau", "Loup", "Ours", "Taureau"], 0, "Agneau", "Doux comme un agneau !", ""),
    ("🐂", "Complète : « Fort comme un… »", ["Bœuf", "Moineau", "Escargot", "Poussin"], 0, "Bœuf", "Fort comme un bœuf !", ""),
    ("🐟", "Complète : « Muet comme une… »", ["Carpe", "Pie", "Cigale", "Grenouille"], 0, "Carpe", "Muet comme une carpe !", ""),
    ("🕳️", "Complète : « Myope comme une… »", ["Taupe", "Chouette", "Girafe", "Abeille"], 0, "Taupe", "Myope comme une taupe !", ""),
    ("🐌", "Complète : « Lent comme un… »", ["Escargot", "Guépard", "Lièvre", "Cheval"], 0, "Escargot", "Lent comme un escargot !", ""),
    ("😴", "Complète : « Dormir comme un… »", ["Loir", "Coq", "Moustique", "Perroquet"], 0, "Loir", "Dormir comme un loir !", ""),
])

vf("paresseux_vf", "VRAI OU FAUX", "🦥", ["🦥", "🌳", "🍃", "💤", "🌎"], "VRAI OU FAUX :\nLES PARESSEUX !",
   "Vrai ou faux, spécial paresseux. Prends ton temps pour répondre !", [
    ("⬇️", "Le paresseux descend de son arbre environ une fois par semaine.", True, "Juste pour faire ses besoins !", ""),
    ("🟩", "Des algues vertes poussent dans les poils du paresseux.", True, "Ça l'aide à se camoufler !", ""),
    ("🏊", "Le paresseux est incapable de nager.", False, "Il nage plutôt bien !", ""),
    ("🌎", "Le paresseux vit en Afrique.", False, "Il vit en Amérique centrale et en Amérique du Sud !", ""),
    ("🍃", "Le paresseux mange surtout des feuilles.", True, "Des feuilles qu'il digère très lentement !", ""),
    ("🪝", "Le paresseux reste accroché à sa branche même en dormant.", True, "Ses griffes le tiennent comme des crochets !", ""),
    ("🏃", "Un paresseux peut courir à vingt kilomètres à l'heure.", False, "Il avance de quelques mètres par minute !", ""),
    ("✌️", "Il existe des paresseux à deux doigts et à trois doigts.", True, "Ce sont deux familles différentes !", ""),
    ("🔄", "Le paresseux peut tourner beaucoup la tête, comme une chouette.", True, "Il a des vertèbres en plus dans le cou !", ""),
    ("🙃", "Le paresseux passe une grande partie de sa vie la tête en bas.", True, "Il mange et dort suspendu !", ""),
])

r = random.Random(2028)
calcul(19, r)
suites(12, r)
