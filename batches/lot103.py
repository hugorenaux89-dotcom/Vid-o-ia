import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("verlan_qcm", "VERLAN", "🔄", ["🔄", "🗣️", "😎", "🔤", "🤪"], "TU PARLES\nVERLAN ?",
    "Dix mots en verlan. Remets-les à l'endroit !", [
    ("😩", "Que veut dire « relou » ?", ["Lourd", "Rouler", "Loup", "Roux"], 0, "Lourd", "Relou, c'est lourd à l'envers !", ""),
    ("🤨", "Que veut dire « chelou » ?", ["Louche", "Chaud", "Chouette", "Lâche"], 0, "Louche", "Chelou, c'est louche !", ""),
    ("🤯", "Que veut dire « ouf » ?", ["Fou", "Fort", "Fin", "Faux"], 0, "Fou", "Ouf, c'est fou !", ""),
    ("👽", "Que veut dire « zarbi » ?", ["Bizarre", "Rapide", "Zébré", "Barbu"], 0, "Bizarre", "Zarbi, c'est bizarre !", ""),
    ("😠", "Que veut dire « vénère » ?", ["Énervé", "Vendu", "Venu", "Verni"], 0, "Énervé", "Vénère, c'est énervé !", ""),
    ("🇫🇷", "Que veut dire « céfran » ?", ["Français", "Fâché", "Fin", "Facile"], 0, "Français", "Céfran, c'est français !", ""),
    ("🧱", "Que veut dire « laisse béton » ?", ["Laisse tomber", "Laisse le béton", "Laisse passer", "Laisse dormir"], 0, "Laisse tomber", "Laisse béton, c'est laisse tomber !", ""),
    ("🔥", "Que veut dire « chanmé » ?", ["Méchant", "Chantier", "Champion", "Manger"], 0, "Méchant", "Chanmé, c'est méchant, donc génial !", ""),
    ("🚇", "Que veut dire « tromé » ?", ["Métro", "Trop", "Tram", "Mètre"], 0, "Métro", "Le mot tromé, c'est le métro !", ""),
    ("🔄", "Comment s'appelle ce langage qui met les mots à l'envers ?", ["Le verlan", "Le patois", "Le latin", "Le morse"], 0, "Verlan", "Le verlan, c'est l'envers à l'envers !", ""),
])

vf("koalas_vf", "VRAI OU FAUX", "🐨", ["🐨", "🌿", "🇦🇺", "💤", "🌳"], "VRAI OU FAUX :\nLES KOALAS !",
   "Vrai ou faux, spécial koalas. Direction l'Australie !", [
    ("🐻", "Le koala est une sorte d'ours.", False, "C'est un marsupial, comme le kangourou !", ""),
    ("💤", "Le koala peut dormir jusqu'à vingt heures par jour.", True, "Ses feuilles lui donnent très peu d'énergie !", ""),
    ("👆", "Les koalas ont des empreintes digitales proches des nôtres.", True, "Elles se ressemblent énormément !", ""),
    ("👜", "Le bébé koala grandit dans la poche de sa mère.", True, "Pendant environ six mois !", ""),
    ("💧", "Le koala boit beaucoup d'eau chaque jour.", False, "Il trouve presque toute son eau dans les feuilles !", ""),
    ("🌍", "Les koalas sauvages vivent en Afrique.", False, "Ils vivent seulement en Australie !", ""),
    ("👶", "Le bébé koala s'appelle un joey.", True, "Comme le bébé kangourou !", ""),
    ("☠️", "Les feuilles d'eucalyptus sont toxiques pour beaucoup d'animaux.", True, "Le koala, lui, sait les digérer !", ""),
    ("✋", "Le koala a deux pouces sur chaque patte avant.", True, "Parfait pour bien s'agripper aux branches !", ""),
    ("🔊", "Le koala mâle pousse des cris très graves.", True, "On l'entend de très loin !", ""),
])

r = random.Random(2029)
calcul(20, r)
suites(13, r)
