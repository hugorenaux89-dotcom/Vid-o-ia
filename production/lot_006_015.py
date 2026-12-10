"""Scripts des vidéos 6 à 15 -> scripts/NNNN.json"""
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


video(6, "ÉQUATION : LA SEULE RÈGLE", [
    "Équations : la seule règle à retenir (Brevet)",
    "Résoudre une équation du premier degré sans se tromper",
    "Expression ou équation ? Enfin la différence"], [
    S("titre", "Une seule règle", "Si tu ne retiens qu'une chose sur les équations, retiens celle-ci : ce que tu fais d'un côté, tu le fais de l'autre.", E("⚖️")),
    S("texte", "Expression ≠ équation", "Mais d'abord, une comparaison. Une expression, c'est un calcul. Une équation, c'est une égalité avec une inconnue à trouver.", {"type": "vs", "gauche": "🧮", "droite": "⚖️"}),
    S("formule", "3x + 5", "Trois x plus cinq, c'est une expression. On peut la calculer, mais il n'y a rien à résoudre.", E("🧮")),
    S("formule", "3x + 5 = 20", "Trois x plus cinq égale vingt, c'est une équation. On cherche la valeur de x qui rend l'égalité vraie.", E("🔍")),
    S("texte", "Comme une balance", "Imagine une balance en équilibre. Si tu enlèves cinq d'un côté, tu dois enlever cinq de l'autre, sinon elle penche.", E("⚖️")),
    S("formule", "3x = 20 − 5 = 15", "Première étape : on enlève cinq des deux côtés. Il reste trois x égale quinze.", E("➖")),
    S("formule", "x = 15 ÷ 3 = 5", "Deuxième étape : on divise les deux côtés par trois. Donc x égale cinq.", E("➗")),
    S("texte", "Vérifie : 3 × 5 + 5 = 20", "Toujours vérifier : trois fois cinq, quinze, plus cinq, vingt. C'est juste.", E("✅")),
    S("piege", "Diviser un seul côté", "Le piège : diviser seulement un côté. Ou changer un signe sans raison. La balance ne pardonne pas.", E("⚠️")),
    S("texte", "QUIZ : 2x − 7 = 9", "À toi. Résous deux x moins sept égale neuf.", E("🧠")),
    P,
    S("formule", "2x = 16 → x = 8", "On ajoute sept des deux côtés : deux x égale seize. On divise par deux : x égale huit.", E("🎉")),
    L("À retenir", ["Même opération des deux côtés", "D'abord + et −, puis × et ÷", "Toujours vérifier à la fin"],
      "Retiens : la même opération des deux côtés. D'abord les additions et soustractions, puis les multiplications et divisions. Et tu vérifies."),
], "Résoudre une équation du premier degré avec une seule règle : ce que tu fais d'un côté, tu le fais de l'autre. Avec la différence entre expression et équation.",
    ["Une équation est une égalité avec une inconnue.", "On fait la même opération des deux côtés.", "On vérifie toujours la solution."],
    ["équation", "équation du premier degré", "résoudre une équation", "brevet maths", "maths 4e", "maths 3e", "révision brevet", "inconnue", "calcul littéral", "méthode maths", "cours maths", "brevet 2027", "maths facile", "réviser les maths", "algèbre"],
    ["#Brevet", "#Maths", "#Équations"], "Quiz : 2x − 7 = 9. Tu as trouvé combien ?",
    ["3x + 5 = 20 → x = 5 ; 2x − 7 = 9 → x = 8."])

