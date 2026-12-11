"""Scripts des vidéos 38 à 50 (SVT Bac, Histoire) -> scripts/NNNN.json"""
from outils_scripts import E, C, VS, FRISE, S, L, P, video

COMMUNS_SVT = ["svt", "révision", "cours svt", "réviser les svt", "fiche de révision"]
COMMUNS_H = ["histoire", "révision", "cours d'histoire", "réviser l'histoire", "fiche de révision", "dates clés"]

# ---------------------------------------------------------------- 38 Méiose
video(38, "70 000 MILLIARDS D'ENFANTS", [
    "Méiose et brassage génétique : l'astuce pour tout retenir (Bac)",
    "Pourquoi tu es unique : 70 000 milliards de combinaisons",
    "Brassage inter et intrachromosomique expliqué simplement"], [
    S("titre", "Plus de 70 000 milliards de combinaisons !", "Fait surprenant : un même couple pourrait avoir plus de soixante-dix mille milliards d'enfants génétiquement différents. Grâce à la méiose.", E("👶 🤯")),
    S("texte", "Astuce : miTose = Toujours pareil", "Astuce pour ne plus confondre : mi T ose, avec un T comme Toujours pareil : deux cellules identiques. Méiose : des cellules toutes différentes.", VS("🟰", "🎲")),
    S("texte", "La méiose : 2 divisions", "La méiose, c'est deux divisions successives. Elle produit quatre cellules : les gamètes.", E("✂️ ✂️")),
    S("formule", "2n = 46 → n = 23", "Elle divise par deux le nombre de chromosomes : on passe de quarante-six, deux n, à vingt-trois, n.", E("🧬")),
    S("texte", "Brassage 1 : intrachromosomique", "Premier brassage, intrachromosomique : en début de méiose, les chromosomes d'une même paire échangent des morceaux. C'est le crossing-over.", E("🔀")),
    S("texte", "Brassage 2 : interchromosomique", "Deuxième brassage, interchromosomique : à la première division, chaque paire se sépare au hasard, indépendamment des autres.", E("🎲")),
    S("formule", "2²³ ≈ 8 millions de gamètes", "Avec vingt-trois paires, ça fait deux puissance vingt-trois : environ huit millions de gamètes différents par parent.", E("🧮")),
    S("formule", "2²³ × 2²³ ≈ 7 × 10¹³", "Et avec la fécondation : huit millions fois huit millions, environ soixante-dix mille milliards. Sans même compter le crossing-over !", E("🤯")),
    S("piege", "Méiose : 4 cellules, pas 2", "Le piège : la méiose donne quatre cellules haploïdes, pas deux. Et elles ne sont pas identiques.", E("⚠️")),
    S("texte", "QUIZ : 2n = 8. Combien de combinaisons ?", "À toi ! Une espèce a deux n égale huit chromosomes. Combien de gamètes différents par brassage interchromosomique ?", E("🧠")),
    P,
    S("formule", "4 paires → 2⁴ = 16", "Quatre paires, donc deux puissance quatre : seize gamètes différents.", E("🎉")),
    L("À retenir", ["Méiose : 2 divisions, 4 gamètes, 2n → n", "Intra : crossing-over", "Inter : 2ⁿ combinaisons"],
      "Retiens : deux divisions, quatre gamètes, de deux n à n. Le crossing-over pour l'intra, deux puissance n pour l'inter."),
], "La méiose et le brassage génétique : deux divisions, crossing-over, brassage interchromosomique et le calcul des combinaisons.",
    ["La méiose comprend 2 divisions et produit 4 cellules haploïdes (2n → n).", "Brassage intrachromosomique : crossing-over entre chromosomes homologues.", "Brassage interchromosomique : 2ⁿ combinaisons pour n paires."],
    ["méiose", "brassage génétique", "crossing-over", "brassage interchromosomique", "gamètes", "haploïde", "bac svt", "svt terminale", "bac 2027", "génétique", *COMMUNS_SVT],
    ["#Bac", "#SVT", "#Génétique"], "Tu savais que tu étais à ce point unique ?",
    ["2²³ = 8 388 608 ; (2²³)² ≈ 7,0 × 10¹³ ; 2⁴ = 16."])

# ---------------------------------------------------------------- 39 Mitose
video(39, "PROPHASE, MÉTAPHASE…", [
    "Mitose et cycle cellulaire : la fiche flash (Bac SVT)",
    "La vie d'une cellule racontée en 1 minute",
    "PMAT : les 4 phases de la mitose à retenir"], [
    S("titre", "La vie d'une cellule", "Je suis une cellule de ta peau. Et aujourd'hui, je vais me diviser en deux. Voici mon histoire.", E("🦠")),
    S("texte", "Le cycle : interphase puis mitose", "Ma vie, c'est un cycle : une longue interphase, puis une courte division, la mitose.", E("🔄")),
    S("texte", "Interphase : je copie mon ADN", "Pendant l'interphase, en phase S, je copie tout mon ADN. Chaque chromosome a maintenant deux chromatides.", E("📑")),
    S("texte", "Astuce : PMAT", "Puis vient la mitose, en quatre phases. Astuce : P M A T. Prophase, métaphase, anaphase, télophase.", E("🔤")),
    S("texte", "P : Prophase", "Prophase : mes chromosomes se condensent et deviennent visibles.", E("🧶")),
    S("texte", "M : Métaphase → au Milieu", "Métaphase, M comme Milieu : ils s'alignent à l'équateur de la cellule.", E("↔️")),
    S("texte", "A : Anaphase → Arrachées", "Anaphase, A comme Arrachées : les chromatides se séparent et partent vers chaque pôle.", E("↕️")),
    S("texte", "T : Télophase → Terminé", "Télophase, T comme Terminé : deux noyaux se forment, puis la cellule se coupe en deux.", E("✅")),
    S("texte", "Résultat : 2 cellules identiques", "Résultat : deux cellules filles, génétiquement identiques entre elles, et à moi.", E("👯")),
    S("piege", "Mitose : identiques ≠ méiose", "Le piège : la mitose garde le même nombre de chromosomes et donne des cellules identiques. Ce n'est pas la méiose.", E("⚠️")),
    S("texte", "QUIZ : chromosomes alignés au centre ?", "À toi ! Pendant quelle phase les chromosomes sont-ils alignés au centre de la cellule ?", E("🧠")),
    P,
    S("formule", "La MÉTAPHASE", "La métaphase, M comme Milieu.", E("🎉")),
    L("À retenir", ["Interphase : réplication de l'ADN (phase S)", "Mitose : P, M, A, T", "2 cellules filles identiques"],
      "Retiens : réplication en phase S. Puis prophase, métaphase, anaphase, télophase. Et deux cellules identiques."),
], "La mitose et le cycle cellulaire en fiche flash : interphase, réplication de l'ADN et les 4 phases PMAT.",
    ["Le cycle cellulaire alterne interphase (dont la phase S de réplication) et mitose.", "Les 4 phases : prophase, métaphase, anaphase, télophase.", "La mitose donne 2 cellules filles génétiquement identiques."],
    ["mitose", "cycle cellulaire", "réplication de l'adn", "prophase", "métaphase", "anaphase", "télophase", "bac svt", "svt première", "bac 2027", *COMMUNS_SVT],
    ["#Bac", "#SVT", "#Mitose"], "PMAT, tu connaissais ?",
    ["Version simplifiée : la prométaphase n'est pas détaillée."])

