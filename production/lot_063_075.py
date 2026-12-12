"""Scripts des vidéos 63 à 75 (Français, Philosophie) -> scripts/NNNN.json"""
from outils_scripts import E, VS, FRISE, S, L, P, video

COMMUNS_F = ["français", "révision", "cours de français", "réviser le français", "fiche de révision"]
COMMUNS_P = ["philosophie", "philo", "révision", "cours de philo", "bac philo", "fiche de révision"]

# ---------------------------------------------------------------- 63 Figures de style
video(63, "COMPARAISON OU MÉTAPHORE ?", [
    "Figures de style : l'erreur classique au Brevet",
    "Comparaison ou métaphore ? L'astuce du « comme »",
    "6 figures de style expliquées avec des phrases du quotidien"], [
    S("titre", "Erreur : comparaison = métaphore", "L'erreur classique au Brevet : confondre comparaison et métaphore. Pourtant, la différence tient en un seul mot.", E("❌")),
    S("texte", "« Il court comme une fusée »", "Phrase du quotidien : il court comme une fusée. C'est une comparaison, parce qu'il y a un outil de comparaison : comme.", E("🏃 🚀")),
    S("texte", "Outils : comme, tel, pareil à, ressembler", "Les outils de comparaison : comme, tel, pareil à, semblable à, ressembler.", E("🔧")),
    S("texte", "« Cet élève est une fusée »", "Maintenant : cet élève est une fusée. Plus d'outil ! C'est une métaphore.", E("🚀")),
    S("formule", "Comparaison = AVEC outil · Métaphore = SANS", "Retiens : la comparaison a un outil, la métaphore n'en a pas.", VS("🔧", "🚫")),
    S("texte", "Personnification", "La personnification donne des caractéristiques humaines à une chose : le vent hurle.", E("🌬️")),
    S("texte", "Hyperbole", "L'hyperbole exagère : je te l'ai dit mille fois.", E("💯")),
    S("texte", "Anaphore", "L'anaphore répète un mot en début de phrase ou de vers : Paris outragé, Paris brisé, Paris martyrisé.", E("🔁")),
    S("texte", "Antithèse et oxymore", "L'antithèse oppose deux idées dans une phrase. L'oxymore les colle ensemble, dans un même groupe de mots : un silence assourdissant.", E("☯️")),
    S("piege", "Nommer la figure ne suffit pas : donne l'EFFET", "Le piège : nommer la figure ne suffit pas. Il faut toujours expliquer l'effet qu'elle produit.", E("⚠️")),
    S("texte", "QUIZ : « Cette obscure clarté qui tombe des étoiles »", "À toi ! Corneille écrit : cette obscure clarté qui tombe des étoiles. Quelle figure de style ?", E("🧠")),
    P,
    S("formule", "Un OXYMORE : obscure / clarté", "Un oxymore : obscure et clarté sont collés dans le même groupe de mots.", E("🎉")),
    L("À retenir", ["Comparaison : avec outil", "Métaphore : sans outil", "Toujours expliquer l'effet"],
      "Retiens : la comparaison avec un outil, la métaphore sans. Et explique toujours l'effet produit."),
], "Les figures de style pour le Brevet : comparaison, métaphore, personnification, hyperbole, anaphore, antithèse et oxymore.",
    ["La comparaison utilise un outil (comme, tel, pareil à) ; la métaphore n'en a pas.", "Personnification, hyperbole, anaphore, antithèse, oxymore.", "Toujours expliquer l'effet produit par la figure."],
    ["figures de style", "comparaison", "métaphore", "oxymore", "personnification", "hyperbole", "anaphore", "brevet français", "français 3ème", "brevet 2027", *COMMUNS_F],
    ["#Brevet", "#Français", "#FiguresDeStyle"], "Ta figure de style préférée ?",
    ["Citation : Corneille, Le Cid (1637), acte IV, scène 3 ; « Paris outragé… » : discours du général de Gaulle, 25 août 1944."])

# ---------------------------------------------------------------- 64 Temps du récit
video(64, "PASSÉ SIMPLE OU IMPARFAIT ?", [
    "Passé simple ou imparfait : la méthode en 3 étapes (Brevet)",
    "Réussir sa rédaction au passé au Brevet",
    "Les temps du récit expliqués simplement"], [
    S("titre", "Sujet : « Racontez au passé »", "Situation d'examen : en rédaction, on te demande un récit au passé. Passé simple ou imparfait ? Voici la méthode en trois étapes.", E("📝")),
    S("texte", "Étape 1 : le système du passé", "Étape un : choisis le bon système. Pour un récit au passé, on utilise ensemble le passé simple et l'imparfait.", E("⏪")),
    S("texte", "Étape 2 : premier plan ou arrière-plan ?", "Étape deux : pour chaque verbe, demande-toi s'il est au premier plan ou à l'arrière-plan.", E("🎬")),
    S("texte", "Passé simple : les actions qui font avancer", "Le passé simple, c'est le premier plan : des actions ponctuelles, qui font avancer l'histoire. Soudain, la porte claqua.", E("💥")),
    S("texte", "Imparfait : le décor et les habitudes", "L'imparfait, c'est l'arrière-plan : les descriptions, les habitudes, les actions en cours. Il pleuvait. La maison semblait vide.", E("🌧️")),
    S("texte", "Plus-que-parfait : avant le récit", "Et le plus-que-parfait marque une action antérieure : il avait oublié ses clés.", E("🔙")),
    S("formule", "je marchai · tu marchas · il marcha", "Étape trois : vérifie les terminaisons. Premier groupe au passé simple : je marchai, tu marchas, il marcha.", E("✏️")),
    S("formule", "ils marchèrent · nous marchâmes", "Au pluriel : nous marchâmes, vous marchâtes, ils marchèrent.", E("✏️")),
    S("piege", "je marchai (passé simple) ≠ je marchais (imparfait)", "Le piège : je marchai, sans s, c'est le passé simple. Je marchais, avec ais, c'est l'imparfait. Astuce : remplace par il. Il marcha ou il marchait ?", E("⚠️")),
    S("texte", "QUIZ : « Il pleuvait quand soudain la porte… (claquer) »", "À toi ! Il pleuvait quand soudain la porte… claquer. Quel temps, et quelle forme ?", E("🧠")),
    P,
    S("formule", "…la porte CLAQUA", "Claqua, au passé simple : c'est une action soudaine, au premier plan.", E("🎉")),
    L("La méthode", ["1. Système passé simple + imparfait", "2. Premier plan ou arrière-plan ?", "3. Vérifier les terminaisons"],
      "Retiens : le système passé simple et imparfait. Premier plan ou arrière-plan. Et vérifie les terminaisons."),
], "Les temps du récit pour le Brevet : passé simple, imparfait et plus-que-parfait, avec une méthode en 3 étapes pour la rédaction.",
    ["Passé simple : actions de premier plan, ponctuelles.", "Imparfait : arrière-plan (descriptions, habitudes, actions en cours).", "Plus-que-parfait : action antérieure ; attention à je marchai / je marchais."],
    ["temps du récit", "passé simple", "imparfait", "plus-que-parfait", "conjugaison", "rédaction brevet", "brevet français", "français 3ème", "brevet 2027", "grammaire", *COMMUNS_F],
    ["#Brevet", "#Français", "#Conjugaison"], "Tu confondais aussi je marchai et je marchais ?",
    ["Terminaisons du passé simple du 1er groupe : -ai, -as, -a, -âmes, -âtes, -èrent."])

