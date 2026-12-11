"""Scripts des vidéos 26 à 37 (Physique-Chimie, SVT Brevet) -> scripts/NNNN.json"""
from outils_scripts import E, C, VS, ECH, S, L, P, video

COMMUNS_PC = ["physique chimie", "révision", "cours physique", "réviser la physique", "fiche de révision"]
COMMUNS_SVT = ["svt", "révision", "cours svt", "réviser les svt", "fiche de révision"]

# ---------------------------------------------------------------- 26 pH
PH = ECH(0, 14, [(2, "citron"), (7, "eau pure"), (12, "javel")], couleurs=["#e53935", "#fb8c00", "#43a047", "#1e88e5", "#5e35b1"], titre="Échelle de pH")
video(26, "ACIDE OU BASIQUE ?", [
    "pH : acide ou basique ? La seule chose à retenir (Brevet)",
    "Citron contre eau de Javel : le match du pH",
    "pH en 2 minutes : acide, neutre, basique"], [
    S("titre", "Une seule chose : le chiffre 7", "Si tu ne retiens qu'une chose sur le pH : tout se joue autour du chiffre sept.", E("7️⃣")),
    S("texte", "Le pH va de 0 à 14", "Le pH, c'est un nombre entre zéro et quatorze qui dit si une solution est acide, neutre ou basique.", PH),
    S("texte", "pH < 7 : ACIDE", "En dessous de sept, la solution est acide. Le citron, environ deux. Le vinaigre, environ trois.", E("🍋")),
    S("texte", "pH = 7 : NEUTRE", "Pile à sept, elle est neutre. C'est le cas de l'eau pure.", E("💧")),
    S("texte", "pH > 7 : BASIQUE", "Au-dessus de sept, elle est basique. L'eau savonneuse, environ dix. L'eau de Javel, environ douze.", E("🧼")),
    S("texte", "Acide : beaucoup d'ions H⁺", "Pourquoi ? Une solution acide contient plus d'ions hydrogène H plus que d'ions hydroxyde H O moins. Une solution basique, c'est l'inverse.", VS("🍋", "🧼")),
    S("texte", "Plus on s'éloigne de 7, plus c'est fort", "Et plus le pH s'éloigne de sept, plus la solution est acide ou basique. Un pH de un est bien plus acide qu'un pH de cinq.", PH),
    S("piege", "Diluer un acide : le pH monte… mais reste < 7", "Le piège : si tu dilues un acide avec de l'eau, son pH augmente et se rapproche de sept. Mais il ne devient jamais basique.", E("⚠️")),
    S("texte", "On mesure avec un pH-mètre", "Pour le mesurer, on utilise un pH-mètre, ou du papier pH qui change de couleur.", E("🧪")),
    S("texte", "QUIZ : pH = 9 ?", "À toi ! Une solution a un pH de neuf. Est-elle acide, neutre ou basique ?", E("🧠")),
    P,
    S("formule", "9 > 7 → BASIQUE", "Neuf est plus grand que sept : la solution est basique.", E("🎉")),
    L("À retenir", ["pH < 7 : acide", "pH = 7 : neutre", "pH > 7 : basique"],
      "Retiens : en dessous de sept, acide. Pile sept, neutre. Au-dessus de sept, basique."),
], "Le pH expliqué simplement : acide, neutre ou basique, avec des exemples du quotidien et le piège de la dilution.",
    ["pH < 7 : solution acide ; pH = 7 : neutre ; pH > 7 : basique.", "Une solution acide contient plus d'ions H⁺ que d'ions HO⁻.", "Diluer un acide fait monter son pH vers 7, sans le dépasser."],
    ["ph", "acide", "basique", "neutre", "ions h+", "brevet physique chimie", "brevet 2027", "chimie 3ème", "dilution", "ph-mètre", *COMMUNS_PC],
    ["#Brevet", "#PhysiqueChimie", "#Chimie"], "Le jus de citron, tu dirais quel pH ?",
    ["Valeurs usuelles : citron ≈ 2, vinaigre ≈ 3, eau pure = 7 (à 25 °C), eau savonneuse ≈ 10, eau de Javel ≈ 12."])