# ---------------------------------------------------------------- 40 ADN
video(40, "L'ADN NE SORT JAMAIS !", [
    "ADN et expression des gènes : le mythe à casser (Bac SVT)",
    "Transcription et traduction en 1 minute chrono",
    "De l'ADN à la protéine : comment ça marche ?"], [
    S("titre", "Mythe : l'ADN sort du noyau", "Mythe à casser : l'ADN sort du noyau pour fabriquer les protéines. Faux ! Il ne sort jamais. Défi : comprendre pourquoi en une minute.", E("🧬 ❌")),
    S("texte", "L'ADN : 4 lettres A, T, C, G", "L'ADN est une longue molécule écrite avec quatre lettres : A, T, C et G.", E("🔤")),
    S("texte", "Un gène = une recette de protéine", "Un gène, c'est une portion d'ADN qui contient la recette d'une protéine.", E("📜")),
    S("texte", "Étape 1 : transcription (noyau)", "Étape un, la transcription, dans le noyau : le gène est recopié en une molécule d'ARN messager.", E("📝")),
    S("texte", "Dans l'ARN : U remplace T", "Dans l'ARN, la lettre T est remplacée par U, l'uracile.", E("🔁")),
    S("texte", "L'ARNm sort du noyau", "C'est l'ARN messager, la copie, qui sort du noyau. Pas l'ADN, qui reste protégé.", E("📨")),
    S("texte", "Étape 2 : traduction (cytoplasme)", "Étape deux, la traduction, dans le cytoplasme : les ribosomes lisent l'ARN messager.", E("🏭")),
    S("formule", "1 codon (3 lettres) = 1 acide aminé", "Ils lisent trois lettres par trois lettres : un codon correspond à un acide aminé, selon le code génétique.", E("🧩")),
    S("texte", "Acides aminés → protéine", "Les acides aminés s'enchaînent, et forment la protéine.", E("🔗")),
    S("piege", "A ↔ U dans l'ARN, pas A ↔ T", "Le piège : face à un A de l'ADN, l'ARN met un U, pas un T.", E("⚠️")),
    S("texte", "QUIZ : brin transcrit TAC → ARNm ?", "Défi chrono ! Le brin d'ADN transcrit est T A C. Quel est le codon de l'ARN messager ?", E("⏱️")),
    P,
    S("formule", "TAC → AUG", "T donne A, A donne U, C donne G : A U G. C'est d'ailleurs le codon qui démarre la traduction !", E("🎉")),
    L("À retenir", ["Transcription : ADN → ARNm (noyau)", "Traduction : ARNm → protéine (cytoplasme)", "1 codon = 3 nucléotides = 1 acide aminé"],
      "Retiens : transcription dans le noyau, traduction dans le cytoplasme, et un codon de trois lettres pour un acide aminé."),
], "L'expression des gènes : transcription de l'ADN en ARN messager, traduction en protéine et code génétique.",
    ["Transcription : dans le noyau, un gène est copié en ARN messager (U remplace T).", "Traduction : dans le cytoplasme, les ribosomes lisent l'ARNm.", "Un codon de 3 nucléotides code un acide aminé."],
    ["adn", "expression des gènes", "transcription", "traduction", "arn messager", "code génétique", "codon", "bac svt", "svt première", "bac 2027", *COMMUNS_SVT],
    ["#Bac", "#SVT", "#ADN"], "Tu croyais aussi que l'ADN sortait du noyau ?",
    ["Complémentarité ADN transcrit → ARN : T→A, A→U, C→G, G→C. AUG = codon initiateur (méthionine)."])

