import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("mythologie_qcm", "MYTHOLOGIE", "⚡", ["⚡", "🏛️", "🔱", "🦉", "🐍"], "10 QUESTIONS SUR\nLES DIEUX GRECS !",
    "Dix questions sur la mythologie grecque. Prêt ?", [
    ("⚡", "Qui est le roi des dieux grecs ?", ["Apollon", "Zeus", "Hadès", "Arès"], 1, "Zeus", "Zeus !", ""),
    ("🔱", "Qui est le dieu de la mer ?", ["Poséidon", "Hermès", "Héphaïstos", "Dionysos"], 0, "Poséidon", "Poséidon !", ""),
    ("💀", "Qui règne sur les Enfers ?", ["Hadès", "Zeus", "Arès", "Cronos"], 0, "Hadès", "Hadès !", ""),
    ("🦉", "Quelle déesse a pour symbole la chouette ?", ["Aphrodite", "Héra", "Athéna", "Artémis"], 2, "Athéna", "Athéna !", ""),
    ("❤️", "Qui est la déesse de l'amour ?", ["Héra", "Aphrodite", "Déméter", "Hestia"], 1, "Aphrodite", "Aphrodite !", ""),
    ("🐍", "Quel monstre avait des serpents à la place des cheveux ?", ["La Chimère", "Méduse", "L'Hydre", "Le Sphinx"], 1, "Méduse", "Méduse !", ""),
    ("👟", "Quel dieu messager porte des sandales ailées ?", ["Apollon", "Hermès", "Éros", "Pan"], 1, "Hermès", "Hermès !", ""),
    ("🦶", "Quel héros était invulnérable sauf au talon ?", ["Hercule", "Ulysse", "Achille", "Persée"], 2, "Achille", "Achille !", ""),
    ("🐴", "Comment les Grecs sont-ils entrés dans Troie ?", ["Par un tunnel", "Avec un cheval de bois", "Par la mer", "Avec des échelles"], 1, "Cheval de bois", "Avec un cheval de bois !", ""),
    ("📦", "Qui a ouvert la boîte qui libéra tous les maux du monde ?", ["Pandore", "Perséphone", "Hélène", "Médée"], 0, "Pandore", "Pandore !", ""),
])

vf("insectes_vf", "VRAI OU FAUX", "🐞", ["🐞", "🐝", "🦋", "🐜", "🕷️"], "VRAI OU FAUX :\nSPÉCIAL PETITES BÊTES !",
   "Vrai ou faux, spécial petites bêtes. Ça grouille !", [
    ("🕷️", "L'araignée est un insecte.", False, "C'est un arachnide !", "8 pattes."),
    ("🐝", "Une abeille meurt après avoir piqué un humain.", True, "Son dard reste planté !", "Abeille ouvrière."),
    ("🦋", "Les papillons goûtent avec leurs pattes.", True, "Avec leurs pattes !", ""),
    ("🐜", "Les fourmis dorment.", True, "Par petites siestes !", ""),
    ("🦟", "Seules les femelles moustiques piquent.", True, "Seulement les femelles !", ""),
    ("🐞", "On connaît l'âge d'une coccinelle à ses points.", False, "C'est une légende !", ""),
    ("🪳", "Un cafard peut survivre plusieurs jours sans tête.", True, "Plusieurs jours !", ""),
    ("🐛", "La chenille devient papillon dans une chrysalide.", True, "C'est la métamorphose !", ""),
    ("🦗", "Les grillons chantent avec leur bouche.", False, "Avec leurs ailes !", "Stridulation."),
    ("🐜", "Il y a plus de fourmis que d'humains sur Terre.", True, "Des millions de fois plus !", "~20 millions de milliards."),
])

emo("contes_emojis", "CONTES EN EMOJIS", "📖", ["📖", "🏰", "🧚", "🐺", "👑"], "10 CONTES\nEN EMOJIS !",
    "Dix contes célèbres en émojis. Tu les reconnais ?", "QUEL EST\nCE CONTE ?", [
    ("👧🔴🐺", "Chaperon rouge", "LE PETIT\nCHAPERON ROUGE", "Le Petit Chaperon rouge !"),
    ("🐷🐷🐷🐺", "3 petits", "LES TROIS\nPETITS COCHONS", "Les Trois Petits Cochons !"),
    ("👸🍎😴", "Blanche-Neige", "BLANCHE-NEIGE", "Blanche-Neige !"),
    ("👠🕛🎃", "Cendrillon", "CENDRILLON", "Cendrillon !"),
    ("👦👧🍬🏠", "Hansel", "HANSEL\nET GRETEL", "Hansel et Gretel !"),
    ("🐱👢", "Chat botté", "LE CHAT BOTTÉ", "Le Chat botté !"),
    ("👸💤🌹", "Belle dormant", "LA BELLE\nAU BOIS DORMANT", "La Belle au bois dormant !"),
    ("👃🪵🤥", "Pinocchio", "PINOCCHIO", "Pinocchio !"),
    ("👸🐸💋", "Roi grenouille", "LE ROI\nGRENOUILLE", "Le Roi grenouille !"),
    ("🧔🔵🔑", "Barbe bleue", "BARBE BLEUE", "Barbe bleue !"),
])

qcm("informatique_qcm", "QUIZ TECH", "💻", ["💻", "📱", "🖱️", "🌐", "🤖"], "10 QUESTIONS TECH :\nT'ES UN GEEK ?",
    "Dix questions de tech. T'es un vrai geek ?", [
    ("💾", "Que veut dire « USB » ?", ["Universal Serial Bus", "Ultra Speed Box", "Unit System Base", "Universal Sound Bridge"], 0, "Universal...", "Universal Serial Bus !", ""),
    ("🌐", "Que signifie « www » ?", ["World Wide Web", "Web World Wide", "Wide Web World", "World Web Wire"], 0, "World Wide Web", "World Wide Web !", ""),
    ("🖱️", "Qui a popularisé la souris d'ordinateur ?", ["IBM", "Apple", "Microsoft", "Nokia"], 1, "Apple", "Apple ! Avec le Macintosh !", ""),
    ("📱", "En quelle année est sorti le premier iPhone ?", ["Deux mille cinq", "Deux mille sept", "Deux mille neuf", "Deux mille dix"], 1, "2007", "Deux mille sept !", ""),
    ("🔢", "Combien de bits dans un octet ?", ["Quatre", "Huit", "Seize", "Trente-deux"], 1, "Huit", "Huit !", ""),
    ("🐧", "Quel système a un pingouin pour mascotte ?", ["Windows", "macOS", "Linux", "Android"], 2, "Linux", "Linux ! Il s'appelle Tux !", ""),
    ("📧", "Quel symbole trouve-t-on dans toutes les adresses e-mail ?", ["Le dièse", "L'arobase", "L'esperluette", "Le dollar"], 1, "L'arobase", "L'arobase !", ""),
    ("🤖", "Quel mot désigne un programme malveillant ?", ["Un cookie", "Un malware", "Un pixel", "Un widget"], 1, "Malware", "Un malware !", ""),
    ("🐞", "Pourquoi appelle-t-on une erreur informatique un « bug » ?", ["Un insecte dans une machine", "Un nom d'ingénieur", "Un sigle", "Un bruit de machine"], 0, "Un insecte", "À cause d'un insecte dans une machine !", "Papillon de nuit du Harvard Mark II, 1947 (terme plus ancien)."),
    ("💻", "Quelle entreprise a créé Windows ?", ["Apple", "Google", "Microsoft", "IBM"], 2, "Microsoft", "Microsoft !", ""),
])
