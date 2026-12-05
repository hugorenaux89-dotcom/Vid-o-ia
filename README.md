# Vid-o-ia : 300 shorts de motivation

300 vidéos verticales (1080×1920, 30 i/s, environ 12 à 20 s) de motivation en français,
réparties en 15 thèmes de 20 vidéos :

| Thème | Clé | | Thème | Clé |
|---|---|---|---|---|
| Motivation sport | `sport` | | Confiance en soi | `confiance` |
| L'école | `ecole` | | Ambition & argent | `argent` |
| Les notes | `notes` | | Téléphone & réseaux | `phone` |
| Le permis | `permis` | | Matin & sommeil | `matin` |
| De gros à musclé | `transfo` | | Échec & rebond | `echec` |
| La muscu | `muscu` | | Fierté & famille | `famille` |
| La discipline | `discipline` | | Mental d'acier | `mental` |
| Examens & révisions | `bac` | | | |

## Style

- Texte animé mot par mot (effet « pop »), mots-clés en couleur avec halo.
- Fond sombre animé avec des lueurs colorées propres à chaque thème et des particules qui montent.
- Étiquette du thème en haut, barre de progression, appel au partage à la fin.
- Musique originale générée par code, sans droits d'auteur : nappe, basse et arpège ;
  la batterie démarre au 2e écran, avec un « whoosh » à chaque changement d'écran
  et un impact sur la punchline.
- Texte placé hors des zones masquées par l'interface TikTok / Reels.

## Fichiers

- `scripts/videos.txt` : les 300 scripts (1 ligne = 1 vidéo).
- `PROMPT.md` : le prompt pour faire écrire de nouveaux scripts dans le même style.
- `generator/make_videos.py` : le générateur (Python + Pillow + numpy + ffmpeg).
- `output/<thème>/*.mp4` : les vidéos générées.
- `output/legendes.csv` : une légende et des hashtags prêts à publier pour chaque vidéo.

## Régénérer / en faire plus

```bash
pip install pillow numpy          # ffmpeg doit être installé
python3 generator/make_videos.py                  # tout (les vidéos existantes sont sautées)
python3 generator/make_videos.py --only permis    # un thème
python3 generator/make_videos.py --ids 12,45      # des vidéos précises
```

Pour en ajouter : utilise `PROMPT.md`, colle les nouvelles lignes dans `scripts/videos.txt`
et relance le script.