# ---------------------------------------------------------------- 41 Glycémie
GLY = C("1+0.4*x*exp(1-x)", xmin=0, xmax=6, ymin=0, ymax=1.8, points=[[1, 1.4, "repas"], [5, 1.03, "≈ 1 g/L"]], nom="glycémie (g/L)")
video(41, "1 G/L, MÊME APRÈS UN GÂTEAU", [
    "Régulation de la glycémie : insuline et glucagon (Bac SVT)",
    "Pourquoi ton sucre dans le sang reste à 1 g/L",
    "Glycémie et diabète expliqués en 2 minutes"], [
    S("titre", "Un gâteau… et toujours ~1 g/L ?", "Question choc : tu manges un énorme gâteau. Pourtant, quelques heures plus tard, ton sang contient toujours environ un gramme de sucre par litre. Comment ?", E("🍰 ❓")),
    S("texte", "Glycémie ≈ 1 g/L", "La glycémie, c'est la concentration de glucose dans le sang. Elle reste proche d'un gramme par litre.", GLY),
    S("texte", "Le chef : le pancréas", "Le chef de la régulation, c'est le pancréas. Il produit deux hormones.", E("🎛️")),
    S("texte", "Après un repas : INSULINE", "Après un repas, la glycémie monte. Le pancréas libère de l'insuline.", GLY),
    S("texte", "Insuline → on stocke", "L'insuline fait entrer le glucose dans les cellules, et le fait stocker sous forme de glycogène, dans le foie et les muscles. La glycémie baisse.", E("📦")),
    S("texte", "À jeun : GLUCAGON", "À jeun, la glycémie baisse. Le pancréas libère alors du glucagon.", E("⏳")),
    S("texte", "Glucagon → le foie libère", "Le glucagon pousse le foie à libérer du glucose dans le sang. La glycémie remonte.", E("🔓")),
    S("formule", "Insuline ↓ glycémie  |  Glucagon ↑", "Bilan : l'insuline fait baisser la glycémie, le glucagon la fait monter.", VS("⬇️", "⬆️")),
    S("texte", "Diabète : la régulation échoue", "Dans le diabète, ça ne marche plus. Type un : le pancréas ne produit plus d'insuline. Type deux : les cellules y répondent mal.", E("💉")),
    S("piege", "Glucagon ≠ glycogène", "Le piège : le glucagon est une hormone. Le glycogène est la forme de stockage du glucose. Les noms se ressemblent !", E("⚠️")),
    S("texte", "QUIZ : quelle hormone après le repas ?", "À toi ! Quelle hormone est libérée juste après un repas ?", E("🧠")),
    P,
    S("formule", "L'INSULINE", "L'insuline, qui fait baisser la glycémie.", E("🎉")),
    L("À retenir", ["Glycémie ≈ 1 g/L", "Insuline : ↓ glycémie (stockage)", "Glucagon : ↑ glycémie (libération)"],
      "Retiens : environ un gramme par litre. L'insuline fait baisser, le glucagon fait monter. Et ne confonds pas glucagon et glycogène."),
], "La régulation de la glycémie : rôle du pancréas, de l'insuline et du glucagon, et les deux types de diabète.",
    ["La glycémie est maintenue autour de 1 g/L.", "L'insuline fait baisser la glycémie (stockage en glycogène).", "Le glucagon fait monter la glycémie (libération de glucose par le foie)."],
    ["glycémie", "insuline", "glucagon", "pancréas", "diabète", "glycogène", "régulation", "bac svt", "svt terminale", "bac 2027", *COMMUNS_SVT],
    ["#Bac", "#SVT", "#Glycémie"], "Glucagon et glycogène, tu les confondais ?",
    ["Courbe schématique, valeurs indicatives (glycémie à jeun normale ≈ 0,7 à 1,1 g/L)."])

# ---------------------------------------------------------------- 42 Évolution
video(42, "L'HOMME DESCEND DU SINGE ?", [
    "Évolution et sélection naturelle : 4 vrai ou faux (Bac SVT)",
    "L'homme descend-il du singe ? Vrai ou faux",
    "Sélection naturelle et dérive génétique expliquées"], [
    S("titre", "4 affirmations. Vrai ou faux ?", "Défi direct : quatre affirmations sur l'évolution. Réponds vrai ou faux avant moi !", E("✅ ❌")),
    S("texte", "1. L'homme descend du singe", "Un : l'homme descend du singe. Faux ! L'homme et le chimpanzé ont un ancêtre commun. Ce sont des cousins.", E("🐒 🧍")),
    S("texte", "2. La girafe a allongé son cou en s'étirant", "Deux : la girafe a allongé son cou à force de s'étirer. Faux ! Un caractère acquis pendant la vie ne se transmet pas.", E("🦒")),
    S("texte", "La vraie explication : la sélection naturelle", "La vraie explication : la sélection naturelle.", E("🌿")),
    L("Sélection naturelle", ["Les individus sont différents (mutations)", "Certains survivent et se reproduisent plus", "Leurs allèles deviennent plus fréquents"],
      "Les individus sont différents, à cause des mutations. Ceux qui ont un avantage se reproduisent plus. Et leurs allèles deviennent plus fréquents."),
    S("texte", "3. Les bactéries deviennent résistantes", "Trois : des bactéries deviennent résistantes aux antibiotiques. Vrai ! L'antibiotique tue les autres, les résistantes se multiplient.", E("🦠 💊")),
    S("texte", "4. Les mutations apparaissent pour s'adapter", "Quatre : les mutations apparaissent pour aider l'espèce à s'adapter. Faux ! Elles apparaissent au hasard. Le milieu trie ensuite.", E("🎲")),
    S("texte", "Et la dérive génétique", "Il y a aussi la dérive génétique : dans les petites populations, le hasard seul peut changer la fréquence des allèles.", E("🎰")),
    S("piege", "Ce sont les POPULATIONS qui évoluent", "Le piège : un individu n'évolue pas. Ce sont les populations qui évoluent, de génération en génération.", E("⚠️")),
    S("texte", "QUIZ : la sélection crée les mutations ?", "À toi ! Vrai ou faux : la sélection naturelle crée les mutations utiles.", E("🧠")),
    P,
    S("formule", "FAUX : elle TRIE, elle ne crée pas", "Faux ! Les mutations sont dues au hasard. La sélection naturelle ne fait que trier.", E("🎉")),
    L("À retenir", ["Mutations au hasard → diversité", "Sélection naturelle : le milieu trie", "Dérive génétique : le hasard (petites populations)"],
      "Retiens : les mutations créent la diversité au hasard. La sélection naturelle trie. Et la dérive génétique, c'est le hasard."),
], "L'évolution en vrai ou faux : sélection naturelle, dérive génétique, ancêtre commun et résistance aux antibiotiques.",
    ["Les mutations apparaissent au hasard et créent la diversité.", "La sélection naturelle augmente la fréquence des allèles avantageux.", "La dérive génétique est l'effet du hasard, fort dans les petites populations."],
    ["évolution", "sélection naturelle", "dérive génétique", "darwin", "mutations", "ancêtre commun", "résistance aux antibiotiques", "bac svt", "svt terminale", "bac 2027", *COMMUNS_SVT],
    ["#Bac", "#SVT", "#Évolution"], "Combien de bonnes réponses sur les 4 ?",
    ["L'homme et le chimpanzé partagent un ancêtre commun (il y a environ 7 millions d'années)."])

