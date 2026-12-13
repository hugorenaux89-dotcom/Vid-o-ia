import sys, os, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from authoring import qcm, vf, emo, txt
from gen_calcul import calcul, suites

qcm("nombres_lettres_qcm", "ORTHOGRAPHE", "🔢", ["🔢", "✍️", "📖", "💯", "🧠"], "SAIS-TU ÉCRIRE\nLES NOMBRES ?",
    "Dix nombres à écrire en lettres. Le piège est dans les détails !", [
    ("8️⃣", "Comment écrit-on 80 en lettres ?", ["Quatre-vingts", "Quatre-vingt", "Quatres-vingts", "Quatre-vingtz"], 0, "Quatre-vingts", "Quatre-vingts, avec un s !", ""),
    ("2️⃣", "Comment écrit-on 200 en lettres ?", ["Deux cents", "Deux cent", "Deux cens", "Deu cents"], 0, "Deux cents", "Deux cents, avec un s !", ""),
    ("🔢", "Comment écrit-on 81 en lettres ?", ["Quatre-vingt-un", "Quatre-vingts-un", "Quatre-vingt-et-un", "Quatrevingt-un"], 0, "Quatre-vingt-un", "Quatre-vingt-un, sans s !", ""),
    ("🎆", "Comment écrit-on 2000 en lettres ?", ["Deux mille", "Deux milles", "Deu mille", "Deux-milles"], 0, "Deux mille", "Deux mille, sans s !", ""),
    ("🃏", "Comment écrit-on 21 en lettres ?", ["Vingt et un", "Vingt-un", "Vint et un", "Vingt-et-uns"], 0, "Vingt et un", "Vingt et un !", ""),
    ("7️⃣", "Comment écrit-on 70 en lettres ?", ["Soixante-dix", "Soixante-dixe", "Soissante-dix", "Seixante-dix"], 0, "Soixante-dix", "Soixante-dix !", ""),
    ("3️⃣", "Comment écrit-on 300 en lettres ?", ["Trois cents", "Trois cent", "Troi cents", "Trois sang"], 0, "Trois cents", "Trois cents, avec un s !", ""),
    ("🔣", "Comment écrit-on 220 en lettres ?", ["Deux cent vingt", "Deux cents vingt", "Deux cent vingts", "Deux cents vingts"], 0, "Deux cent vingt", "Deux cent vingt, sans aucun s !", ""),
    ("🚫", "Quel nombre ne prend jamais de s ?", ["Mille", "Cent", "Vingt", "Million"], 0, "Mille", "Mille, il est invariable !", ""),
    ("💰", "Faut-il un s à « million » dans « deux millions » ?", ["Oui", "Non", "Seulement à l'oral", "Jamais"], 0, "Oui", "Oui, million est un nom !", ""),
])

vf("loutres_vf", "VRAI OU FAUX", "🦦", ["🦦", "🌊", "🐟", "🪨", "💙"], "VRAI OU FAUX :\nLES LOUTRES !",
   "Vrai ou faux, spécial loutres. Plouf !", [
    ("🤝", "Les loutres de mer se tiennent la main pour dormir.", True, "Pour ne pas dériver chacune de son côté !", ""),
    ("🪨", "La loutre de mer se sert de pierres comme outils.", True, "Pour casser les coquillages !", ""),
    ("🧥", "La loutre de mer a une des fourrures les plus épaisses du monde.", True, "Des milliers de poils sur un tout petit carré de peau !", ""),
    ("🔥", "Les loutres de mer ont une épaisse couche de graisse.", False, "C'est leur fourrure qui les garde au chaud !", ""),
    ("🇫🇷", "La loutre d'Europe vit en France.", True, "Le long des rivières !", ""),
    ("🥬", "Les loutres sont végétariennes.", False, "Elles mangent surtout du poisson !", ""),
    ("👶", "Les bébés loutres savent nager dès la naissance.", False, "C'est leur maman qui leur apprend !", ""),
    ("👂", "La loutre peut fermer ses oreilles et son nez sous l'eau.", True, "Pratique pour plonger !", ""),
    ("👜", "La loutre de mer a une poche sous le bras.", True, "Elle y range sa nourriture et sa pierre préférée !", ""),
    ("🛝", "Les loutres adorent jouer et glisser.", True, "Elles font du toboggan dans la boue et la neige !", ""),
])

r = random.Random(2027)
calcul(18, r)
suites(11, r)