# ---------------------------------------------------------------- 27 Newton
video(27, "NEWTON : 3 LOIS, 1 EXO", [
    "Les 3 lois de Newton + un exercice de Bac corrigé",
    "Lois de Newton : compte à rebours avant le Bac",
    "Deuxième loi de Newton : ΣF = m·a expliquée"], [
    S("titre", "3 lois en 3… 2… 1…", "Trois lois de Newton, trois, deux, un… c'est parti !", E("🚀")),
    S("texte", "Loi n°3 : action-réaction", "Troisième loi : si un objet A exerce une force sur B, alors B exerce sur A une force opposée, de même valeur. C'est pour ça qu'une fusée avance.", VS("➡️", "⬅️")),
    S("texte", "Loi n°2 : ΣF = m·a", "Deuxième loi : la somme des forces qui s'exercent sur un objet est égale à sa masse fois son accélération.", E("🏎️")),
    S("texte", "Loi n°1 : le principe d'inertie", "Première loi, le principe d'inertie : si les forces se compensent, l'objet est immobile, ou en mouvement rectiligne uniforme.", E("🧊")),
    S("texte", "EXO : voiture de 1 200 kg, ΣF = 3 000 N", "Exercice de type Bac : une voiture de mille deux cents kilos subit une force totale de trois mille newtons. Quelle est son accélération ?", E("🚗")),
    S("formule", "a = ΣF ÷ m", "On isole a dans la deuxième loi : a égale la somme des forces divisée par la masse.", E("✏️")),
    S("formule", "a = 3 000 ÷ 1 200 = 2,5 m/s²", "Trois mille divisé par mille deux cents : l'accélération vaut deux virgule cinq mètres par seconde au carré.", E("✅")),
    S("piege", "Mouvement ≠ force dans le sens du mouvement", "Le piège : un objet peut avancer sans force qui le pousse. Sans frottement, il continue tout seul, à vitesse constante. C'est l'inertie.", E("⚠️")),
    S("texte", "Unités : N, kg, m/s²", "Et attention aux unités : la force en newtons, la masse en kilogrammes, l'accélération en mètres par seconde au carré.", E("📏")),
    S("texte", "QUIZ : m = 2 kg, ΣF = 10 N. a ?", "À toi ! Un objet de deux kilos subit une force totale de dix newtons. Quelle est son accélération ?", E("🧠")),
    P,
    S("formule", "a = 10 ÷ 2 = 5 m/s²", "Dix divisé par deux : cinq mètres par seconde au carré.", E("🎉")),
    L("À retenir", ["1 : forces compensées → immobile ou rectiligne uniforme", "2 : ΣF = m·a", "3 : action = − réaction"],
      "Retiens : l'inertie, la somme des forces égale m a, et l'action-réaction."),
], "Les trois lois de Newton expliquées, avec un exercice type Bac corrigé sur la deuxième loi.",
    ["Principe d'inertie : si ΣF = 0, mouvement rectiligne uniforme ou repos.", "Deuxième loi : ΣF = m·a.", "Troisième loi : action et réaction sont opposées et de même valeur."],
    ["lois de newton", "deuxième loi de newton", "principe d'inertie", "action réaction", "bac physique", "mécanique", "accélération", "physique terminale", "bac 2027", "exercice corrigé", *COMMUNS_PC],
    ["#Bac", "#Physique", "#Newton"], "Laquelle des 3 lois te pose le plus de problèmes ?",
    ["a = 3000/1200 = 2,5 m/s² ; a = 10/2 = 5 m/s². Vecteurs simplifiés en valeurs (mouvement rectiligne)."])

# ---------------------------------------------------------------- 28 Énergies
EC = C("0.5*x**2", xmin=0, xmax=4, ymin=0, ymax=9, points=[[1, 0.5, "v"], [2, 2, "2v → ×4"]], nom="Ec selon v")
video(28, "VITESSE ×2 = ÉNERGIE ×4", [
    "Énergie cinétique et potentielle : l'astuce pour ne plus confondre",
    "Rouler 2 fois plus vite = 4 fois plus d'énergie !",
    "Ec, Epp et énergie mécanique en 2 minutes (Bac)"], [
    S("titre", "Vitesse ×2 = énergie ×4 !", "Fait surprenant : si tu roules deux fois plus vite, ta voiture n'a pas deux fois plus d'énergie… mais quatre fois plus.", E("🚗 💥")),
    S("texte", "Astuce : C comme Course, P comme Position", "Astuce pour ne plus confondre : cinétique, C comme Course, ça dépend de la vitesse. Potentielle, P comme Position, ça dépend de la hauteur.", E("🏃 🧗")),
    S("formule", "Ec = ½ m v²", "L'énergie cinétique : un demi, fois la masse, fois la vitesse au carré.", EC),
    S("texte", "Le carré explique tout", "C'est ce carré qui explique le fait surprenant : deux au carré, ça fait quatre.", EC),
    S("formule", "Epp = m g z", "L'énergie potentielle de pesanteur : la masse, fois g, fois l'altitude z.", E("⛰️")),
    S("formule", "Em = Ec + Epp", "Leur somme, c'est l'énergie mécanique.", E("➕")),
    S("texte", "Sans frottement : Em se conserve", "Sans frottement, l'énergie mécanique se conserve : quand un objet tombe, l'énergie potentielle se transforme en énergie cinétique.", E("🎢")),
    S("piege", "v en m/s, pas en km/h !", "Le piège : dans la formule, la vitesse doit être en mètres par seconde, jamais en kilomètres heure. Divise par trois virgule six.", E("⚠️")),
    S("texte", "QUIZ : m = 2 kg, v = 3 m/s. Ec ?", "À toi ! Un objet de deux kilos va à trois mètres par seconde. Quelle est son énergie cinétique ?", E("🧠")),
    P,
    S("formule", "Ec = ½ × 2 × 3² = 9 J", "Un demi, fois deux, fois trois au carré : neuf joules.", E("🎉")),
    L("À retenir", ["Ec = ½ m v² (C = Course)", "Epp = m g z (P = Position)", "Sans frottement, Em = Ec + Epp se conserve"],
      "Retiens : C comme course, un demi m v carré. P comme position, m g z. Et sans frottement, l'énergie mécanique se conserve."),
], "Énergie cinétique, énergie potentielle et énergie mécanique, avec une astuce pour ne plus les confondre.",
    ["Ec = ½ m v², avec v en m/s.", "Epp = m g z.", "Sans frottement, l'énergie mécanique Em = Ec + Epp se conserve."],
    ["énergie cinétique", "énergie potentielle", "énergie mécanique", "conservation de l'énergie", "bac physique", "physique première", "mécanique", "joule", "bac 2027", "astuce physique", *COMMUNS_PC],
    ["#Bac", "#Physique", "#Énergie"], "Tu connaissais l'histoire du ×4 ?",
    ["½ × 2 × 9 = 9 J ; (2v)² = 4v² donc Ec ×4."])

