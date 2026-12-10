#!/bin/bash
# Compresse une vidéo sous ~6,3 Mo (limite d'envoi du connecteur Google Drive), en gardant le 1080x1920.
# Usage : tools/compress_drive.sh videos/001_xxx.mp4  -> videos/drive/001_xxx.mp4
set -e
IN="$1"; OUT="$(dirname "$IN")/drive/$(basename "$IN")"; mkdir -p "$(dirname "$OUT")"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
VB=$(python3 -c "print(int((6.3*8*1000*1000/$D - 64000)/1000))")
T=$(mktemp -d)
(cd "$T" && ffmpeg -v error -y -i "$OLDPWD/$IN" -c:v libx264 -preset slow -b:v ${VB}k -pass 1 -an -f mp4 /dev/null \
 && ffmpeg -v error -y -i "$OLDPWD/$IN" -c:v libx264 -preset slow -b:v ${VB}k -pass 2 -c:a aac -b:a 64k -movflags +faststart "$OLDPWD/$OUT")
rm -rf "$T"; ls -la "$OUT" | awk '{print $5, $9}'
