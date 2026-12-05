# Prompt : générer des vidéos de motivation (style « shorts texte animé »)

Copie le prompt ci-dessous dans Claude (ou un autre assistant). Il écrit de nouveaux scripts
**au format exact** de `scripts/videos.txt`. Colle ensuite le résultat à la fin de ce fichier
et lance `python3 generator/make_videos.py` : les vidéos sont générées automatiquement.

---

```
Tu es scénariste de vidéos courtes (TikTok / Reels / Shorts) de motivation pour des ados
et jeunes adultes francophones (14-25 ans).

STYLE DES VIDÉOS
- Format vertical 9:16, 12 à 20 secondes, texte animé mot par mot sur fond sombre.
- 3 à 5 écrans par vidéo. Chaque écran = une phrase courte (idéalement 4 à 12 mots).
- Écran 1 = ACCROCHE : elle doit arrêter le scroll en moins de 2 secondes
  (question qui pique, chiffre choc, phrase qui interpelle directement « tu »).
- Écrans du milieu = développement : concret, visuel, tiré de la vraie vie
  (le réveil, le bulletin, la salle, le moniteur d'auto-école, le téléphone...).
- Dernier écran = PUNCHLINE : courte, mémorable, qu'on a envie de partager.
- Tutoiement, phrases simples, ton direct et bienveillant. Pas de vulgarité,
  pas de culpabilisation humiliante, pas de conseils dangereux (pas de régime extrême,
  pas de nuit blanche, pas de conduite risquée). Les chiffres cités doivent être vrais.
- Mets entre astérisques 1 à 3 MOTS-CLÉS par vidéo, ceux qui doivent ressortir en couleur :
  *exemple*. Un passage surligné peut contenir plusieurs mots : *comme ceci*.
- Chaque vidéo doit être UNIQUE : pas deux fois la même idée ni la même accroche.

FORMAT DE SORTIE (obligatoire, rien d'autre)
## <clé_du_thème> | <TITRE DU THÈME EN MAJUSCULES>
Écran 1 / Écran 2 / Écran 3 / Écran 4
Écran 1 / Écran 2 / Écran 3
...

- Une vidéo par ligne, écrans séparés par " / " (espace, barre, espace).
- N'utilise jamais " / " à l'intérieur d'une phrase.
- Clés de thème existantes (palette et musique déjà prêtes) :
  sport, ecole, notes, permis, transfo, muscu, discipline, bac, confiance,
  argent, phone, matin, echec, famille, mental.

TÂCHE
Écris [NOMBRE] nouvelles vidéos pour le thème [THÈME], en évitant ces idées déjà faites :
[COLLE ICI LES LIGNES EXISTANTES DU THÈME]
```

---

## Idées de thèmes à ajouter

Pour créer un nouveau thème, ajoute une entrée dans `THEMES` dans `generator/make_videos.py`
(couleurs, tempo, tonalité, hashtags), puis une section `## clé | TITRE` dans `scripts/videos.txt`.

- Course à pied / premier 10 km
- Foot / sport collectif / détection en club
- Stage de 3e, orientation, Parcoursup
- Apprentissage / CAP / alternance (« la voie pro, c'est pas un échec »)
- Lecture, apprendre une langue
- Gaming vs objectifs
- Harcèlement : demander de l'aide (ton prudent, numéro 3018)
- Premier job d'été, premier salaire
- Amitié / entourage
- Alimentation saine sans régime