# ---------------------------------------------------------------- 29 Titrage
TIT = C("7+5*tanh(1.3*(x-12))", xmin=0, xmax=20, ymin=0, ymax=14, points=[[12, 7, "équivalence"]], nom="pH")
video(29, "TITRAGE : LA FICHE", [
    "Dosage par titrage : la fiche flash pour le Bac",
    "Titrage : trouver l'équivalence en 2 minutes",
    "Ca × Va = Cb × Vbe : la relation à l'équivalence"], [
    S("titre", "L'histoire d'une goutte", "Tout se joue à une seule goutte. Une goutte de trop, et la couleur change d'un coup. Voici l'histoire du titrage.", E("💧")),
    S("texte", "But : trouver une concentration inconnue", "Un titrage sert à trouver la concentration inconnue d'une solution, grâce à une réaction chimique avec une solution connue.", E("🧪")),
    S("texte", "Burette : solution titrante (connue)", "Dans la burette, la solution titrante, de concentration connue. Dans le bécher, la solution titrée, à doser.", E("⚗️")),
    S("texte", "L'équivalence", "On verse goutte à goutte jusqu'à l'équivalence : le moment où les réactifs ont été introduits dans les proportions de l'équation.", TIT),
    S("formule", "Ca × Va = Cb × Vbe", "Pour une réaction un pour un : C a fois V a, égale C b fois V b E, le volume versé à l'équivalence.", E("✏️")),
    L("Repérer l'équivalence", ["pH-métrie : le saut de pH", "Indicateur coloré : changement de couleur", "Conductimétrie : changement de pente"],
      "Pour repérer l'équivalence : le saut de pH, le changement de couleur d'un indicateur, ou le changement de pente en conductimétrie."),
    S("piege", "Les coefficients de l'équation comptent !", "Le piège : si l'équation n'est pas un pour un, il faut tenir compte des coefficients stœchiométriques.", E("⚠️")),
    S("texte", "QUIZ : Va = 10 mL, Cb = 0,10 mol/L, Vbe = 12 mL", "À toi ! V a égale dix millilitres, C b zéro virgule dix mole par litre, et V b E douze millilitres. Réaction un pour un. Combien vaut C a ?", E("🧠")),
    P,
    S("formule", "Ca = 0,10 × 12 ÷ 10 = 0,12 mol/L", "Zéro virgule dix fois douze, divisé par dix : zéro virgule douze mole par litre.", E("🎉")),
    L("À retenir", ["Équivalence : réactifs en proportions stœchiométriques", "Ca·Va = Cb·Vbe (réaction 1 pour 1)", "Saut de pH, couleur ou pente"],
      "Retiens : à l'équivalence, les réactifs sont en proportions stœchiométriques. C a V a égale C b V b E. Et trois façons de la repérer."),
], "Le dosage par titrage en fiche flash : l'équivalence, la relation Ca·Va = Cb·Vbe et comment repérer l'équivalence.",
    ["À l'équivalence, les réactifs sont introduits dans les proportions stœchiométriques.", "Pour une réaction 1 pour 1 : Ca × Va = Cb × Vbe.", "On repère l'équivalence par un saut de pH, un changement de couleur ou de pente."],
    ["titrage", "dosage", "équivalence", "titrage ph-métrique", "titrage colorimétrique", "conductimétrie", "bac chimie", "chimie terminale", "bac 2027", "concentration", *COMMUNS_PC],
    ["#Bac", "#Chimie", "#Titrage"], "Tu préfères le titrage pH-métrique ou colorimétrique ?",
    ["Ca = Cb·Vbe/Va = 0,10 × 12/10 = 0,12 mol/L."])

# ---------------------------------------------------------------- 30 Diffraction
video(30, "LA LUMIÈRE CONTOURNE !", [
    "Diffraction : non, la lumière ne va pas toujours tout droit",
    "Ondes et diffraction : le défi chrono du Bac",
    "θ = λ / a : la formule de la diffraction expliquée"], [
    S("titre", "Mythe : la lumière va toujours tout droit", "Mythe à casser : la lumière va toujours en ligne droite. Faux ! Elle peut contourner un obstacle. Défi : tout comprendre en une minute.", E("🔦 ❌")),
    S("texte", "Une onde : λ = v × T", "D'abord, une onde a une longueur d'onde lambda : la distance d'une répétition. Elle vaut la célérité fois la période.", E("🌊")),
    S("texte", "La diffraction", "Quand une onde passe par une petite ouverture, elle s'étale dans toutes les directions. C'est la diffraction.", E("🌊 🚪")),
    S("texte", "Condition : a ≈ λ ou plus petit", "Elle est bien visible quand la taille de l'ouverture, a, est du même ordre que la longueur d'onde, ou plus petite.", E("📏")),
    S("texte", "Le son contourne les murs", "C'est pour ça que tu entends quelqu'un derrière une porte : la longueur d'onde du son est de l'ordre du mètre, comme la porte.", E("🔊 🚪")),
    S("formule", "θ = λ ÷ a", "L'écart angulaire, thêta, égale lambda divisé par a. Thêta est en radians.", E("✏️")),
    S("texte", "Plus a est petit, plus ça s'étale", "Donc plus l'ouverture est petite, plus la tache de diffraction est large.", E("🔍")),
    S("piege", "λ et a dans la MÊME unité", "Le piège : lambda et a doivent être dans la même unité, en mètres. Attention aux nanomètres et aux millimètres.", E("⚠️")),
    S("texte", "QUIZ : λ = 600 nm, a = 0,10 mm. θ ?", "Défi chrono ! Lambda vaut six cents nanomètres, a vaut zéro virgule dix millimètre. Combien vaut thêta ?", E("⏱️")),
    P,
    S("formule", "θ = 6×10⁻⁷ ÷ 1×10⁻⁴ = 6×10⁻³ rad", "Six fois dix puissance moins sept, divisé par dix puissance moins quatre : six fois dix puissance moins trois radians.", E("🎉")),
    L("À retenir", ["Diffraction : l'onde s'étale après une ouverture", "Visible si a ≈ λ ou a < λ", "θ = λ / a (en radians)"],
      "Retiens : la diffraction étale l'onde. Elle se voit quand a est proche de lambda. Et thêta égale lambda sur a."),
], "La diffraction des ondes : pourquoi la lumière et le son contournent les obstacles, et la formule θ = λ / a.",
    ["La diffraction est l'étalement d'une onde après une ouverture ou un obstacle.", "Elle est marquée quand a est de l'ordre de λ ou plus petit.", "θ = λ / a, avec λ et a en mètres et θ en radians."],
    ["diffraction", "ondes", "longueur d'onde", "écart angulaire", "lumière", "bac physique", "physique terminale", "optique", "bac 2027", "ondes mécaniques", *COMMUNS_PC],
    ["#Bac", "#Physique", "#Ondes"], "Tu savais que c'est pour ça qu'on entend derrière une porte ?",
    ["600 nm = 6×10⁻⁷ m ; 0,10 mm = 1×10⁻⁴ m ; θ = 6×10⁻³ rad."])

