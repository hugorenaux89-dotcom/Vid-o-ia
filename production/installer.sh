#!/usr/bin/env bash
# Installe la voix française gratuite (Piper, voix « siwis », licence CC-BY 4.0).
set -e
cd "$(dirname "$0")"
pip install piper-tts pillow
mkdir -p voix
for f in onnx onnx.json; do
  curl -sL -o voix/fr_FR-siwis-medium.$f \
    https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.$f
done
echo "OK. Il faut aussi ffmpeg (ex. : sudo apt install ffmpeg)."