video(7, "−25 % : COMBIEN ?", [
    "Pourcentages : l'exercice du Brevet corrigé en 1 minute",
    "Proportionnalité et pourcentages : la méthode d'examen",
    "Soldes à −25 % : calcule le prix en 10 secondes"], [
    S("titre", "10 secondes chrono", "Dix secondes. C'est le temps qu'il te faudra pour calculer un prix soldé après cette vidéo. Compte à rebours lancé.", E("⏱️")),
    S("texte", "Sujet : jean à 60 €, −25 %", "Voici le sujet. Un jean coûte soixante euros. Il est soldé à moins vingt-cinq pour cent. Quel est son nouveau prix ?", E("👖 🏷️")),
    S("formule", "25 % de 60 = 60 × 25 ÷ 100", "Méthode un : calculer la réduction. Vingt-cinq pour cent de soixante, c'est soixante fois vingt-cinq, divisé par cent.", E("🧮")),
    S("formule", "= 15 € → 60 − 15 = 45 €", "Ça fait quinze euros de réduction. Soixante moins quinze : le jean coûte quarante-cinq euros.", E("💶")),
    S("formule", "60 × 0,75 = 45 €", "Méthode deux, plus rapide : baisser de vingt-cinq pour cent, c'est garder soixante-quinze pour cent. Soixante fois zéro virgule soixante-quinze, quarante-cinq.", E("⚡")),
    S("texte", "Proportionnalité : 3 cahiers = 4,50 €", "Autre question classique. Trois cahiers coûtent quatre euros cinquante. Combien coûtent cinq cahiers ?", E("📓")),
    S("formule", "4,50 ÷ 3 = 1,50 → 5 × 1,50 = 7,50 €", "On passe par l'unité : un cahier coûte un euro cinquante. Cinq cahiers coûtent donc sept euros cinquante.", E("📓 📓")),
    S("piege", "+10 % puis −10 % ≠ prix de départ", "Le piège de l'examen : augmenter de dix pour cent puis baisser de dix pour cent. Cent devient cent dix, puis quatre-vingt-dix-neuf. On ne revient pas à cent !", E("⚠️")),
    S("texte", "QUIZ : 80 € augmenté de 10 %", "À toi. Un article à quatre-vingts euros augmente de dix pour cent. Nouveau prix ?", E("🧠")),
    P,
    S("formule", "80 × 1,10 = 88 €", "Augmenter de dix pour cent, c'est multiplier par un virgule dix. Quatre-vingts fois un virgule dix : quatre-vingt-huit euros.", E("🎉")),
    L("À retenir", ["Baisse de t % : × (1 − t/100)", "Hausse de t % : × (1 + t/100)", "Proportionnalité : passer par l'unité"],
      "Retiens : une baisse, on multiplie par un moins le taux. Une hausse, par un plus le taux. Et en proportionnalité, passe par l'unité."),
], "Un exercice type Brevet sur les pourcentages et la proportionnalité, corrigé pas à pas, avec le coefficient multiplicateur.",
    ["Baisser de t %, c'est multiplier par (1 − t/100).", "Augmenter de t %, c'est multiplier par (1 + t/100).", "+10 % puis −10 % ne ramène pas au prix de départ."],
    ["pourcentages", "proportionnalité", "coefficient multiplicateur", "calculer une réduction", "brevet maths", "maths 4e", "maths 3e", "révision brevet", "soldes pourcentage", "produit en croix", "cours maths", "brevet 2027", "exercice corrigé", "maths facile", "réviser les maths"],
    ["#Brevet", "#Maths", "#Pourcentages"], "Quiz : 80 € + 10 % = ? Réponds avant la correction !",
    ["60 × 0,75 = 45 ; 4,50 ÷ 3 × 5 = 7,50 ; 100 × 1,1 × 0,9 = 99 ; 80 × 1,1 = 88."])

