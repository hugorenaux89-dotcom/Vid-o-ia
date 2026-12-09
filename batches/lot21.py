import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("rois_reines_qcm", "ROIS & REINES", "👑", ["👑", "🏰", "⚜️", "🗡️", "💎"], "10 QUESTIONS SUR\nLES ROIS ET REINES !",
    "Dix questions sur les rois et les reines. Votre Majesté est prête ?", [
    ("👑", "Qui était le roi de France pendant la Révolution ?", ["Louis Quatorze", "Louis Seize", "Henri Quatre", "Charles Dix"], 1, "Louis XVI", "Louis Seize !", ""),
    ("🇬🇧", "Quelle reine a régné soixante-dix ans au Royaume-Uni ?", ["Victoria", "Élisabeth Deux", "Anne", "Marie"], 1, "Élisabeth II", "Élisabeth Deux !", "1952-2022."),
    ("🏰", "Qui a fait construire Versailles en grand ?", ["Louis Treize", "Louis Quatorze", "Louis Quinze", "François Premier"], 1, "Louis XIV", "Louis Quatorze !", ""),
    ("🐍", "Quelle reine d'Égypte est célèbre pour sa beauté ?", ["Néfertiti", "Cléopâtre", "Hatchepsout", "Isis"], 1, "Cléopâtre", "Cléopâtre !", ""),
    ("🍰", "Quelle reine de France était autrichienne ?", ["Marie-Antoinette", "Catherine de Médicis", "Anne d'Autriche", "Aliénor d'Aquitaine"], 0, "Marie-Antoinette", "Marie-Antoinette !", "Anne d'Autriche était espagnole de naissance."),
    ("⚔️", "Quel roi est célèbre pour sa Table ronde ?", ["Richard Cœur de Lion", "Arthur", "Charlemagne", "Clovis"], 1, "Arthur", "Le roi Arthur !", ""),
    ("👑", "Qui a été sacré empereur en l'an huit cents ?", ["Clovis", "Charlemagne", "Pépin le Bref", "Hugues Capet"], 1, "Charlemagne", "Charlemagne !", ""),
    ("🐔", "Quel roi voulait « une poule au pot » chaque dimanche ?", ["Louis Quatorze", "Henri Quatre", "François Premier", "Saint Louis"], 1, "Henri IV", "Henri Quatre !", ""),
    ("🎨", "Quel roi a accueilli Léonard de Vinci en France ?", ["Louis Douze", "François Premier", "Henri Deux", "Charles Huit"], 1, "François Ier", "François Premier !", ""),
    ("🇫🇷", "Qui fut le dernier roi des Français ?", ["Louis Seize", "Charles Dix", "Louis-Philippe", "Napoléon Trois"], 2, "Louis-Philippe", "Louis-Philippe !", "1830-1848."),
])

vf("musique_vf", "VRAI OU FAUX", "🎶", ["🎶", "🎸", "🎤", "🎧", "🎹"], "VRAI OU FAUX :\nSPÉCIAL MUSIQUE !",
   "Vrai ou faux, spécial musique. Monte le son !", [
    ("🎹", "Le piano est un instrument à cordes frappées.", True, "Des marteaux frappent les cordes !", ""),
    ("🎻", "Un violon a quatre cordes.", True, "Quatre cordes !", ""),
    ("🎤", "La Marseillaise a été écrite à Marseille.", False, "À Strasbourg !", "1792, Strasbourg."),
    ("🐋", "Les baleines chantent.", True, "Surtout les baleines à bosse !", ""),
    ("🎵", "Une portée de musique a cinq lignes.", True, "Cinq lignes !", ""),
    ("🎸", "La guitare électrique a été inventée avant la télévision.", False, "Presque en même temps, mais après !", "TV 1926, guitare électrique ~1931."),
    ("🥁", "Le xylophone est un instrument à vent.", False, "C'est une percussion !", ""),
    ("🎼", "Beethoven a composé alors qu'il était sourd.", True, "Sa Neuvième symphonie !", ""),
    ("🌍", "La fête de la musique a été créée en France.", True, "En mille neuf cent quatre-vingt-deux !", ""),
    ("🎺", "Le saxophone a été inventé par un Belge.", True, "Adolphe Sax !", ""),
])

emo("animaux_emojis_2", "ANIMAUX MYSTÈRE", "🦊", ["🦊", "🦉", "🐊", "🦩", "🐿️"], "10 ANIMAUX CACHÉS\nDANS DES EMOJIS !",
    "Dix animaux cachés dans des émojis. Prêt ?", "QUEL EST\nCET ANIMAL ?", [
    ("🐄🦓", "Okapi ?", "LE ZÉBU ?\nNON : L'OKAPI", "L'okapi ! Cousin de la girafe !"),
], ) if False else None

emo("animaux_emojis_2", "ANIMAUX MYSTÈRE", "🦊", ["🦊", "🦉", "🐊", "🦩", "🐿️"], "10 ANIMAUX CACHÉS\nDANS DES EMOJIS !",
    "Dix animaux cachés dans des émojis. Prêt ?", "QUEL EST\nCET ANIMAL ?", [
    ("🐱🐟", "Poisson-chat", "POISSON-CHAT", "Le poisson-chat !"),
    ("🗡️🐟", "Espadon", "ESPADON", "L'espadon !"),
    ("🦅👑", "Aigle royal", "AIGLE ROYAL", "L'aigle royal !"),
    ("🐻⚪❄️", "Ours polaire", "OURS POLAIRE", "L'ours polaire !"),
    ("🐟🎈", "Poisson-globe", "POISSON-\nGLOBE", "Le poisson-globe !"),
    ("🐍🔔", "Serpent sonnette", "SERPENT\nÀ SONNETTE", "Le serpent à sonnette !"),
    ("🐒🔴🍑", "Babouin", "BABOUIN", "Le babouin !"),
    ("🦋🌙", "Papillon nuit", "PAPILLON\nDE NUIT", "Le papillon de nuit !"),
    ("🐟🪚", "Poisson-scie", "POISSON-SCIE", "Le poisson-scie !"),
    ("🦎🐉🏝️", "Komodo", "DRAGON\nDE KOMODO", "Le dragon de Komodo !"),
])