# ---------------------------------------------------------------- 43 1GM
F43 = FRISE((1914, "début de la guerre"), (1916, "Verdun"), (1917, "entrée des États-Unis"), (1918, "armistice"))
video(43, "11 NOVEMBRE ≠ FIN DE LA GUERRE", [
    "Première Guerre mondiale : l'erreur classique au Brevet",
    "14-18 : l'armistice n'est pas le traité de paix",
    "La Grande Guerre en 2 minutes : dates et notions"], [
    S("titre", "Erreur : « le 11 novembre, c'est la paix »", "L'erreur classique : croire que la Première Guerre mondiale se termine officiellement le onze novembre mille neuf cent dix-huit.", E("❌")),
    S("texte", "Comme un arbitre qui siffle", "Compare avec un match : l'arbitre siffle l'arrêt du jeu. Mais le résultat officiel est signé plus tard. Pour la guerre, c'est pareil.", E("⚽ 🟨")),
    S("texte", "1914 : le début", "En mille neuf cent quatorze, l'assassinat de l'archiduc François-Ferdinand, à Sarajevo, déclenche le jeu des alliances.", F43),
    S("texte", "Deux camps", "D'un côté, la Triple-Entente : France, Royaume-Uni, Russie. De l'autre, l'Allemagne et l'Autriche-Hongrie.", VS("🇫🇷", "🇩🇪")),
    S("texte", "Les tranchées", "Très vite, le front se fige. Les soldats, les poilus, vivent dans les tranchées, dans la boue et sous les obus.", E("🪖")),
    S("texte", "1916 : Verdun", "En mille neuf cent seize, la bataille de Verdun dure dix mois. Elle fait environ trois cent mille morts.", F43),
    S("texte", "Une guerre totale", "C'est une guerre totale : toute la société participe. Les femmes remplacent les hommes à l'usine. L'économie produit pour la guerre.", E("🏭")),
    S("texte", "1915 : génocide des Arméniens", "En mille neuf cent quinze, l'Empire ottoman commet le génocide des Arméniens.", E("🕯️")),
    S("texte", "1918 : armistice… 1919 : traité de Versailles", "Le onze novembre mille neuf cent dix-huit, c'est l'armistice : on arrête les combats. La paix, elle, est signée en mille neuf cent dix-neuf : le traité de Versailles.", F43),
    S("piege", "Armistice (1918) ≠ traité de paix (1919)", "Retiens bien : armistice en dix-huit, traité de paix en dix-neuf.", E("⚠️")),
    S("texte", "QUIZ : quel traité en 1919 ?", "À toi ! Quel traité met fin à la guerre avec l'Allemagne en mille neuf cent dix-neuf ?", E("🧠")),
    P,
    S("formule", "Le traité de VERSAILLES", "Le traité de Versailles, signé le vingt-huit juin mille neuf cent dix-neuf.", E("🎉")),
    L("À retenir", ["1914 – 1918 : guerre totale", "Verdun (1916), génocide des Arméniens (1915)", "Armistice 11/11/1918, traité de Versailles 1919"],
      "Retiens : quatorze-dix-huit, une guerre totale. Verdun, le génocide des Arméniens. Et armistice en dix-huit, traité de Versailles en dix-neuf."),
], "La Première Guerre mondiale pour le Brevet : dates clés, guerre totale, Verdun et la différence entre armistice et traité de paix.",
    ["1914-1918 : guerre totale, guerre des tranchées.", "1916 : Verdun ; 1915 : génocide des Arméniens.", "11 novembre 1918 : armistice ; 28 juin 1919 : traité de Versailles."],
    ["première guerre mondiale", "14-18", "verdun", "tranchées", "armistice", "traité de versailles", "guerre totale", "brevet histoire", "histoire 3ème", "brevet 2027", *COMMUNS_H],
    ["#Brevet", "#Histoire", "#14_18"], "Tu faisais la différence armistice / traité ?",
    ["Verdun : février à décembre 1916, environ 300 000 morts (français et allemands)."])

# ---------------------------------------------------------------- 44 2GM
F44 = FRISE((1939, "invasion de la Pologne"), (1942, "Stalingrad"), (1944, "Débarquement"), (1945, "fin de la guerre"))
video(44, "2GM : LA MÉTHODE BREVET", [
    "Seconde Guerre mondiale : la méthode du développement construit",
    "Guerre d'anéantissement : réussir le sujet du Brevet",
    "1939-1945 en 3 étapes pour le Brevet"], [
    S("titre", "Sujet : « une guerre d'anéantissement »", "Situation d'examen : montre que la Seconde Guerre mondiale est une guerre d'anéantissement. Voici la méthode en trois étapes.", E("📝")),
    S("texte", "Étape 1 : l'introduction", "Étape un, l'introduction : tu donnes les dates, de mille neuf cent trente-neuf à mille neuf cent quarante-cinq, et tu définis le mot clé.", F44),
    S("texte", "Anéantissement = détruire l'ennemi ET les civils", "Une guerre d'anéantissement, c'est une guerre qui cherche à détruire totalement l'ennemi, y compris les civils.", E("📖")),
    S("texte", "Étape 2 : des paragraphes avec exemples", "Étape deux : un paragraphe par idée, chacun avec un exemple précis.", E("🧱")),
    S("texte", "Idée 1 : des combats très violents", "Première idée : des combats d'une violence extrême. Exemple : Stalingrad, en mille neuf cent quarante-deux et quarante-trois.", F44),
    S("texte", "Idée 2 : les civils visés", "Deuxième idée : les civils sont visés. Exemple : les bombes atomiques sur Hiroshima et Nagasaki, en août mille neuf cent quarante-cinq.", E("☢️")),
    S("texte", "Idée 3 : la Shoah", "Troisième idée : le génocide des Juifs, la Shoah. Environ six millions de Juifs sont assassinés par les nazis, notamment dans les centres de mise à mort comme Auschwitz.", E("🕯️")),
    S("texte", "Étape 3 : la conclusion", "Étape trois, la conclusion : tu réponds clairement à la question. Bilan : environ soixante millions de morts, en majorité des civils.", E("✅")),
    S("piege", "8 mai 1945 : Europe. 2 sept. : Japon", "Le piège : la guerre ne finit pas partout le huit mai. En Europe, oui. Mais le Japon capitule le deux septembre mille neuf cent quarante-cinq.", E("⚠️")),
    S("texte", "QUIZ : date du Débarquement ?", "À toi ! Quelle est la date du Débarquement en Normandie ?", E("🧠")),
    P,
    S("formule", "6 JUIN 1944", "Le six juin mille neuf cent quarante-quatre.", E("🎉")),
    L("La méthode", ["Intro : dates + définition", "1 idée = 1 paragraphe + 1 exemple", "Conclusion : réponds à la question"],
      "Retiens la méthode : une introduction avec dates et définition, un exemple par paragraphe, et une conclusion qui répond à la question."),
], "La Seconde Guerre mondiale pour le Brevet : méthode du développement construit sur la guerre d'anéantissement.",
    ["1939-1945 : guerre d'anéantissement, environ 60 millions de morts, majoritairement civils.", "Stalingrad (1942-1943), Shoah (environ 6 millions de Juifs assassinés), Hiroshima et Nagasaki (août 1945).", "Méthode : introduction, paragraphes avec exemples, conclusion."],
    ["seconde guerre mondiale", "guerre d'anéantissement", "shoah", "stalingrad", "débarquement", "hiroshima", "développement construit", "brevet histoire", "histoire 3ème", "brevet 2027", *COMMUNS_H],
    ["#Brevet", "#Histoire", "#39_45"], "Tu as déjà eu ce sujet en contrôle ?",
    ["6 juin 1944 : Débarquement ; 8 mai 1945 : capitulation allemande ; 2 septembre 1945 : capitulation japonaise."])

