# Vid-o-ia — vidéos Histoire-Géo de plus d'1 minute

- `PROMPT_HISTOIRE_GEO.md` : prompt maître pour écrire les 500 scripts.
- `scripts/NNN.json` : un script par vidéo (texte dit, grand texte à l'écran, sous-titre).
- `tools/make_video.py` : génère la vidéo verticale 1080x1920 (voix Piper hors ligne, une image par scène, fond flouté, zoom lent, sous-titres synchronisés, appel à s'abonner à la fin).
- `tools/images.py` : recherche d'images libres de droits (Library of Congress, Art Institute of Chicago, NASA, Europeana) et téléchargement.
- `assets/NNN/` : images de chaque vidéo + `credits.txt` (sources et licences, à recopier dans la description de la vidéo).

## Installation
```
pip install piper-tts
mkdir -p tools/voices && cd tools/voices
for f in fr_FR-siwis-medium.onnx fr_FR-siwis-medium.onnx.json; do
  curl -sL -o $f https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/$f
done
```

## Trouver des images
```
python3 tools/images.py search loc "zanzibar" /tmp/z      # planche contact numérotée /tmp/z/sheet.png
python3 tools/images.py get /tmp/z 3 assets/001/palais.jpg  # télécharge l'image n°3 + crédit
```

## Générer
```
python3 tools/make_video.py scripts/001.json      # une vidéo
ls scripts/*.json | xargs -P2 -n1 python3 tools/make_video.py   # toutes
```
Les vidéos sortent dans `videos/` (non versionné).
