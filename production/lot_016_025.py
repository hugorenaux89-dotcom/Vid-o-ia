"""Scripts des vidéos 16 à 25 -> scripts/NNNN.json"""
import csv, json
from pathlib import Path

R = Path(__file__).resolve().parent.parent
PLAN = {int(l["numero"]): l for l in csv.DictReader(open(R / "plan_500_videos.csv", encoding="utf-8-sig"), delimiter=";")}


def E(e): return {"type": "emoji", "emoji": e}
def C(f, **k): return {"type": "courbe", "f": f, **k}
def S(t, ecran, voix, illu=None):
    d = {"type": t, "ecran": ecran, "voix": voix}
    if illu: d["illu"] = illu
    return d
def L(ecran, items, voix): return {"type": "liste", "ecran": ecran, "items": items, "voix": voix}
P = {"type": "pause", "ecran": ""}
FIN = S("titre", "Abonne-toi et like !", "Abonne-toi et like la vidéo pour ne pas rater les prochaines !", E("👍 🔔"))
FIN_DESC = "\n\nAbonne-toi et like la vidéo pour ne pas rater les prochaines !"


def video(n, miniature, titres, scenes, resume, retenir, tags, hashtags, commentaire, verif):
    p = PLAN[n]
    desc = resume + "\n\nÀ retenir :\n" + "\n".join(f"{i+1}. {r}" for i, r in enumerate(retenir)) + FIN_DESC
    d = {"numero": n, "matiere": p["matiere"], "niveau": p["niveau"], "notion": p["notion"], "format": p["format"],
         "accroche": p["accroche"], "ambiance": p["ambiance"], "miniature": miniature, "titres": titres,
         "scenes": scenes + [FIN], "description": desc, "tags": tags, "hashtags": hashtags,
         "commentaire": commentaire, "verification": verif}
    (R / "scripts" / f"{n:04d}.json").write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")


INV = C("1/x", xmin=-4, xmax=4, ymin=-5, ymax=5, nom="1/x")
video(16, "LIMITES : LE PLUS FORT GAGNE", [
    "Limites de fonctions : la seule règle à retenir (Bac)",
    "Limite en l'infini : le terme le plus fort gagne",
    "Limites : en l'infini ou en zéro, quelle différence ?"], [
    S("titre", "Le plus fort gagne", "Si tu ne retiens qu'une chose sur les limites en l'infini : c'est toujours le terme le plus fort qui gagne.", E("💪")),
    S("texte", "Limite en +∞ vs limite en 0", "Mais d'abord, comparons deux situations : chercher une limite quand x devient immense, et quand x se rapproche de zéro.", {"type": "vs", "gauche": "♾️", "droite": "0️⃣"}),
    S("formule", "lim 1/x = 0 en +∞", "Prends un sur x. Quand x devient immense, un sur x devient minuscule. La limite en plus l'infini vaut zéro.", INV),
    S("formule", "lim 1/x = +∞ en 0⁺", "Mais quand x se rapproche de zéro par la droite, un sur x explose. La limite vaut plus l'infini.", INV),
    S("formule", "3x² − 5x + 1 → +∞", "Pour un polynôme en l'infini, le terme de plus haut degré gagne. Trois x carré écrase tout le reste : la limite vaut plus l'infini.", C("3*x**2-5*x+1", xmin=-2, xmax=4)),
    S("formule", "(2x² + 1) / (x² − 3) → 2", "Pour un quotient, on garde les termes les plus forts en haut et en bas. Deux x carré sur x carré : la limite vaut deux.", E("➗")),
    S("formule", "eˣ / x → +∞", "Et entre exponentielle et puissance de x, c'est toujours l'exponentielle qui gagne. Ce sont les croissances comparées.", C("exp(x)", xmin=-1, xmax=3, nom="exp")),
    S("piege", "∞ − ∞ : forme indéterminée", "Le piège : x carré moins x. Plus l'infini moins plus l'infini, ce n'est pas zéro ! C'est une forme indéterminée. On factorise par le terme le plus fort.", E("⚠️")),
    S("texte", "QUIZ : (5x³ − x) / (2x³ + 7) en +∞", "À toi. Quelle est la limite en plus l'infini de cinq x cube moins x, sur deux x cube plus sept ?", E("🧠")),
    P,
    S("formule", "→ 5x³ / 2x³ = 5/2", "On garde les termes les plus forts : cinq x cube sur deux x cube. La limite vaut cinq demis.", E("🎉")),
    L("À retenir", ["En l'infini : le terme le plus fort gagne", "1/x → 0 en +∞, → +∞ en 0⁺", "∞ − ∞ et ∞/∞ : on factorise"],
      "Retiens : en l'infini, le terme le plus fort gagne. Un sur x tend vers zéro en l'infini, vers l'infini en zéro. Et une forme indéterminée, on factorise."),
], "Les limites de fonctions au Bac : en l'infini, en zéro, polynômes, quotients, croissances comparées et formes indéterminées.",
    ["En l'infini, le terme de plus haut degré l'emporte.", "lim 1/x = 0 en +∞ et +∞ en 0⁺.", "Devant une forme indéterminée, on factorise."],
    ["limites", "limite de fonction", "forme indéterminée", "croissances comparées", "bac maths", "spé maths", "maths terminale", "révision bac", "limite en l'infini", "asymptote", "cours maths", "bac 2027", "méthode bac", "réviser les maths", "polynôme limite"],
    ["#Bac", "#Maths", "#Limites"], "Quiz : la limite de (5x³ − x)/(2x³ + 7) ?",
    ["lim (2x²+1)/(x²−3) = 2 ; lim (5x³−x)/(2x³+7) = 5/2 ; lim eˣ/x = +∞."])