# ---------------------------------------------------------------- 65 Participe passé
video(65, "ELLES ONT MANGÉ… OU MANGÉES ?", [
    "Accord du participe passé : l'erreur que font beaucoup d'élèves",
    "Avoir ou être : la règle du participe passé en 2 minutes",
    "L'astuce du verbe prendre pour ne plus se tromper"], [
    S("titre", "La lettre d'Inès", "Inès écrit à sa grand-mère : les pommes, nous les avons mangées. Elle hésite. É, ées, és ? Voici comment elle a trouvé.", E("✉️ 🍎")),
    S("texte", "Règle 1 : avec ÊTRE → accord avec le sujet", "Première règle : avec l'auxiliaire être, le participe s'accorde avec le sujet. Elles sont parties.", E("👭")),
    S("texte", "Règle 2 : avec AVOIR → pas avec le sujet", "Deuxième règle : avec avoir, le participe ne s'accorde jamais avec le sujet.", E("🚫")),
    S("texte", "Erreur : « elles ont mangées »", "L'erreur que beaucoup d'élèves font : écrire elles ont mangées. Faux ! Elles ont mangé, sans accord.", E("❌")),
    S("texte", "Sauf si le COD est AVANT", "Mais avec avoir, il y a une exception : on accorde avec le complément d'objet direct, s'il est placé avant le verbe.", E("⬅️")),
    S("texte", "« Les pommes, nous LES avons mangées »", "Dans la phrase d'Inès, les remplace les pommes, et il est avant le verbe. Donc : mangées, féminin pluriel.", E("🍎")),
    S("texte", "Astuce : le verbe PRENDRE", "Astuce : remplace par le verbe prendre. Les pommes, nous les avons prises. On entend le e ! Donc il faut accorder.", E("💡")),
    S("texte", "Sans auxiliaire : comme un adjectif", "Et sans auxiliaire, le participe s'accorde comme un adjectif : des pommes mangées.", E("🍏")),
    S("piege", "Avoir : on cherche le COD AVANT le verbe", "Retiens : avec avoir, cherche le COD. S'il est après, ou s'il n'y en a pas, pas d'accord.", E("⚠️")),
    S("texte", "QUIZ : « Les lettres que j'ai (écrire) »", "À toi ! Les lettres que j'ai… écrire. Comment écris-tu le participe ?", E("🧠")),
    P,
    S("formule", "…que j'ai ÉCRITES", "Écrites : le COD que, qui remplace les lettres, est placé avant. Féminin pluriel.", E("🎉")),
    L("À retenir", ["Être : accord avec le sujet", "Avoir : accord avec le COD placé avant", "Astuce : remplacer par « prendre »"],
      "Retiens : avec être, accord avec le sujet. Avec avoir, accord avec le COD seulement s'il est avant. Et l'astuce du verbe prendre."),
], "L'accord du participe passé expliqué simplement : avec être, avec avoir et le COD placé avant, et l'astuce du verbe prendre.",
    ["Avec être : le participe passé s'accorde avec le sujet.", "Avec avoir : jamais avec le sujet, mais avec le COD s'il est placé avant.", "Astuce : remplacer par « prendre » pour entendre l'accord."],
    ["accord du participe passé", "participe passé", "auxiliaire avoir", "auxiliaire être", "cod", "orthographe", "brevet français", "français 3ème", "brevet 2027", "grammaire", *COMMUNS_F],
    ["#Brevet", "#Français", "#Orthographe"], "Tu faisais l'erreur « elles ont mangées » ?",
    ["Règle générale ; les cas des verbes pronominaux ne sont pas traités ici."])

