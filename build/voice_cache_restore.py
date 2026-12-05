"""Recopie depuis le cache commun les répliques déjà enregistrées (même texte, même style)."""
import json, os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from timeline import voice_lines
from voice_tv_select import cache_key
q = sys.argv[1]; cache = os.environ["VOICE_CACHE"]; out = os.path.join(q, "voice"); os.makedirs(out, exist_ok=True)
n = 0
for name, (text, style) in voice_lines(json.load(open(os.path.join(q, "quiz.json")))).items():
    src = os.path.join(cache, cache_key(text, style) + ".wav")
    if os.path.exists(src) and not os.path.exists(os.path.join(out, name + ".wav")):
        shutil.copy(src, os.path.join(out, name + ".wav")); n += 1
print(f"cache : {n} répliques réutilisées")
