"""Catalogue des vidéos : chaque entrée = (nom de fichier, classe d'histoire, paramètres)."""
from stories.miner import Miner

C = []


def add(name, cls, **v):
    C.append((name, cls, v))


# ------------------------------------------------------------------ LE MINEUR
add("mineur_01_continue", Miner,
    labels=("LUI", "TOI"),
    captions=[
        (0.5, 2.6, "Deux personnes. Le même trésor."),
        (3.0, 6.6, "Chaque jour, ils creusent."),
        (7.0, 11.0, "Aucun signe. Aucun résultat."),
        (11.4, 15.2, "Le premier commence à douter."),
        (15.6, 19.3, "« Ça ne sert à rien. » Il s'arrête."),
        (19.6, 22.4, "Il était à un seul coup du but."),
        (22.6, 24.2, "L'autre a continué."),
        (24.6, 27.4, "Tu ne vois pas le trésor."),
        (27.6, 30.2, "Ça ne veut pas dire qu'il n'est pas là."),
    ],
    title=["CONTINUE", "DE CREUSER."], sub="Tu es peut-être plus proche que tu ne crois.",
    counter=lambda n: f"JOUR {n * 4:03d}")

# ------------------------------------------------------------------ TOMBER
from stories.falls import Falls  # noqa: E402

add("tomber_01_releve", Falls,
    label="TOI",
    captions=[
        (0.5, 3.6, "Tu as un objectif."),
        (4.0, 6.1, "Et tu tombes."),
        (6.4, 10.1, "Relève-toi. Recommence."),
        (10.5, 12.5, "Tu retombes."),
        (12.7, 14.6, "Encore."),
        (14.9, 18.0, "Tout le monde t'a vu tomber."),
        (18.2, 22.0, "Laisse-les regarder. Relève-toi."),
        (22.4, 24.4, "Le doute te fait tomber aussi."),
        (24.7, 28.9, "Ce qui compte, c'est de te relever."),
        (29.4, 32.0, "Tombé 4 fois. Relevé 5."),
    ],
    title=["RELÈVE-TOI."], sub="Une fois de plus que tu ne tombes.")

# ------------------------------------------------------------------ LA COURSE
from stories.race import Race  # noqa: E402

add("course_01_regularite", Race,
    labels=("TOUT, TOUT DE SUITE", "UN PEU, CHAQUE JOUR"),
    captions=[
        (0.5, 3.0, "Deux personnes au départ."),
        (3.3, 6.8, "Le premier part à fond."),
        (7.1, 10.9, "Puis il s'essouffle. Il s'arrête."),
        (11.2, 14.6, "« Je reprendrai demain. »"),
        (14.9, 18.6, "L'autre n'a jamais été le plus rapide."),
        (18.9, 22.6, "Mais il ne s'est jamais arrêté."),
        (22.9, 25.2, "La vitesse impressionne."),
        (25.5, 29.0, "La régularité gagne."),
    ],
    title=["PAS VITE.", "MAIS TOUS", "LES JOURS."], sub="La régularité bat la vitesse.")

# ------------------------------------------------------------------ LE POIDS
from stories.weight import Weight  # noqa: E402

add("poids_01_lache", Weight,
    bags=["LA PEUR", "LES EXCUSES", "LE REGARD", "LE DOUTE"],
    captions=[(0.5, 3.4, "Tu avances. Mais lentement."),
              (3.8, 7.2, "Chaque pas te coûte."),
              (7.6, 11.4, "Le problème, ce n'est pas toi."),
              (11.8, 14.9, "C'est tout ce que tu traînes."),
              (15.2, 17.1, "La peur de rater."),
              (17.3, 19.0, "Les excuses."),
              (19.2, 20.9, "Ce que les autres pensent."),
              (21.1, 23.0, "Le doute."),
              (23.4, 26.3, "Et là, tu découvres…"),
              (26.5, 30.0, "…à quelle vitesse tu peux aller.")],
    title=["LÂCHE", "CE QUI TE", "RETIENT."], sub="Tu es plus rapide que tu ne le crois.")

# ------------------------------------------------------------------ VARIANTES
from stories.variants import register  # noqa: E402

register(add)

# ------------------------------------------------------------------ PRODUCTION DE MASSE
from stories import bank  # noqa: E402

bank.register(add)
from stories.bank2 import THEMES2  # noqa: E402

bank.register(add, THEMES2)
