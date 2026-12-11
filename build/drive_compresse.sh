#!/bin/bash
# Compresse au plus N vidéos (défaut 10) pas encore envoyées sur Drive ni déjà compressées.
cd "$(dirname "$0")/.."; mkdir -p drive_queue; n=0
for f in output/*.mp4; do s=$(basename $f .mp4)
  grep -q "^$s " output/drive_envoyees.txt && continue; [ -f drive_queue/$s.mp4 ] && continue
  nice -n 19 ffmpeg -y -v error -i $f -c:v libx264 -preset medium -crf 30 -maxrate 700k -bufsize 1400k -c:a aac -b:a 64k -movflags +faststart drive_queue/$s.tmp.mp4 && mv drive_queue/$s.tmp.mp4 drive_queue/$s.mp4
  n=$((n+1)); [ $n -ge ${N:-10} ] && break
done; echo COMPRESSEES $n