AIRE = C("2*x", xmin=-0.5, xmax=3.5, aire=[0, 3], nom="f(x) = 2x")
video(17, "INTÉGRALE EN 60 S", [
    "Intégrales et primitives : exercice de Bac corrigé",
    "Calculer une intégrale en 60 secondes",
    "Intégrale = aire sous la courbe : la preuve"], [
    S("titre", "60 secondes", "Soixante secondes. C'est le temps qu'il te faut pour calculer une intégrale après cette vidéo. Le compte à rebours commence.", E("⏱️")),
    S("formule", "Calculer ∫₀³ 2x dx", "Sujet de Bac : calcule l'intégrale de zéro à trois de deux x d x.", AIRE),
    S("formule", "F' = f", "Étape un : trouver une primitive. Une primitive de f, c'est une fonction F dont la dérivée est f.", E("🔁")),
    S("formule", "f(x) = 2x → F(x) = x²", "Quelle fonction a pour dérivée deux x ? C'est x carré. Donc F de x égale x carré.", E("✏️")),
    S("formule", "∫ₐᵇ f = F(b) − F(a)", "Étape deux : la formule. L'intégrale de a à b, c'est F de b moins F de a.", E("📐")),
    S("formule", "3² − 0² = 9", "Ici : trois au carré moins zéro au carré. L'intégrale vaut neuf.", AIRE),
    S("texte", "Aire du triangle : 3 × 6 ÷ 2 = 9", "Vérification : quand f est positive, l'intégrale est l'aire sous la courbe. Ici c'est un triangle de base trois et de hauteur six. Aire : neuf. Ça colle !", AIRE),
    S("piege", "F(b) − F(a), pas l'inverse", "Le piège : inverser l'ordre. C'est toujours F de la borne du haut, moins F de la borne du bas.", E("⚠️")),
    S("texte", "QUIZ : ∫₀¹ 3x² dx", "À toi. Calcule l'intégrale de zéro à un de trois x carré.", C("3*x**2", xmin=-0.2, xmax=1.3, aire=[0, 1])),
    P,
    S("formule", "[x³] de 0 à 1 = 1 − 0 = 1", "Une primitive de trois x carré, c'est x cube. Un cube moins zéro cube : l'intégrale vaut un.", E("🎉")),
    L("À retenir", ["Primitive : F' = f", "∫ₐᵇ f = F(b) − F(a)", "f ≥ 0 : intégrale = aire sous la courbe"],
      "Retiens : une primitive vérifie F prime égale f. L'intégrale, c'est F de b moins F de a. Et si f est positive, c'est l'aire sous la courbe."),
], "Un exercice de Bac sur les intégrales corrigé en une minute : primitive, formule F(b) − F(a) et interprétation en aire.",
    ["Une primitive F de f vérifie F' = f.", "∫ de a à b de f = F(b) − F(a).", "Si f ≥ 0, l'intégrale est l'aire sous la courbe."],
    ["intégrale", "primitive", "calcul intégral", "aire sous la courbe", "bac maths", "spé maths", "maths terminale", "révision bac", "exercice corrigé", "méthode bac", "cours maths", "bac 2027", "intégrale bac", "réviser les maths", "F(b)-F(a)"],
    ["#Bac", "#Maths", "#Intégrales"], "Quiz : ∫₀¹ 3x² dx = ? Réponds !",
    ["∫₀³ 2x dx = 9 ; ∫₀¹ 3x² dx = 1 ; aire triangle 3 × 6 ÷ 2 = 9."])

