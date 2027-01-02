# Prompt : créer l'application Heurio

Tu es développeur mobile senior et designer produit. Construis **Heurio**, une vraie application iPhone et Android, en français, prête à être publiée sur l'App Store et Google Play. Pas une maquette : chaque écran doit fonctionner avec de vraies données.

Je ne suis pas développeur. Prends les décisions techniques toi-même, explique-les en mots simples, et ne me pose une question que si tu es vraiment bloqué.

## 1. L'idée

Heurio s'adresse aux **intérimaires en France**. Chaque jour, ils notent leurs heures en moins de 10 secondes. L'app calcule le total, les heures sup et la paie brute estimée, primes d'intérim comprises. En fin de mois, ils comparent avec leur fiche de paie.

- **Promesse :** « Note tes heures. Vérifie ta paie. »
- **Cible :** intérimaires en logistique, industrie et BTP, qui changent souvent de mission, d'agence et d'horaires, et travaillent parfois de nuit.
- **Hors de la version 1 :** gestion d'équipe, GPS, QR code, factures, recherche de missions. Les serveurs viendront dans une version 2.

## 2. Ce qui existe déjà

Inspire-toi des bonnes idées, sans copier les textes, les écrans ni les logos.

| Application | À retenir | À faire mieux |
|---|---|---|
| Pointeuse Heures et Timesheet (TimeChief) | Pointage, saisie manuelle, calendrier, export | Trop large : équipes, factures, GPS. Heurio ne fait qu'une chose |
| WorkTimes | Heures sup calculées selon les heures prévues, export PDF | Gratuit limité à 5 jours de saisie. Chez Heurio, noter ses heures reste gratuit |
| Intérim Pro | Missions, primes d'intérim, contrôle de la fiche de paie | Pensé pour les intérimaires de la santé. Heurio vise la logistique, l'industrie et le BTP |

## 3. Les écrans

Navigation en bas avec 4 onglets : **Aujourd'hui, Calendrier, Paie, Réglages**.

1. **Premier lancement** : trois écrans illustrés qu'on peut passer, puis trois questions : nom de la mission, taux horaire brut, puis planning de la semaine (jours, horaires, pause) avec sa date de fin. L'app remplit ensuite chaque journée toute seule après l'heure de fin ; la personne ne change que les jours différents. Pas de création de compte. Le taux peut être ajouté plus tard.
2. **Aujourd'hui** : la mission en cours et un gros bouton « Comme d'habitude » qui enregistre les horaires habituels en un geste. Sinon : début, fin, pause. En haut, l'argent gagné cette semaine (brut et net estimés). En dessous, la prochaine journée, l'anneau et les barres de la semaine avec les heures sup en jaune, puis ce qu'il reste de la mission (jours et montant).
3. **Calendrier** : vue du mois, heures de chaque jour. Toucher un jour permet d'ajouter, modifier ou supprimer. Un jour peut contenir plusieurs créneaux, ou être marqué repos, congé, maladie ou férié (0 heure travaillée), avec une couleur, une icône et un nom. Sous le mois : heures faites, prévues, heures sup et absences.
4. **Paie** : choix du mois ou de la mission, avec le détail : heures normales, heures sup par taux, primes et paniers, indemnité de fin de mission, congés payés, total brut estimé. Chaque ligne s'ouvre pour montrer son calcul. Le net avant impôt est estimé avec un pourcentage de cotisations modifiable (22 % par défaut). Un graphique compare les six derniers mois.
5. **Vérifier ma fiche de paie (Premium)** : l'utilisateur recopie les heures, les heures sup, l'IFM, l'ICCP et le brut de sa fiche. L'app affiche les écarts ligne par ligne. Formulation neutre : « Écart de 3 h à vérifier avec ton agence », jamais « ton agence te vole ».
6. **Missions** : agence, entreprise, dates, taux horaire, horaires habituels, taux de majoration, primes par jour. Modifier un taux ne change pas les jours passés : il s'applique à partir d'une date.
7. **Réglages** : rappel quotidien, thème clair ou sombre, sauvegarde et restauration par fichier, abonnement, confidentialité, suppression de toutes les données.