# ---------------------------------------------------------------- 45 Guerre froide
F45 = FRISE((1947, "début"), (1961, "mur de Berlin"), (1962, "crise de Cuba"), (1991, "fin de l'URSS"))
video(45, "UN MUR EN UNE NUIT", [
    "La Guerre froide racontée en 2 minutes (Brevet)",
    "Berlin, 13 août 1961 : un mur en une nuit",
    "Guerre froide : l'erreur que font beaucoup d'élèves"], [
    S("titre", "Berlin, 13 août 1961", "Berlin, le treize août mille neuf cent soixante et un. Au réveil, les habitants découvrent des barbelés au milieu de leur ville.", E("🧱")),
    S("texte", "Une ville coupée en deux", "En une nuit, Berlin est coupée en deux. Des familles ne pourront plus se voir pendant presque trente ans.", E("💔")),
    S("texte", "Pourquoi ? La Guerre froide", "Pourquoi ? À cause de la Guerre froide, de mille neuf cent quarante-sept à mille neuf cent quatre-vingt-onze.", F45),
    S("texte", "Deux blocs face à face", "Deux blocs s'affrontent : les États-Unis, capitalistes et démocratiques, contre l'URSS, communiste.", VS("🇺🇸", "🚩")),
    S("texte", "Erreur : « il n'y a eu aucun combat »", "L'erreur que font beaucoup d'élèves : dire qu'il n'y a eu aucune guerre. Faux !", E("❌")),
    S("texte", "Pas de guerre DIRECTE… mais des guerres", "Les deux grands ne se battent jamais directement, à cause de la peur nucléaire. Mais il y a des guerres ailleurs : en Corée, au Vietnam.", E("☢️")),
    S("texte", "1962 : crise de Cuba", "En mille neuf cent soixante-deux, la crise de Cuba : l'URSS installe des missiles à Cuba. Le monde frôle la guerre nucléaire.", F45),
    S("texte", "9 novembre 1989 : le mur tombe", "Le neuf novembre mille neuf cent quatre-vingt-neuf, le mur de Berlin tombe. Les Berlinois le franchissent enfin.", E("🎉 🧱")),
    S("texte", "1991 : fin de l'URSS", "En mille neuf cent quatre-vingt-onze, l'URSS disparaît. C'est la fin de la Guerre froide.", F45),
    S("piege", "Chute du mur (1989) ≠ fin de l'URSS (1991)", "Le piège : ne confonds pas la chute du mur, en quatre-vingt-neuf, et la fin de l'URSS, en quatre-vingt-onze.", E("⚠️")),
    S("texte", "QUIZ : en quelle année tombe le mur ?", "À toi ! En quelle année tombe le mur de Berlin ?", E("🧠")),
    P,
    S("formule", "1989", "En mille neuf cent quatre-vingt-neuf.", E("🎉")),
    L("À retenir", ["1947 – 1991 : USA contre URSS", "Pas d'affrontement direct, mais des conflits (Corée, Cuba…)", "Mur : construit en 1961, tombe en 1989"],
      "Retiens : quarante-sept à quatre-vingt-onze. Pas d'affrontement direct, mais des crises et des guerres. Et le mur : soixante et un, quatre-vingt-neuf."),
], "La Guerre froide racontée à travers le mur de Berlin : deux blocs, crises, et dates clés pour le Brevet.",
    ["1947-1991 : affrontement indirect entre les États-Unis et l'URSS.", "Pas de guerre directe, mais des conflits et crises (Corée, Cuba 1962).", "Mur de Berlin : construit en 1961, tombé le 9 novembre 1989 ; fin de l'URSS en 1991."],
    ["guerre froide", "mur de berlin", "crise de cuba", "urss", "états-unis", "bloc de l'est", "brevet histoire", "histoire 3ème", "brevet 2027", "1989", *COMMUNS_H],
    ["#Brevet", "#Histoire", "#GuerreFroide"], "Tu imagines te réveiller avec un mur dans ta rue ?",
    ["13 août 1961 : fermeture de la frontière à Berlin ; 9 novembre 1989 : ouverture du mur ; décembre 1991 : dissolution de l'URSS."])