BINO = {"type": "barres", "valeurs": [0, 1, 4, 12, 21, 25, 21, 12, 4, 1, 0], "etiquettes": [str(k) for k in range(11)]}
video(18, "LES 3 I DE LA BINOMIALE", [
    "Loi binomiale : l'astuce des 3 I pour la reconnaître (Bac)",
    "10 lancers de pièce : 5 piles, ce n'est que 25 % !",
    "Loi binomiale : formule et espérance en 2 minutes"], [
    S("titre", "5 piles sur 10 : 50 % ?", "Fait surprenant : si tu lances dix fois une pièce, la probabilité d'avoir exactement cinq piles n'est que d'environ vingt-cinq pour cent.", E("🪙 😮")),
    S("texte", "Loi binomiale", "Pour le calculer, on utilise la loi binomiale. Et pour savoir quand l'utiliser, il y a une astuce : les trois I.", BINO),
    S("texte", "I comme Issues : 2 seulement", "Premier I : deux Issues. Chaque épreuve a seulement deux résultats : succès ou échec.", E("✅ ❌")),
    S("texte", "I comme Identiques", "Deuxième I : Identiques. On répète la même épreuve, avec la même probabilité de succès p.", E("🔁")),
    S("texte", "I comme Indépendantes", "Troisième I : Indépendantes. Le résultat d'une épreuve n'influence pas les autres.", E("🔓")),
    S("formule", "X ~ B(n ; p)", "Si les trois I sont là, et qu'on répète n fois, le nombre de succès X suit la loi binomiale de paramètres n et p.", E("📊")),
    S("formule", "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ", "La formule : P de X égale k, égale k parmi n, fois p puissance k, fois un moins p puissance n moins k.", E("✏️")),
    S("formule", "C(10, 5) ÷ 2¹⁰ = 252 ÷ 1024 ≈ 24,6 %", "Pour nos dix lancers : cinq parmi dix, deux cent cinquante-deux, divisé par mille vingt-quatre. Environ vingt-quatre virgule six pour cent.", BINO),
    S("formule", "E(X) = n × p", "Et l'espérance, le nombre moyen de succès, c'est simplement n fois p.", E("🎯")),
    S("piege", "Tirages sans remise : pas indépendants", "Le piège : des tirages sans remise. Les épreuves ne sont plus indépendantes, donc ce n'est pas une loi binomiale.", E("⚠️")),
    S("texte", "QUIZ : n = 50, p = 0,2. E(X) ?", "À toi. X suit la loi binomiale de paramètres cinquante et zéro virgule deux. Quelle est son espérance ?", E("🧠")),
    P,
    S("formule", "E(X) = 50 × 0,2 = 10", "Cinquante fois zéro virgule deux : l'espérance vaut dix.", E("🎉")),
    L("À retenir", ["Les 3 I : 2 Issues, Identiques, Indépendantes", "P(X = k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ", "Espérance : E(X) = np"],
      "Retiens les trois I : deux issues, identiques, indépendantes. La formule avec k parmi n. Et l'espérance, n fois p."),
], "La loi binomiale avec l'astuce des 3 I pour la reconnaître, la formule de P(X = k) et l'espérance.",
    ["Schéma de Bernoulli : 2 issues, épreuves identiques et indépendantes.", "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.", "E(X) = np."],
    ["loi binomiale", "schéma de bernoulli", "espérance", "coefficient binomial", "bac maths", "spé maths", "maths première", "maths terminale", "révision bac", "probabilités bac", "astuce maths", "cours maths", "bac 2027", "réviser les maths", "k parmi n"],
    ["#Bac", "#Maths", "#Probabilités"], "Tu pensais que 5 piles sur 10, c'était 50 % ?",
    ["C(10,5) = 252 ; 252/1024 ≈ 0,246 ; E(X) = 50 × 0,2 = 10."])

