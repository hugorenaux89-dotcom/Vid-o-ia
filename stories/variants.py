"""Variantes thématiques des quatre histoires : mêmes animations, mêmes minutages,
textes et étiquettes différents (sport, études, projets, confiance…)."""
from stories.falls import Falls
from stories.miner import Miner
from stories.race import Race
from stories.weight import Weight

MINER_T = [(0.5, 2.6), (3.0, 6.6), (7.0, 11.0), (11.4, 15.2), (15.6, 19.3),
           (19.6, 22.4), (22.6, 24.2), (24.6, 27.4), (27.6, 30.2)]
FALLS_T = [(0.5, 3.6), (4.0, 6.1), (6.4, 10.1), (10.5, 12.5), (12.7, 14.6),
           (14.9, 18.0), (18.2, 22.0), (22.4, 24.4), (24.7, 28.9), (29.4, 32.0)]
RACE_T = [(0.5, 3.0), (3.3, 6.8), (7.1, 10.9), (11.2, 14.6), (14.9, 18.6),
          (18.9, 22.6), (22.9, 25.2), (25.5, 29.0)]
WEIGHT_T = [(0.5, 3.4), (3.8, 7.2), (7.6, 11.4), (11.8, 14.9), (15.2, 17.1),
            (17.3, 19.0), (19.2, 20.9), (21.1, 23.0), (23.4, 26.3), (26.5, 30.0)]


def timed(slots, texts):
    assert len(slots) == len(texts), (len(slots), texts)
    return [(a, b, s) for (a, b), s in zip(slots, texts)]


def walls(a, b, c, d):
    return [(700, 3, a, 1), (1500, 5, b, 2), (2300, 7, c, 1), (3100, 10, d, 0)]