# ---------------------------------------------------------------- 46 Ve République
video(46, "IVᵉ VS Vᵉ RÉPUBLIQUE", [
    "La Ve République : la seule chose à retenir (Brevet)",
    "IVe contre Ve République : ce qui a changé",
    "1958 : pourquoi de Gaulle change la Constitution"], [
    S("titre", "Une seule chose : un Président fort", "Si tu ne retiens qu'une chose : la Cinquième République donne beaucoup plus de pouvoir au Président.", E("🇫🇷")),
    S("texte", "Avant : la IVᵉ République", "Avant, il y avait la Quatrième République, de mille neuf cent quarante-six à mille neuf cent cinquante-huit.", VS("4️⃣", "5️⃣")),
    S("texte", "IVᵉ : le Parlement domine", "Sous la Quatrième, c'est le Parlement qui domine. Les gouvernements tombent sans arrêt : plus de vingt en douze ans.", E("🔄")),
    S("texte", "1958 : crise et retour de De Gaulle", "En mille neuf cent cinquante-huit, en pleine guerre d'Algérie, le général de Gaulle revient au pouvoir.", E("🎖️")),
    S("texte", "Nouvelle Constitution, par référendum", "Il fait adopter une nouvelle Constitution par référendum, en septembre mille neuf cent cinquante-huit. La Cinquième République est née.", E("🗳️")),
    S("texte", "Vᵉ : l'exécutif renforcé", "Sous la Cinquième, le Président nomme le Premier ministre, peut dissoudre l'Assemblée et organiser des référendums.", E("💪")),
    S("texte", "1962 : suffrage universel direct", "En mille neuf cent soixante-deux, un référendum décide que le Président sera élu au suffrage universel direct, par tous les citoyens.", E("🗳️")),
    S("texte", "2000 : du septennat au quinquennat", "Le mandat passe de sept ans à cinq ans après le référendum de l'an deux mille.", E("⏱️")),
    S("piege", "Vᵉ : 1958. Élection directe : 1962", "Le piège : la Cinquième République naît en cinquante-huit, mais l'élection du Président au suffrage universel direct date de soixante-deux.", E("⚠️")),
    S("texte", "QUIZ : durée du mandat aujourd'hui ?", "À toi ! Quelle est la durée du mandat du Président aujourd'hui ?", E("🧠")),
    P,
    S("formule", "5 ANS (quinquennat)", "Cinq ans : c'est le quinquennat.", E("🎉")),
    L("À retenir", ["1958 : Constitution de la Vᵉ, de Gaulle", "Exécutif renforcé, Président fort", "1962 : suffrage universel direct ; 2000 : quinquennat"],
      "Retiens : cinquante-huit, de Gaulle et la nouvelle Constitution. Un Président fort. Soixante-deux, suffrage universel direct. Deux mille, le quinquennat."),
], "La Ve République pour le Brevet : comparaison avec la IVe, Constitution de 1958, rôle du Président et dates clés.",
    ["1958 : la Constitution de la Ve République renforce le pouvoir exécutif.", "Depuis 1962, le Président est élu au suffrage universel direct.", "Depuis le référendum de 2000, le mandat dure 5 ans."],
    ["ve république", "constitution 1958", "de gaulle", "président de la république", "suffrage universel", "quinquennat", "brevet histoire", "emc", "histoire 3ème", "brevet 2027", *COMMUNS_H],
    ["#Brevet", "#Histoire", "#VeRépublique"], "Tu savais que le mandat durait 7 ans avant ?",
    ["Référendum du 28 septembre 1958, Constitution promulguée le 4 octobre 1958 ; référendum du 28 octobre 1962 ; quinquennat appliqué depuis 2002."])

# ---------------------------------------------------------------- 47 Décolonisation
F47 = FRISE((1947, "Inde"), (1954, "Diên Biên Phu"), (1960, "année de l'Afrique"), (1962, "Algérie"))
video(47, "DÉCOLONISATION : LE CORRIGÉ", [
    "Décolonisation : question de Brevet corrigée",
    "Inde et Algérie : deux chemins vers l'indépendance",
    "Décolonisation en 4 dates à retenir"], [
    S("titre", "4 dates en compte à rebours", "Quatre dates, quatre, trois, deux, un : voici la décolonisation, avec une question de Brevet corrigée.", E("⏳")),
    S("texte", "Sujet : décolonisation pacifique ou violente ?", "La question : montre que la décolonisation se fait parfois par la négociation, parfois par la guerre.", E("📝")),
    S("texte", "Décolonisation : les colonies deviennent indépendantes", "D'abord, la définition : la décolonisation, c'est le processus par lequel les colonies obtiennent leur indépendance, surtout après mille neuf cent quarante-cinq.", F47),
    S("texte", "4. Inde, 1947 : Gandhi et la non-violence", "Quatre : l'Inde, en mille neuf cent quarante-sept. Gandhi mène une lutte non violente contre les Britanniques.", E("🕊️")),
    S("texte", "Mais une partition sanglante", "Attention : l'indépendance s'accompagne d'une partition entre l'Inde et le Pakistan, très violente.", E("💔")),
    S("texte", "3. Indochine, 1954 : Diên Biên Phu", "Trois : l'Indochine. Après huit ans de guerre, la France est vaincue à Diên Biên Phu en mille neuf cent cinquante-quatre.", F47),
    S("texte", "2. 1960 : « l'année de l'Afrique »", "Deux : mille neuf cent soixante, l'année de l'Afrique. Dix-sept pays deviennent indépendants, la plupart par la négociation.", E("🌍")),
    S("texte", "1. Algérie, 1962 : après 8 ans de guerre", "Un : l'Algérie. Une guerre de mille neuf cent cinquante-quatre à soixante-deux, puis les accords d'Évian et l'indépendance en mille neuf cent soixante-deux.", F47),
    S("texte", "Conclusion : deux chemins", "Conclusion : la décolonisation se fait par la négociation, comme en Afrique subsaharienne, ou par la guerre, comme en Indochine et en Algérie.", VS("🤝", "⚔️")),
    S("piege", "Diên Biên Phu = Indochine, pas Algérie", "Le piège : Diên Biên Phu, c'est l'Indochine, pas l'Algérie.", E("⚠️")),
    S("texte", "QUIZ : indépendance de l'Algérie ?", "À toi ! En quelle année l'Algérie devient-elle indépendante ?", E("🧠")),
    P,
    S("formule", "1962", "En mille neuf cent soixante-deux.", E("🎉")),
    L("À retenir", ["1947 : Inde (Gandhi)", "1954 : Diên Biên Phu (Indochine)", "1960 : Afrique ; 1962 : Algérie"],
      "Retiens les quatre dates : quarante-sept l'Inde, cinquante-quatre Diên Biên Phu, soixante l'Afrique, soixante-deux l'Algérie."),
], "La décolonisation pour le Brevet : question corrigée, indépendances négociées ou par la guerre, et 4 dates clés.",
    ["1947 : indépendance de l'Inde, lutte non violente de Gandhi.", "1954 : défaite française à Diên Biên Phu (Indochine) ; 1960 : année de l'Afrique.", "1954-1962 : guerre d'Algérie, accords d'Évian, indépendance en 1962."],
    ["décolonisation", "indépendance", "gandhi", "guerre d'algérie", "diên biên phu", "indochine", "année de l'afrique", "brevet histoire", "histoire 3ème", "brevet 2027", *COMMUNS_H],
    ["#Brevet", "#Histoire", "#Décolonisation"], "Laquelle de ces 4 dates tu oubliais ?",
    ["1960 : 17 États africains indépendants ; accords d'Évian (18 mars 1962), indépendance de l'Algérie (5 juillet 1962)."])