video(19, "PRODUIT SCALAIRE : LA FICHE", [
    "Produit scalaire : la fiche de révision en 2 minutes (Bac)",
    "Deux droites perpendiculaires ? Le produit scalaire répond",
    "Produit scalaire : 3 formules à connaître"], [
    S("titre", "Ces routes se croisent-elles à angle droit ?", "Lina dessine les trajets de son drone. Elle veut savoir si deux trajets se croisent à angle droit, sans rapporteur.", E("🛸 📐")),
    S("texte", "Fiche flash : le produit scalaire", "Pour l'aider, on construit la fiche du produit scalaire. Lina est fictive, la méthode est bien réelle.", E("📝")),
    S("formule", "u · v = ‖u‖ × ‖v‖ × cos θ", "Formule un : avec les normes et l'angle. u scalaire v égale norme de u, fois norme de v, fois cosinus de l'angle entre eux.", E("📐")),
    S("formule", "u · v = xx' + yy'", "Formule deux, en repère orthonormé : avec les coordonnées. x fois x prime, plus y fois y prime.", E("🧮")),
    S("formule", "u · v = 0 ⇔ u ⊥ v", "Formule trois, la plus utile : deux vecteurs non nuls sont orthogonaux si et seulement si leur produit scalaire est nul.", E("✅")),
    S("formule", "u(2 ; 3) · v(3 ; −2) = 6 − 6 = 0", "Les trajets de Lina : u de coordonnées deux, trois, et v de coordonnées trois, moins deux. Deux fois trois, plus trois fois moins deux. Zéro !", E("🛸")),
    S("titre", "Angle droit !", "Le produit scalaire est nul : les trajets se croisent à angle droit. Sans rapporteur.", E("🎯")),
    S("piege", "Le produit scalaire est un nombre", "Le piège : croire que le produit scalaire est un vecteur. Non, c'est un nombre, qui peut être positif, négatif ou nul.", E("⚠️")),
    S("texte", "QUIZ : u(1 ; 4) · v(2 ; −1) ?", "À toi. Calcule le produit scalaire de u un, quatre, et v deux, moins un.", E("🧠")),
    P,
    S("formule", "1 × 2 + 4 × (−1) = −2", "Un fois deux, plus quatre fois moins un. Deux moins quatre : moins deux. Pas orthogonaux.", E("🎉")),
    L("À retenir", ["u · v = ‖u‖‖v‖ cos θ", "Repère orthonormé : xx' + yy'", "u · v = 0 ⇔ orthogonaux"],
      "Ta fiche : norme fois norme fois cosinus. En coordonnées, x x prime plus y y prime. Et produit scalaire nul, vecteurs orthogonaux."),
], "La fiche flash du produit scalaire : les 3 formules à connaître et comment prouver que deux vecteurs sont orthogonaux. Lina est un personnage fictif.",
    ["u · v = ‖u‖ × ‖v‖ × cos θ.", "En repère orthonormé : u · v = xx' + yy'.", "u · v = 0 ⇔ u et v orthogonaux."],
    ["produit scalaire", "vecteurs orthogonaux", "géométrie vectorielle", "bac maths", "spé maths", "maths première", "révision bac", "fiche de révision", "coordonnées", "cosinus", "cours maths", "bac 2027", "méthode bac", "réviser les maths", "perpendiculaire"],
    ["#Bac", "#Maths", "#ProduitScalaire"], "Quiz : u(1 ; 4) · v(2 ; −1) = ?",
    ["2×3 + 3×(−2) = 0 ; 1×2 + 4×(−1) = −2."])

video(20, "P(A|B) ≠ P(B|A)", [
    "Probabilités conditionnelles : le mythe à casser (Bac)",
    "P(A sachant B) en 60 secondes chrono",
    "Arbre de probabilités : la méthode express"], [
    S("titre", "P(A|B) = P(B|A) ?", "Mythe à casser : la probabilité de A sachant B, c'est la même que celle de B sachant A. C'est faux ! Défi : comprendre pourquoi en une minute.", E("❌")),
    S("texte", "Exemple : pluie et parapluie", "Sachant qu'il pleut, la probabilité de voir un parapluie est très forte. Mais sachant que tu vois un parapluie, il ne pleut pas forcément : il peut faire soleil.", E("🌧️ ☂️")),
    S("formule", "P_B(A) = P(A ∩ B) ÷ P(B)", "La formule : la probabilité de A sachant B, c'est la probabilité de A et B, divisée par la probabilité de B.", E("✏️")),
    S("texte", "L'arbre : on multiplie les branches", "En pratique, on utilise un arbre. Règle un : pour un chemin, on multiplie les probabilités sur les branches.", E("🌳")),
    S("formule", "P(A ∩ B) = 0,4 × 0,5 = 0,2", "Exemple : P de A vaut zéro virgule quatre, et P de B sachant A vaut zéro virgule cinq. Alors P de A et B, c'est zéro virgule quatre fois zéro virgule cinq, zéro virgule deux.", E("✖️")),
    S("formule", "P(B) = P(A ∩ B) + P(Ā ∩ B)", "Règle deux, les probabilités totales : pour trouver P de B, on additionne tous les chemins qui mènent à B.", E("➕")),
    S("texte", "Branches d'un nœud : somme = 1", "Règle trois : les probabilités des branches qui partent d'un même nœud font toujours un au total.", E("1️⃣")),
    S("piege", "Test positif ≠ forcément malade", "Le piège, dans la vraie vie : un test fiable positif ne veut pas dire qu'on est forcément malade. Probabilité d'être malade sachant positif, et positif sachant malade, sont différentes.", E("⚠️ 🧪")),
    S("texte", "QUIZ : P(A) = 0,3 · P_A(B) = 0,6", "À toi. P de A vaut zéro virgule trois, P de B sachant A vaut zéro virgule six. Combien vaut P de A et B ?", E("🧠")),
    P,
    S("formule", "0,3 × 0,6 = 0,18", "On multiplie le long du chemin : zéro virgule trois fois zéro virgule six, zéro virgule dix-huit.", E("🎉")),
    L("À retenir", ["P_B(A) = P(A ∩ B) ÷ P(B)", "Arbre : on multiplie sur un chemin", "Probabilités totales : on additionne les chemins"],
      "Retiens : A sachant B, c'est A et B divisé par B. Dans un arbre, on multiplie sur un chemin, et on additionne les chemins."),
], "Les probabilités conditionnelles au Bac : on casse le mythe P(A|B) = P(B|A), puis on maîtrise l'arbre et les probabilités totales.",
    ["P_B(A) = P(A ∩ B) ÷ P(B).", "Sur un arbre, on multiplie les probabilités d'un chemin.", "Probabilités totales : on additionne les chemins menant à l'événement."],
    ["probabilités conditionnelles", "arbre de probabilités", "probabilités totales", "p sachant", "bac maths", "spé maths", "maths première", "maths terminale", "révision bac", "intersection", "cours maths", "bac 2027", "défi maths", "réviser les maths", "probabilités bac"],
    ["#Bac", "#Maths", "#Probabilités"], "Quiz : P(A ∩ B) avec 0,3 et 0,6 ?",
    ["0,4 × 0,5 = 0,2 ; 0,3 × 0,6 = 0,18. Exemple du test médical : qualitatif, sans chiffres."])