TRI = lambda g, b, h: {"type": "triangle", "gauche": g, "bas": b, "hyp": h}
video(8, "CAH SOH TOA", [
    "Trigonométrie : l'astuce CAH SOH TOA pour ne plus jamais oublier",
    "Cosinus, sinus, tangente : la phrase magique (Brevet)",
    "Mesurer un arbre sans grimper : la trigonométrie"], [
    S("titre", "Mesurer un arbre sans grimper", "Fait surprenant : tu peux mesurer la hauteur d'un arbre sans grimper dessus. Il te suffit d'un angle et d'une distance.", E("🌳 📐")),
    S("texte", "Le secret : la trigonométrie", "Le secret, c'est la trigonométrie. Trois formules, et une astuce pour ne jamais les mélanger.", E("🔐")),
    S("texte", "Opposé, adjacent, hypoténuse", "D'abord, on se place sur un angle du triangle rectangle. Le côté adjacent touche l'angle. Le côté opposé est en face. L'hypoténuse est en face de l'angle droit.", TRI("opposé", "adjacent", "")),
    S("titre", "CAH SOH TOA", "L'astuce : CAH SOH TOA. Prononce-le à voix haute, ça sonne comme « casse-toi ». Impossible à oublier.", E("🗣️")),
    S("formule", "CAH : cos = Adjacent ÷ Hypoténuse", "CAH : le cosinus, c'est l'adjacent divisé par l'hypoténuse.", TRI("", "adjacent", "")),
    S("formule", "SOH : sin = Opposé ÷ Hypoténuse", "SOH : le sinus, c'est l'opposé divisé par l'hypoténuse.", TRI("opposé", "", "")),
    S("formule", "TOA : tan = Opposé ÷ Adjacent", "TOA : la tangente, c'est l'opposé divisé par l'adjacent.", TRI("opposé", "adjacent", "")),
    S("formule", "hauteur = 10 × tan(30°) ≈ 5,8 m", "Pour l'arbre : tu es à dix mètres, tu vois le sommet sous un angle de trente degrés. Hauteur égale dix fois tangente de trente degrés, environ cinq virgule huit mètres.", E("🌳")),
    S("piege", "Calculatrice en mode degrés !", "Le piège : la calculatrice en mode radian. Au Brevet, vérifie qu'elle est en degrés, sinon tous tes résultats sont faux.", E("⚠️ 🧮")),
    S("texte", "QUIZ : hyp = 10 cm, angle 60°, adjacent ?", "À toi. L'hypoténuse mesure dix centimètres, l'angle vaut soixante degrés. Combien mesure le côté adjacent ?", TRI("", "?", "10 cm")),
    P,
    S("formule", "10 × cos(60°) = 5 cm", "Adjacent et hypoténuse : c'est CAH, le cosinus. Dix fois cosinus de soixante degrés, ça fait cinq centimètres.", TRI("", "5 cm", "10 cm")),
    L("À retenir", ["CAH : cos = adj ÷ hyp", "SOH : sin = opp ÷ hyp", "TOA : tan = opp ÷ adj"],
      "Retiens CAH SOH TOA. Cosinus, adjacent sur hypoténuse. Sinus, opposé sur hypoténuse. Tangente, opposé sur adjacent."),
], "Cosinus, sinus et tangente avec l'astuce CAH SOH TOA, et un exemple concret : mesurer la hauteur d'un arbre.",
    ["cos = adjacent ÷ hypoténuse", "sin = opposé ÷ hypoténuse", "tan = opposé ÷ adjacent"],
    ["trigonométrie", "cah soh toa", "cosinus", "sinus", "tangente", "brevet maths", "maths 3e", "révision brevet", "triangle rectangle", "astuce maths", "moyen mnémotechnique", "cours maths", "brevet 2027", "calculatrice degrés", "réviser les maths"],
    ["#Brevet", "#Maths", "#Trigonométrie"], "Tu connaissais CAH SOH TOA ? Tu as une autre astuce ?",
    ["10 × tan(30°) ≈ 5,77 m ; 10 × cos(60°) = 5 cm."])

FR = lambda fr, ops: {"type": "fractions", "fractions": fr, "ops": ops}
video(9, "PROBAS : LA FICHE", [
    "Probabilités : la fiche de révision en 2 minutes (Brevet)",
    "Probabilités simples : tout comprendre avec un dé",
    "Pile 3 fois de suite… face est plus probable ? NON"], [
    S("titre", "Pile, pile, pile… et après ?", "Tom lance une pièce. Pile. Pile. Encore pile. Il est sûr que le prochain sera face. Il a tort, et on va voir pourquoi.", E("🪙")),
    S("texte", "Fiche flash : les probabilités", "On construit ensemble la fiche de révision des probabilités. Prends une feuille.", E("📝")),
    S("texte", "Probabilité : entre 0 et 1", "Ligne un. Une probabilité est toujours comprise entre zéro et un. Zéro, c'est impossible. Un, c'est certain.", E("0️⃣ 1️⃣")),
    S("formule", "P = cas favorables ÷ cas possibles", "Ligne deux. Quand les issues ont toutes la même chance, la probabilité, c'est le nombre de cas favorables divisé par le nombre de cas possibles.", E("🎲")),
    S("formule", "P(6) = 1/6", "Exemple avec un dé équilibré. Six faces, une seule est un six. La probabilité d'obtenir six est un sixième.", FR([[1, 6]], [])),
    S("formule", "P(pair) = 3/6 = 1/2", "Obtenir un nombre pair : deux, quatre ou six. Trois cas sur six, donc un demi.", FR([[3, 6], [1, 2]], ["="])),
    S("formule", "P(non A) = 1 − P(A)", "Ligne trois, l'événement contraire. La probabilité que A ne se réalise pas, c'est un moins la probabilité de A.", E("🔄")),
    S("piege", "Le hasard n'a pas de mémoire", "Retour à Tom. Chaque lancer est indépendant. Après trois piles, face a toujours une chance sur deux. Le hasard n'a pas de mémoire.", E("🪙 🧠")),
    S("texte", "QUIZ : P(ne pas faire 6) ?", "À toi. Avec un dé équilibré, quelle est la probabilité de ne pas obtenir six ?", E("🎲")),
    P,
    S("formule", "1 − 1/6 = 5/6", "Événement contraire : un moins un sixième, cinq sixièmes.", FR([[5, 6]], [])),
    L("À retenir", ["Une probabilité est entre 0 et 1", "Favorables ÷ possibles", "Contraire : 1 − P(A)"],
      "Ta fiche : une probabilité est entre zéro et un. Cas favorables sur cas possibles. Et l'événement contraire, un moins P de A."),
], "La fiche flash des probabilités du Brevet : définition, calcul avec un dé, événement contraire, et pourquoi le hasard n'a pas de mémoire. Tom est un personnage fictif.",
    ["Une probabilité est comprise entre 0 et 1.", "P = cas favorables ÷ cas possibles (issues équiprobables).", "P(non A) = 1 − P(A)."],
    ["probabilités", "probabilité brevet", "événement contraire", "lancer de dé", "pile ou face", "brevet maths", "maths 3e", "révision brevet", "fiche de révision", "hasard", "cours maths", "brevet 2027", "maths facile", "réviser les maths", "équiprobabilité"],
    ["#Brevet", "#Maths", "#Probabilités"], "Toi aussi tu pensais que face « devait » tomber ?",
    ["P(6) = 1/6 ; P(pair) = 1/2 ; P(non 6) = 5/6 ; indépendance des lancers."])

