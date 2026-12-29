# Pompes en rythme

Vidéo verticale 1080 x 1920, 60 i/s, générée par le code.

## Faire une nouvelle version
1. Modifier `config.json` : marque, phrase de fin, couleur (`bleu`, `vert`, `rouge`, `violet`), nombre, titre, round, vitesse, ordre des mouvements, textes.
2. Lancer :

```
npm install
npm run video              # sortie/video.mp4 et sortie/couverture.png
npm run apercu -- 0.5 5    # images fixes aux secondes voulues, dans tmp/
```

Les trois versions difficiles sont dans `variantes/` :

```
CONF=variantes/2-tres-dur.json npm run video   # sortie/2-tres-dur.mp4
```

Mouvements possibles dans `ordre` : bas, gauche, droite, large, serree, claquee, tenir, lente.

Il faut Node, ffmpeg et Playwright avec Chromium.

## Fichiers
- `src/temps.js` : chronologie unique lue par l'image et le son
- `src/scene.js` : décor, piste, textes
- `src/mannequin.js` : squelette, posture, matière
- `src/son.js` : musique et effets synthétisés
- `outils/rendu.mjs` : rendu et assemblage
- `outils/build_body.py` : fabrication du corps (inutile pour une simple variante)

## Licences
- Corps de base : fichiers officiels de MakeHuman (dépôt makehumancommunity/makehuman, commit a8bc2d5), en CC0 (usage commercial permis). Muscles sculptés par `build_body.py`.
- Police Inter : SIL Open Font License. Three.js : MIT.
- Musique et sons : synthétisés par le code, aucun extrait existant.