video(21, "LA BUÉE, C'EST QUOI ?", [
    "Les états de la matière expliqués en 2 minutes (Brevet)",
    "La buée, c'est de la vapeur ? Non !",
    "Fusion, vaporisation, liquéfaction : tous les noms"], [
    S("titre", "La buée = de la vapeur ?", "La buée sur ta fenêtre, c'est de la vapeur d'eau ? Non ! La vapeur d'eau est invisible. Alors, c'est quoi ?", E("🪟 💨")),
    S("texte", "3 états : solide, liquide, gaz", "La matière existe sous trois états : solide, liquide et gazeux. L'eau peut être glace, eau liquide ou vapeur.", E("🧊 💧 ☁️")),
    S("texte", "Solide : forme propre", "Un solide a une forme propre : il garde sa forme. Un liquide prend la forme du récipient. Un gaz occupe tout l'espace disponible.", E("🧊")),
    S("formule", "Fusion : solide → liquide", "Les changements d'état ont des noms. La fusion : de solide à liquide. La solidification : de liquide à solide.", E("🧊 ➡️ 💧")),
    S("formule", "Vaporisation : liquide → gaz", "La vaporisation : de liquide à gaz. La liquéfaction : de gaz à liquide.", E("💧 ➡️ ☁️")),
    S("formule", "Sublimation : solide → gaz", "Plus rares : la sublimation, de solide à gaz directement. Et la condensation, de gaz à solide, comme le givre.", E("❄️")),
    S("titre", "Buée = liquéfaction", "La buée, c'est donc de l'eau liquide ! La vapeur invisible de l'air se refroidit sur la vitre froide et se liquéfie.", E("💧")),
    S("formule", "Eau : fusion à 0 °C, ébullition à 100 °C", "Pour l'eau pure, à pression normale : la glace fond à zéro degré, et l'eau bout à cent degrés. Pendant un changement d'état d'un corps pur, la température reste constante.", E("🌡️")),
    S("piege", "La masse se conserve, pas le volume", "Le piège : pendant un changement d'état, la masse se conserve. Mais le volume change. L'eau qui gèle prend plus de place, c'est pour ça que la glace flotte.", E("⚠️ ⚖️")),
    S("texte", "QUIZ : gaz → liquide = ?", "À toi. Comment s'appelle le passage de l'état gazeux à l'état liquide ?", E("🧠")),
    P,
    S("titre", "La liquéfaction !", "C'est la liquéfaction. Comme la buée sur ta fenêtre.", E("🎉")),
    L("À retenir", ["3 états : solide, liquide, gaz", "Fusion, vaporisation, liquéfaction…", "Masse conservée, volume modifié"],
      "Retiens : trois états. Les noms des changements d'état. Et pendant un changement d'état, la masse se conserve, mais pas le volume."),
], "Les trois états de la matière et les noms des changements d'état, avec la vraie explication de la buée.",
    ["La matière existe à l'état solide, liquide ou gazeux.", "Fusion, solidification, vaporisation, liquéfaction, sublimation, condensation.", "Lors d'un changement d'état, la masse se conserve mais le volume change."],
    ["états de la matière", "changements d'état", "fusion", "vaporisation", "liquéfaction", "physique chimie", "brevet physique", "révision brevet", "physique 5e", "physique 4e", "buée", "cours physique", "brevet 2027", "eau", "sublimation"],
    ["#Brevet", "#PhysiqueChimie", "#Révision"], "Tu pensais aussi que la buée était de la vapeur ?",
    ["Vocabulaire du programme de cycle 4 : condensation = gaz → solide, liquéfaction = gaz → liquide.", "Eau : 0 °C et 100 °C à pression atmosphérique normale."])

