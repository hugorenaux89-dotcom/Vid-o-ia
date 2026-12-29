"""Fabrique public/voix.json : la voix de l'appli, une voix libre et naturelle, générée hors ligne.
   Modèle : Chatterbox Multilingual (licence MIT). Timbre : outils/voix/reference.wav, dite par la voix Piper « gilles » (enregistrements CC0).
   python3 voix-coach.py dire <dossier> <part/total> [mots séparés par |]   puis   python3 voix-coach.py unir <dossier> <sortie.json>
   Un mot seul est mal dit : on en dit plusieurs à la suite, on découpe aux silences, Whisper relit, et la meilleure prise est gardée."""
import sys, json, os, re, base64, subprocess, tempfile, hashlib, difflib, unicodedata, random, glob, time
import numpy as np, soundfile as sf
ICI = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(ICI + '/voix/mots.json')); D = sys.argv[2]; os.makedirs(D, exist_ok=True)
clef = lambda k: hashlib.md5(k.encode()).hexdigest()[:10]
NB = 'zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt vingt-et-un vingt-deux vingt-trois vingt-quatre vingt-cinq vingt-six vingt-sept vingt-huit vingt-neuf trente'.split()
def net(s):   # à peu près ce qu'on entend, sans l'orthographe
    s = re.sub(r'\d+', lambda x: NB[int(x[0])] if int(x[0]) < 31 else x[0], s.lower()); s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode()
    for x, y in [('eaux?|au|o[tp]?s?\\b', 'o'), ('ph', 'f'), ('qu|ck|k', 'c'), ('ai|ei|e[rz]\\b', 'e'), ('(nt|[stdxzp])\\b', ''), ('en|em|am', 'an'), ('in|ein|ain', 'in'), ('y', 'i'), ('[^a-z]', '')]: s = re.sub(x, y, s)
    return re.sub(r'(.)\1+', r'\1', s).rstrip('e')