video(10, "MOYENNE ≠ MILIEU", [
    "Moyenne, médiane, étendue : le défi 60 secondes (Brevet)",
    "La moyenne, c'est la valeur du milieu ? FAUX",
    "Statistiques du Brevet : 3 calculs à connaître"], [
    S("titre", "La moyenne = le milieu ?", "On entend souvent que la moyenne, c'est la valeur du milieu. C'est faux ! Défi : tout comprendre en une minute.", E("❌")),
    S("texte", "Série : 5, 7, 8, 9, 21", "Voici les notes de cinq élèves : cinq, sept, huit, neuf et vingt et un.", {"type": "barres", "valeurs": [5, 7, 8, 9, 21]}),
    S("formule", "Moyenne = 50 ÷ 5 = 10", "La moyenne : on additionne tout, cinquante, et on divise par le nombre de valeurs, cinq. La moyenne vaut dix.", {"type": "barres", "valeurs": [5, 7, 8, 9, 21], "ligne": [10, "moyenne"]}),
    S("formule", "Médiane = 8", "La médiane : on range les valeurs dans l'ordre, et on prend celle du milieu. Ici, c'est huit. Voilà la vraie valeur du milieu.", {"type": "barres", "valeurs": [5, 7, 8, 9, 21], "ligne": [8, "médiane"]}),
    S("texte", "Moyenne ≠ médiane", "Tu vois ? Le vingt et un tire la moyenne vers le haut. La médiane, elle, ne bouge pas. C'est pour ça qu'on parle de salaire médian.", E("💰")),
    S("formule", "Étendue = 21 − 5 = 16", "L'étendue : la plus grande valeur moins la plus petite. Vingt et un moins cinq, seize. Elle mesure la dispersion.", E("↔️")),
    S("piege", "Nombre pair : moyenne des 2 du milieu", "Attention : avec un nombre pair de valeurs, la médiane, c'est la moyenne des deux valeurs du milieu. Et on range toujours avant !", E("⚠️")),
    S("texte", "QUIZ : 4, 6, 6, 10, 14", "À toi. Série : quatre, six, six, dix, quatorze. Moyenne, médiane, étendue ?", {"type": "barres", "valeurs": [4, 6, 6, 10, 14]}),
    P,
    S("formule", "Moyenne 8 · Médiane 6 · Étendue 10", "Somme quarante, divisée par cinq : moyenne huit. Valeur du milieu : six. Quatorze moins quatre : étendue dix.", {"type": "barres", "valeurs": [4, 6, 6, 10, 14], "ligne": [8, "moyenne"]}),
    L("À retenir", ["Moyenne : somme ÷ effectif", "Médiane : valeur du milieu, série rangée", "Étendue : max − min"],
      "Retiens : la moyenne, somme divisée par l'effectif. La médiane, valeur du milieu de la série rangée. L'étendue, max moins min."),
], "Moyenne, médiane et étendue : on casse le mythe « la moyenne c'est le milieu » et on calcule les trois indicateurs sur un exemple.",
    ["Moyenne = somme ÷ nombre de valeurs.", "Médiane = valeur du milieu de la série rangée.", "Étendue = plus grande valeur − plus petite valeur."],
    ["statistiques", "moyenne", "médiane", "étendue", "brevet maths", "maths 4e", "maths 3e", "révision brevet", "calculer une médiane", "série statistique", "cours maths", "brevet 2027", "maths facile", "réviser les maths", "défi maths"],
    ["#Brevet", "#Maths", "#Statistiques"], "Quiz : moyenne, médiane, étendue de 4, 6, 6, 10, 14 ?",
    ["5+7+8+9+21 = 50 → 10 ; médiane 8 ; étendue 16. 4+6+6+10+14 = 40 → 8 ; médiane 6 ; étendue 10."])