video(22, "1 kg PLOMB VS 1 kg PLUMES", [
    "Masse volumique : 4 vrai ou faux (Brevet)",
    "1 kg de plomb est plus lourd qu'1 kg de plumes ?",
    "Masse volumique : flotter ou couler ?"], [
    S("titre", "4 sur 4 ?", "Défi : quatre vrai ou faux sur la masse volumique. Note tes réponses, et compte tes points.", E("🏆")),
    S("formule", "ρ = m ÷ V", "D'abord la formule. La masse volumique, notée rho, c'est la masse divisée par le volume.", E("⚖️ 📦")),
    S("texte", "1. 1 kg de plomb > 1 kg de plumes", "Affirmation un. Un kilo de plomb est plus lourd qu'un kilo de plumes.", {"type": "vs", "gauche": "🧱", "droite": "🪶"}),
    S("piege", "FAUX : 1 kg = 1 kg", "Faux ! Un kilo, c'est un kilo. Mais les plumes prennent beaucoup plus de place : leur masse volumique est bien plus faible.", E("❌")),
    S("texte", "2. Moins dense que l'eau → flotte", "Affirmation deux. Un objet plein dont la masse volumique est inférieure à celle de l'eau flotte.", E("🛟")),
    S("titre", "VRAI", "Vrai ! Le bois flotte, l'huile reste au-dessus de l'eau. Ils sont moins denses que l'eau.", E("✅ 🪵")),
    S("texte", "3. Un gros morceau a une plus grande ρ", "Affirmation trois. Un gros morceau de fer a une masse volumique plus grande qu'un petit.", E("❓")),
    S("piege", "FAUX : ρ dépend de la matière", "Faux ! La masse volumique dépend du matériau, pas de la taille. Gros ou petit, le fer a la même masse volumique.", E("❌")),
    S("texte", "4. 1 L d'eau ≈ 1 kg", "Dernière affirmation. Un litre d'eau a une masse d'environ un kilogramme.", E("💧")),
    S("titre", "VRAI : 1 g/cm³ = 1 kg/L", "Vrai ! La masse volumique de l'eau vaut environ un gramme par centimètre cube, soit un kilogramme par litre.", E("✅")),
    S("texte", "QUIZ : m = 540 g, V = 200 cm³", "Bonus. Un objet a une masse de cinq cent quarante grammes et un volume de deux cents centimètres cubes. Masse volumique ?", E("🧠")),
    P,
    S("formule", "540 ÷ 200 = 2,7 g/cm³", "Cinq cent quarante divisé par deux cents : deux virgule sept grammes par centimètre cube. C'est la masse volumique de l'aluminium !", E("🎉")),
    L("À retenir", ["ρ = m ÷ V", "Moins dense que l'eau : flotte", "ρ(eau) ≈ 1 g/cm³ = 1 kg/L"],
      "Retiens : rho égale m sur V. Moins dense que l'eau, ça flotte. Et l'eau, c'est environ un gramme par centimètre cube."),
], "Quatre vrai ou faux pour maîtriser la masse volumique au Brevet, avec un calcul corrigé.",
    ["ρ = m ÷ V.", "Un objet moins dense que l'eau flotte.", "ρ(eau) ≈ 1 g/cm³ = 1 kg/L."],
    ["masse volumique", "physique chimie", "brevet physique", "flotter couler", "densité", "révision brevet", "physique 4e", "physique 3e", "vrai ou faux physique", "plomb plumes", "cours physique", "brevet 2027", "formule masse volumique", "réviser la physique", "aluminium"],
    ["#Brevet", "#PhysiqueChimie", "#Révision"], "Ton score sur 4 ?",
    ["ρ(eau) ≈ 1,0 g/cm³ ; ρ(aluminium) ≈ 2,7 g/cm³ ; 540/200 = 2,7."])