# ---------------------------------------------------------------- 31 Radioactivité
DEC = C("100*exp(-0.693*x)", xmin=0, xmax=4, ymin=0, ymax=100, points=[[1, 50, "50 %"], [2, 25, "25 %"], [3, 12.5, "12,5 %"]], nom="noyaux (%)")
video(31, "DEMI-VIE : 50 % ?", [
    "Radioactivité et demi-vie expliquées en 2 minutes (Bac)",
    "Pourquoi un noyau radioactif ne disparaît jamais d'un coup",
    "Demi-vie : la règle des moitiés"], [
    S("titre", "Combien en reste-t-il après 2 demi-vies ?", "Question choc : après deux demi-vies, est-ce qu'il reste zéro noyau radioactif ? Non. Il en reste encore un quart.", E("☢️ ❓")),
    S("texte", "Un noyau instable se désintègre", "Un noyau radioactif est instable. Un jour, au hasard, il se désintègre en émettant un rayonnement.", E("☢️")),
    L("Les désintégrations", ["α : émet un noyau d'hélium", "β⁻ : émet un électron", "β⁺ : émet un positon", "γ : rayonnement qui accompagne"],
      "Alpha émet un noyau d'hélium. Bêta moins, un électron. Bêta plus, un positon. Et gamma, un rayonnement qui les accompagne souvent."),
    S("texte", "Demi-vie t½", "La demi-vie, c'est la durée au bout de laquelle la moitié des noyaux présents se sont désintégrés.", DEC),
    S("texte", "La règle des moitiés", "Après une demi-vie, il reste cinquante pour cent. Après deux, vingt-cinq. Après trois, douze virgule cinq.", DEC),
    S("formule", "N(t) = N₀ × e^(−λt)", "La loi de décroissance : N de t égale N zéro, fois exponentielle de moins lambda t.", E("✏️")),
    S("formule", "t½ = ln 2 ÷ λ", "Et la demi-vie vaut logarithme de deux, divisé par lambda, la constante radioactive.", E("📐")),
    S("texte", "Carbone 14 : t½ ≈ 5 730 ans", "Exemple : le carbone quatorze a une demi-vie d'environ cinq mille sept cent trente ans. C'est ce qui permet de dater les fossiles.", E("🦴")),
    S("piege", "2 demi-vies ≠ tout a disparu", "Le piège : deux demi-vies, ce n'est pas deux moitiés, donc zéro. C'est la moitié de la moitié : un quart.", E("⚠️")),
    S("texte", "QUIZ : après 3 demi-vies ?", "À toi ! Quelle fraction des noyaux reste-t-il après trois demi-vies ?", E("🧠")),
    P,
    S("formule", "(½)³ = 1/8 = 12,5 %", "Un demi au cube : un huitième, soit douze virgule cinq pour cent.", E("🎉")),
    L("À retenir", ["Désintégration : aléatoire, α, β⁻, β⁺, γ", "t½ : il reste la moitié des noyaux", "Après n demi-vies : N₀ ÷ 2ⁿ"],
      "Retiens : la désintégration est aléatoire. La demi-vie divise par deux. Après n demi-vies, il reste N zéro sur deux puissance n."),
], "La radioactivité et la demi-vie : types de désintégrations, loi de décroissance et datation au carbone 14.",
    ["La demi-vie t½ est la durée au bout de laquelle la moitié des noyaux s'est désintégrée.", "N(t) = N₀ e^(−λt) et t½ = ln 2 / λ.", "Après n demi-vies, il reste N₀ / 2ⁿ noyaux."],
    ["radioactivité", "demi-vie", "décroissance radioactive", "carbone 14", "désintégration", "alpha bêta gamma", "bac physique", "physique terminale", "bac 2027", "datation", *COMMUNS_PC],
    ["#Bac", "#Physique", "#Radioactivité"], "Tu aurais répondu zéro à la question du début ?",
    ["(1/2)² = 1/4 ; (1/2)³ = 1/8 ; t½(C14) ≈ 5 730 ans."])