F1 = "x**2-4*x+1"
video(11, "DÉRIVÉE → VARIATIONS", [
    "Dérivée et tableau de variations en 2 minutes (Bac)",
    "Le signe de la dérivée : la seule chose à comprendre",
    "Tableau de variations : la méthode express"], [
    S("titre", "Une courbe sans la tracer ?", "Et si tu pouvais savoir quand une courbe monte ou descend, sans jamais la tracer ? C'est exactement le rôle de la dérivée.", E("📈 🤯")),
    S("texte", "Signe de f' → sens de f", "La règle d'or : si la dérivée est positive, la fonction est croissante. Si elle est négative, la fonction est décroissante.", C(F1, xmin=-0.5, xmax=4.5)),
    S("formule", "f(x) = x² − 4x + 1", "Exemple. f de x égale x carré moins quatre x plus un.", C(F1, xmin=-0.5, xmax=4.5, nom="f")),
    S("formule", "f'(x) = 2x − 4", "Étape un : dériver. La dérivée de x carré, c'est deux x. Celle de moins quatre x, moins quatre. Celle de un, zéro. Donc f prime de x égale deux x moins quatre.", E("✏️")),
    S("formule", "2x − 4 = 0 ⇔ x = 2", "Étape deux : trouver où la dérivée s'annule. Deux x moins quatre égale zéro, donc x égale deux.", E("🎯")),
    S("texte", "x < 2 : f' < 0 · x > 2 : f' > 0", "Étape trois : le signe. Avant deux, la dérivée est négative, f descend. Après deux, elle est positive, f monte.", C(F1, xmin=-0.5, xmax=4.5, points=[[2, -3, "x = 2"]])),
    S("formule", "Minimum : f(2) = −3", "Le minimum est atteint en deux. f de deux égale quatre moins huit plus un, moins trois.", C(F1, xmin=-0.5, xmax=4.5, points=[[2, -3, "min : −3"]])),
    S("piege", "Signe de f' ≠ signe de f", "Le piège : confondre le signe de f prime et le signe de f. Ici f est négative autour de deux, mais elle remonte quand même. Ce qui compte pour les variations, c'est f prime.", E("⚠️")),
    S("texte", "QUIZ : g(x) = −x² + 6x", "À toi. g de x égale moins x carré plus six x. Où g atteint-elle son maximum, et combien vaut-il ?", E("🧠")),
    P,
    S("formule", "g'(x) = −2x + 6 → max g(3) = 9", "g prime de x égale moins deux x plus six, qui s'annule en trois. g monte puis descend. Le maximum vaut g de trois, moins neuf plus dix-huit, neuf.", C("-x**2+6*x", xmin=-0.5, xmax=6.5, points=[[3, 9, "max : 9"]])),
    L("À retenir", ["f' > 0 : f croissante", "f' < 0 : f décroissante", "f' s'annule et change de signe : extremum"],
      "Retiens : f prime positive, f croissante. f prime négative, f décroissante. Quand f prime s'annule en changeant de signe, il y a un extremum."),
], "Dériver une fonction, étudier le signe de la dérivée et dresser le tableau de variations, sur un exemple corrigé.",
    ["f' > 0 ⇒ f croissante.", "f' < 0 ⇒ f décroissante.", "f' s'annule en changeant de signe ⇒ maximum ou minimum."],
    ["dérivée", "tableau de variations", "signe de la dérivée", "bac maths", "spé maths", "maths première", "maths terminale", "révision bac", "fonction dérivée", "extremum", "cours maths", "bac 2027", "méthode bac", "réviser les maths", "étude de fonction"],
    ["#Bac", "#Maths", "#Dérivée"], "Quiz : le maximum de g(x) = −x² + 6x ? Réponds !",
    ["f'(x) = 2x − 4 ; f(2) = −3 ; g'(x) = −2x + 6 ; g(3) = 9."])