# ---------------------------------------------------------------- 48 Révolution
F48 = FRISE((1789, "Bastille"), (1792, "République"), (1793, "mort du roi"), (1799, "Bonaparte"))
video(48, "89, 92, 93, 99", [
    "Révolution française : l'astuce des 4 dates (Bac)",
    "Le 14 juillet ne fête pas que la Bastille !",
    "1789-1799 : la Révolution en 2 minutes"], [
    S("titre", "Le 14 juillet ne fête pas (que) la Bastille", "Fait surprenant : quand la fête nationale a été choisie, en mille huit cent quatre-vingt, le quatorze juillet rappelait aussi la fête de la Fédération de mille sept cent quatre-vingt-dix.", E("🎆")),
    S("texte", "Astuce : 89, 92, 93, 99", "Pour retenir la Révolution, une astuce : quatre nombres. Quatre-vingt-neuf, quatre-vingt-douze, quatre-vingt-treize, quatre-vingt-dix-neuf.", F48),
    S("texte", "89 : la fin des privilèges", "Quatre-vingt-neuf : la fin des privilèges. Prise de la Bastille le quatorze juillet, abolition des privilèges le quatre août.", E("🏰")),
    S("texte", "26 août 1789 : la DDHC", "Et le vingt-six août, la Déclaration des droits de l'homme et du citoyen : les hommes naissent libres et égaux en droits.", E("📜")),
    S("texte", "92 : la fin de la monarchie", "Quatre-vingt-douze : la fin de la monarchie. Le roi est renversé, et la République est proclamée en septembre.", E("👑 ❌")),
    S("texte", "93 : la fin du roi", "Quatre-vingt-treize : la fin du roi. Louis Seize est exécuté le vingt et un janvier. C'est aussi le début de la Terreur.", E("⚖️")),
    S("texte", "99 : la fin de la Révolution", "Quatre-vingt-dix-neuf : la fin de la Révolution. Bonaparte prend le pouvoir par un coup d'État, le dix-huit brumaire.", E("🎖️")),
    S("texte", "Le truc : 4 « FINS »", "Le truc : chaque date est une fin. Fin des privilèges, fin de la monarchie, fin du roi, fin de la Révolution.", F48),
    S("piege", "1789 ≠ la République", "Le piège : en mille sept cent quatre-vingt-neuf, la France n'est pas encore une République. Elle le devient en quatre-vingt-douze.", E("⚠️")),
    S("texte", "QUIZ : quand la République est-elle proclamée ?", "À toi ! En quelle année la Première République est-elle proclamée ?", E("🧠")),
    P,
    S("formule", "1792", "En mille sept cent quatre-vingt-douze.", E("🎉")),
    L("À retenir", ["89 : fin des privilèges, DDHC", "92 : fin de la monarchie, République ; 93 : mort du roi", "99 : coup d'État de Bonaparte"],
      "Retiens les quatre fins : quatre-vingt-neuf, quatre-vingt-douze, quatre-vingt-treize, quatre-vingt-dix-neuf."),
], "La Révolution française avec l'astuce des 4 dates : 1789, 1792, 1793 et 1799, de la Bastille à Bonaparte.",
    ["1789 : prise de la Bastille, abolition des privilèges (4 août), DDHC (26 août).", "1792 : chute de la monarchie et proclamation de la République ; 1793 : exécution de Louis XVI.", "1799 : coup d'État de Bonaparte (18 brumaire)."],
    ["révolution française", "1789", "prise de la bastille", "ddhc", "louis xvi", "première république", "bonaparte", "bac histoire", "histoire première", "bac 2027", *COMMUNS_H],
    ["#Bac", "#Histoire", "#Révolution"], "Tu connaissais l'histoire de la fête de la Fédération ?",
    ["Loi du 6 juillet 1880 ; la République est proclamée les 21-22 septembre 1792 ; 18 brumaire an VIII = 9 novembre 1799."])

