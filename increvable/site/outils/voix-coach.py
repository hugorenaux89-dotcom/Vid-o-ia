"""Fabrique public/voix.json : la voix de l'appli, une voix libre et naturelle, générée hors ligne.
   Modèle : Chatterbox Multilingual (licence MIT). Timbre : outils/voix/reference.wav, dite par la voix Piper « gilles » (enregistrements CC0).
   python3 voix-coach.py dire <dossier> <part/total> [mots séparés par |]   puis   python3 voix-coach.py unir <dossier> <sortie.json>
   Un mot seul est mal dit : on en dit plusieurs dans une même phrase, Whisper dit où est chaque mot, on découpe, il relit chaque morceau, et la meilleure prise est gardée."""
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
def bonne(p): return (p['note'] >= .9 or p.get('ctx', 0) >= .93 and p['note'] >= .6) and .5 < p['d'] / vise(p['t']) < 1.7
def ranger(mots, T):   # quel morceau de la phrase entendue correspond à chaque mot voulu (dans l'ordre)
    n, m = len(mots), len(T); S = [[-9] * (n + 1) for _ in range(m + 1)]; V = {}; S[0] = [0] * (n + 1)
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            S[i][j] = S[i][j - 1]; V[i, j] = V.get((i, j - 1))
            for g in range(max(0, j - len(T[i - 1].split()) - 3), j):
                s = difflib.SequenceMatcher(None, net(T[i - 1]), net(' '.join(x[0] for x in mots[g:j]))).ratio() + S[i - 1][g]
                if s > S[i][j]: S[i][j] = s; V[i, j] = (g, j)
    R = []; j = n
    for i in range(m, 0, -1):
        v = V.get((i, j)); R.append(v); j = v[0] if v else j
    return R[::-1]
def dire():
    import torch; torch.set_num_threads(4); _l = torch.load; torch.load = lambda *a, **k: _l(*a, **{**k, 'map_location': 'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
    from faster_whisper import WhisperModel
    w = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4); c = C.from_pretrained(device=torch.device('cpu')); c.prepare_conditionals(ICI + '/voix/reference.wav', exaggeration=.5); SR = c.sr; p = SR // 200
    a, n = map(int, sys.argv[3].split('/')); K = sys.argv[4].split('|') if len(sys.argv) > 4 else list(L)
    seize = lambda x: np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype(np.float32)
    TOUS = 'Les nombres : ' + ', '.join(NB[1:]) + '.'   # un mot tout seul est dur à reconnaître : on dit à Whisper qu'il s'agit d'un nombre, à lui de trouver lequel
    def lire(y, nb): x = seize(y); x = np.concatenate([np.zeros(6400, np.float32), x / (abs(x).max() + 1e-6) * .8, np.zeros(8000, np.float32)]); return ''.join(z.text for z in w.transcribe(x, language='fr', beam_size=5, temperature=0, initial_prompt=TOUS if nb else 'Exercices : pompes, squats, dips, abdos, tractions, fentes, planche.')[0]).strip()
    for tour in range(8):
        reste = [k for k in K if sum(map(bonne, prises(k))) < (2 if tour < 3 else 1)]; G = []
        for z in range(0, 30, 10):   # les nombres se disent en comptant
            if any(str(i) in reste for i in range(z + 1, z + 11)): G.append([str(i) for i in range(z + 1, z + 11)])
        autres = [k for k in reste if not k.isdigit()]; random.seed(100 + tour); random.shuffle(autres); G += [autres[i:i + 5] for i in range(0, len(autres), 5)]
        if not G: break
        for ig, g in enumerate(G):
            if ig % n != a: continue
            T = [L[k].rstrip(' .!') for k in g]; T = [NB[int(t)] if t.isdigit() else t for t in T]; nb = g[0].isdigit()
            phrase = 'Allez, on compte ensemble. ' + ', '.join(T) + '.' if nb else 'Allez, on y va ensemble. ' + ' '.join(t[0].upper() + t[1:] + ('.' if tour % 2 == 0 else ' !') for t in T)
            graine = int(clef(phrase)[:6], 16) + tour; brut = f'{D}/phrase-{graine}.npy'
            if os.path.exists(brut): x = np.load(brut)
            else: torch.manual_seed(graine); x = c.generate(phrase, language_id='fr', exaggeration=.5, cfg_weight=.3 + .1 * (tour % 3), temperature=.6).numpy().squeeze(); np.save(brut, x)
            mots = [(re.sub(r'[^\w\s\'’-]', '', m.word).strip(), m.start, m.end) for z in w.transcribe(seize(x), language='fr', word_timestamps=True, temperature=0)[0] for m in z.words]; mots = [m for m in mots if m[0]]
            e = np.sqrt([np.mean(x[i:i + p] ** 2) for i in range(0, len(x) - p, p)]); e = np.convolve(e, np.ones(3) / 3, 'same')
            sourd = max(.0025, e.max() * .03)
            def debut(j):   # dernier silence juste avant le mot j
                if j >= len(mots): return len(e)
                u = int(max(0, (mots[j - 1][1] + mots[j - 1][2]) / 2 if j else 0, mots[j][1] - .35) * 200); v = max(u + 2, min(len(e), int((mots[j][1] + .08) * 200))); q = np.where(e[u:v] < sourd)[0]; return u + int(q[-1] if len(q) else np.argmin(e[u:v]))
            for i, v in enumerate(ranger(mots, T)):
                if not v: continue
                k = g[i]; A = debut(v[0]); B = debut(v[1])
                while A < B - 20 and e[A] < e.max() * .012: A += 1
                while B > A + 20 and e[B - 1] < e.max() * .015: B -= 1
                y = x[max(0, A * p - 500):B * p + 900].copy()
                if len(y) < 3500: continue
                y[:200] *= np.linspace(0, 1, 200); y[-700:] *= np.linspace(1, 0, 700); lu = lire(y, nb); note = difflib.SequenceMatcher(None, net(T[i]), net(lu)).ratio(); d = (len(y) - 1400) / SR
                f = f'{D}/{clef(k)}-{graine}'; sf.write(f + '.wav', y, SR); ctx = difflib.SequenceMatcher(None, net(T[i]), net(' '.join(m[0] for m in mots[v[0]:v[1]]))).ratio(); json.dump({'k': k, 't': L[k].rstrip(' .!'), 'note': note, 'ctx': ctx, 'd': d, 'lu': lu}, open(f + '.json', 'w')); print(tour, f'{note:.2f} {d:.2f}s {T[i]} -> {lu}', flush=True)
    print('FINI', flush=True)
def relire():   # rejuge les prises déjà faites, avec un modèle plus fort
    from faster_whisper import WhisperModel
    w = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4); lu = {}
    for f in sorted(glob.glob(D + '/phrase-*.npy')): lu[f.split('-')[-1][:-4]] = re.sub(r"[^\w\s'’-]", '', ''.join(z.text for z in w.transcribe(np.interp(np.arange(0, len(np.load(f)), 1.5), np.arange(len(np.load(f))), np.load(f)).astype(np.float32), language='fr', temperature=0)[0])).split(); print(lu[f.split('-')[-1][:-4]], flush=True)
    for f in glob.glob(D + '/*-*.json'):
        j = json.load(open(f)); M = lu[f[:-5].split('-')[-1]]; t = NB[int(j['t'])] if j['t'].isdigit() else j['t']; n = len(t.split()); x, sr = sf.read(f[:-5] + '.wav'); x = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x).astype(np.float32); x = np.concatenate([np.zeros(6400, np.float32), x / (abs(x).max() + 1e-6) * .8, np.zeros(8000, np.float32)])
        r = lambda s: difflib.SequenceMatcher(None, net(t), net(s)).ratio(); j['ctx'] = max(r(' '.join(M[i:i + q])) for i in range(len(M)) for q in range(1, n + 3))
        j['lu'] = ''.join(z.text for z in w.transcribe(x, language='fr', temperature=0, initial_prompt='Les nombres : ' + ', '.join(NB[1:]) + '.' if j['k'].isdigit() else 'Exercices : pompes, squats, dips, abdos, tractions, fentes, planche.')[0]).strip(); j['note'] = r(j['lu']); json.dump(j, open(f, 'w')); print(f"{j['note']:.2f} {j['ctx']:.2f} {j['d']:.2f}s {t} -> {j['lu']}", flush=True)