def prises(k): return [json.load(open(f)) | {'f': f[:-5] + '.wav'} for f in glob.glob(f'{D}/{clef(k)}-*.json')]
LONG = lambda t: '.' in t or ',' in t or len(t) > 24
vise = lambda t: .28 + .058 * len(NB[int(t)] if t.isdigit() else t)
def bonne(p): return p['note'] >= .9 and .5 < p['d'] / vise(p['t']) < 1.7
def dire():
    import torch; torch.set_num_threads(2); _l = torch.load; torch.load = lambda *a, **k: _l(*a, **{**k, 'map_location': 'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
    from faster_whisper import WhisperModel
    w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2); c = C.from_pretrained(device=torch.device('cpu')); c.prepare_conditionals(ICI + '/voix/reference.wav', exaggeration=.5); SR = c.sr
    a, n = map(int, sys.argv[3].split('/')); K = (sys.argv[4].split('|') if len(sys.argv) > 4 else list(L)); K = [k for i, k in enumerate(K) if (i // 4) % n == a]
    def lire(y): x = np.interp(np.arange(0, len(y), SR / 16000), np.arange(len(y)), y).astype(np.float32); x = np.concatenate([np.zeros(6400, np.float32), x / (abs(x).max() + 1e-6) * .8, np.zeros(8000, np.float32)]); return ''.join(z.text for z in w.transcribe(x, language='fr', beam_size=1, temperature=0, without_timestamps=True)[0]).strip()
    for tour in range(9):
        reste = [k for k in K if sum(map(bonne, prises(k))) < (2 if tour < 4 else 1)]
        if not reste: break
        if tour: random.seed(tour); random.shuffle(reste)
        courts = [k for k in reste if not LONG(L[k])]; G = [[k] for k in reste if LONG(L[k])] + [courts[i:i + 4] for i in range(0, len(courts), 4)]
        for g in G:
            T = [L[k].rstrip(' .!') for k in g]; T = [NB[int(t)] if t.isdigit() else t for t in T]; phrase = 'Allez, on y va. ' + ' '.join(t[0].upper() + t[1:] + ('.' if tour % 2 == 0 else ' !') for t in T)
            graine = int(clef(phrase)[:6], 16) + tour; torch.manual_seed(graine); x = c.generate(phrase, language_id='fr', exaggeration=.5, cfg_weight=.3 + .1 * (tour % 3), temperature=.7).numpy().squeeze()
            p = SR // 100; e = np.sqrt([np.mean(x[k:k + p] ** 2) for k in range(0, len(x) - p, p)]); m = np.r_[0, (e < max(.004, e.max() * .035)).astype(int), 0]; q = np.diff(m); R = [(A, B) for A, B in zip(np.where(q > 0)[0], np.where(q < 0)[0]) if B - A >= 8 and A > 15 and B < len(e) - 6]
            fin = [A for A, B in zip(np.where(q > 0)[0], np.where(q < 0)[0]) if B >= len(e) - 1]; fin = fin[0] if fin else len(e)
            if len(R) < len(g): print('--', phrase, len(R), flush=True); continue
            R = sorted(sorted(R, key=lambda r: r[0] - r[1])[:len(g)]) if len(g) > 1 else [R[0]] if len(R) == 1 else [max(R[:2], key=lambda r: r[1] - r[0])]
            for i, k in enumerate(g):
                A = R[i][1] * p - 700; B = R[i + 1][0] * p + 1400 if i + 1 < len(g) else min(len(x), fin * p + 1400); y = x[max(0, A):B].copy()
                if len(y) < 3000: continue
                y[:240] *= np.linspace(0, 1, 240); y[-1000:] *= np.linspace(1, 0, 1000); lu = lire(y); note = difflib.SequenceMatcher(None, net(T[i]), net(lu)).ratio(); d = (len(y) - 2100) / SR
                f = f'{D}/{clef(k)}-{graine}'; sf.write(f + '.wav', y, SR); json.dump({'k': k, 't': L[k].rstrip(' .!'), 'note': note, 'd': d, 'lu': lu}, open(f + '.json', 'w')); print(tour, f'{note:.2f} {d:.2f}s {T[i]} -> {lu}', flush=True)
    print('FINI', flush=True)
def unir():
    import librosa
    out = {}; mal = []
    for k in L:
        P = prises(k)
        if not P: mal.append((k, 'aucune prise')); continue
        for p in P:
            x, sr = librosa.load(p['f'], sr=16000); h = librosa.yin(x, fmin=60, fmax=300, sr=sr); r = librosa.feature.rms(y=x)[0][:len(h)]; p['hz'] = float(np.median(h[r > r.max() * .3])); p['total'] = p['note'] * 3 - abs(np.log2(p['hz'] / 98)) * .6 - abs(np.log(p['d'] / vise(p['t']))) * .5
        p = max(P, key=lambda p: p['total']); 
        if not bonne(p): mal.append((k, p['lu'], round(p['note'], 2), round(p['d'], 2)))
        court = .62 if k.isdigit() and int(k) < 21 else .74 if k.isdigit() else 9; v = min(1.22, max(1, p['d'] / court)); s = tempfile.mktemp('.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p['f'], '-af', f'silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,atempo={v:.3f},highpass=f=75,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=4dB,apad=pad_dur=3,loudnorm=I=-15:TP=-1.5:LRA=4,aresample=24000,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ac', '1', '-b:a', '48k', s], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', s], capture_output=True, text=True).stdout); out[k] = [round(d, 3), base64.b64encode(open(s, 'rb').read()).decode()]; os.remove(s)
    json.dump(out, open(sys.argv[3], 'w')); print(len(out), 'sons sur', len(L), os.path.getsize(sys.argv[3]) // 1000, 'Ko'); print('à refaire :', *mal, sep='\n')
if __name__ == '__main__': {'dire': dire, 'unir': unir}[sys.argv[1]]()
