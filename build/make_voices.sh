#!/bin/bash
# Génère + sélectionne la voix d'un quiz : ./make_voices.sh quizzes/<slug>
# 1 prise par réplique, 2 prises de plus seulement si la vérification échoue ; cache commun entre quiz.
set -e
Q=$(realpath "$1")
PY_KY=${PY_KY:-/tmp/claude-0/-home-user-Vid-o-ia/85f0123f-a490-5d08-971d-cbf19527dc3d/scratchpad/kyu/bin/python}
PY_SEL=${PY_SEL:-/tmp/claude-0/-home-user-Vid-o-ia/85f0123f-a490-5d08-971d-cbf19527dc3d/scratchpad/cbx/bin/python}
VOX=unmute-prod-website/fabieng-enhanced-v2.wav
cd "$(dirname "$0")"
export HF_HUB_OFFLINE=1 HF_HUB_DISABLE_PROGRESS_BARS=1 TRANSFORMERS_VERBOSITY=error QUIZ=$Q/quiz.json SEL_RAW=$Q/voice/raw SEL_OUT=$Q/voice TV_TEMPO=1.1 VOICE_CACHE=$(realpath ../assets/voice_cache) FINAL_DIR=$Q/voice
mkdir -p $VOICE_CACHE
python3 voice_cache_restore.py $Q
TAKES=1 $PY_KY voice_kyutai.py $VOX $Q/voice/raw 2>&1 | grep -E "Error|Traceback" || true
BAD=$(SEL_MISSING=1 $PY_SEL voice_tv_select.py | tee /dev/stderr | grep -E "À REVOIR|MANQUE" | awk '{print ($1=="MANQUE")?$2:$1}')
for round in 1 2; do
  [ -z "$BAD" ] && break
  echo "reprise ($round) : $BAD"
  TAKES=$((1 + 2 * round)) $PY_KY voice_kyutai.py $VOX $Q/voice/raw $BAD 2>&1 | grep -E "Error|Traceback" || true
  BAD=$($PY_SEL voice_tv_select.py $BAD | tee /dev/stderr | grep -E "À REVOIR|MANQUE" | awk '{print ($1=="MANQUE")?$2:$1}')
done
[ -z "$BAD" ] || echo "VOIX_A_REVOIR $(basename $Q): $BAD"
