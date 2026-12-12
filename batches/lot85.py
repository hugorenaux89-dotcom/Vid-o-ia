import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("bd_qcm", "BANDE DESSINÉE", "💬", ["💬", "📚", "✏️", "🦸", "💥"], "QUE SAIS-TU\nDE LA BD ?",
    "Dix questions sur la bande dessinée. Ouvre grand tes bulles !", [
    ("✏️", "Qui a créé Tintin ?", ["Hergé", "Goscinny", "Franquin", "Morris"], 0, "Hergé", "C'est Hergé !", ""),
    ("🐶", "Comment s'appelle le chien de Tintin ?", ["Milou", "Idéfix", "Rantanplan", "Bill"], 0, "Milou", "C'est Milou !", ""),
    ("🐕", "Comment s'appelle le petit chien d'Obélix ?", ["Idéfix", "Milou", "Pif", "Snoopy"], 0, "Idéfix", "C'est Idéfix !", ""),
    ("🤠", "Quel cow-boy tire plus vite que son ombre ?", ["Lucky Luke", "Buffalo Bill", "Billy the Kid", "Calamity Jane"], 0, "Lucky Luke", "C'est Lucky Luke !", ""),
    ("🐈", "Quel gaffeur célèbre a un chat et une mouette ?", ["Gaston Lagaffe", "Spirou", "Achille Talon", "Boule"], 0, "Gaston Lagaffe", "C'est Gaston Lagaffe !", ""),
    ("🍄", "Dans quelles maisons vivent les Schtroumpfs ?", ["Des champignons", "Des arbres", "Des citrouilles", "Des fleurs"], 0, "Champignons", "Dans des champignons !", ""),
    ("💬", "Comment appelle-t-on l'endroit où parlent les personnages ?", ["Une bulle", "Une case", "Une planche", "Une vignette"], 0, "Bulle", "C'est une bulle !", ""),
    ("🇧🇪", "Quel pays est surnommé le pays de la BD ?", ["La Belgique", "Le Japon", "Les États-Unis", "L'Italie"], 0, "Belgique", "C'est la Belgique !", ""),
    ("🦸", "Comment appelle-t-on la BD américaine de super-héros ?", ["Le comics", "Le manga", "Le roman-photo", "Le fanzine"], 0, "Comics", "C'est le comics !", ""),
    ("🏆", "Dans quelle ville a lieu le grand festival de la BD en France ?", ["Angoulême", "Cannes", "Avignon", "Lyon"], 0, "Angoulême", "C'est à Angoulême !", ""),
])

vf("escargots_vf", "VRAI OU FAUX", "🐌", ["🐌", "🥬", "🌧️", "🐚", "🍃"], "VRAI OU FAUX :\nLES ESCARGOTS !",
   "Vrai ou faux, spécial escargots. Prends ton temps !", [
    ("🌧️", "Les escargots sortent surtout quand il pleut.", True, "Ils ont besoin d'humidité !", ""),
    ("👀", "Les yeux de l'escargot sont au bout de ses grandes cornes.", True, "Il peut même les rentrer !", ""),
    ("😴", "Un escargot peut dormir pendant plusieurs mois.", True, "Il se cache dans sa coquille quand il fait sec ou froid !", ""),
    ("🐚", "Un escargot peut sortir de sa coquille et vivre sans elle.", False, "La coquille fait partie de son corps !", ""),
    ("👂", "Les escargots entendent très bien.", False, "Ils n'ont pas d'oreilles, ils sont sourds !", ""),
    ("🌀", "La plupart des coquilles d'escargot tournent vers la droite.", True, "Les coquilles tournées à gauche sont très rares !", ""),
    ("💧", "L'escargot avance en glissant sur sa bave.", True, "Ça le protège même sur une lame tranchante !", ""),
    ("🏎️", "Un escargot avance à environ un mètre par minute.", False, "C'est bien moins : quelques centimètres par minute !", ""),
    ("🍽️", "En France, on mange des escargots au beurre persillé.", True, "Surtout en Bourgogne !", ""),
    ("🧬", "Un escargot est à la fois mâle et femelle.", True, "On dit qu'il est hermaphrodite !", ""),
])

emo("peinture_emojis", "PEINTURE", "🎨", ["🎨", "🖌️", "🖼️", "✏️", "🌈"], "10 OBJETS\nDU PEINTRE !",
    "Dix objets de l'atelier du peintre cachés dans les émojis. À tes pinceaux !", "QUOI ?", [
    ("🖌️🎨💧", "Pinceau", "LE\nPINCEAU", "C'est le pinceau !"),
    ("🎨🟡🔴", "Palette", "LA\nPALETTE", "C'est la palette !"),
    ("🖼️🔺🦵", "Chevalet", "LE\nCHEVALET", "C'est le chevalet !"),
    ("⬜🖼️🧵", "Toile", "LA TOILE", "C'est la toile !"),
    ("🧪🎨🔵", "Tube de peinture", "LE TUBE\nDE PEINTURE", "C'est le tube de peinture !"),
    ("💧🎨🌸", "Aquarelle", "L'AQUARELLE", "C'est l'aquarelle !"),
    ("⚫🪵✏️", "Fusain", "LE FUSAIN", "C'est le fusain !"),
    ("🖼️🟫✨", "Cadre", "LE CADRE", "C'est le cadre doré !"),
    ("🧑‍🎨🧥🎨", "Blouse", "LA BLOUSE\nDU PEINTRE", "C'est la blouse du peintre !"),
    ("🫙💧🖌️", "Pot d'eau", "LE POT\nD'EAU", "C'est le pot d'eau pour rincer !"),
])

qcm("joueurs_sport_qcm", "SPORTS", "🏟️", ["🏟️", "⚽", "🏀", "🏐", "🏒"], "COMBIEN\nDE JOUEURS ?",
    "Dix sports, trouve combien de joueurs par équipe sur le terrain. Échauffe-toi !", [
    ("🏈", "Combien de joueurs par équipe au football américain, sur le terrain ?", ["11", "9", "13", "15"], 0, "11", "Onze joueurs !", ""),
    ("🤾", "Combien de joueurs par équipe au handball, gardien compris ?", ["7", "6", "8", "5"], 0, "7", "Sept joueurs !", ""),
    ("🏒", "Combien de joueurs par équipe au hockey sur glace, sur la glace ?", ["6", "5", "7", "11"], 0, "6", "Six joueurs !", ""),
    ("⚾", "Combien de joueurs par équipe au baseball, sur le terrain ?", ["9", "11", "7", "10"], 0, "9", "Neuf joueurs !", ""),
    ("🤽", "Combien de joueurs par équipe au water-polo, dans l'eau ?", ["7", "6", "5", "9"], 0, "7", "Sept joueurs !", ""),
    ("🏏", "Combien de joueurs par équipe au cricket ?", ["11", "9", "13", "15"], 0, "11", "Onze joueurs !", ""),
    ("🏉", "Combien de joueurs par équipe au rugby à sept ?", ["7", "13", "15", "5"], 0, "7", "Sept, comme son nom l'indique !", ""),
    ("🏑", "Combien de joueurs par équipe au hockey sur gazon ?", ["11", "6", "9", "7"], 0, "11", "Onze joueurs !", ""),
    ("🥏", "Combien de joueurs par équipe à l'ultimate, avec un frisbee ?", ["7", "5", "11", "4"], 0, "7", "Sept joueurs !", ""),
    ("🏐", "Combien de joueurs par équipe au beach-volley ?", ["2", "4", "6", "3"], 0, "2", "Seulement deux joueurs !", ""),
])
