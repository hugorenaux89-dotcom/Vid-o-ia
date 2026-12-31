# INCREVABLE + : ouvrir un jour l'offre payante

**Aujourd'hui : rien n'est branché.** La page « INCREVABLE + » existe, son bouton est éteint, aucun prix n'est affiché et tout est gratuit.

## Ce qu'il faut d'abord

1. **Une vraie raison de payer.** Les options prévues (montre automatique, sauvegarde en ligne, bilan du mois, athlètes en plus) ne sont pas encore faites. On ne vend pas une option qui n'existe pas.
2. **Une personne majeure.** Un compte de paiement demande 18 ans, une pièce d'identité et un compte bancaire. Avant 18 ans, c'est un parent qui l'ouvre.
3. **Un statut.** Vendre régulièrement demande de se déclarer (en France, souvent micro-entreprise). À vérifier avec un parent ou un conseiller avant de commencer.
4. **Des textes.** Conditions de vente, mentions légales, façon d'arrêter et de se faire rembourser.

## Les deux chemins

| | Sur le site | Sur le Play Store |
|---|---|---|
| Service | Stripe | Paiement Google Play |
| Frais | À regarder sur stripe.com/fr/pricing au moment de choisir | Environ 15 % sur un abonnement, à vérifier dans la Play Console |
| Il faut aussi | Un petit serveur pour savoir qui a payé | L'application publiée sur le Play Store |

Dans l'application Android, un abonnement numérique passe en général par le paiement de Google : ne pas y mettre un bouton Stripe sans vérifier leurs règles.

## Dans le code

- `site/src/offre.js` : `OUVERT` (faux), `PRIX` (vide), la liste des options.
- Ne jamais vérifier un achat seulement dans le téléphone : c'est facile à contourner.
- Les niveaux, les logos, les cartes et la flamme ne se vendent pas.