def register(add):
    # ---------------------------------------------------------------- MINEUR
    add("mineur_02_muscu", Miner, labels=("LUI", "TOI"),
        captions=timed(MINER_T, [
            "Deux personnes. Le même objectif.",
            "Chaque séance, ils soulèvent.",
            "Dans le miroir : rien ne change.",
            "Le premier commence à douter.",
            "« Ça ne marche pas. » Il arrête.",
            "Les résultats arrivaient la semaine d'après.",
            "L'autre a continué.",
            "Le corps change avant le miroir.",
            "Laisse-lui le temps de te montrer.",
        ]),
        title=["NE LÂCHE", "PAS LA", "SALLE."], sub="Les résultats arrivent après la patience.",
        counter=lambda n: f"SÉANCE {n * 3:03d}", gem=(255, 190, 90))

    add("mineur_03_etudes", Miner, labels=("LUI", "TOI"),
        captions=timed(MINER_T, [
            "Deux élèves. Le même examen.",
            "Chaque soir, ils révisent.",
            "Les notes ne bougent pas.",
            "Le premier commence à douter.",
            "« Je suis nul. » Il ferme le cahier.",
            "Il allait enfin comprendre.",
            "L'autre a continué.",
            "Le déclic n'arrive jamais au début.",
            "Il arrive à ceux qui restent.",
        ]),
        title=["RÉVISE", "ENCORE UN", "SOIR."], sub="Le déclic arrive à ceux qui restent.",
        counter=lambda n: f"SOIR {n * 2:03d}", gem=(150, 255, 170))

    add("mineur_04_projet", Miner, labels=("LUI", "TOI"),
        captions=timed(MINER_T, [
            "Deux personnes. Le même rêve.",
            "Chaque jour, ils construisent.",
            "Personne ne regarde. Personne n'achète.",
            "Le premier commence à douter.",
            "« C'est pas pour moi. » Il abandonne.",
            "Il était à un pas du premier client.",
            "L'autre a continué.",
            "Le succès a l'air soudain.",
            "Il ne l'est jamais.",
        ]),
        title=["CONTINUE", "DE", "CONSTRUIRE."], sub="Le succès « soudain » prend des années.",
        counter=lambda n: f"JOUR {n * 9:03d}", gem=(255, 220, 120))

    add("mineur_05_musique", Miner, labels=("LUI", "TOI"),
        captions=timed(MINER_T, [
            "Deux personnes. Le même instrument.",
            "Chaque jour, ils s'entraînent.",
            "Les doigts font mal. Ça sonne faux.",
            "Le premier commence à douter.",
            "« J'ai pas le don. » Il range tout.",
            "Le premier morceau était presque là.",
            "L'autre a continué.",
            "Le talent, c'est souvent ça :",
            "des heures que personne n'a vues.",
        ]),
        title=["JOUE", "ENCORE."], sub="Le don, c'est l'entraînement qu'on ne voit pas.",
        counter=lambda n: f"HEURE {n * 5:03d}", gem=(220, 150, 255))

    add("mineur_06_course", Miner, labels=("LUI", "TOI"),
        captions=timed(MINER_T, [
            "Deux coureurs. La même course.",
            "Chaque matin, ils sortent courir.",
            "Le chrono ne baisse pas.",
            "Le premier commence à douter.",
            "« Je stagne. » Il raccroche.",
            "Le record tombait le mois suivant.",
            "L'autre a continué.",
            "Stagner, ce n'est pas reculer.",
            "C'est la fondation qui se pose.",
        ]),
        title=["CONTINUE", "DE COURIR."], sub="Les plateaux précèdent les progrès.",
        counter=lambda n: f"SORTIE {n * 2:03d}", gem=(255, 120, 120))

    # ---------------------------------------------------------------- TOMBER
    add("tomber_02_sport", Falls, label="TOI",
        walls=walls("DÉFAITE", "BLESSURE", "BANC", "TITRE"),
        captions=timed(FALLS_T, [
            "Tu veux gagner.",
            "Et tu perds.",
            "Relève-toi. Retourne t'entraîner.",
            "Tu te blesses.",
            "Encore.",
            "On te met sur le banc.",
            "Regarde le match. Apprends. Relève-toi.",
            "Les champions tombent aussi.",
            "Ils se relèvent juste plus vite.",
            "Tombé 4 fois. Relevé 5.",
        ]),
        title=["ENCORE", "UN MATCH."], sub="Une défaite n'est qu'un entraînement de plus.")

    add("tomber_03_examen", Falls, label="TOI",
        walls=walls("MAUVAISE NOTE", "RATTRAPAGE", "DOUTE", "DIPLÔME"),
        captions=timed(FALLS_T, [
            "Tu veux ton diplôme.",
            "Et tu te plantes.",
            "Relève-toi. Reprends les cours.",
            "Tu rates encore.",
            "Encore.",
            "Les autres ont réussi du premier coup.",
            "Ta route est juste plus longue.",
            "Le doute te fait tomber aussi.",
            "Mais une note ne dit pas qui tu es.",
            "Tombé 4 fois. Relevé 5.",
        ]),
        title=["UNE NOTE", "N'EST PAS", "TA VALEUR."], sub="Relève-toi. Reprends le cahier.")

    add("tomber_04_permis", Falls, label="TOI",
        walls=walls("CALÉ", "RECALÉ", "STRESS", "PERMIS"),
        captions=timed(FALLS_T, [
            "Tu veux ton permis.",
            "Premier examen : raté.",
            "Respire. Repasse-le.",
            "Encore raté.",
            "Encore.",
            "Tes amis l'ont tous eu.",
            "Ce n'est pas une course. Relève-toi.",
            "Le stress te fait tomber aussi.",
            "Un jour, plus personne ne demandera combien d'essais.",
            "Tombé 4 fois. Relevé 5.",
        ]),
        title=["REPASSE-LE."], sub="Personne ne demande en combien de fois.")

    add("tomber_05_confiance", Falls, label="TOI",
        walls=walls("MOQUERIES", "REJET", "HONTE", "CONFIANCE"),
        captions=timed(FALLS_T, [
            "Tu veux oser.",
            "Et on se moque de toi.",
            "Relève la tête. Réessaie.",
            "On te dit non.",
            "Encore.",
            "Tu as honte. Tu veux disparaître.",
            "Ce sentiment passe. Relève-toi.",
            "Tes pensées te font tomber aussi.",
            "La confiance se construit en se relevant.",
            "Tombé 4 fois. Relevé 5.",
        ]),
        title=["OSE", "ENCORE."], sub="La confiance, c'est l'habitude de se relever.")

    add("tomber_06_projet", Falls, label="TOI",
        walls=walls("ZÉRO VUE", "CRITIQUES", "DOUTE", "PREMIER FAN"),
        captions=timed(FALLS_T, [
            "Tu lances ton projet.",
            "Personne ne regarde.",
            "Relève-toi. Publie encore.",
            "On te critique.",
            "Encore.",
            "Tu te demandes pourquoi tu fais ça.",
            "Parce que tu y crois. Relève-toi.",
            "Le doute te fait tomber aussi.",
            "Tous ceux que tu admires ont commencé à zéro.",
            "Tombé 4 fois. Relevé 5.",
        ]),
        title=["PUBLIE", "ENCORE."], sub="Tout le monde commence à zéro.")

    # ---------------------------------------------------------------- COURSE
    add("course_02_muscu", Race, labels=("TOUT EN 1 MOIS", "UN PEU CHAQUE SEMAINE"),
        captions=timed(RACE_T, [
            "Deux personnes commencent la salle.",
            "Le premier s'entraîne 3 heures par jour.",
            "Puis il se fatigue. Il arrête.",
            "« J'y retournerai lundi. »",
            "L'autre fait des séances courtes.",
            "Mais il n'en rate aucune.",
            "L'intensité impressionne.",
            "La constance transforme.",
        ]),
        title=["SOIS", "CONSTANT."], sub="Mieux vaut 3 séances par semaine qu'une folie par mois.",
        counter="SEMAINE {:.0f}", dist=52)

    add("course_03_revisions", Race, labels=("TOUT LA VEILLE", "UN PEU CHAQUE SOIR"),
        captions=timed(RACE_T, [
            "Deux élèves. Le même examen.",
            "Le premier attend la dernière semaine.",
            "Puis il panique. Il bloque.",
            "« J'ai plus le temps. »",
            "L'autre révise 20 minutes par soir.",
            "Mais depuis le premier jour.",
            "La dernière minute stresse.",
            "Le petit peu chaque jour rassure.",
        ]),
        title=["20 MIN", "PAR", "SOIR."], sub="Le petit peu chaque jour bat la nuit blanche.",
        counter="JOUR {:.0f}", dist=60)

    add("course_04_langue", Race, labels=("3 HEURES, UNE FOIS", "10 MINUTES PAR JOUR"),
        captions=timed(RACE_T, [
            "Deux personnes apprennent une langue.",
            "Le premier achète tous les livres.",
            "Une grosse séance. Puis plus rien.",
            "« J'ai pas le temps cette semaine. »",
            "L'autre fait 10 minutes par jour.",
            "Même les jours sans envie.",
            "La motivation démarre.",
            "L'habitude arrive au bout.",
        ]),
        title=["10 MIN", "PAR JOUR."], sub="L'habitude va plus loin que la motivation.",
        counter="JOUR {:.0f}", dist=365, phone=False)

    add("course_05_running", Race, labels=("FULL VITESSE", "À SON RYTHME"),
        captions=timed(RACE_T, [
            "Deux coureurs au départ.",
            "Le premier part à fond.",
            "Au 3e kilomètre, il explose.",
            "« Je suis pas fait pour courir. »",
            "L'autre part doucement.",
            "Il garde son rythme.",
            "Partir vite, c'est facile.",
            "Finir, c'est ça qui compte.",
        ]),
        title=["TON", "RYTHME.", "PAS LE LEUR."], sub="Ce qui compte, c'est d'arriver.",
        counter="{:.1f} KM", dist=10, phone=False)

    add("course_06_economies", Race, labels=("TOUT, MAINTENANT", "UN PEU, CHAQUE MOIS"),
        captions=timed(RACE_T, [
            "Deux personnes veulent économiser.",
            "Le premier se prive de tout.",
            "Puis il craque. Il dépense tout.",
            "« Je recommencerai le mois prochain. »",
            "L'autre met un petit peu de côté.",
            "Tous les mois, sans exception.",
            "Les gros efforts s'épuisent.",
            "Les petits efforts s'additionnent.",
        ]),
        title=["UN PEU.", "TOUS LES", "MOIS."], sub="Les petits efforts s'additionnent.",
        counter="MOIS {:.0f}", dist=24)

    # ---------------------------------------------------------------- POIDS
    add("poids_02_sport", Weight, bags=["LA FLEMME", "LE TÉLÉPHONE", "LES EXCUSES", "LE REGARD"],
        captions=timed(WEIGHT_T, [
            "Tu veux te remettre au sport.",
            "Mais chaque séance te coûte.",
            "Ce n'est pas l'effort qui te freine.",
            "C'est ce que tu traînes.",
            "La flemme.",
            "Le téléphone.",
            "« Je commencerai lundi. »",
            "Le regard des autres à la salle.",
            "Lâche tout ça…",
            "…et regarde-toi avancer.",
        ]),
        title=["LÂCHE", "TES", "EXCUSES."], sub="Le plus dur, c'est de partir.")

    add("poids_03_passe", Weight, bags=["LES ERREURS", "LES REGRETS", "LA HONTE", "LE « ET SI »"],
        captions=timed(WEIGHT_T, [
            "Tu veux avancer.",
            "Mais tu regardes toujours derrière.",
            "Le passé ne bouge plus.",
            "Pourtant tu le traînes partout.",
            "Tes erreurs.",
            "Tes regrets.",
            "Ce dont tu as honte.",
            "Tous les « et si ».",
            "Tu n'es plus cette personne…",
            "…alors avance.",
        ]),
        title=["LAISSE", "LE PASSÉ", "DERRIÈRE."], sub="Tu n'es pas tes erreurs.")

    add("poids_04_ecole", Weight, bags=["LA PEUR", "LA COMPARAISON", "LE « JE SUIS NUL »", "LA FLEMME"],
        captions=timed(WEIGHT_T, [
            "Tu veux réussir cette année.",
            "Mais chaque devoir est une montagne.",
            "Tu n'es pas moins capable.",
            "Tu es juste trop chargé.",
            "La peur de l'échec.",
            "Te comparer aux autres.",
            "Te répéter que tu es nul.",
            "Remettre à demain.",
            "Pose tout ça…",
            "…et regarde ce que tu peux faire.",
        ]),
        title=["TU ES", "CAPABLE."], sub="Pose ce qui te freine.")

    add("poids_05_reseaux", Weight, bags=["LES LIKES", "LE SCROLL", "LES AVIS", "LA COMPARAISON"],
        captions=timed(WEIGHT_T, [
            "Tu as des projets.",
            "Mais tu n'avances pas.",
            "Ce n'est pas le temps qui manque.",
            "C'est ce que tu laisses te ralentir.",
            "Attendre des likes.",
            "Scroller des heures.",
            "Les avis de gens que tu ne connais pas.",
            "Comparer ta vie à leurs photos.",
            "Pose le téléphone…",
            "…et vis ta propre course.",
        ]),
        title=["VIS TA", "VIE.", "PAS LEUR FIL."], sub="Ton temps vaut plus qu'un scroll.")

    add("poids_06_avis", Weight, bags=["LEURS DOUTES", "LEURS RIRES", "LEURS « TU PEUX PAS »", "TA PEUR"],
        captions=timed(WEIGHT_T, [
            "Tu as un rêve.",
            "Mais tu avances à peine.",
            "Tu portes des choses…",
            "…qui ne sont même pas à toi.",
            "Leurs doutes.",
            "Leurs moqueries.",
            "Leurs « tu n'y arriveras pas ».",
            "Et ta peur de les décevoir.",
            "Rends-leur tout ça…",
            "…et prouve-leur le contraire.",
        ]),
        title=["CE N'EST", "PAS TON", "POIDS."], sub="Leur avis n'est pas ta limite.")