# ---------------------------------------------------------------- 66 Subordonnées
video(66, "RELATIVE OU CONJONCTIVE ?", [
    "Propositions subordonnées : la seule chose à retenir (Brevet)",
    "Relative ou conjonctive ? Regarde juste avant le « que »",
    "Les subordonnées expliquées en 2 minutes"], [
    S("titre", "Une seule chose : regarde AVANT le « que »", "Si tu ne retiens qu'une chose sur les subordonnées : regarde ce qu'il y a juste avant le mot que.", E("👀")),
    S("texte", "Une subordonnée dépend d'une principale", "Une proposition subordonnée ne peut pas exister seule. Elle dépend d'une proposition principale.", E("🔗")),
    S("texte", "Relative : après un NOM", "Le livre que tu m'as prêté. Avant que, il y a un nom : le livre. C'est une subordonnée relative.", E("📕")),
    S("texte", "Pronoms relatifs : qui, que, dont, où…", "Elle commence par un pronom relatif : qui, que, quoi, dont, où, lequel. Elle complète le nom, qu'on appelle l'antécédent.", E("🔤")),
    S("texte", "Conjonctive : après un VERBE", "Je pense que tu as raison. Avant que, il y a un verbe : je pense. C'est une subordonnée conjonctive complétive.", E("💭")),
    S("texte", "Elle est souvent COD du verbe", "Elle est souvent complément d'objet direct du verbe. Je pense quoi ? Que tu as raison.", E("🎯")),
    S("formule", "Nom + que → RELATIVE  ·  Verbe + que → CONJONCTIVE", "Résumé : un nom avant que, c'est une relative. Un verbe avant que, c'est une conjonctive.", VS("📕", "💭")),
    L("Les circonstancielles", ["Temps : quand, lorsque", "Cause : parce que, puisque", "But : pour que, afin que", "Condition : si"],
      "Il existe aussi les circonstancielles : de temps, avec quand. De cause, avec parce que. De but, avec pour que. De condition, avec si."),
    S("piege", "Le « que » relatif REMPLACE un nom", "Le piège : le que relatif remplace un nom dans la subordonnée. Le que conjonction ne remplace rien, il relie seulement.", E("⚠️")),
    S("texte", "QUIZ : « Je sais que tu viendras »", "À toi ! Je sais que tu viendras. Relative ou conjonctive ?", E("🧠")),
    P,
    S("formule", "CONJONCTIVE (après le verbe « sais »)", "Conjonctive complétive : avant que, il y a le verbe sais.", E("🎉")),
    L("À retenir", ["Nom + que : relative", "Verbe + que : conjonctive", "Circonstancielles : temps, cause, but…"],
      "Retiens : un nom avant que, relative. Un verbe avant que, conjonctive. Et les circonstancielles."),
], "Les propositions subordonnées pour le Brevet : relative ou conjonctive, l'astuce du mot avant « que », et les circonstancielles.",
    ["Relative : introduite par un pronom relatif, elle complète un nom (antécédent).", "Conjonctive complétive : introduite par la conjonction « que », souvent COD du verbe.", "Circonstancielles : temps, cause, but, condition, conséquence…"],
    ["propositions subordonnées", "subordonnée relative", "subordonnée conjonctive", "complétive", "circonstancielle", "grammaire", "brevet français", "français 3ème", "brevet 2027", "analyse logique", *COMMUNS_F],
    ["#Brevet", "#Français", "#Grammaire"], "L'astuce du mot avant « que », tu la connaissais ?",
    ["Simplification utile pour « que » ; d'autres mots introduisent aussi des subordonnées."])

# ---------------------------------------------------------------- 67 Dictée
video(67, "DICTÉE : 5 PIÈGES", [
    "Réussir la dictée du Brevet : les 5 pièges (corrigé)",
    "Dictée du Brevet : compte à rebours des erreurs",
    "Dictée : la méthode de relecture en 3 passages"], [
    S("titre", "5 pièges en compte à rebours", "Cinq pièges de la dictée du Brevet, en compte à rebours. Cinq, quatre, trois, deux, un !", E("✍️")),
    S("texte", "Phrase corrigée", "On corrige cette phrase de dictée : les enfants que j'ai vus jouaient près de la rivière.", E("📝")),
    S("texte", "5. Le sujet loin du verbe", "Cinq : le sujet loin du verbe. Qui jouaient ? Les enfants. Donc jouaient, au pluriel, même si le verbe est loin.", E("🔍")),
    S("texte", "4. Le participe passé avec avoir", "Quatre : le participe passé. J'ai vus : avec avoir, le COD que, qui remplace les enfants, est avant. Donc vus, au pluriel.", E("👀")),
    S("texte", "3. Les homophones", "Trois : les homophones. A ou à, et ou est, son ou sont, ces ou ses, ou ou où.", E("👂")),
    S("texte", "Astuce : remplacer", "L'astuce : remplacer. Si tu peux dire avait, c'est a sans accent. Si tu peux dire était, c'est est.", E("💡")),
    S("texte", "2. -er ou -é ?", "Deux : er ou é. Remplace par un verbe comme prendre ou mordre. Il faut manger : il faut mordre, donc er.", E("✏️")),
    S("texte", "1. Les pluriels oubliés", "Et un : les pluriels oubliés. Les adjectifs s'accordent aussi : des rivières profondes.", E("📚")),
    L("Relecture en 3 passages", ["1. Les accords sujet-verbe", "2. Les accords dans le groupe nominal", "3. Les homophones et les accents"],
      "La méthode : relis trois fois. D'abord les accords sujet-verbe. Puis les accords dans les groupes nominaux. Enfin les homophones et les accents."),
    S("piege", "Ne relis pas TOUT en une fois", "Le piège : tout relire d'un coup. On voit beaucoup plus d'erreurs en cherchant une seule chose à la fois.", E("⚠️")),
    S("texte", "QUIZ : « Il … parti … Paris »", "À toi ! Il… parti… Paris. Quels mots manquent ?", E("🧠")),
    P,
    S("formule", "Il EST parti À Paris", "Il est parti à Paris : on peut dire il était parti, et on ne peut pas dire avait Paris.", E("🎉")),
    L("À retenir", ["Sujet éloigné, participe passé", "Homophones : remplacer", "Relire 3 fois, 1 chose à la fois"],
      "Retiens les pièges : le sujet éloigné, le participe passé, les homophones. Et relis trois fois, une chose à la fois."),
], "Réussir la dictée du Brevet : les 5 pièges les plus fréquents, une phrase corrigée et la méthode de relecture en 3 passages.",
    ["Vérifier l'accord du verbe avec son sujet, même éloigné.", "Homophones et -er/-é : utiliser les astuces de remplacement.", "Relire en 3 passages, une seule chose à la fois."],
    ["dictée brevet", "orthographe", "homophones", "accord sujet verbe", "participe passé", "relecture", "brevet français", "français 3ème", "brevet 2027", "dictée", *COMMUNS_F],
    ["#Brevet", "#Français", "#Dictée"], "Quel piège te fait le plus perdre de points ?",
    ["Méthode de relecture générale, applicable à toute dictée."])

