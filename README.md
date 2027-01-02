# Vid-o-ia

Leonida Compagnon : site de fan gratuit pour GTA 6, en français. Carte interactive avec itinéraires, 80 défis officiels, 55 trophées, 124 défis maison et 61 codes de triche.

Site statique, sans compte ni serveur : les pages se lisent telles quelles.

- `outils/modele.html` : la page à modifier, puis `python3 outils/pages.py [adresse du site]` recrée les pages HTML et le plan du site.
- `outils/carte.py` : découpe l'image officielle de la carte en tuiles et en tire la grille des routes (`donnees/terrain.png`).
- `js/trajet.js` : calcul d'itinéraire. `js/lieux.js` : lieux et trajets des défis.
- Essai local : `python3 -m http.server`, puis http://localhost:8000.

Site non officiel. La carte de Leonida appartient à Rockstar Games et Take-Two Interactive. Leaflet est distribué sous licence BSD (`vendor/leaflet/LICENSE`).