# ---------------------------------------------------------------- 49 Totalitarismes
video(49, "TOTALITARISME : LA FICHE", [
    "Régimes totalitaires : la fiche flash (Bac Histoire)",
    "Staline, Hitler, Mussolini : les points communs",
    "Les 5 caractéristiques d'un régime totalitaire"], [
    S("titre", "Allemagne, 1936. Un garçon de 12 ans", "Allemagne, mille neuf cent trente-six. Un garçon de douze ans enfile l'uniforme des Jeunesses hitlériennes. Il n'a pas vraiment le choix.", E("👦")),
    S("texte", "À l'école, à la radio, partout", "À l'école, à la radio, au cinéma, on lui répète la même idéologie. C'est le quotidien dans un régime totalitaire.", E("📻")),
    S("texte", "Totalitarisme : contrôler TOUT", "Un régime totalitaire veut contrôler totalement la société, et même la pensée des individus.", E("👁️")),
    S("texte", "3 exemples", "Trois exemples au programme : l'URSS de Staline, l'Allemagne nazie d'Hitler, et l'Italie fasciste de Mussolini.", E("🏛️")),
    L("Les 5 points communs", ["Un parti unique", "Un chef tout-puissant (culte)", "Une idéologie imposée", "La propagande", "La terreur (police politique, camps)"],
      "Les cinq points communs : un parti unique, un chef tout-puissant avec un culte de la personnalité, une idéologie imposée, la propagande, et la terreur."),
    S("texte", "Embrigader la jeunesse", "Et la jeunesse est embrigadée : Jeunesses hitlériennes en Allemagne, Komsomol en URSS.", E("🎖️")),
    S("texte", "La terreur : goulag et camps", "La terreur frappe les opposants : le goulag en URSS, les camps de concentration en Allemagne, dès mille neuf cent trente-trois.", E("⛓️")),
    S("piege", "Idéologies différentes, méthodes communes", "Le piège : les idéologies sont différentes. Le nazisme est raciste, le communisme stalinien veut une société sans classes. Mais les méthodes se ressemblent.", E("⚠️")),
    S("texte", "QUIZ : cite 3 caractéristiques", "À toi ! Cite trois caractéristiques d'un régime totalitaire.", E("🧠")),
    P,
    S("formule", "Parti unique, culte du chef, terreur…", "Par exemple : un parti unique, le culte du chef, la terreur. Ou la propagande, ou l'idéologie imposée.", E("🎉")),
    L("À retenir", ["Contrôle total de la société", "Parti unique, chef, idéologie, propagande, terreur", "URSS (Staline), Allemagne (Hitler), Italie (Mussolini)"],
      "Retiens : un contrôle total. Parti unique, chef, idéologie, propagande, terreur. Et les trois exemples."),
], "Les régimes totalitaires en fiche flash : définition, 5 caractéristiques communes et exemples de Staline, Hitler et Mussolini.",
    ["Un régime totalitaire cherche à contrôler totalement la société et les individus.", "Parti unique, culte du chef, idéologie, propagande, terreur.", "URSS de Staline, Allemagne nazie, Italie fasciste."],
    ["régimes totalitaires", "totalitarisme", "staline", "hitler", "mussolini", "propagande", "nazisme", "bac histoire", "histoire première", "bac 2027", *COMMUNS_H],
    ["#Bac", "#Histoire", "#Totalitarisme"], "Laquelle des 5 caractéristiques te paraît la plus importante ?",
    ["Les Jeunesses hitlériennes deviennent l'organisation officielle de la jeunesse en 1936, obligatoire en 1939."])

# ---------------------------------------------------------------- 50 Europe
F50 = FRISE((1951, "CECA"), (1957, "traité de Rome"), (1992, "Maastricht : UE"), (2002, "euro"))
video(50, "L'UE N'EST PAS NÉE EN 1957", [
    "Construction européenne : le mythe à casser (Bac)",
    "L'Union européenne date de 1992, pas de 1957 !",
    "De la CECA à l'euro : 4 dates en 1 minute"], [
    S("titre", "Mythe : l'UE est née en 1957", "Mythe à casser : l'Union européenne a été créée en mille neuf cent cinquante-sept. Faux ! Défi chrono : quatre dates en une minute.", E("🇪🇺 ❌")),
    S("texte", "Le point de départ : la paix", "Après deux guerres mondiales, l'idée est simple : unir les pays européens pour qu'ils ne se fassent plus la guerre.", E("🕊️")),
    S("texte", "9 mai 1950 : déclaration Schuman", "Le neuf mai mille neuf cent cinquante, Robert Schuman propose de mettre en commun le charbon et l'acier.", E("🎤")),
    S("texte", "1951 : la CECA, 6 pays", "En mille neuf cent cinquante et un, naît la CECA, avec six pays : France, Allemagne de l'Ouest, Italie, Belgique, Pays-Bas, Luxembourg.", F50),
    S("texte", "1957 : traité de Rome → CEE", "En mille neuf cent cinquante-sept, le traité de Rome crée la CEE, la Communauté économique européenne. Pas encore l'Union !", F50),
    S("texte", "1992 : Maastricht → UE", "C'est en mille neuf cent quatre-vingt-douze que le traité de Maastricht crée l'Union européenne.", F50),
    S("texte", "2002 : l'euro dans les poches", "En deux mille deux, les pièces et billets en euros arrivent dans les poches.", E("💶")),
    S("texte", "Aujourd'hui : 27 pays", "Aujourd'hui, l'Union compte vingt-sept pays, depuis le départ du Royaume-Uni en deux mille vingt.", E("🇪🇺")),
    S("piege", "Pas tous les pays de l'UE ont l'euro", "Deuxième mythe : tous les pays de l'Union utilisent l'euro. Faux ! La Suède, la Pologne ou le Danemark gardent leur monnaie.", E("⚠️")),
    S("texte", "QUIZ : quel traité crée l'UE ?", "À toi ! Quel traité crée l'Union européenne ?", E("⏱️")),
    P,
    S("formule", "MAASTRICHT (1992)", "Le traité de Maastricht, en mille neuf cent quatre-vingt-douze.", E("🎉")),
    L("À retenir", ["1951 : CECA (6 pays)", "1957 : traité de Rome, CEE", "1992 : Maastricht, UE ; 2002 : euro"],
      "Retiens : cinquante et un la CECA, cinquante-sept la CEE, quatre-vingt-douze l'Union européenne, deux mille deux l'euro."),
], "La construction européenne : de la CECA à l'euro, et pourquoi l'Union européenne ne date pas de 1957.",
    ["1951 : CECA à 6 ; 1957 : traité de Rome (CEE).", "1992 : traité de Maastricht, naissance de l'Union européenne.", "2002 : pièces et billets en euros ; l'UE compte 27 pays depuis le Brexit (2020)."],
    ["construction européenne", "union européenne", "ceca", "traité de rome", "maastricht", "euro", "brexit", "bac histoire", "histoire terminale", "bac 2027", *COMMUNS_H],
    ["#Bac", "#Histoire", "#Europe"], "Tu pensais aussi que l'UE datait de 1957 ?",
    ["Maastricht signé en 1992, en vigueur le 1er novembre 1993 ; euro scriptural en 1999, fiduciaire en 2002 ; Brexit effectif le 31 janvier 2020."])