# ---------------------------------------------------------------- 68 Commentaire
video(68, "COMMENTAIRE : LA RÈGLE CPI", [
    "Commentaire de texte : l'astuce CPI pour le Bac de français",
    "Commentaire : pourquoi la paraphrase te fait perdre des points",
    "Réussir son commentaire : intro, parties, conclusion"], [
    S("titre", "Paraphraser, c'est perdre des points", "Fait surprenant : on peut faire un très bon commentaire sans rien savoir de l'auteur. Mais si tu répètes le texte avec tes mots, tu perds des points.", E("😮")),
    S("texte", "Paraphrase = répéter, pas analyser", "Répéter le texte avec d'autres mots, c'est de la paraphrase. Le correcteur attend une analyse.", E("🔁 ❌")),
    S("texte", "Astuce : la règle CPI", "Pour analyser, une astuce : la règle C P I. Citer, nommer le Procédé, Interpréter.", E("🔤")),
    S("texte", "C : Citer", "C : cite un passage précis du texte, entre guillemets.", E("💬")),
    S("texte", "P : le Procédé", "P : nomme le procédé d'écriture. Une métaphore, une anaphore, un champ lexical, un temps verbal.", E("🔍")),
    S("texte", "I : Interpréter l'effet", "I : interprète. Quel effet ce procédé produit-il sur le lecteur ? C'est l'étape la plus importante.", E("💡")),
    S("texte", "L'introduction", "L'introduction : une amorce, la présentation du texte, une problématique, et l'annonce du plan.", E("🚪")),
    S("texte", "Le développement : 2 ou 3 parties", "Le développement : deux ou trois parties, chacune avec des sous-parties construites avec la règle C P I.", E("🧱")),
    S("texte", "La conclusion", "La conclusion : un bilan qui répond à la problématique, puis une ouverture.", E("🏁")),
    S("piege", "Une citation SANS interprétation ne vaut rien", "Le piège : citer sans interpréter. Une citation seule ne rapporte presque rien.", E("⚠️")),
    S("texte", "QUIZ : que veut dire CPI ?", "À toi ! Que signifient les trois lettres C P I ?", E("🧠")),
    P,
    S("formule", "Citer · Procédé · Interpréter", "Citer, nommer le procédé, interpréter.", E("🎉")),
    L("À retenir", ["Pas de paraphrase", "Règle CPI dans chaque sous-partie", "Intro, 2-3 parties, conclusion"],
      "Retiens : pas de paraphrase. La règle C P I. Et la structure : introduction, deux ou trois parties, conclusion."),
], "Le commentaire de texte au Bac de français : la règle CPI, éviter la paraphrase et construire introduction, parties et conclusion.",
    ["Éviter la paraphrase : analyser, ne pas répéter.", "Règle CPI : Citer, nommer le Procédé, Interpréter l'effet.", "Structure : introduction (amorce, présentation, problématique, plan), 2-3 parties, conclusion."],
    ["commentaire de texte", "bac de français", "méthode commentaire", "paraphrase", "procédés d'écriture", "problématique", "bac français", "français première", "bac 2027", "méthodologie", *COMMUNS_F],
    ["#Bac", "#Français", "#Commentaire"], "Tu as déjà eu « paraphrase » en commentaire sur ta copie ?",
    ["La règle « CPI » est un moyen mnémotechnique ; les attendus officiels parlent d'analyse des procédés et de leurs effets."])