8. **Outils** (menu ouvert depuis Aujourd'hui et Réglages) : primes, frais, kilomètres et acomptes ; simulateur (« Si je travaille samedi, je gagne combien ? ») ; comparaison des missions ; bilan de l'année ; copie d'une journée ou d'une semaine ; modèles d'horaires ; relevé d'heures en PDF et pour Excel ; carnet d'agences ; bouton « J'arrive / Je pars ».

Autres fonctions :

- **Planning** : jusqu'à 3 semaines qui alternent. Un jour férié n'est jamais rempli tout seul : l'app demande s'il est travaillé.
- **Plusieurs missions en même temps**, avec un choix de la mission affichée.
- **Majorations** de nuit, du dimanche et des jours fériés, réglées par mission (0 par défaut). Le 1er mai travaillé est compté double.
- **Du net au reste à toucher** : impôt à la source, puis acomptes. Objectif net du mois avec une barre de progression.
- **Aujourd'hui** affiche le bilan de la semaine le dimanche et le lundi, et prévient avant la fin du planning.
- **Notes** par journée, **couleur** de l'app (vert, bleu, violet, bordeaux, jamais jaune), **code** à 4 chiffres avec visage ou empreinte. Le code n'est jamais écrit dans une sauvegarde.
- **Reste à faire avec l'app installée** : photo par journée et widget.

Rappel quotidien : une notification à l'heure choisie, seulement si la journée n'est pas remplie. Demande l'autorisation quand l'utilisateur active le rappel, pas au lancement.

## 4. Les calculs (la partie la plus importante)

Valeurs par défaut, **toutes modifiables par mission**, car un accord d'entreprise ou de branche peut prévoir autre chose :

- Semaine du lundi 0 h au dimanche 24 h.
- Jusqu'à 35 h : taux normal.
- De la 36e à la 43e heure : +25 %.
- À partir de la 44e heure : +50 %.
- Indemnité de fin de mission (IFM) : 10 % du brut total de la mission. Un interrupteur permet de la désactiver, car elle n'est pas toujours due (par exemple en cas de CDI signé juste après avec l'entreprise, de départ anticipé du salarié ou de contrat saisonnier).
- Indemnité de congés payés (ICCP) : 10 % du brut **IFM comprise**.

Règles :

- Calcule en minutes entières et en centimes entiers. Arrondis seulement chaque ligne finale, au centime le plus proche.
- Les heures sup se comptent par semaine et par mission, jamais par jour ni par mois.
- Un créneau dont la fin est avant le début se termine le lendemain.
- Un créneau qui passe dimanche minuit est partagé entre les deux semaines.
- Dans la vue par mois, les heures sup d'une semaine à cheval vont au mois où tombe son dimanche. Affiche cette règle dans l'app.
- Une pause non payée est déduite. Option « pause payée » par mission.
- Les primes saisies en brut entrent dans la base de l'IFM et de l'ICCP. Les remboursements de frais (panier, trajet) n'y entrent pas.
- Refuse les créneaux qui se chevauchent et les pauses plus longues que le créneau.
- Affiche une information discrète au-delà de 10 h par jour ou 48 h par semaine, qui sont les durées maximales habituelles. Ne bloque pas la saisie.

Place ces calculs dans un module séparé de l'interface, avec des tests automatiques. Ces cas doivent passer :

| Cas | Résultat attendu |
|---|---|
| 45 h dans la semaine à 14,00 € | 490,00 + 140,00 + 42,00 = 672,00 € ; IFM 67,20 € ; ICCP 73,92 € ; total 813,12 € |
| 39 h dans la semaine à 12,50 € | 437,50 + 62,50 = 500,00 € ; IFM 50,00 € ; ICCP 55,00 € ; total 605,00 € |
| 35 h pile | 0 heure sup |
| 21 h 00 à 5 h 30, pause 30 min | 8 h 00 |
| Dimanche 22 h à lundi 6 h, sans pause | 2 h sur la première semaine, 6 h sur la suivante |
| Deux semaines de 30 h puis 40 h | 5 h sup, sans compensation entre semaines |

Teste aussi les changements d'heure d'été et d'hiver. Affiche partout où il y a de l'argent : « Estimation brute, ne remplace pas ta fiche de paie. »