# ---------------------------------------------------------------- 32 Cinétique
AV = C("10*(1-exp(-0.5*x))", xmin=0, xmax=10, ymin=0, ymax=10, points=[[1.39, 5, "t½"]], nom="avancement")
video(32, "CINÉTIQUE : VRAI OU FAUX", [
    "Cinétique chimique : 4 vrai ou faux pour le Bac",
    "Un catalyseur est-il consommé ? Vrai ou faux",
    "Temps de demi-réaction et facteurs cinétiques"], [
    S("titre", "4 affirmations. Vrai ou faux ?", "Défi direct : quatre affirmations sur la cinétique chimique. Réponds vrai ou faux avant moi.", E("✅ ❌")),
    S("texte", "La cinétique : la vitesse des réactions", "La cinétique chimique étudie la vitesse à laquelle une réaction se fait.", AV),
    S("texte", "1. Chauffer accélère une réaction", "Un : chauffer accélère une réaction. Vrai ! La température est un facteur cinétique.", E("🔥")),
    S("texte", "2. Diluer accélère une réaction", "Deux : diluer accélère une réaction. Faux ! Moins de réactifs concentrés, donc moins de chocs efficaces : ça ralentit.", E("💧")),
    S("texte", "3. Un catalyseur est consommé", "Trois : un catalyseur est consommé. Faux ! Il accélère la réaction, et on le retrouve intact à la fin.", E("⚡")),
    S("texte", "4. t½ = la moitié de la durée totale", "Quatre : le temps de demi-réaction est la moitié de la durée totale. Faux !", AV),
    S("formule", "t½ : x(t½) = x_final ÷ 2", "C'est la durée pour que l'avancement atteigne la moitié de sa valeur finale.", AV),
    L("Facteurs cinétiques", ["Température ↑ → plus rapide", "Concentration ↑ → plus rapide", "Catalyseur → plus rapide"],
      "Les trois facteurs cinétiques à connaître : la température, la concentration des réactifs, et le catalyseur."),
    S("piege", "Catalyseur : plus vite, mais même résultat", "Le piège : un catalyseur ne change pas l'état final. Il change seulement la vitesse pour y arriver.", E("⚠️")),
    S("texte", "QUIZ : on met la réaction au frigo ?", "À toi ! On place le mélange au réfrigérateur. La réaction va-t-elle plus vite ou moins vite ?", E("🧠")),
    P,
    S("formule", "Température ↓ → réaction plus LENTE", "Moins vite ! La température baisse, donc la réaction ralentit. C'est le principe du frigo pour conserver les aliments.", E("🧊")),
    L("À retenir", ["Température, concentration, catalyseur", "Catalyseur : non consommé", "t½ : avancement = moitié de la valeur finale"],
      "Retiens les trois facteurs cinétiques, le catalyseur jamais consommé, et le temps de demi-réaction."),
], "La cinétique chimique en vrai ou faux : facteurs cinétiques, catalyseur et temps de demi-réaction.",
    ["Température, concentration des réactifs et catalyseur sont des facteurs cinétiques.", "Un catalyseur accélère la réaction sans être consommé.", "t½ est la durée pour que l'avancement atteigne la moitié de sa valeur finale."],
    ["cinétique chimique", "facteurs cinétiques", "catalyseur", "temps de demi-réaction", "vitesse de réaction", "bac chimie", "chimie terminale", "vrai ou faux", "bac 2027", "avancement", *COMMUNS_PC],
    ["#Bac", "#Chimie", "#Cinétique"], "Combien de bonnes réponses sur les 4 ?",
    ["Courbe : x(t) = 10(1 − e^(−0,5t)), t½ = 2 ln 2 ≈ 1,39."])

