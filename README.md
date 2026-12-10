# Vid-o-ia — vidéos Histoire-Géo de plus d'1 minute

- `PROMPT_HISTOIRE_GEO.md` : prompt maître pour écrire les 500 scripts.
- `scripts/NNN.json` : un script par vidéo (texte dit, grand texte à l'écran, sous-titre).
- `tools/make_video.py` : génère la vidéo verticale 1080x1920 (voix Piper hors ligne + cartons animés).

## Installation
```
pip install piper-tts
mkdir -p tools/voices && cd tools/voices
for f in fr_FR-siwis-medium.onnx fr_FR-siwis-medium.onnx.json; do
  curl -sL -o $f https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/$f
done
```

## Générer
```
python3 tools/make_video.py scripts/001.json      # une vidéo
ls scripts/*.json | xargs -P2 -n1 python3 tools/make_video.py   # toutes
```
Les vidéos sortent dans `videos/` (non versionné).