video(23, "mA : L'ERREUR À 2 000 V", [
    "Loi d'Ohm : l'erreur des milliampères (Brevet)",
    "U = R × I sans erreur d'unité",
    "Circuit électrique : la comparaison avec l'eau"], [
    S("titre", "L'électricité = de l'eau ?", "Imagine l'électricité comme de l'eau dans un tuyau. Cette comparaison va te faire comprendre toute la loi d'Ohm.", E("💧 🔌")),
    S("texte", "Tension = pression · Intensité = débit", "La tension, c'est comme la pression qui pousse l'eau. L'intensité, c'est le débit. Et la résistance, c'est un tuyau étroit qui freine.", E("⚡")),
    S("formule", "U = R × I", "La loi d'Ohm : U égale R fois I. U en volts, R en ohms, I en ampères.", E("✏️")),
    S("piege", "R = 100 Ω, I = 20 mA → U = 2 000 V ?", "Sur cette copie : R égale cent ohms, I égale vingt milliampères. L'élève calcule cent fois vingt, et trouve deux mille volts !", E("❌ 😱")),
    S("formule", "20 mA = 0,02 A", "L'erreur : il n'a pas converti. Vingt milliampères, c'est zéro virgule zéro deux ampère.", E("🔄")),
    S("formule", "U = 100 × 0,02 = 2 V", "Le bon calcul : cent fois zéro virgule zéro deux, deux volts. Mille fois moins !", E("✅")),
    S("texte", "Série : même intensité partout", "Deux règles de circuit. En série, l'intensité est la même partout dans la boucle.", E("🔗")),
    S("texte", "Dérivation : même tension aux bornes", "En dérivation, les branches ont la même tension à leurs bornes.", E("🔀")),
    S("texte", "Ampèremètre en série, voltmètre en dérivation", "Et pour mesurer : l'ampèremètre se branche en série, le voltmètre en dérivation.", E("📟")),
    S("texte", "QUIZ : U = 6 V, R = 200 Ω. I ?", "À toi. La tension vaut six volts, la résistance deux cents ohms. Quelle est l'intensité ?", E("🧠")),
    P,
    S("formule", "I = 6 ÷ 200 = 0,03 A = 30 mA", "I égale U divisé par R. Six divisé par deux cents : zéro virgule zéro trois ampère, soit trente milliampères.", E("🎉")),
    L("À retenir", ["U = R × I (V, Ω, A)", "Convertir les mA en A", "Série : même I · Dérivation : même U"],
      "Retiens : U égale R fois I, en volts, ohms et ampères. Convertis toujours les milliampères. Série, même intensité. Dérivation, même tension."),
], "La loi d'Ohm et l'erreur classique des milliampères non convertis, avec la comparaison du circuit électrique et de l'eau.",
    ["U = R × I, avec U en V, R en Ω et I en A.", "1 mA = 0,001 A.", "En série, même intensité ; en dérivation, même tension."],
    ["loi d'ohm", "circuit électrique", "tension", "intensité", "résistance", "physique chimie", "brevet physique", "révision brevet", "physique 4e", "physique 3e", "série dérivation", "cours physique", "brevet 2027", "électricité", "milliampère"],
    ["#Brevet", "#PhysiqueChimie", "#Électricité"], "Tu avais déjà oublié de convertir les mA ?",
    ["100 × 0,02 = 2 V ; 6/200 = 0,03 A. Comparaison eau/électricité : simple analogie."])

video(24, "1 h 30 ≠ 1,30 h", [
    "Calculer une vitesse : méthode en 3 étapes (Brevet)",
    "1 h 30 = 1,30 h ? Le piège du Brevet",
    "Vitesse et mouvement : l'exercice type corrigé"], [
    S("titre", "45 km en 1 h 30 ?", "Sujet du Brevet : un cycliste parcourt quarante-cinq kilomètres en une heure trente. Quelle est sa vitesse moyenne ? Méthode en trois étapes.", E("🚴 📝")),
    S("formule", "v = d ÷ t", "La formule : la vitesse, c'est la distance divisée par la durée.", E("✏️")),
    S("texte", "Étape 1 : repérer d et t", "Étape un : repérer la distance et la durée. Ici, d égale quarante-cinq kilomètres, t égale une heure trente.", E("🔍")),
    S("piege", "1 h 30 ≠ 1,30 h", "Étape deux, convertir. Et voici le piège : une heure trente, ce n'est pas un virgule trente heure ! Trente minutes, c'est une demi-heure.", E("⚠️ ⏰")),
    S("formule", "1 h 30 = 1,5 h", "Donc une heure trente égale un virgule cinq heure.", E("🕐")),
    S("formule", "v = 45 ÷ 1,5 = 30 km/h", "Étape trois, calculer : quarante-cinq divisé par un virgule cinq, trente kilomètres par heure.", E("🚴")),
    S("formule", "km/h ÷ 3,6 = m/s", "Bonus : pour passer des kilomètres par heure aux mètres par seconde, on divise par trois virgule six. Trente-six kilomètres par heure, c'est dix mètres par seconde.", E("🔄")),
    S("texte", "Uniforme, accéléré, ralenti", "Le mouvement est uniforme si la vitesse est constante, accéléré si elle augmente, ralenti si elle diminue.", E("🏎️")),
    S("texte", "QUIZ : 100 m en 10 s. En km/h ?", "À toi. Un sprinteur court cent mètres en dix secondes. Sa vitesse moyenne en kilomètres par heure ?", E("🏃 🧠")),
    P,
    S("formule", "10 m/s × 3,6 = 36 km/h", "Cent divisé par dix : dix mètres par seconde. Fois trois virgule six : trente-six kilomètres par heure.", E("🎉")),
    L("À retenir", ["v = d ÷ t", "Convertir : 1 h 30 = 1,5 h", "m/s × 3,6 = km/h"],
      "Retiens : v égale d sur t. Convertis les durées en heures décimales. Et mètres par seconde fois trois virgule six, kilomètres par heure."),
], "Calculer une vitesse moyenne en 3 étapes, avec le piège des durées (1 h 30 = 1,5 h) et la conversion km/h ↔ m/s.",
    ["v = d ÷ t.", "1 h 30 = 1,5 h (et non 1,30 h).", "Pour passer de m/s à km/h, on multiplie par 3,6."],
    ["vitesse", "vitesse moyenne", "calculer une vitesse", "conversion km/h m/s", "mouvement", "physique chimie", "brevet physique", "révision brevet", "physique 4e", "physique 3e", "exercice corrigé", "cours physique", "brevet 2027", "méthode brevet", "réviser la physique"],
    ["#Brevet", "#PhysiqueChimie", "#Révision"], "Quiz : 100 m en 10 s, ça fait combien en km/h ?",
    ["45 ÷ 1,5 = 30 km/h ; 36 km/h = 10 m/s ; 10 m/s = 36 km/h."])

