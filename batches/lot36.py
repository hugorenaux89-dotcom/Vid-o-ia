import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "build"))
from authoring import qcm, vf, emo, txt

qcm("dinosaures_qcm", "DINOSAURES", "🦖", ["🦖", "🦕", "🌋", "🦴", "🥚"], "10 QUESTIONS SUR\nLES DINOSAURES !",
    "Dix questions sur les dinosaures. Attention aux crocs !", [
    ("🦖", "Quel dinosaure est surnommé le roi des lézards tyrans ?", ["Le T-rex", "Le vélociraptor", "Le diplodocus", "Le tricératops"], 0, "T-rex", "C'est le Tyrannosaurus rex !", ""),
    ("🦕", "Le diplodocus mangeait surtout...", ["De la viande", "Des plantes", "Des poissons", "Des insectes"], 1, "Des plantes", "Des plantes, c'était un herbivore !", ""),
    ("🦏", "Combien de cornes avait le tricératops ?", ["Une", "Deux", "Trois", "Quatre"], 2, "Trois", "Trois cornes, comme son nom l'indique !", ""),
    ("☄️", "Quel événement a causé la disparition des dinosaures ?", ["Une glaciation", "Une météorite", "Une épidémie", "Les humains"], 1, "Météorite", "Une énorme météorite, il y a soixante-six millions d'années !", ""),
    ("🧑", "Les humains ont-ils vécu en même temps que les dinosaures ?", ["Oui", "Non", "Un peu", "En Afrique seulement"], 1, "Non", "Non, des millions d'années les séparent !", ""),
    ("🐦", "Quels animaux actuels descendent des dinosaures ?", ["Les lézards", "Les oiseaux", "Les crocodiles", "Les serpents"], 1, "Les oiseaux", "Les oiseaux, ce sont des dinosaures !", ""),
    ("🦴", "Comment appelle-t-on un scientifique qui étudie les fossiles ?", ["Un archéologue", "Un paléontologue", "Un géologue", "Un biologiste"], 1, "Paléontologue", "Un paléontologue !", ""),
    ("🛡️", "Quel dinosaure avait une queue en forme de massue ?", ["L'ankylosaure", "Le stégosaure", "Le brachiosaure", "Le spinosaure"], 0, "Ankylosaure", "C'est l'ankylosaure, un vrai tank !", ""),
    ("🪨", "Quel dinosaure avait de grandes plaques sur le dos ?", ["Le stégosaure", "Le T-rex", "Le raptor", "Le ptéranodon"], 0, "Stégosaure", "C'est le stégosaure !", ""),
    ("🪽", "Le ptéranodon était-il un dinosaure ?", ["Oui", "Non, un reptile volant", "Non, un oiseau", "Non, un poisson"], 1, "Reptile volant", "Non ! C'était un reptile volant, un ptérosaure !", ""),
])

vf("corps_animaux_vf", "VRAI OU FAUX", "🐾", ["🐾", "🦒", "🐘", "🦈", "🐌"], "VRAI OU FAUX :\nLE CORPS DES ANIMAUX !",
   "Vrai ou faux, le corps étonnant des animaux. C'est parti !", [
    ("🦒", "La girafe a autant de vertèbres dans le cou que l'humain.", True, "Vrai ! Sept vertèbres, mais énormes !", ""),
    ("🐘", "L'éléphant peut sauter.", False, "Faux ! Il est trop lourd pour décoller du sol !", ""),
    ("🐌", "L'escargot a des milliers de dents.", True, "Vrai ! Des milliers de minuscules dents !", ""),
    ("🦈", "Les requins ont des os.", False, "Faux ! Leur squelette est en cartilage !", ""),
    ("🐄", "La vache a quatre estomacs.", True, "Vrai ! Enfin, un estomac en quatre parties !", ""),
    ("🦉", "La chouette peut tourner la tête à presque trois quarts de tour.", True, "Vrai ! Jusqu'à deux cent soixante-dix degrés !", ""),
    ("🐟", "Les poissons n'ont pas de langue.", False, "Faux ! Beaucoup en ont une !", ""),
    ("🦩", "Le flamant rose naît rose.", False, "Faux ! Il naît gris, c'est son alimentation qui le rend rose !", ""),
    ("🐙", "La pieuvre a le sang bleu.", True, "Vrai ! À cause du cuivre !", ""),
    ("🦘", "Le kangourou ne peut pas marcher à reculons facilement.", True, "Vrai ! Sa queue et ses pattes l'en empêchent !", ""),
])

emo("vacances_emojis", "VACANCES EN EMOJIS", "🏖️", ["🏖️", "⛱️", "✈️", "🏔️", "🧳"], "10 MOTS DE VACANCES\nEN EMOJIS !",
    "Dix mots de vacances cachés dans les émojis. Prêt à partir ?", "QU'EST-CE\nQUE C'EST ?", [
    ("☀️🧴", "Crème solaire", "CRÈME\nSOLAIRE", "C'est la crème solaire !"),
    ("🏰🏖️", "Château de sable", "CHÂTEAU\nDE SABLE", "Un château de sable !"),
    ("⛺🔥", "Camping", "LE CAMPING", "C'est le camping !"),
    ("🧳✈️", "Valise", "LA VALISE", "C'est la valise !"),
    ("🍦🌞", "Glace", "UNE GLACE", "Une bonne glace !"),
    ("🤿🐠", "Plongée", "LA PLONGÉE", "C'est la plongée !"),
    ("📮✉️🏝️", "Carte postale", "CARTE\nPOSTALE", "Une carte postale !"),
    ("🚗🛣️🧳", "Road trip", "ROAD TRIP", "Un road trip !"),
    ("🏔️🚡", "Téléphérique", "TÉLÉPHÉRIQUE", "Le téléphérique !"),
    ("🛏️🏨🔑", "Hôtel", "L'HÔTEL", "C'est l'hôtel !"),
])
