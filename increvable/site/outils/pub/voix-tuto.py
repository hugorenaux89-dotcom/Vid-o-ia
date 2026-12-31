"""Voix de la vidéo « Comment ça marche » : Chatterbox (MIT), timbre « gilles » (CC0), comme la voix de l'appli.
   python3 voix-tuto.py <dossier> [clés à refaire] : Whisper relit chaque prise, on recommence tant que ce n’est pas juste, la meilleure est gardée avec l'heure de chaque mot."""
import sys, os, json, re, difflib, subprocess, unicodedata, numpy as np, soundfile as sf, torch
ICI = os.path.dirname(os.path.abspath(__file__)); D = sys.argv[1]; L = json.load(open(ICI + '/voix-tuto.json')); K = sys.argv[2:] or list(L); torch.set_num_threads(4)
_l = torch.load; torch.load = lambda *a, **k: _l(*a, **{**k, 'map_location': 'cpu'})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
from faster_whisper import WhisperModel
w = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4); c = C.from_pretrained(device=torch.device('cpu')); c.prepare_conditionals(ICI + '/../voix/reference.wav', exaggeration=.6)
net = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
for k in K:
    M = None
    for g in range(4 if len(sys.argv) > 2 else 3):
        torch.manual_seed(31 * g + len(L[k]) + (997 if len(sys.argv) > 2 else 0)); x = c.generate(L[k], language_id='fr', exaggeration=.65, cfg_weight=.4, temperature=.65).numpy().squeeze(); y = np.interp(np.arange(0, len(x), c.sr / 16000), np.arange(len(x)), x).astype(np.float32)
        mots = [(m.word.strip(), m.start, m.end) for z in w.transcribe(y, language='fr', word_timestamps=True, temperature=0, initial_prompt='Increvable, pompes, tractions, squats, abdos, dips.')[0] for m in z.words]; lu = ' '.join(m[0] for m in mots); n = difflib.SequenceMatcher(None, net(L[k]), net(lu)).ratio(); d = mots[-1][2] - mots[0][1] if mots else 99
        s = n - .02 * max(0, d - len(L[k]) / 15); print(k, f'{n:.2f} {d:.1f}s', lu, flush=True)
        if M is None or s > M[0]: M = (s, x, mots)
        if s > .97: break
    a = max(0, M[2][0][1] - .08); b = M[2][-1][2] + .18; x = M[1][int(a * c.sr):int(b * c.sr)]; sf.write(f'{D}/brut-{k}.wav', x, c.sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/brut-{k}.wav', '-af', 'atempo=1.08,highpass=f=75,equalizer=f=130:t=q:w=1:g=2,equalizer=f=3400:t=q:w=1.2:g=3,acompressor=threshold=-22dB:ratio=3.5:attack=4:release=90:makeup=4dB,loudnorm=I=-15:TP=-1.5:LRA=5,aresample=44100', '-ac', '1', f'{D}/voix-{k}.wav'], check=True)
    json.dump({'d': len(x) / c.sr / 1.08, 'mots': [[m, round((s - a) / 1.08, 3)] for m, s, e in M[2]]}, open(f'{D}/voix-{k}.json', 'w'))
print('FINI', flush=True)
