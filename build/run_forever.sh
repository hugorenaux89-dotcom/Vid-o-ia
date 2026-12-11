#!/bin/bash
# Production continue : tout quiz sans vidéo -> voix + montage + copie compressée pour Google Drive.
# Les mp4 ne sont plus ajoutés à git (dépôt trop gros) : on garde un marqueur output/<slug>.done + la miniature.
cd "$(dirname "$0")/.."
BR=claude/kind-cannon-awfozv
DRV=drive_queue; mkdir -p $DRV
while true; do
  todo=""
  for d in quizzes/[!_]*/; do s=$(basename $d); [ -f output/$s.mp4 ] || [ -f output/$s.done ] || { todo=$s; break; }; done
  [ -z "$todo" ] && { echo "RIEN_A_FAIRE"; sleep 120; continue; }
  echo "=== $todo $(date +%H:%M)"
  ./build/make_voices.sh quizzes/$todo 2>&1 | grep -E "VOIX_A_REVOIR|cache|Error|Trace"
  if CRF=23 ./build/build_video.sh quizzes/$todo > /tmp/bv.log 2>&1; then
    echo "VIDEO_OK $todo $(tail -1 /tmp/bv.log)s"
    ffmpeg -y -v error -i output/$todo.mp4 -c:v libx264 -preset medium -crf 30 -maxrate 700k -bufsize 1400k -c:a aac -b:a 64k -movflags +faststart $DRV/$todo.mp4 && echo "DRIVE_PRET $todo $(stat -c%s $DRV/$todo.mp4)"
    date +%F > output/$todo.done
    git add -f quizzes/$todo/voice/*.wav assets/voice_cache/*.wav; git add quizzes/$todo output/$todo.done output/$todo.jpg assets/voice_cache build batches 2>/dev/null
    git commit -qm "Quiz $todo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JNk9tBFc6g77PYCym7kD14"
    for i in 1 2 3 4; do git push -q origin $BR 2>/dev/null && break; sleep $((5 * i)); done
  else
    echo "VIDEO_ECHEC $todo"; tail -5 /tmp/bv.log; touch output/$todo.mp4.echec; mv quizzes/$todo quizzes/_echec_$todo
  fi
done