video(12, "EXPONENTIELLE : 4 PIÈGES", [
    "Fonction exponentielle : 4 vrai ou faux (Bac)",
    "Exponentielle : teste-toi en 2 minutes",
    "exp(a+b) = exp(a) + exp(b) ? Vrai ou faux"], [
    S("titre", "4 sur 4 ?", "Défi : quatre affirmations sur la fonction exponentielle. Note vrai ou faux pour chacune. Quatre sur quatre, tu es prêt pour le Bac.", E("🏆")),
    S("texte", "1. exp(x) peut être négatif", "Affirmation un. L'exponentielle d'un nombre peut être négative.", C("exp(x)", xmin=-3, xmax=2, nom="exp")),
    S("piege", "FAUX : exp(x) > 0 pour tout x", "Faux ! Pour tout réel x, l'exponentielle de x est strictement positive. La courbe reste toujours au-dessus de l'axe.", C("exp(x)", xmin=-3, xmax=2, nom="exp")),
    S("texte", "2. exp' = exp", "Affirmation deux. La dérivée de l'exponentielle, c'est l'exponentielle elle-même.", E("❓")),
    S("titre", "VRAI", "Vrai ! C'est même sa définition : la seule fonction égale à sa dérivée, qui vaut un en zéro.", E("✅")),
    S("texte", "3. e^(a+b) = e^a + e^b", "Affirmation trois. e puissance a plus b, égale e puissance a, plus e puissance b.", E("❓")),
    S("piege", "FAUX : e^(a+b) = e^a × e^b", "Faux ! L'exponentielle transforme une somme en produit. e puissance a plus b, égale e puissance a, fois e puissance b.", E("❌")),
    S("texte", "4. e⁰ = 0", "Dernière affirmation. e puissance zéro, égale zéro.", E("❓")),
    S("piege", "FAUX : e⁰ = 1", "Faux ! Comme tout nombre non nul à la puissance zéro, e puissance zéro vaut un. La courbe passe par le point zéro, un.", C("exp(x)", xmin=-3, xmax=2, points=[[0, 1, "(0 ; 1)"]])),
    S("texte", "QUIZ : dérivée de e^(3x) ?", "Bonus. Quelle est la dérivée de e puissance trois x ?", E("🧠")),
    P,
    S("formule", "(e^(3x))' = 3e^(3x)", "La dérivée de e puissance u, c'est u prime fois e puissance u. Ici u prime vaut trois. Donc trois e puissance trois x.", E("🎉")),
    L("À retenir", ["exp(x) > 0 pour tout x", "exp' = exp et e⁰ = 1", "e^(a+b) = e^a × e^b"],
      "Retiens : l'exponentielle est toujours positive. Sa dérivée, c'est elle-même, et e puissance zéro vaut un. Une somme devient un produit."),
], "Quatre vrai ou faux pour maîtriser la fonction exponentielle au Bac, avec un bonus sur la dérivée de e^(u).",
    ["exp(x) > 0 pour tout réel x.", "exp' = exp et e⁰ = 1.", "e^(a+b) = e^a × e^b."],
    ["exponentielle", "fonction exponentielle", "dérivée exponentielle", "bac maths", "spé maths", "maths première", "maths terminale", "révision bac", "propriétés exponentielle", "vrai ou faux maths", "cours maths", "bac 2027", "quiz maths", "réviser les maths", "e puissance x"],
    ["#Bac", "#Maths", "#Exponentielle"], "Ton score sur 4 ?",
    ["exp(x) > 0 ; exp' = exp ; e^(a+b) = e^a e^b ; e⁰ = 1 ; (e^(3x))' = 3e^(3x)."])