# ---------------------------------------------------------------- 33 Digestion
video(33, "PAS DANS L'ESTOMAC !", [
    "Digestion : l'erreur que tout le monde fait (Brevet SVT)",
    "Non, la digestion ne se fait pas surtout dans l'estomac",
    "La digestion expliquée comme une cuisine"], [
    S("titre", "Erreur : « tout se passe dans l'estomac »", "L'erreur classique : croire que la digestion se fait surtout dans l'estomac. En réalité, l'essentiel se passe ailleurs.", E("❌")),
    S("texte", "Comme découper puis dissoudre", "Imagine un morceau de sucre : écrasé, il fond plus vite. La digestion, c'est pareil : on découpe, puis on dissout.", E("🔪 🧊")),
    S("texte", "1. Action mécanique", "D'abord, l'action mécanique : les dents broient, l'estomac brasse. Les aliments sont réduits en petits morceaux.", E("🦷")),
    S("texte", "2. Action chimique : les enzymes", "Ensuite, l'action chimique : des enzymes, dans les sucs digestifs, découpent les grosses molécules en petites.", E("✂️")),
    S("formule", "Amidon → (amylase) → glucose", "Par exemple, l'amylase de la salive commence à découper l'amidon. À la fin, on obtient du glucose.", E("🍞")),
    S("texte", "Résultat : les nutriments", "Les aliments deviennent des nutriments : glucose, acides aminés, acides gras.", E("🔬")),
    L("Le trajet", ["Bouche → œsophage", "Estomac", "Intestin grêle", "Gros intestin"],
      "Le trajet : la bouche, l'œsophage, l'estomac, l'intestin grêle, puis le gros intestin."),
    S("texte", "La vraie star : l'intestin grêle", "La vraie star, c'est l'intestin grêle. La digestion s'y termine, et les nutriments passent dans le sang.", E("⭐")),
    S("texte", "Les villosités : une énorme surface", "Sa paroi est couverte de replis, les villosités. Elles donnent une très grande surface d'échange avec le sang.", E("🌿")),
    S("piege", "Absorption = intestin grêle, pas estomac", "Le piège au Brevet : l'absorption des nutriments se fait dans l'intestin grêle, pas dans l'estomac.", E("⚠️")),
    S("texte", "QUIZ : où les nutriments passent-ils dans le sang ?", "À toi ! Dans quel organe les nutriments passent-ils dans le sang ?", E("🧠")),
    P,
    S("formule", "Dans l'INTESTIN GRÊLE", "Dans l'intestin grêle, grâce aux villosités.", E("🎉")),
    L("À retenir", ["Action mécanique + chimique (enzymes)", "Aliments → nutriments", "Absorption dans l'intestin grêle"],
      "Retiens : action mécanique et action des enzymes. Les aliments deviennent des nutriments. Et ils passent dans le sang au niveau de l'intestin grêle."),
], "La digestion pour le Brevet : action mécanique et chimique, enzymes, nutriments, et le rôle de l'intestin grêle.",
    ["La digestion combine une action mécanique et une action chimique par les enzymes.", "Les aliments sont transformés en nutriments (glucose, acides aminés, acides gras).", "Les nutriments passent dans le sang au niveau de l'intestin grêle (villosités)."],
    ["digestion", "enzymes", "intestin grêle", "nutriments", "villosités", "amylase", "brevet svt", "svt 3ème", "brevet 2027", "appareil digestif", *COMMUNS_SVT],
    ["#Brevet", "#SVT", "#Digestion"], "Tu pensais aussi que tout se passait dans l'estomac ?",
    ["L'amylase salivaire découpe l'amidon ; la digestion se termine dans l'intestin grêle (sucs pancréatique et intestinal)."])

# ---------------------------------------------------------------- 34 Immunité
video(34, "IMMUNITÉ EN 3 ÉTAPES", [
    "Le système immunitaire en 3 étapes (Brevet SVT)",
    "Pourquoi on n'attrape pas deux fois la varicelle",
    "Phagocytose, anticorps, lymphocytes : la méthode simple"], [
    S("titre", "Sujet : pourquoi pas 2 fois la varicelle ?", "Situation d'examen : explique pourquoi on n'attrape presque jamais deux fois la varicelle. Voici la méthode en trois étapes.", E("📝")),
    S("texte", "Étape 0 : les barrières", "Avant tout, les barrières naturelles : la peau et les muqueuses bloquent la plupart des microbes.", E("🛡️")),
    S("texte", "Étape 1 : réaction rapide", "Étape un, la réaction rapide. Si un microbe entre, des cellules appelées phagocytes l'avalent et le digèrent. C'est la phagocytose.", E("🦠 🍴")),
    S("texte", "Signes : rougeur, chaleur, gonflement", "C'est la réaction inflammatoire : rougeur, chaleur, gonflement, douleur.", E("🔥")),
    S("texte", "Étape 2 : lymphocytes B → anticorps", "Étape deux, la réaction plus lente. Les lymphocytes B fabriquent des anticorps, qui neutralisent le microbe.", E("🎯")),
    S("texte", "Lymphocytes T → détruisent", "Et les lymphocytes T détruisent les cellules infectées.", E("⚔️")),
    S("texte", "Étape 3 : la mémoire", "Étape trois, la mémoire. Certains lymphocytes restent, et se souviennent du microbe.", E("🧠")),
    S("texte", "2ᵉ contact : réponse rapide et forte", "Au deuxième contact, la réponse est beaucoup plus rapide et plus forte. Le microbe est éliminé avant qu'on soit malade. Voilà la varicelle !", E("⚡")),
    S("texte", "La vaccination utilise la mémoire", "La vaccination utilise exactement ça : on crée la mémoire sans faire la maladie.", E("💉")),
    S("piege", "Anticorps = lymphocytes B (pas T)", "Le piège : ce sont les lymphocytes B qui produisent les anticorps, pas les T.", E("⚠️")),
    S("texte", "QUIZ : qui produit les anticorps ?", "À toi ! Quelles cellules produisent les anticorps ?", E("🧠")),
    P,
    S("formule", "Les LYMPHOCYTES B", "Les lymphocytes B.", E("🎉")),
    L("À retenir", ["Réaction rapide : phagocytose", "Lymphocytes B (anticorps) et T", "Mémoire immunitaire → vaccination"],
      "Retiens les trois étapes : phagocytose, lymphocytes B et T, et la mémoire qui explique la vaccination."),
], "Le système immunitaire pour le Brevet en 3 étapes : phagocytose, lymphocytes B et T, mémoire immunitaire et vaccination.",
    ["La phagocytose est une réaction rapide, accompagnée d'inflammation.", "Les lymphocytes B produisent des anticorps, les lymphocytes T détruisent les cellules infectées.", "La mémoire immunitaire explique la vaccination."],
    ["système immunitaire", "phagocytose", "anticorps", "lymphocytes", "vaccination", "mémoire immunitaire", "brevet svt", "svt 3ème", "brevet 2027", "immunité", *COMMUNS_SVT],
    ["#Brevet", "#SVT", "#Immunité"], "Tu as déjà eu la varicelle ?",
    ["Version simplifiée du programme de cycle 4."])

