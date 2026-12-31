# Mettre Ravigo en ligne

Rien n'est en ligne tant que tu n'as pas fait l'étape 2.

## 1. Accepter la version sur GitHub
La branche `main` est celle qui part en ligne. Quand une version te plaît, tu l'acceptes sur GitHub avec le bouton **Merge** : c'est ton « ok ».

## 2. Relier Netlify (une seule fois)
1. Va sur [app.netlify.com](https://app.netlify.com/login) et connecte-toi avec GitHub.
2. Touche **Add new project**, puis **Import an existing project**, puis **GitHub**.
3. Choisis `Vid-o-ia`. Branche : `main`. Ne remplis rien d'autre : `netlify.toml` s'en occupe.
4. Lance la mise en ligne, puis choisis le nom du site **une fois pour toutes** : l'appli Android dépend de cette adresse.
5. Dans `site/site.json`, mets `public` à `true` et l'adresse du site dans `adresse`. Remplis aussi `editeur` et `hebergeur` : la loi demande de dire qui s'occupe du site. Avant 18 ans, c'est un parent.

À partir de là, chaque changement accepté dans `main` part en ligne tout seul.

- Offre gratuite : 300 crédits par mois. Une mise en ligne en prend 15, 1 Go téléchargé en prend 20. À zéro, le site est en pause jusqu'au mois suivant. Groupe tes changements.
- S'il y a une erreur dans le code, la mise en ligne s'arrête et l'ancienne version reste.
- Raté quand même ? Dans Netlify, **Deploys**, ouvre une ancienne version et touche **Publish deploy**.
- Sur les téléphones, la nouvelle version arrive à l'ouverture **suivante** de l'appli. La progression reste.

Pour l'offre payante, tout est dans `PAIEMENT.md`. Rien ne s'ouvre tout seul.

## 3. L'appli Android
Elle affiche le site en plein écran. Il faut l'adresse du site pour la fabriquer.

    cd increvable/android
    SITE=mon-site.netlify.app NUMERO=1 VERSION=1.0 CLE=/chemin/ravigo.jks CLE_CODE=… gradle bundleRelease

- **La clé (`.jks`) et son code ne vont jamais sur GitHub.** Garde-les dans un endroit sûr.
- Le nom technique `fr.ravigo.app` (dans `site/android.json`) ne change plus jamais après le premier envoi.
- Après le premier envoi, dans la Play Console, copie l'empreinte **SHA-256** de la « clé de signature d'application » dans `empreintes`, dans `site/android.json`. Sans elle, une barre d'adresse reste en haut de l'appli.
- Page de confidentialité à donner au Play Store : `https://mon-site.netlify.app/confidentialite.html`
- Le bouton pour payer Ravigo + est coupé dans l'appli Android.

Il faut renvoyer une version au Play Store seulement pour l'icône, le nom, des pubs ou les pas automatiques (`NUMERO` + 1 à chaque fois).
