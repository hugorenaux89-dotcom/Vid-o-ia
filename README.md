# Vid-o-ia

Vidéos courtes de motivation (format vertical 1080×1920, TikTok / Reels / Shorts), générées par code :
figurines blanches lumineuses sur fond sombre, blocs, faisceaux de lumière, texte monospace.

## Vidéos

| # | Titre | Durée | Fichier |
|---|-------|-------|---------|
| 01 | Un bloc par jour (Motivation vs Discipline) | 1 min 14 s | `output/01_un_bloc_par_jour.mp4` |

## Structure

- `engine/core.py` : figurines (squelette + IK), caméra, blocs, flamme, texte, compositing avec halo et reflet au sol.
- `engine/music.py` : synthèse audio (piano, cordes, percussions, montée, réverb).
- `videos/NN_nom/scene.py` : scénario, poses, sous-titres et caméra d'une vidéo.
- `videos/NN_nom/render.py` : rendu des images en parallèle.
- `videos/NN_nom/audio.py` : bande-son synchronisée sur les événements de la scène.

## Refaire une vidéo

```bash
pip install -r requirements.txt
cd videos/01_un_bloc_par_jour
python3 render.py /tmp/frames                       # images + events.json
python3 render.py /tmp/prev --preview 5,30,62        # quelques images d'aperçu
python3 audio.py /tmp/frames/events.json SFX_DIR /tmp/audio.wav
ffmpeg -framerate 30 -i /tmp/frames/f%05d.jpg -i /tmp/audio.wav \
  -c:v libx264 -crf 21 -maxrate 9M -bufsize 18M -pix_fmt yuv420p \
  -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 192k -shortest out.mp4
```

`SFX_DIR` contient `rain.wav`, `thunder.wav`, `impact.wav`, `whoosh.wav`, `hiss.wav`
(générés avec l'API d'effets sonores ElevenLabs).

## Scripts de vidéos texte

`scripts/videos.txt` contient les scripts (une vidéo par ligne, écrans séparés par ` / `,
mots-clés en couleur entre `*astérisques*`). Pour ajouter un lot en vérifiant le format et les doublons d'accroche :

```bash
python3 tools/merge_scripts.py mon_lot.txt          # fusionne
python3 tools/merge_scripts.py mon_lot.txt --dry    # vérifie seulement
```

Thèmes ajoutés en plus des 15 de départ (fond / lueur / mots-clés) :

| Clé | Titre | Fond | Lueur | Accent |
|---|---|---|---|---|
| course | LA COURSE | bleu nuit | orange | orange vif |
| foot | LE FOOT | vert très sombre | vert gazon | jaune |
| basket | LE BASKET | brun-noir | orange ballon | blanc chaud |
| combat | SPORTS DE COMBAT | noir | rouge | rouge vif |
| pdc | POIDS DU CORPS | gris anthracite | cyan | cyan |
| natation | LA NATATION | bleu profond | turquoise | bleu clair |
| velo | LE VÉLO | gris-bleu foncé | vert anis | jaune |
| danse | LA DANSE | violet nuit | magenta | rose |
| tennis | LE TENNIS | vert bouteille | jaune balle | jaune fluo |
| escalade | L'ESCALADE | brun roche | ocre | orange |
| recup | RÉCUPÉRATION | bleu ardoise | bleu ciel | menthe |
| rugby | LE RUGBY | vert foncé | blanc | doré |
| nutrition | BIEN MANGER | vert olive sombre | vert pomme | orange |

## Vidéos texte animé

`engine/textvideo.py` transforme chaque ligne de `scripts/videos.txt` en vidéo 1080×1920 de 10 à 20 s :
mots qui apparaissent en « pop », mots-clés en couleur avec halo, fond animé aux couleurs du thème (`engine/themes.py`),
étiquette + barre de progression, punchline + encart « Envoie ça à quelqu'un qui doit le voir ».
Musique originale synthétisée : intro calme, drop au 2e écran, whoosh à chaque changement, impact sur la punchline.

```bash
python3 tools/render_texts.py output/textes --jobs 4            # tout (≈ 45 min pour 511 vidéos)
python3 tools/render_texts.py output/textes --only foot,muscu    # certains thèmes
python3 tools/render_texts.py /tmp/prev --preview --only sport   # images d'aperçu
```

Les vidéos déjà rendues sont sautées : relancer la commande ne rend que les nouvelles lignes.