# ---------------------------------------------------------------- 35 Photosynthèse
video(35, "LA PLANTE NE MANGE PAS LA TERRE", [
    "Photosynthèse : l'erreur que font beaucoup d'élèves",
    "D'où vient la matière d'un arbre ? Pas du sol !",
    "L'expérience du saule de Van Helmont"], [
    S("titre", "Un saule, 5 ans, une énigme", "Au dix-septième siècle, un savant, Van Helmont, plante un petit saule dans un pot de terre pesée. Il l'arrose pendant cinq ans.", E("🌱 ⏳")),
    S("texte", "2 kg → plus de 75 kg", "Cinq ans plus tard, l'arbre est passé d'environ deux kilos à plus de soixante-quinze kilos.", E("🌳")),
    S("texte", "Le sol : seulement ~60 g en moins !", "Et la terre ? Elle n'a perdu qu'environ soixante grammes. Alors d'où vient toute cette matière ?", E("🤔")),
    S("texte", "Erreur : « la plante mange la terre »", "Beaucoup d'élèves pensent que la plante prend sa matière dans le sol. C'est faux !", E("❌")),
    S("texte", "La matière vient… de l'air !", "La matière de la plante vient surtout du dioxyde de carbone de l'air, et de l'eau.", E("💨 💧")),
    S("formule", "CO₂ + eau → glucose + O₂", "C'est la photosynthèse : dioxyde de carbone plus eau donnent du glucose et du dioxygène.", E("🍃")),
    S("texte", "Il faut de la lumière", "Mais il faut de l'énergie : la lumière. Elle est captée par la chlorophylle, dans les chloroplastes des feuilles.", E("☀️")),
    S("texte", "Le glucose → matière organique", "Le glucose sert ensuite à fabriquer toute la matière de la plante.", E("🌳")),
    S("piege", "La plante respire aussi, jour et nuit !", "Deuxième piège : la plante respire aussi, de jour comme de nuit. La nuit, sans lumière, elle ne fait plus de photosynthèse.", E("⚠️")),
    S("texte", "QUIZ : dans le noir, la plante produit-elle du O₂ ?", "À toi ! Une plante placée dans le noir rejette-t-elle du dioxygène ?", E("🧠")),
    P,
    S("formule", "NON : pas de lumière, pas de photosynthèse", "Non ! Sans lumière, pas de photosynthèse. Elle consomme même du dioxygène, car elle respire.", E("🌙")),
    L("À retenir", ["CO₂ + eau → glucose + O₂", "Lumière + chlorophylle obligatoires", "La matière vient de l'air, pas du sol"],
      "Retiens : dioxyde de carbone plus eau donnent glucose et dioxygène, grâce à la lumière. Et la matière vient de l'air, pas du sol."),
], "La photosynthèse racontée avec l'expérience du saule de Van Helmont : d'où vient vraiment la matière des plantes.",
    ["Photosynthèse : dioxyde de carbone + eau → glucose + dioxygène, en présence de lumière.", "Elle a lieu dans les chloroplastes, grâce à la chlorophylle.", "La matière de la plante vient surtout du CO₂ de l'air ; la plante respire aussi jour et nuit."],
    ["photosynthèse", "chlorophylle", "chloroplaste", "dioxyde de carbone", "glucose", "van helmont", "brevet svt", "svt 3ème", "brevet 2027", "végétaux", *COMMUNS_SVT],
    ["#Brevet", "#SVT", "#Photosynthèse"], "Tu pensais aussi que la plante mangeait la terre ?",
    ["Van Helmont (vers 1640) : saule de 5 livres → 169 livres en 5 ans ; sol : environ 2 onces perdues. Il l'attribua à l'eau ; on sait aujourd'hui que le carbone vient du CO₂."])

# ---------------------------------------------------------------- 36 Puberté
video(36, "PUBERTÉ : FILLES VS GARÇONS", [
    "Puberté : ce qui change chez les filles et les garçons (Brevet)",
    "La puberté expliquée simplement : hormones et organes",
    "Reproduction : la seule chose à retenir pour le Brevet"], [
    S("titre", "Une seule chose : les organes deviennent fonctionnels", "Si tu ne retiens qu'une chose : à la puberté, les organes reproducteurs deviennent fonctionnels.", E("🌱")),
    S("texte", "Quand ? Vers 10 – 14 ans", "La puberté commence en général entre dix et quatorze ans, un peu plus tôt chez les filles en moyenne.", E("📅")),
    S("texte", "Le chef d'orchestre : le cerveau", "C'est le cerveau qui donne le signal, en commandant aux organes reproducteurs de produire des hormones.", E("🧠")),
    S("texte", "Garçons : testicules → testostérone", "Chez les garçons, les testicules produisent la testostérone. Ils fabriquent des spermatozoïdes en continu, toute la vie.", E("🧬")),
    S("texte", "Filles : ovaires → œstrogènes, progestérone", "Chez les filles, les ovaires produisent les œstrogènes et la progestérone.", E("🧬")),
    S("texte", "Cycle d'environ 28 jours", "Leur fonctionnement est cyclique : environ vingt-huit jours. Vers le milieu, en général un ovule est libéré : c'est l'ovulation.", E("🔄")),
    S("texte", "Règles = début du cycle", "S'il n'y a pas de fécondation, la paroi de l'utérus s'élimine : ce sont les règles, qui marquent le début d'un nouveau cycle.", E("📆")),
    L("Comparaison", ["Garçons : production continue", "Filles : fonctionnement cyclique", "Les deux : hormones commandées par le cerveau"],
      "La grande différence : production continue chez les garçons, fonctionnement cyclique chez les filles. Dans les deux cas, c'est le cerveau qui commande."),
    S("piege", "Continu ≠ cyclique", "Le piège au Brevet : ne dis pas que les garçons ont un cycle. Leur production est continue.", E("⚠️")),
    S("texte", "QUIZ : quelle hormone fabriquent les testicules ?", "À toi ! Quelle hormone est produite par les testicules ?", E("🧠")),
    P,
    S("formule", "La TESTOSTÉRONE", "La testostérone.", E("🎉")),
    L("À retenir", ["Puberté : organes reproducteurs fonctionnels", "Testostérone (testicules) / œstrogènes, progestérone (ovaires)", "Continu chez l'homme, cyclique chez la femme"],
      "Retiens : à la puberté, les organes deviennent fonctionnels. Les hormones sont commandées par le cerveau. Continu chez l'homme, cyclique chez la femme."),
], "La puberté et la reproduction pour le Brevet : hormones, comparaison filles et garçons, et cycle menstruel.",
    ["À la puberté, les organes reproducteurs deviennent fonctionnels.", "Testicules : testostérone ; ovaires : œstrogènes et progestérone, sous le contrôle du cerveau.", "Production continue chez l'homme, fonctionnement cyclique (environ 28 jours) chez la femme."],
    ["puberté", "reproduction", "hormones", "testostérone", "cycle menstruel", "ovulation", "brevet svt", "svt 4ème", "brevet 2027", "appareil reproducteur", *COMMUNS_SVT],
    ["#Brevet", "#SVT", "#Reproduction"], "C'est clair la différence continu / cyclique ?",
    ["Âges et durée du cycle donnés comme moyennes, variables selon les personnes."])