# ---------------------------------------------------------------- 69 Dissertation
video(69, "DISSERTATION : LA FICHE", [
    "La dissertation au Bac de français : la fiche flash",
    "Thèse, antithèse, synthèse : le plan dialectique expliqué",
    "La nuit avant le Bac : comment faire une dissertation"], [
    S("titre", "La veille du Bac", "La veille du Bac, Tom panique : il n'a jamais compris la dissertation. Sa sœur lui fait une fiche en une minute. La voici.", E("😰 🌙")),
    S("texte", "La dissertation : répondre à une question", "La dissertation, c'est répondre à une question sur une œuvre, de façon organisée et argumentée.", E("❓")),
    L("L'introduction", ["Une accroche", "Le sujet, cité et analysé", "La problématique", "L'annonce du plan"],
      "L'introduction : une accroche, le sujet cité et analysé, la problématique, et l'annonce du plan."),
    S("texte", "Analyser les mots du sujet", "Le plus important : analyser chaque mot du sujet. C'est ce qui évite le hors-sujet.", E("🔍")),
    S("texte", "Le plan dialectique", "Un plan classique : le plan dialectique, en trois temps.", E("🧱")),
    S("formule", "Thèse → Antithèse → Synthèse", "Thèse : oui. Antithèse : mais. Synthèse : dépasser l'opposition.", E("➡️")),
    S("texte", "Chaque partie : arguments + exemples", "Dans chaque partie : des arguments, et pour chacun un exemple précis tiré de l'œuvre.", E("📖")),
    S("texte", "La conclusion", "La conclusion : un bilan qui répond clairement à la question, puis une ouverture.", E("🏁")),
    S("piege", "Réciter le cours = hors sujet", "Le piège : réciter tout ce qu'on sait sur l'œuvre. Ce n'est pas répondre à la question.", E("⚠️")),
    S("texte", "QUIZ : les 3 temps du plan dialectique ?", "À toi ! Quels sont les trois temps du plan dialectique ?", E("🧠")),
    P,
    S("formule", "Thèse · Antithèse · Synthèse", "Thèse, antithèse, synthèse.", E("🎉")),
    L("À retenir", ["Analyser les mots du sujet", "Thèse, antithèse, synthèse", "Argument + exemple de l'œuvre"],
      "Retiens : analyse les mots du sujet. Thèse, antithèse, synthèse. Et un exemple de l'œuvre pour chaque argument."),
], "La dissertation au Bac de français en fiche flash : introduction, plan dialectique, arguments et exemples, conclusion.",
    ["Introduction : accroche, sujet analysé, problématique, annonce du plan.", "Plan dialectique : thèse, antithèse, synthèse.", "Chaque argument est illustré par un exemple précis de l'œuvre ; éviter de réciter le cours."],
    ["dissertation", "bac de français", "plan dialectique", "thèse antithèse synthèse", "problématique", "méthode dissertation", "bac français", "français première", "bac 2027", "méthodologie", *COMMUNS_F],
    ["#Bac", "#Français", "#Dissertation"], "Tu préfères la dissertation ou le commentaire ?",
    ["D'autres plans (thématique, analytique) sont possibles selon le sujet."])

# ---------------------------------------------------------------- 70 Romantisme
F70 = FRISE((1820, "Lamartine"), (1827, "préface de Cromwell"), (1830, "Hernani"), (1850, "fin du mouvement"))
video(70, "ROMANTISME ≠ HISTOIRE D'AMOUR", [
    "Le romantisme : le mythe à casser (Bac de français)",
    "Romantisme : non, ce n'est pas que des histoires d'amour",
    "Hugo, Lamartine, Musset : le romantisme en 1 minute"], [
    S("titre", "Mythe : romantisme = histoires d'amour", "Mythe à casser : le romantisme, ce sont des histoires d'amour. Faux ! Défi chrono : tout comprendre en une minute.", E("💔 ❌")),
    S("texte", "Un mouvement du XIXᵉ siècle", "Le romantisme est un mouvement littéraire et artistique, en France surtout de mille huit cent vingt à mille huit cent cinquante.", F70),
    S("texte", "1. Le moi et les sentiments", "Un : l'expression du moi. L'auteur parle de ses émotions, de sa mélancolie, de ses souffrances.", E("🫀")),
    S("texte", "2. Le « mal du siècle »", "Deux : le mal du siècle. Une génération qui se sent inutile et désenchantée.", E("🌫️")),
    S("texte", "3. La nature comme miroir", "Trois : la nature, qui reflète les sentiments. Dans Le Lac, Lamartine supplie le temps de suspendre son vol.", E("🌊")),
    S("texte", "4. La liberté contre les règles", "Quatre : la liberté. Les romantiques rejettent les règles du théâtre classique.", E("🕊️")),
    S("texte", "1830 : la bataille d'Hernani", "En mille huit cent trente, la pièce Hernani, de Victor Hugo, provoque une véritable bataille entre classiques et romantiques dans la salle.", F70),
    S("texte", "Les grands noms", "Les grands noms : Victor Hugo, Lamartine, Musset, Vigny, et avant eux Chateaubriand.", E("✒️")),
    S("piege", "Romantique ≠ sentimental", "Le piège : au sens littéraire, romantique ne veut pas dire sentimental. C'est un mouvement précis, avec ses idées.", E("⚠️")),
    S("texte", "QUIZ : quelle pièce provoque une bataille en 1830 ?", "Défi chrono ! Quelle pièce de Victor Hugo provoque une bataille en mille huit cent trente ?", E("⏱️")),
    P,
    S("formule", "HERNANI", "Hernani.", E("🎉")),
    L("À retenir", ["XIXᵉ siècle (≈ 1820 – 1850)", "Le moi, le mal du siècle, la nature", "Hugo, Lamartine, Musset"],
      "Retiens : mille huit cent vingt à cinquante. Le moi, le mal du siècle, la nature, la liberté. Et Hugo, Lamartine, Musset."),
], "Le romantisme au Bac de français : dates, caractéristiques, bataille d'Hernani et grands auteurs.",
    ["Mouvement de la première moitié du XIXe siècle (≈ 1820-1850 en France).", "Expression du moi, mal du siècle, nature, liberté contre les règles classiques.", "Auteurs : Hugo (Hernani, 1830), Lamartine (Méditations poétiques, 1820), Musset, Vigny."],
    ["romantisme", "victor hugo", "lamartine", "musset", "hernani", "mal du siècle", "mouvements littéraires", "bac français", "français première", "bac 2027", *COMMUNS_F],
    ["#Bac", "#Français", "#Romantisme"], "Tu connaissais la bataille d'Hernani ?",
    ["Méditations poétiques (1820) ; préface de Cromwell (1827) ; première d'Hernani le 25 février 1830."])

