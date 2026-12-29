"""Fabrique public/voix.json : la voix de l'appli, générée hors ligne avec Piper (voix « gilles », enregistrements CC0).
   python3 voix.py <fr_FR-gilles-medium.onnx> <liste.json> <sortie.json> [part/total]   puis   python3 voix.py unir <sortie.json> <morceaux…>
   Un mot seul est mal dit : chaque mot est dit au milieu d'une phrase, découpé aux silences, relu par Whisper, et la prise la mieux comprise est gardée."""
import sys, json, wave, subprocess, base64, os, tempfile, re, unicodedata, difflib, numpy as np
if sys.argv[1] == 'unir':
    o = {}
    for f in sys.argv[3:]: o.update(json.load(open(f)))
    json.dump(o, open(sys.argv[2], 'w')); print(len(o), 'sons', os.path.getsize(sys.argv[2]) // 1000, 'Ko'); sys.exit()
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
v = PiperVoice.load(sys.argv[1]); L = json.load(open(sys.argv[2])); SR = 22050; m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=1)
a, n = map(int, (sys.argv[4] if len(sys.argv) > 4 else '0/1').split('/')); CLE = [k for k in L if len(sys.argv) < 6 or k in sys.argv[5].split(',')][a::n]   # 5e valeur : seulement ces mots
MOTS = {str(i): w for i, w in enumerate('zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt vingt-et-un vingt-deux vingt-trois vingt-quatre vingt-cinq vingt-six vingt-sept vingt-huit vingt-neuf trente'.split())}
def net(s):   # à peu près ce qu'on entend, sans l'orthographe
    s = re.sub(r'\d+', lambda x: MOTS.get(x[0], x[0]), s.lower()); s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode()
    for x, y in [('eaux?|au|o[tp]?s?\\b', 'o'), ('ph', 'f'), ('qu|ck|k', 'c'), ('ai|ei|e[rz]\\b', 'e'), ('(nt|[stdxzp])\\b', ''), ('en|em|am', 'an'), ('in|ein|ain', 'in'), ('y', 'i'), ('[^a-z]', '')]: s = re.sub(x, y, s)
    return re.sub(r'(.)\1+', r'\1', s).rstrip('e')
def synth(t, i, ls):
    f = tempfile.mktemp('.wav')
    with wave.open(f, 'wb') as w: v.synthesize_wav(t, w, syn_config=SynthesisConfig(length_scale=ls, noise_scale=.25 + .06 * i, noise_w_scale=.3))
    x = np.frombuffer(wave.open(f).readframes(10**8), np.int16).astype(np.float32) / 32768; os.remove(f); return x
def prise(t, i):
    dur = i > 5; x = synth([f'Voici, {t}, voilà.', f'Allez, {t}, voilà.', f'Bon... {t}... voilà.', f'Et là : {t} ! Voilà.', f'Oui ; {t} ; voilà.'][i % 2 if not dur else i % 5], i % 6, 1.05 + .05 * (i % 4)); p = SR // 100; e = np.sqrt([np.mean(x[k:k + p] ** 2) for k in range(0, len(x) - p, p)]); s = np.r_[0, (e < e.max() * (.07 if dur else .045)).astype(int), 0]; d = np.diff(s); R = [(A, B) for A, B in zip(np.where(d > 0)[0], np.where(d < 0)[0]) if B - A >= (6 if dur else 8) and A > 12 and B < len(e) - 3]
    if len(R) < 2: return None
    y = x[max(0, R[0][1] * p - 900):R[-1][0] * p + 1500].copy(); y[:200] *= np.linspace(0, 1, 200); y[-1000:] *= np.linspace(1, 0, 1000); return y
def lire(y): x = np.interp(np.arange(0, len(y), SR / 16000), np.arange(len(y)), y).astype(np.float32); x = np.concatenate([np.zeros(6400, np.float32), x / (abs(x).max() + 1e-6) * .8, np.zeros(8000, np.float32)]); return ''.join(z.text for z in m.transcribe(x, language='fr', beam_size=1, temperature=0, without_timestamps=True)[0]).strip()
out = {}
for k in CLE:
    t = L[k].replace(' !', '').rstrip('.'); long = '.' in t or ',' in t or len(t) > 22; vise = .25 + .055 * len(t); mieux = None
    for i in range(22):
        y = synth(t + '.', i, 1.1) if long else prise(t.lower(), i)
        if y is None or len(y) / SR > vise * (2.4 if i > 5 else 1.9) or len(y) / SR < vise * .5: continue
        lu = lire(y); note = difflib.SequenceMatcher(None, net(t), net(lu)).ratio()
        if mieux is None or note > mieux[0]: mieux = (note, y, lu)
        if note > .88: break
    if mieux is None: mieux = (0, synth(t + '.', 1, 1.15), '?')
    f = tempfile.mktemp('.mp3'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,asetrate=22050*.97,aresample=24000,atempo=1.031,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=5dB,loudnorm=I=-15:TP=-1.5:LRA=4,aresample=24000', '-ac', '1', '-b:a', '48k', f], input=mieux[1].tobytes(), check=True)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout); out[k] = [round(d, 3), base64.b64encode(open(f, 'rb').read()).decode()]; os.remove(f); print(f'{mieux[0]:.2f} {d:.2f}s {t:26} -> {mieux[2]}', flush=True); json.dump(out, open(sys.argv[3], 'w'))
