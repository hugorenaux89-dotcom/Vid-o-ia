#!/bin/bash
# Enregistre les envois passés en argument (slug:id ...), supprime leur copie locale, puis liste les copies prêtes à envoyer.
cd "$(dirname "$0")/.."
for a in "$@"; do s=${a%%:*}; id=${a#*:}; grep -q "^$s " output/drive_envoyees.txt || echo "$s $id" >> output/drive_envoyees.txt; rm -f drive_queue/$s.mp4; done
n=0; for f in drive_queue/*.mp4; do case $f in *.tmp.mp4|'drive_queue/*.mp4') continue;; esac; s=$(basename $f .mp4); grep -q "^$s " output/drive_envoyees.txt && { rm -f $f; continue; }; echo "$s $(sha256sum $f | cut -c1-64)"; n=$((n+1)); [ $n -ge ${N:-10} ] && break; done
echo "ENVOYEES $(wc -l < output/drive_envoyees.txt)"
