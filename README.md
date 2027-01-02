# Action ou Vérité : Sans Pitié

Action ou vérité en français, de 2 à 12 joueurs, sur un seul téléphone. Sans alcool, sans compte, sans serveur.

- `index.html` : l'application
- `cartes.js` : toutes les cartes et les gages (facile à modifier)
- `sw.js`, `manifest.webmanifest`, `icone.svg` : installation et jeu hors ligne une fois en ligne

Pour essayer : `python3 -m http.server`, puis ouvrir http://localhost:8000.

## Gratuit et premium

Les réglages sont en haut du script de `index.html` : `PRIX`, `PAYANTS` (niveaux limités), `GRATUITES` (questions offertes sur ces niveaux), `PUB_TOUS` (une pub toutes les 10 questions, jamais dans les niveaux `PAYANTS`).

`montrerPub()` affiche un faux encart : y brancher la vraie publicité dans l'app Android.

`TEST = true` débloque le premium sans paiement. Avant de publier : brancher Google Play Billing dans `payer()` (avec la restauration d'achat), puis passer `TEST` à `false`.

## Logo

`logo/icone-512.png` (icône Play Store), `logo/banniere-1024x500.png` (image de présentation), `logo/signe-transparent.svg` (signe seul).

## Pub TikTok

`pub/tiktok-action-ou-verite.mp4` : vidéo verticale de 45 s qui montre les 6 niveaux, puis une partie complète, musique originale. Sources : `tiktok.html` (images), `son.py` (son), `render.js` (capture).