def serrer(p):   # enlève le souffle avant, après, et les trous trop longs
    x, sr = sf.read(p['f']); n = sr // 100; e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)]); s = e.max() * .06; q = np.where(e > s)[0]; a, b = max(0, q[0] - 4), min(len(e), q[-1] + 9); trou = 30 if '.' in p['t'] or ',' in p['t'] else 14; G = []; v = 0
    for i in range(a, b):
        v = v + 1 if e[i] <= s and i < q[-1] else 0
        if v <= trou: G.append(x[i * n:(i + 1) * n])
        elif v == trou + 1: G[-1] = G[-1] * np.linspace(1, 0, n)
    y = np.concatenate(G); y[:200] *= np.linspace(0, 1, 200); y[-900:] *= np.linspace(1, 0, 900); p['f'] = p['f'][:-4] + '.serre'; sf.write(p['f'], y, sr, format='WAV'); p['d'] = len(y) / sr - .1; return p
def unir():
    import librosa
    out = {}; mal = []
    for k in L:
        P = prises(k)
        if not P: mal.append((k, 'aucune prise')); continue
        for p in map(serrer, P):
            x, sr = sf.read(p['f']); x = librosa.resample(x, orig_sr=sr, target_sr=16000); sr = 16000; h = librosa.yin(x, fmin=60, fmax=300, sr=sr); r = librosa.feature.rms(y=x)[0][:len(h)]; p['hz'] = float(np.median(h[r > r.max() * .3])); p['total'] = p['note'] * 3 + p.get('ctx', 0) - abs(np.log2(p['hz'] / 98)) * .6 - abs(np.log(p['d'] / vise(p['t']))) * .5
        p = max(P, key=lambda p: p['total']); 
        if not bonne(p): mal.append((k, p['lu'], round(p['note'], 2), round(p['d'], 2)))
        court = .62 if k.isdigit() and int(k) < 21 else .74 if k.isdigit() else 9; v = min(1.22, max(1, p['d'] / court)); s = tempfile.mktemp('.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p['f'], '-af', f'atempo={v:.3f},highpass=f=75,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=4dB,apad=pad_dur=3,loudnorm=I=-15:TP=-1.5:LRA=4,aresample=24000,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ac', '1', '-b:a', '48k', s], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', s], capture_output=True, text=True).stdout); out[k] = [round(d, 3), base64.b64encode(open(s, 'rb').read()).decode()]; os.remove(s)
    json.dump(out, open(sys.argv[3], 'w')); print(len(out), 'sons sur', len(L), os.path.getsize(sys.argv[3]) // 1000, 'Ko'); print('à refaire :', *mal, sep='\n')
if __name__ == '__main__': {'dire': dire, 'relire': relire, 'unir': unir}[sys.argv[1]]()
