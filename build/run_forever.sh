#!/bin/bash
# Production continue : tout quiz sans vidéo -> voix + montage + commit/push. Reprend les nouveaux lots ajoutés en cours.
cd "$(dirname "$0")/.."
BR=claude/kind-cannon-awfozv
while true; do
  todo=""
  for d in quizzes/[!_]*/; do s=$(basename $d); [ -f output/$s.mp4 ] || { todo=$s; break; }; done
  [ -z "$todo" ] && { echo "RIEN_A_FAIRE"; sleep 120; continue; }
  echo "=== $todo $(date +%H:%M)"
  ./build/make_voices.sh quizzes/$todo 2>&1 | grep -E "VOIX_A_REVOIR|cache|Error|Trace"
  if CRF=20 ./build/build_video.sh quizzes/$todo > /tmp/bv.log 2>&1; then
    echo "VIDEO_OK $todo $(tail -1 /tmp/bv.log)s"
    git add -f quizzes/$todo/voice/*.wav assets/voice_cache/*.wav; git add quizzes/$todo output/$todo.mp4 output/$todo.jpg assets/voice_cache build batches 2>/dev/null
    git commit -qm "Quiz $todo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JNk9tBFc6g77PYCym7kD14"
    for i in 1 2 3 4; do git push -q origin $BR 2>/dev/null && break; sleep $((5 * i)); done
  else
    echo "VIDEO_ECHEC $todo"; tail -5 /tmp/bv.log; touch output/$todo.mp4.echec; mv quizzes/$todo quizzes/_echec_$todo
  fi
done