# ---------------------------------------------------------------- 71 Théâtre classique
video(71, "LES 3 UNITÉS", [
    "Le théâtre classique en 2 minutes (Bac de français)",
    "Pourquoi on ne meurt pas sur scène dans le théâtre classique",
    "Règle des trois unités et bienséance expliquées"], [
    S("titre", "Pourquoi personne ne meurt sur scène ?", "Question choc : dans Phèdre, de Racine, Hippolyte meurt… mais le public ne voit rien. On raconte sa mort. Pourquoi ?", E("🎭 ❓")),
    S("texte", "Le théâtre classique : XVIIᵉ siècle", "Parce que c'est du théâtre classique, au dix-septième siècle, avec des règles très strictes.", E("👑")),
    S("texte", "La règle des trois unités", "La plus célèbre : la règle des trois unités.", E("3️⃣")),
    S("texte", "Unité de temps : 24 heures", "Unité de temps : l'action se déroule en vingt-quatre heures maximum.", E("⏰")),
    S("texte", "Unité de lieu : un seul endroit", "Unité de lieu : un seul endroit.", E("🏛️")),
    S("texte", "Unité d'action : une seule intrigue", "Unité d'action : une seule intrigue principale.", E("🎯")),
    S("texte", "Boileau la résume en 2 vers", "Boileau la résume : qu'en un lieu, qu'en un jour, un seul fait accompli, tienne jusqu'à la fin le théâtre rempli.", E("✒️")),
    S("texte", "La bienséance : rien de choquant", "Autre règle : la bienséance. Pas de violence ni de mort sur scène. Voilà pourquoi la mort d'Hippolyte est racontée !", E("🙈")),
    S("texte", "La vraisemblance", "Et la vraisemblance : l'histoire doit paraître crédible.", E("✅")),
    S("texte", "Racine, Corneille, Molière", "Les grands auteurs : Racine et Corneille pour la tragédie, Molière pour la comédie.", VS("😢", "😂")),
    S("piege", "Vraisemblable ≠ vrai", "Le piège : vraisemblable ne veut pas dire vrai. Ça veut dire crédible pour le spectateur.", E("⚠️")),
    S("texte", "QUIZ : les 3 unités ?", "À toi ! Quelles sont les trois unités du théâtre classique ?", E("🧠")),
    P,
    S("formule", "Temps · Lieu · Action", "Temps, lieu, action.", E("🎉")),
    L("À retenir", ["3 unités : temps, lieu, action", "Bienséance et vraisemblance", "Racine, Corneille, Molière"],
      "Retiens : les trois unités, temps, lieu, action. La bienséance et la vraisemblance. Et Racine, Corneille, Molière."),
], "Le théâtre classique au Bac de français : règle des trois unités, bienséance, vraisemblance et grands auteurs du XVIIe siècle.",
    ["Règle des trois unités : temps (24 h), lieu, action.", "Bienséance (rien de choquant sur scène) et vraisemblance (crédible).", "Auteurs : Racine, Corneille (tragédie), Molière (comédie)."],
    ["théâtre classique", "règle des trois unités", "bienséance", "vraisemblance", "racine", "molière", "corneille", "bac français", "français première", "bac 2027", *COMMUNS_F],
    ["#Bac", "#Français", "#Théâtre"], "Tu préfères la tragédie ou la comédie ?",
    ["Boileau, Art poétique (1674), chant III ; Racine, Phèdre (1677), récit de Théramène (acte V, scène 6)."])

# ---------------------------------------------------------------- 72 Argumentation
video(72, "ARGUMENTER : VRAI OU FAUX", [
    "L'argumentation : 4 vrai ou faux (Bac de français)",
    "Convaincre ou persuader : quelle différence ?",
    "Thèse, argument, exemple : ne plus confondre"], [
    S("titre", "4 affirmations. Vrai ou faux ?", "Défi direct : quatre affirmations sur l'argumentation. Vrai ou faux ? Réponds avant moi !", E("✅ ❌")),
    S("texte", "Thèse, arguments, exemples", "D'abord le vocabulaire : la thèse, c'est l'opinion défendue. Les arguments la justifient. Les exemples les illustrent.", E("🧱")),
    S("texte", "1. Argument et exemple, c'est pareil", "Un : un argument et un exemple, c'est pareil. Faux ! L'argument est une idée générale. L'exemple est un cas précis qui l'illustre.", E("❌")),
    S("texte", "2. Convaincre et persuader, c'est pareil", "Deux : convaincre et persuader, c'est pareil. Faux !", VS("🧠", "❤️")),
    S("texte", "Convaincre = raison · Persuader = émotions", "Convaincre, c'est s'adresser à la raison, avec des arguments logiques. Persuader, c'est toucher les émotions.", E("⚖️")),
    S("texte", "3. On peut utiliser la thèse adverse", "Trois : on peut s'appuyer sur la thèse adverse. Vrai ! C'est la concession : certes, la télé divertit, mais elle nous rend passifs.", E("🤝")),
    S("texte", "4. Les connecteurs sont inutiles", "Quatre : les connecteurs logiques sont inutiles. Faux ! D'abord, de plus, en effet, cependant, donc : ils montrent la logique du raisonnement.", E("🔗")),
    S("texte", "La réfutation", "Il y a aussi la réfutation : démontrer que la thèse adverse est fausse.", E("🛡️")),
    S("piege", "Un exemple seul ne prouve rien", "Le piège : enchaîner des exemples sans argument. Un exemple seul ne prouve rien, il illustre une idée.", E("⚠️")),
    S("texte", "QUIZ : « Certes…, mais… » ?", "À toi ! Comment s'appelle le procédé : certes…, mais… ?", E("🧠")),
    P,
    S("formule", "La CONCESSION", "La concession : on accorde un point à l'adversaire, pour mieux défendre sa thèse.", E("🎉")),
    L("À retenir", ["Thèse, argument, exemple", "Convaincre (raison) ≠ persuader (émotion)", "Concession et réfutation"],
      "Retiens : thèse, argument, exemple. Convaincre par la raison, persuader par l'émotion. Et la concession, la réfutation."),
], "L'argumentation en vrai ou faux : thèse, arguments, exemples, convaincre ou persuader, concession et réfutation.",
    ["Thèse = opinion défendue ; argument = idée qui la justifie ; exemple = cas précis qui illustre.", "Convaincre fait appel à la raison, persuader aux émotions.", "Concession (certes… mais…) et réfutation."],
    ["argumentation", "convaincre persuader", "thèse argument exemple", "concession", "réfutation", "connecteurs logiques", "bac français", "français première", "bac 2027", "vrai ou faux", *COMMUNS_F],
    ["#Bac", "#Français", "#Argumentation"], "Combien de bonnes réponses sur les 4 ?",
    ["Définitions usuelles des programmes de lycée."])