video(13, "ln(a+b) = ln a + ln b ???", [
    "ln(a+b) = ln(a) + ln(b) ? L'erreur à ne pas faire (Bac)",
    "Logarithme népérien : les propriétés sans erreur",
    "ln, le traducteur des multiplications"], [
    S("titre", "Un traducteur de calculs", "Imagine un traducteur qui transforme les multiplications en additions. Ce traducteur existe : c'est le logarithme népérien.", E("🔤 ➡️ ➕")),
    S("piege", "ln(a + b) = ln a + ln b", "Sur cette copie, un élève a écrit : ln de a plus b, égale ln de a plus ln de b. C'est l'erreur la plus fréquente sur ln.", E("❌")),
    S("formule", "ln(a × b) = ln a + ln b", "La vraie propriété : c'est le produit qui devient une somme. ln de a fois b, égale ln de a plus ln de b.", E("✖️ ➡️ ➕")),
    S("texte", "ln(1 + 1) = ln 2 ≈ 0,69", "Vérifie avec des nombres. ln de un plus un, c'est ln de deux, environ zéro virgule soixante-neuf. Mais ln un plus ln un, ça fait zéro. Impossible.", E("🔍")),
    S("formule", "ln(1) = 0 · ln(e) = 1", "Deux valeurs à connaître : ln de un vaut zéro, et ln de e vaut un.", C("log(x)", xmin=0.05, xmax=6, points=[[1, 0, "(1 ; 0)"]], nom="ln")),
    S("formule", "ln(aⁿ) = n ln a", "Autre propriété utile : ln de a puissance n, égale n fois ln de a. La puissance descend devant.", E("⬇️")),
    S("texte", "ln défini pour x > 0", "Attention, ln n'est défini que pour les nombres strictement positifs. ln de zéro ou d'un nombre négatif n'existe pas.", C("log(x)", xmin=0.05, xmax=6, nom="ln")),
    S("formule", "e^x = 5 ⇔ x = ln 5", "Et surtout, ln est la réciproque de l'exponentielle. C'est ce qui permet de résoudre les équations avec des exponentielles.", E("🔁")),
    S("texte", "QUIZ : résous e^x = 5", "À toi. Résous e puissance x égale cinq, et donne une valeur approchée.", E("🧠")),
    P,
    S("formule", "x = ln 5 ≈ 1,61", "On applique ln des deux côtés : x égale ln de cinq, environ un virgule soixante et un.", E("🎉")),
    L("À retenir", ["ln(ab) = ln a + ln b", "ln(a + b) : aucune formule !", "ln défini seulement pour x > 0"],
      "Retiens : ln transforme un produit en somme. Pour ln de a plus b, il n'y a aucune formule. Et ln n'existe que pour x strictement positif."),
], "L'erreur classique ln(a+b) = ln(a) + ln(b), corrigée, avec les vraies propriétés du logarithme népérien.",
    ["ln(ab) = ln a + ln b.", "Il n'existe pas de formule pour ln(a + b).", "ln est défini sur ]0 ; +∞[ et ln(e^x) = x."],
    ["logarithme népérien", "ln", "propriétés ln", "bac maths", "spé maths", "maths terminale", "révision bac", "fonction ln", "équation exponentielle", "erreur classique maths", "cours maths", "bac 2027", "méthode bac", "réviser les maths", "logarithme"],
    ["#Bac", "#Maths", "#Logarithme"], "Tu avais déjà écrit ln(a+b) = ln a + ln b ? Avoue !",
    ["ln 2 ≈ 0,693 ; ln 5 ≈ 1,609 ; ln(ab) = ln a + ln b ; ln(aⁿ) = n ln a."])

video(14, "SUITES EN 3 ÉTAPES", [
    "Suites arithmétiques et géométriques : méthode en 3 étapes (Bac)",
    "Reconnaître une suite en 10 secondes",
    "Suites : la formule explicite sans erreur"], [
    S("titre", "+2 % par an pendant 10 ans ?", "Sujet de Bac : un abonnement augmente de deux pour cent par an. Combien coûtera-t-il dans dix ans ? Avec une méthode en trois étapes, c'est simple.", E("📝 📈")),
    S("texte", "Étape 1 : quel type de suite ?", "Étape un : reconnaître la suite. On regarde comment on passe d'un terme au suivant.", E("🔍")),
    S("formule", "On ajoute r → arithmétique", "Si on ajoute toujours le même nombre r, c'est une suite arithmétique de raison r.", E("➕")),
    S("formule", "On multiplie par q → géométrique", "Si on multiplie toujours par le même nombre q, c'est une suite géométrique de raison q. Augmenter de deux pour cent, c'est multiplier par un virgule zéro deux.", E("✖️")),
    S("formule", "uₙ = u₀ + n × r", "Étape deux : la formule explicite. Pour une suite arithmétique, u indice n égale u zéro plus n fois r.", E("✏️")),
    S("formule", "vₙ = v₀ × qⁿ", "Pour une suite géométrique, v indice n égale v zéro fois q puissance n.", C("2*3**x", xmin=0, xmax=4, nom="géométrique")),
    S("formule", "u₀ = 3, r = 4 → u₁₀ = 43", "Étape trois : calculer. Si u zéro vaut trois et r vaut quatre, u dix égale trois plus dix fois quatre, quarante-trois.", E("🧮")),
    S("piege", "Si on part de u₁ : uₙ = u₁ + (n − 1) r", "Le piège : le premier terme. Si la suite commence à u un, la formule devient u un plus n moins un, fois r.", E("⚠️")),
    S("texte", "QUIZ : u₀ = 5, r = −2. u₂₀ ?", "À toi. u zéro vaut cinq, la raison vaut moins deux. Combien vaut u vingt ?", E("🧠")),
    P,
    S("formule", "u₂₀ = 5 + 20 × (−2) = −35", "Cinq plus vingt fois moins deux, cinq moins quarante, moins trente-cinq.", E("🎉")),
    L("À retenir", ["+ r : arithmétique, uₙ = u₀ + nr", "× q : géométrique, vₙ = v₀ × qⁿ", "Attention au premier indice"],
      "Retiens : on ajoute r, arithmétique. On multiplie par q, géométrique. Et regarde toujours à quel indice la suite commence."),
], "Suites arithmétiques et géométriques en 3 étapes : reconnaître la suite, écrire la formule explicite, calculer.",
    ["Arithmétique : uₙ = u₀ + n × r.", "Géométrique : vₙ = v₀ × qⁿ.", "Si la suite commence à u₁ : uₙ = u₁ + (n − 1) r."],
    ["suites", "suite arithmétique", "suite géométrique", "formule explicite", "raison d'une suite", "bac maths", "spé maths", "maths première", "révision bac", "méthode bac", "cours maths", "bac 2027", "exercice suites", "réviser les maths", "pourcentage suite"],
    ["#Bac", "#Maths", "#Suites"], "Quiz : u₂₀ avec u₀ = 5 et r = −2 ?",
    ["u₁₀ = 3 + 40 = 43 ; u₂₀ = 5 − 40 = −35 ; +2 % ↔ × 1,02."])

