"""Fabrique public/voix.json avec ElevenLabs (clé ajoutée par le proxy, jamais écrite ici).
   python3 voix-eleven.py <liste.json> <dossier> <sortie.json> [mots à refaire, séparés par |]
   Chaque son est gardé dans <dossier> : relancer ne redemande que ce qui manque, donc ne redépense rien."""
import sys, json, os, urllib.error, re, base64, subprocess, urllib.request, hashlib, difflib, unicodedata
from concurrent.futures import ThreadPoolExecutor
L = json.load(open(sys.argv[1])); D = sys.argv[2]; os.makedirs(D, exist_ok=True); refaire = set(sys.argv[4].split('|')) if len(sys.argv) > 4 else set(); VOIX = os.environ.get('VOIX', 'nPczCjzI2devNBz1zQrb')
f = lambda k: os.path.join(D, hashlib.md5(k.encode()).hexdigest()[:10] + '.mp3')
def demander(k):
    if os.path.exists(f(k)) and k not in refaire: return 0
    t = L[k]; c = {'text': t, 'model_id': 'eleven_multilingual_v2', 'previous_text': 'Allez, on y va, en français. Voici le prochain mot :', 'next_text': 'Très bien, continue comme ça.', 'seed': 7 + (os.path.exists(f(k)) and os.path.getmtime(f(k)) or 0).__int__() % 1000, 'voice_settings': {'stability': .55, 'similarity_boost': .8, 'style': .15, 'use_speaker_boost': True}}
    q = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOIX}?output_format=mp3_44100_128', json.dumps(c).encode(), {'content-type': 'application/json'})
    try: b = urllib.request.urlopen(q, timeout=60).read(); open(f(k), 'wb').write(b); return len(t)
    except urllib.error.HTTPError as e: print(k, e.code, e.read()[:200]); return 0
with ThreadPoolExecutor(2) as p: print('caractères demandés', sum(p.map(demander, L)))
out = {}
for k in L:
    if not os.path.exists(f(k)): continue
    s = f(k)[:-4] + '-n.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f(k), '-af', 'silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=4dB,loudnorm=I=-15:TP=-1.5:LRA=4,aresample=24000', '-ac', '1', '-b:a', '48k', s], check=True)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', s], capture_output=True, text=True).stdout); out[k] = [round(d, 3), base64.b64encode(open(s, 'rb').read()).decode()]
json.dump(out, open(sys.argv[3], 'w')); print(len(out), 'sons sur', len(L), os.path.getsize(sys.argv[3]) // 1000, 'Ko')