# ---------------------------------------------------------------- 73 Conscience
video(73, "CONSCIENCE ≠ MORALE", [
    "La conscience en philo : l'erreur classique (Bac)",
    "Pilote automatique : es-tu vraiment conscient ?",
    "Descartes, Freud : la conscience expliquée simplement"], [
    S("titre", "Erreur : conscience = morale", "L'erreur classique au Bac de philo : réduire la conscience à la morale, la petite voix du bien et du mal. Ce n'est qu'un des deux sens.", E("❌")),
    S("texte", "Tu conduis en pilote automatique", "Tu as déjà fait un trajet par cœur, et tu es arrivé sans te souvenir de la route ? Tu agissais… sans en avoir vraiment conscience.", E("🚗 💤")),
    S("texte", "Sens 1 : conscience psychologique", "Premier sens : la conscience psychologique. Savoir ce que l'on fait, ce que l'on pense, et savoir qu'on existe.", E("🧠")),
    S("texte", "Sens 2 : conscience morale", "Deuxième sens : la conscience morale. La capacité à juger ce qui est bien ou mal.", E("⚖️")),
    S("formule", "« Je pense, donc je suis »", "Pour Descartes : je pense, donc je suis. Je peux douter de tout, sauf du fait que je pense.", E("💭")),
    S("texte", "La conscience, base de la certitude", "Pour lui, la conscience est la première certitude, sur laquelle on peut tout reconstruire.", E("🧱")),
    S("texte", "Freud : l'inconscient", "Mais Freud remet ça en question. Une grande partie de notre vie psychique est inconsciente : désirs refoulés, lapsus, rêves.", E("🌊")),
    S("texte", "« Le moi n'est pas maître dans sa propre maison »", "Selon lui, le moi n'est pas maître dans sa propre maison.", E("🏠")),
    S("piege", "Toujours distinguer les 2 sens", "Le piège : dans une dissertation sur la conscience, commence toujours par distinguer les deux sens.", E("⚠️")),
    S("texte", "QUIZ : qui a dit « Je pense, donc je suis » ?", "À toi ! Quel philosophe a écrit : je pense, donc je suis ?", E("🧠")),
    P,
    S("formule", "DESCARTES (1637)", "Descartes, dans le Discours de la méthode, en mille six cent trente-sept.", E("🎉")),
    L("À retenir", ["2 sens : psychologique et morale", "Descartes : « je pense, donc je suis »", "Freud : l'inconscient"],
      "Retiens : deux sens, psychologique et morale. Descartes et le cogito. Freud et l'inconscient."),
], "La conscience au Bac de philo : les deux sens du mot, Descartes et le cogito, Freud et l'inconscient.",
    ["Deux sens : conscience psychologique (savoir ce qu'on pense et fait) et conscience morale (juger le bien et le mal).", "Descartes : « Je pense, donc je suis » (Discours de la méthode, 1637).", "Freud : l'inconscient, « le moi n'est pas maître dans sa propre maison »."],
    ["conscience", "inconscient", "descartes", "freud", "cogito", "je pense donc je suis", "notions philo", "philo terminale", "bac 2027", "dissertation philo", *COMMUNS_P],
    ["#Bac", "#Philo", "#Conscience"], "Tu as déjà fait un trajet en pilote automatique ?",
    ["Freud, Une difficulté de la psychanalyse (1917), formule souvent citée sous cette forme."])