video(25, "ION + = PERDU DES ÉLECTRONS", [
    "Atomes, molécules et ions : l'histoire d'Inès (Brevet)",
    "Un ion positif a gagné des protons ? FAUX",
    "Atome, molécule, ion : enfin la différence"], [
    S("titre", "Na⁺ a gagné un proton ?", "Inès est sûre d'elle : l'ion sodium est positif parce qu'il a gagné un proton. Beaucoup d'élèves le pensent. Et c'est faux.", E("🤔 ➕")),
    S("texte", "Inès est fictive, l'erreur est courante", "Inès n'existe pas, mais son erreur est très courante. On reprend tout depuis le début.", E("👧")),
    S("texte", "Atome : noyau + électrons", "Un atome, c'est un noyau, avec des protons positifs et des neutrons, entouré d'électrons négatifs.", E("⚛️")),
    S("formule", "Atome : nb protons = nb électrons", "Un atome est électriquement neutre : il a autant de protons que d'électrons. Le fer, par exemple, a vingt-six protons et vingt-six électrons.", E("⚖️")),
    S("formule", "H₂O : 2 H + 1 O", "Une molécule, c'est un assemblage d'atomes. La molécule d'eau contient deux atomes d'hydrogène et un atome d'oxygène.", E("💧")),
    S("texte", "Ion : électrons gagnés ou perdus", "Un ion, c'est un atome, ou un groupe d'atomes, qui a gagné ou perdu des électrons. Le noyau, lui, ne change jamais.", E("🔋")),
    S("formule", "Na⁺ : 1 électron perdu", "Retour à Inès. L'ion sodium est positif car il a perdu un électron. Il lui manque une charge négative.", E("➖")),
    S("formule", "Cl⁻ : 1 électron gagné", "À l'inverse, l'ion chlorure est négatif : il a gagné un électron.", E("➕")),
    S("piege", "Positif = électrons perdus", "Le piège : un ion positif a perdu des électrons, il n'a jamais gagné de protons. Les protons restent dans le noyau.", E("⚠️")),
    S("texte", "QUIZ : Fe²⁺ a gagné ou perdu ?", "À toi d'aider Inès. L'ion fer deux plus a-t-il gagné ou perdu des électrons ? Combien en a-t-il ?", E("🧠")),
    P,
    S("formule", "Fe²⁺ : 2 perdus → 24 électrons", "Il a perdu deux électrons. Vingt-six moins deux : il lui en reste vingt-quatre.", E("🎉")),
    L("À retenir", ["Atome : neutre, autant de p⁺ que d'e⁻", "Molécule : assemblage d'atomes", "Ion + : électrons perdus · Ion − : gagnés"],
      "Retiens : l'atome est neutre. La molécule est un assemblage d'atomes. Ion positif, électrons perdus. Ion négatif, électrons gagnés."),
], "Atomes, molécules et ions expliqués avec l'histoire d'Inès (personnage fictif) et l'erreur la plus courante sur les ions.",
    ["Un atome est neutre : autant de protons que d'électrons.", "Une molécule est un assemblage d'atomes.", "Un ion positif a perdu des électrons ; un ion négatif en a gagné."],
    ["atome", "molécule", "ion", "électrons", "protons", "physique chimie", "brevet physique", "révision brevet", "chimie 3e", "chimie 4e", "ion positif", "cours chimie", "brevet 2027", "formule chimique", "réviser la chimie"],
    ["#Brevet", "#PhysiqueChimie", "#Chimie"], "Quiz : combien d'électrons pour Fe²⁺ ?",
    ["Fe : Z = 26 ; Fe²⁺ : 24 électrons ; Na⁺ et Cl⁻."])
print("scripts 16 à 25 écrits")