Avant de coder, vérifie ces règles sur service-public.gouv.fr et code.travail.gouv.fr, et signale-moi toute différence.

## 5. Gratuit et payant

**Gratuit, sans limite de durée :** noter ses heures, total et heures sup, calendrier, rappel, une mission active, estimation du brut, sauvegarde de ses données.

**Heurio Premium :** plusieurs missions actives, vérification de la fiche de paie, relevé d'heures PDF à envoyer à l'agence, export CSV, bilan annuel.

- Prix de départ : **2,99 € par mois ou 19,99 € par an**, avec 7 jours d'essai sur l'offre annuelle.
- Abonnements via les achats intégrés Apple et Google, avec RevenueCat. Ne code jamais le prix en dur : lis-le depuis le store.
- L'offre apparaît quand l'utilisateur touche une fonction Premium, jamais au premier lancement.
- L'écran d'offre montre clairement le prix, la durée, le renouvellement automatique, comment annuler, « Restaurer mes achats », les conditions et la confidentialité. Le bouton fermer est visible tout de suite.
- Si l'abonnement s'arrête, aucune donnée n'est perdue : tout reste lisible.
- Aucune publicité.

## 6. Nom, logo et style

- **Nom :** Heurio. **Nom sur les stores :** « Heurio : heures d'intérim » (30 caractères au plus).
- **Logo :** utilise les fichiers du dossier `logo/`. Si tu ne les as pas, recrée-le : une horloge en anneau épais sur fond vert foncé, dont les aiguilles forment une coche (heures vérifiées). Le quart en haut à droite de l'anneau est jaune : ce sont les heures sup. Sous forme simple et plate, sans texte, sans dégradé ni ombre.
- **Couleurs :** vert foncé `#0F3D33`, jaune `#FFC233`, fond clair `#F6F4EE`, blanc. Le jaune est **réservé aux heures sup** ; jamais de texte jaune sur fond clair.
- **Style :** gros chiffres, gros boutons utilisables d'une main et avec des doigts sales ou fatigués, peu de texte. Thèmes clair et sombre.
- **Ton :** tutoiement, phrases courtes, aucun jargon. Explique « IFM » et « ICCP » à leur première apparition.
- **Accessibilité :** grandes tailles de texte, lecteur d'écran, contrastes suffisants. Ne jamais utiliser la couleur seule pour donner une information.

## 7. Technique

- Expo (React Native) et TypeScript en mode strict, une seule base de code pour iPhone et Android.
- Données stockées sur le téléphone avec SQLite, avec migrations. L'app marche entièrement hors connexion.
- Pas de compte ni de serveur dans la version 1. Aucune donnée d'heures ou de salaire ne quitte le téléphone, sauf si l'utilisateur l'exporte.
- Aucune clé secrète dans le code. Donne-moi la liste de ce que je dois créer moi-même.
- Formats français : virgule décimale, €, 24 h, semaine commençant le lundi.

## 8. Ordre de travail

Avance étape par étape. À la fin de chacune, lance les tests, vérifie l'app, corrige, puis dis-moi en quelques lignes ce qui marche et comment l'essayer sur mon téléphone.

1. Projet, style et module de calcul avec ses tests.
2. Aujourd'hui, Calendrier et Missions, avec enregistrement des données.
3. Paie, rappels, sauvegarde et restauration.
4. Premium : abonnements, vérification de fiche de paie, PDF et CSV.
5. Publication : icônes, écran de démarrage, textes et captures pour les stores, politique de confidentialité, conditions, guide pas à pas pour publier.

## 9. C'est terminé quand

- Une nouvelle personne note sa première journée en moins d'une minute, puis les suivantes en un geste.
- Tous les cas du tableau de calcul passent.
- Les données sont toujours là après fermeture de l'app, en mode avion, et après sauvegarde puis restauration.
- L'achat, la restauration et l'expiration de l'abonnement ont été testés en mode test Apple et Google. Si tu n'as pas pu tester quelque chose, dis-le clairement.
- Il n'y a ni bouton mort, ni texte provisoire, ni fausse donnée.

Commence par me présenter ton plan en 10 lignes maximum, puis lance l'étape 1.