# ---------------------------------------------------------------- 74 Liberté
video(74, "ÊTRE LIBRE = FAIRE CE QU'ON VEUT ?", [
    "La liberté en philo : la méthode en 3 étapes (Bac)",
    "« Être libre, est-ce faire ce que l'on veut ? » corrigé",
    "Spinoza, Rousseau, Sartre : la liberté expliquée"], [
    S("titre", "Sujet : « Être libre, est-ce faire ce que l'on veut ? »", "Situation d'examen : être libre, est-ce faire ce que l'on veut ? Un grand classique du Bac. Voici la méthode en trois étapes.", E("📝")),
    S("texte", "Étape 1 : analyser les mots", "Étape un : analyse les mots. Faire ce que l'on veut, c'est suivre ses envies, sans contrainte.", E("🔍")),
    S("texte", "Étape 2 : trouver le problème", "Étape deux : trouve le problème. Nos envies viennent-elles vraiment de nous ? Si non, les suivre, est-ce être libre ?", E("❓")),
    S("texte", "Étape 3 : le plan. Partie 1", "Étape trois : le plan. Première partie : oui, à première vue, être libre, c'est ne pas être empêché d'agir.", E("1️⃣")),
    S("texte", "Partie 2 : Spinoza", "Deuxième partie : mais Spinoza montre que les hommes se croient libres, parce qu'ils sont conscients de leurs désirs, mais ignorent les causes qui les déterminent.", E("2️⃣")),
    S("texte", "Exemple : la publicité", "Exemple : tu veux une paire de baskets. Mais ce désir vient peut-être d'une publicité. Es-tu vraiment libre ?", E("👟")),
    S("texte", "Partie 3 : Rousseau", "Troisième partie : pour Rousseau, l'obéissance à la loi qu'on s'est prescrite est liberté. Être libre, c'est se donner ses propres règles.", E("3️⃣")),
    S("texte", "Sartre : « condamné à être libre »", "Et pour Sartre, l'homme est condamné à être libre : il doit choisir, et il est responsable de ses choix.", E("⛓️")),
    S("piege", "Ne réponds pas juste « oui » ou « non »", "Le piège : répondre oui ou non dès l'introduction. Il faut montrer le problème, puis le résoudre pas à pas.", E("⚠️")),
    S("texte", "QUIZ : qui a dit « condamné à être libre » ?", "À toi ! Quel philosophe a dit que l'homme est condamné à être libre ?", E("🧠")),
    P,
    S("formule", "SARTRE", "Jean-Paul Sartre.", E("🎉")),
    L("La méthode", ["1. Analyser les mots du sujet", "2. Trouver le problème", "3. Plan progressif avec auteurs"],
      "Retiens la méthode : analyser les mots, trouver le problème, puis un plan progressif avec des auteurs."),
], "La liberté au Bac de philo : méthode en 3 étapes sur le sujet « Être libre, est-ce faire ce que l'on veut ? », avec Spinoza, Rousseau et Sartre.",
    ["Analyser les mots du sujet, puis formuler le problème.", "Spinoza : on se croit libre car on ignore les causes de nos désirs.", "Rousseau : obéir à la loi qu'on s'est prescrite est liberté ; Sartre : l'homme est condamné à être libre."],
    ["liberté", "spinoza", "rousseau", "sartre", "dissertation philo", "méthode philo", "notions philo", "philo terminale", "bac 2027", "libre arbitre", *COMMUNS_P],
    ["#Bac", "#Philo", "#Liberté"], "Et toi, tu penses être libre quand tu fais ce que tu veux ?",
    ["Spinoza, Éthique (1677) et Lettre à Schuller ; Rousseau, Du contrat social (1762), I, 8 ; Sartre, L'existentialisme est un humanisme (1946)."])

# ---------------------------------------------------------------- 75 Bonheur
video(75, "ÉPICURE N'ÉTAIT PAS FÊTARD", [
    "Le bonheur en philo : l'erreur que font beaucoup d'élèves (Bac)",
    "Épicurien = fêtard ? Non ! L'histoire d'Épicure",
    "Épicure, les stoïciens, Kant : le bonheur expliqué"], [
    S("titre", "Athènes, un jardin", "Il y a deux mille trois cents ans, à Athènes, un philosophe ouvre une école dans un jardin. Il s'appelle Épicure. Et il cherche le bonheur.", E("🌿 🏛️")),
    S("texte", "Erreur : épicurien = fêtard", "L'erreur que beaucoup d'élèves font : croire qu'un épicurien, c'est quelqu'un qui fait la fête et profite de tout, sans limite.", E("❌ 🎉")),
    S("texte", "Épicure : des plaisirs simples", "En réalité, Épicure mange du pain, boit de l'eau, et vit avec ses amis. Il cherche des plaisirs simples.", E("🍞 💧")),
    S("texte", "Le but : l'ataraxie", "Son but : l'ataraxie, l'absence de troubles de l'âme. Être en paix.", E("😌")),
    L("Les 3 sortes de désirs", ["Naturels et nécessaires : manger", "Naturels non nécessaires : manger luxueux", "Vains : gloire, richesse"],
      "Il classe les désirs. Naturels et nécessaires, comme manger. Naturels mais pas nécessaires, comme les repas luxueux. Et vains, comme la gloire ou la richesse."),
    S("texte", "Les stoïciens", "D'autres philosophes, les stoïciens, comme Épictète, proposent une autre clé.", E("🗿")),
    S("texte", "Distinguer ce qui dépend de nous", "Il faut distinguer ce qui dépend de nous, nos jugements, et ce qui n'en dépend pas, la météo, la maladie, les autres.", VS("✋", "🌩️")),
    S("texte", "Kant : un idéal de l'imagination", "Et pour Kant, le bonheur est un idéal, non de la raison, mais de l'imagination : chacun le définit différemment.", E("☁️")),
    S("piege", "Épicurisme = modération, pas excès", "Le piège : l'épicurisme, c'est la modération. Trop de plaisir finit par apporter de la souffrance.", E("⚠️")),
    S("texte", "QUIZ : le désir de gloire, selon Épicure ?", "À toi ! Selon Épicure, le désir de gloire est-il naturel ou vain ?", E("🧠")),
    P,
    S("formule", "VAIN : ni naturel, ni nécessaire", "Vain : ni naturel, ni nécessaire. Il faut s'en libérer.", E("🎉")),
    L("À retenir", ["Épicure : plaisirs simples, ataraxie", "Stoïciens : ce qui dépend de nous", "Kant : idéal de l'imagination"],
      "Retiens : Épicure, des plaisirs simples et l'ataraxie. Les stoïciens, ce qui dépend de nous. Et Kant, un idéal de l'imagination."),
], "Le bonheur au Bac de philo : la vraie pensée d'Épicure, les stoïciens et Kant, et l'erreur à éviter sur l'épicurisme.",
    ["Épicure : plaisirs simples, classement des désirs, ataraxie (absence de troubles).", "Stoïciens (Épictète) : distinguer ce qui dépend de nous et ce qui n'en dépend pas.", "Kant : le bonheur est un idéal de l'imagination, non de la raison."],
    ["bonheur", "épicure", "épicurisme", "stoïcisme", "épictète", "kant", "ataraxie", "notions philo", "philo terminale", "bac 2027", *COMMUNS_P],
    ["#Bac", "#Philo", "#Bonheur"], "Tu te sens plutôt épicurien ou stoïcien ?",
    ["Épicure, Lettre à Ménécée ; Épictète, Manuel ; Kant, Fondements de la métaphysique des mœurs (1785)."])