# ---------------------------------------------------------------- 37 Séismes
MAG = ECH(1, 9, [(3, "à peine ressenti"), (6, "dégâts"), (9, "Japon 2011")], couleurs=["#43a047", "#fdd835", "#fb8c00", "#e53935"], titre="Magnitude")
video(37, "SÉISME : FOYER OU ÉPICENTRE ?", [
    "Séismes et tectonique : question de Brevet corrigée",
    "Foyer ou épicentre ? Ne confonds plus jamais",
    "Pourquoi le Japon tremble autant : la réponse en 2 min"], [
    S("titre", "Compte à rebours : 3, 2, 1… ça tremble !", "Trois, deux, un… ça tremble ! Voici une question de Brevet sur les séismes, corrigée pas à pas.", E("🌍 💥")),
    S("texte", "Sujet : pourquoi le Japon a-t-il tant de séismes ?", "La question : explique pourquoi le Japon subit de nombreux séismes.", E("🗾")),
    S("texte", "La Terre : des plaques qui bougent", "D'abord, la surface de la Terre est découpée en plaques lithosphériques, qui bougent de quelques centimètres par an.", E("🧩")),
    S("texte", "Les roches se déforment… puis cassent", "Aux frontières, les plaques se bloquent. Les roches se déforment, accumulent des contraintes, puis cassent brutalement.", E("💥")),
    S("texte", "Rupture → ondes sismiques", "Cette rupture libère de l'énergie sous forme d'ondes sismiques : c'est le séisme.", E("〰️")),
    S("texte", "Foyer : en profondeur", "Le foyer, c'est l'endroit en profondeur où la roche casse.", E("🔻")),
    S("texte", "Épicentre : en surface, au-dessus", "L'épicentre, c'est le point en surface, juste au-dessus du foyer.", E("📍")),
    S("texte", "Réponse : le Japon est sur une frontière de plaques", "Réponse : le Japon est situé à une frontière de plaques, où plusieurs plaques se rapprochent. Les ruptures y sont très fréquentes.", E("✅")),
    S("texte", "Magnitude : +1 ≈ ×30 en énergie", "La magnitude mesure l'énergie libérée. Un degré de plus, c'est environ trente fois plus d'énergie.", MAG),
    S("piege", "Foyer ≠ épicentre", "Le piège classique : ne confonds pas foyer, en profondeur, et épicentre, en surface.", E("⚠️")),
    S("texte", "QUIZ : le point en surface au-dessus du foyer ?", "À toi ! Comment s'appelle le point de la surface situé juste au-dessus du foyer ?", E("🧠")),
    P,
    S("formule", "L'ÉPICENTRE", "L'épicentre.", E("🎉")),
    L("À retenir", ["Séisme : rupture brutale des roches", "Foyer (profondeur) / épicentre (surface)", "Frontières de plaques = zones sismiques"],
      "Retiens : un séisme est une rupture brutale des roches. Foyer en profondeur, épicentre en surface. Et les séismes se concentrent aux frontières de plaques."),
], "Les séismes et la tectonique des plaques pour le Brevet : question corrigée, foyer, épicentre et magnitude.",
    ["Un séisme est une rupture brutale des roches qui libère des ondes sismiques.", "Le foyer est en profondeur, l'épicentre en surface juste au-dessus.", "Les séismes se concentrent aux frontières des plaques lithosphériques."],
    ["séisme", "tectonique des plaques", "épicentre", "foyer", "magnitude", "plaques lithosphériques", "brevet svt", "svt 4ème", "brevet 2027", "ondes sismiques", *COMMUNS_SVT],
    ["#Brevet", "#SVT", "#Séisme"], "Foyer ou épicentre, tu confondais ?",
    ["Magnitude : +1 ≈ ×31,6 en énergie ; séisme de Tōhoku 2011 : magnitude 9,0 à 9,1."])
