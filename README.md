# Cap ou Pas

Action ou vérité en français, de 2 à 12 joueurs, sur un seul téléphone. Sans alcool, sans compte, sans serveur.

- `index.html` : l'application
- `cartes.js` : toutes les cartes et les gages (facile à modifier)
- `sw.js`, `manifest.webmanifest`, `icone.svg` : installation et jeu hors ligne une fois en ligne

Pour essayer : `python3 -m http.server`, puis ouvrir http://localhost:8000.

## Gratuit et premium

Les réglages sont en haut du script de `index.html` : `PRIX` et `GRATUITES` (nombre de questions gratuites, 50).

`TEST = true` débloque le premium sans paiement. Avant de publier : brancher Google Play Billing dans `payer()` (avec la restauration d'achat), puis passer `TEST` à `false`.
