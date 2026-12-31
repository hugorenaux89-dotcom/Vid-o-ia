# Ravigo + : ouvrir un jour la vente

**Aujourd'hui : rien n'est branché.** Aucun compte n'est créé, aucun argent ne peut être pris. Dans la version privée, les paiements sont faux et c'est écrit « Mode test ».

## Ce qui est gratuit, ce qui est payant
- **Gratuit, pour toujours :** tout ce qui l'était déjà : les séances, les niveaux, les défis, l'eau, les repas notés à la main, le sommeil, la course.
- **Ravigo + :** repas et étiquettes en photo (10 par jour), menus de la semaine, bilan du mois, style du personnage.
- **Bientôt :** montre automatique, sauvegarde en ligne. Pas faits, donc pas vendus.
- Prix proposés : **2,99 € par mois** ou **19,99 € par an**. Ils se changent dans `site/src/abonnement.js` (`FORMULES`) et chez Stripe.

## Ce qu'il faut avant d'ouvrir
1. **Une personne majeure responsable.** Un compte de paiement demande 18 ans, une pièce d'identité et un compte bancaire. Avant 18 ans, c'est un parent qui l'ouvre et qui est responsable.
2. **Un statut.** Vendre demande de se déclarer (en France, souvent micro-entreprise). À vérifier avec un parent ou un conseiller.
3. **Les textes à compléter** dans `site/site.json` : nom, adresse, e-mail, SIRET, médiateur, hébergeur. Tant que c'est vide, les pages le disent. À faire relire par quelqu'un qui s'y connaît.
4. **Le nom.** Vérifier « Ravigo » sur [data.inpi.fr](https://data.inpi.fr), l'App Store et le Play Store.

## Les trois services, et leur prix
| Service | À quoi il sert | Coût (à revérifier au moment de choisir) |
|---|---|---|
| Netlify | Poser le site et le petit serveur | Offre gratuite, avec une limite par mois |
| Stripe | Prendre les paiements | Pas d'abonnement ; par paiement en France, environ 1,5 % + 0,25 €, plus 0,7 % pour les abonnements |
| API Claude | Lire les photos de repas | Se paie à l'usage, à partir de 5 $ d'avance |

**Le prix d'une photo n'est pas encore mesuré pour de vrai.** Calcul d'après les tarifs : moins de 0,1 centime avec Haiku, environ 1 à 2 centimes avec Sonnet, 2 à 4 centimes avec Opus. Pour le mesurer, sur environ 20 photos de plats dont tu connais le poids : `node serveur/essai-photos.mjs <dossier>` (il faut une clé, et chaque essai coûte un peu).

## Le jour où tu dis oui, dans l'ordre
1. Site en ligne chez Netlify (`METTRE-EN-LIGNE.md`).
2. `node serveur/cles.mjs` fabrique deux clés. La publique va dans `site/site.json` (`cle`). La privée va **seulement** dans les réglages de Netlify.
3. Dans Stripe, en **mode test** : créer les deux prix.
4. Dans Netlify, « Environment variables » : `STRIPE_SECRET_KEY`, `PRIX_MOIS`, `PRIX_AN`, `ANTHROPIC_API_KEY`, `CLE_PRIVEE`, `ADRESSE` (l'adresse du site), `BUDGET_JOUR` (dollars par jour au plus, 1 si vide), et `VENTE` à `oui` seulement à la fin.
5. Dans `site/site.json` : `public` à `true`, `serveur` et `adresse` avec l'adresse du site. Laisser `vente` à `false`.
6. Tout essayer avec les fausses cartes de Stripe. Ensuite seulement, passer Stripe en vrai et `vente` à `true`.

**Une clé secrète ne va jamais dans le code ni sur GitHub.** Mets aussi une limite de dépense dans la console Claude.

## Bon à savoir
- Le serveur vérifie tout. Changer la mémoire du téléphone n'ouvre pas Ravigo +.
- Sans compte, quelqu'un qui efface les données de son navigateur retrouve 3 photos d'essai. La limite de dépense par jour protège le budget.
- Pas de compte à créer : après l'achat, un code `RAV-…` rouvre Ravigo + sur un autre téléphone.
- Moins de 18 ans : pas de bouton pour payer, « Montre cette page à un parent ».
- **Appli Android :** le bouton d'achat y est coupé. Un abonnement vendu dans l'appli doit passer par le paiement de Google.
- Les niveaux, les logos, les cartes et la flamme ne se vendent jamais.
