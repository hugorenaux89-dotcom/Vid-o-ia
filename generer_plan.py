"""Génère plan_500_videos.csv : 100 notions x 5 formats = 500 vidéos uniques."""
import csv

NOTIONS = {
    ("Maths", "Brevet"): ["Théorème de Pythagore", "Théorème de Thalès", "Fractions : additionner et simplifier",
        "Puissances de 10", "Calcul littéral : développer et factoriser", "Équations du premier degré",
        "Proportionnalité et pourcentages", "Trigonométrie dans le triangle rectangle", "Probabilités simples",
        "Statistiques : moyenne, médiane, étendue"],
    ("Maths", "Bac"): ["Dérivée et tableau de variations", "Fonction exponentielle", "Logarithme népérien",
        "Suites arithmétiques et géométriques", "Raisonnement par récurrence", "Limites de fonctions",
        "Intégrales et primitives", "Loi binomiale", "Produit scalaire", "Probabilités conditionnelles"],
    ("Physique-Chimie", "Brevet"): ["Les états de la matière", "Masse volumique", "Circuit électrique et loi d'Ohm",
        "Vitesse et mouvement", "Atomes, molécules et ions", "pH : acide ou basique"],
    ("Physique-Chimie", "Bac"): ["Lois de Newton", "Énergie cinétique et potentielle", "Dosage par titrage",
        "Ondes et diffraction", "Radioactivité et demi-vie", "Cinétique chimique"],
    ("SVT", "Brevet"): ["La digestion", "Le système immunitaire", "La photosynthèse",
        "Reproduction et puberté", "Les séismes et la tectonique"],
    ("SVT", "Bac"): ["Méiose et brassage génétique", "Mitose et cycle cellulaire", "L'ADN et l'expression des gènes",
        "La régulation de la glycémie", "L'évolution et la sélection naturelle"],
    ("Histoire", "Brevet"): ["La Première Guerre mondiale", "La Seconde Guerre mondiale", "La Guerre froide",
        "La Ve République", "La décolonisation"],
    ("Histoire", "Bac"): ["La Révolution française", "Les régimes totalitaires", "La construction européenne",
        "Mai 68", "La chute du mur de Berlin"],
    ("Géographie", "Brevet"): ["Les aires urbaines en France", "La mondialisation", "Les espaces de faible densité",
        "La France et l'Union européenne", "Les territoires ultramarins"],
    ("Géographie", "Bac"): ["Les métropoles mondiales", "Les mers et océans", "Les dynamiques démographiques",
        "Les ressources et le développement durable", "Les frontières"],
    ("Français", "Brevet"): ["Les figures de style", "Les temps du récit", "L'accord du participe passé",
        "Les propositions subordonnées", "Réussir la dictée du Brevet"],
    ("Français", "Bac"): ["Le commentaire de texte", "La dissertation", "Le romantisme",
        "Le théâtre classique", "L'argumentation"],
    ("Philosophie", "Bac"): ["La conscience", "La liberté", "Le bonheur", "La vérité", "Le travail",
        "La justice", "L'art", "Méthode de la dissertation de philo", "Méthode de l'explication de texte",
        "Les grands philosophes à connaître"],
    ("Anglais", "Brevet"): ["Present simple vs present continuous", "Le prétérit et les verbes irréguliers",
        "Le comparatif et le superlatif", "Les modaux : can, must, should", "Le futur en anglais"],
    ("Anglais", "Bac"): ["Le present perfect", "La voix passive", "Le discours indirect",
        "Les conditionnels (if)", "Les mots de liaison à l'écrit"],
    ("SES", "Bac"): ["L'offre et la demande", "La croissance économique", "Le chômage",
        "La socialisation", "Les inégalités", "Le commerce international", "La mobilité sociale",
        "Les politiques climatiques"],
}

FORMATS = ["Explication express", "Vrai ou Faux", "Erreur classique", "Méthode en 3 étapes",
    "Histoire / storytelling", "Comparaison", "Question d'examen corrigée", "Astuce mnémotechnique",
    "Fiche flash", "Défi chrono"]
ACCROCHES = ["Question choc", "Fait surprenant", "Erreur que beaucoup d'élèves font", "Défi direct",
    "Mini-histoire", "Si tu ne retiens qu'une chose", "Comparaison du quotidien", "Mythe à casser",
    "Compte à rebours", "Situation d'examen"]
AMBIANCES = ["Tableau noir à la craie", "Carnet dessiné à la main", "Néon futuriste", "Papier découpé",
    "Style manga", "Infographie minimaliste", "Pixel art rétro", "Aquarelle douce",
    "Bureau d'étudiant vu de haut", "Blueprint technique"]

notions = [(m, n, x) for (m, n), lst in NOTIONS.items() for x in lst]
assert len(notions) == 100, len(notions)

lignes = []
for passe in range(5):            # 5 passes : chaque notion revient avec un autre format
    for i, (matiere, niveau, notion) in enumerate(notions):
        f = (i + passe * 2) % 10  # 5 formats distincts par notion
        lignes.append({
            "numero": len(lignes) + 1, "matiere": matiere, "niveau": niveau, "notion": notion,
            "format": FORMATS[f],
            "accroche": ACCROCHES[(i * 3 + passe * 7) % 10],
            "ambiance": AMBIANCES[(i * 7 + passe * 3) % 10],
        })

assert len({(l["notion"], l["format"]) for l in lignes}) == 500
with open("plan_500_videos.csv", "w", newline="", encoding="utf-8-sig") as fh:
    w = csv.DictWriter(fh, fieldnames=lignes[0].keys(), delimiter=";")
    w.writeheader()
    w.writerows(lignes)
print("500 vidéos uniques écrites dans plan_500_videos.csv")
