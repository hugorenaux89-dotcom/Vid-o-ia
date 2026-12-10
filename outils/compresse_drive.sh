#!/bin/bash
# Compresse une vidéo sous ~6,2 Mo (limite d'envoi vers Google Drive) en gardant 1080x1920.
# Usage : outils/compresse_drive.sh videos/013.mp4 videos/drive/013.mp4
set -e
ent="$1"; sor="$2"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$ent")
vk=$(python3 -c "print(int(6.2*8*1024/$dur - 96))")
log=$(mktemp -u /tmp/x264pass_XXXX)
ffmpeg -v error -y -i "$ent" -c:v libx264 -preset slow -tune animation -b:v ${vk}k -pass 1 -passlogfile $log -an -f mp4 /dev/null
ffmpeg -v error -y -i "$ent" -c:v libx264 -preset slow -tune animation -b:v ${vk}k -pass 2 -passlogfile $log \
  -pix_fmt yuv420p -c:a aac -b:a 96k -ar 44100 -movflags +faststart "$sor"
rm -f ${log}*
echo "$sor $(du -k "$sor" | cut -f1) Ko (vidéo ${vk} kb/s)"