video(15, "LA RÉCURRENCE = DOMINOS", [
    "Raisonnement par récurrence : l'histoire des dominos (Bac)",
    "Récurrence : l'étape que tout le monde oublie",
    "Comprendre la récurrence en 2 minutes"], [
    S("titre", "Sami a oublié une étape", "Sami rend sa copie de Bac, fier de sa récurrence. Mais il a oublié une étape, et toute sa démonstration s'effondre.", E("😰 📝")),
    S("texte", "Sami est fictif, l'erreur est réelle", "Sami n'existe pas. Mais son erreur, beaucoup d'élèves la font. On va la comprendre avec des dominos.", E("👦")),
    S("texte", "Une file de dominos infinie", "Imagine une file infinie de dominos. Pour être sûr qu'ils tombent tous, il faut deux choses.", E("🃏 🃏 🃏")),
    S("texte", "1. Initialisation", "Un : le premier domino tombe. C'est l'initialisation. On vérifie la propriété pour le premier rang.", E("👉")),
    S("texte", "2. Hérédité", "Deux : si un domino tombe, il fait tomber le suivant. C'est l'hérédité. On suppose la propriété vraie au rang n, et on la prouve au rang n plus un.", E("🔗")),
    S("formule", "Pour tout n ≥ 0 : 2ⁿ ≥ n + 1", "Exemple. Montrons que pour tout entier n positif, deux puissance n est supérieur ou égal à n plus un.", E("✏️")),
    S("formule", "n = 0 : 2⁰ = 1 ≥ 1", "Initialisation. Pour n égal zéro, deux puissance zéro vaut un, et un est bien supérieur ou égal à un.", E("✅")),
    S("formule", "2ⁿ⁺¹ = 2 × 2ⁿ ≥ 2n + 2 ≥ n + 2", "Hérédité. On suppose deux puissance n supérieur ou égal à n plus un. Alors deux puissance n plus un égale deux fois deux puissance n, supérieur ou égal à deux n plus deux, lui-même supérieur ou égal à n plus deux.", E("🔗")),
    S("piege", "Sans initialisation, rien ne tombe", "L'erreur de Sami : il n'a pas fait l'initialisation. Sans premier domino qui tombe, l'hérédité ne sert à rien. Rien ne tombe.", E("⚠️")),
    S("texte", "QUIZ : quelle étape = 1er domino ?", "À toi. Quelle étape correspond au premier domino qui tombe ?", E("🧠")),
    P,
    S("titre", "L'initialisation", "L'initialisation ! Sans elle, la récurrence est fausse, même si l'hérédité est parfaite.", E("🎉")),
    L("À retenir", ["Initialisation : le 1er domino", "Hérédité : rang n ⇒ rang n + 1", "Conclusion : vrai pour tout n"],
      "Retiens les trois étapes : initialisation, hérédité, conclusion. Et n'oublie jamais le premier domino."),
], "Le raisonnement par récurrence expliqué avec des dominos, et l'erreur de Sami (personnage fictif) : oublier l'initialisation.",
    ["Initialisation : on vérifie la propriété au premier rang.", "Hérédité : si elle est vraie au rang n, elle l'est au rang n + 1.", "Conclusion : elle est vraie pour tout n."],
    ["récurrence", "raisonnement par récurrence", "initialisation", "hérédité", "bac maths", "spé maths", "maths terminale", "révision bac", "démonstration", "suites", "cours maths", "bac 2027", "méthode bac", "réviser les maths", "dominos récurrence"],
    ["#Bac", "#Maths", "#Récurrence"], "Tu avais déjà oublié l'initialisation ?",
    ["2⁰ = 1 ≥ 1 ; 2 × 2ⁿ ≥ 2n + 2 ≥ n + 2 pour n ≥ 0."])
print("scripts 6 à 15 écrits")
