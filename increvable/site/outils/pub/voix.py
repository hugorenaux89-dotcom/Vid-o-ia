"""Voix de la pub (Piper, « gilles », CC0) : python3 voix.py <gilles.onnx> <dossier> <part/total>. Plusieurs prises, relues par Whisper, la mieux comprise est gardée."""
import sys, wave, os, re, subprocess, unicodedata, difflib, json, numpy as np
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
L = [("a", "Tu n'iras jamais au niveau dix.", 2.7), ("b", "Au début, tu vas galérer.", 2.6), ("c", "Mais tu vas revenir plus fort !", 2.0), ("d1", "Les barres tombent.", 1.9), ("d2", "Tu suis le rythme.", 2.0), ("e", "Il y a cinq disciplines.", 2.4), ("f", "Dix niveaux, de débutant, à increvable.", 4.4), ("g", "Cinquante logos à gagner.", 2.3), ("h1", "Tu grimpes la montagne.", 1.85), ("h2", "Tu remplis ta salle des trophées.", 1.95), ("h3", "Tu apprends chaque mouvement.", 1.9), ("h4", "Et tu défies tes amis.", 1.85), ("i", "Moins d'une minute par séance. Zéro excuse.", 3.6), ("j", "Et à la fin, tu deviens increvable.", 2.9), ("k", "Et toi, tu vas jusqu'où ?", 2.4)]
a, n = map(int, sys.argv[3].split('/')); v = PiperVoice.load(sys.argv[1]); m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=1); SR = 22050
net = lambda s: re.sub('[^a-z]', '', unicodedata.normalize('NFD', s.lower().replace('50', 'cinquante').replace('10', 'dix').replace('5 ', 'cinq ').replace('0 ', 'zero ')).encode('ascii', 'ignore').decode())
for k, t, maxi in L[a::n]:
    best = None
    for i in range(7):
        f = f'{sys.argv[2]}/tmp-{k}.wav'
        with wave.open(f, 'wb') as w: v.synthesize_wav(t, w, syn_config=SynthesisConfig(length_scale=[1, .95, 1.05, .9, 1, .95, .88][i], noise_scale=.35 + .07 * i, noise_w_scale=.5))
        x = np.frombuffer(wave.open(f).readframes(10**8), np.int16).astype(np.float32) / 32768; os.remove(f); q = np.where(np.abs(x) > .02)[0]; x = x[max(0, q[0] - 400):q[-1] + 1800]; d = len(x) / SR
        y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype(np.float32); lu = ''.join(s.text for s in m.transcribe(np.r_[np.zeros(4000, np.float32), y, np.zeros(6000, np.float32)], language='fr', beam_size=2)[0]).strip(); note = difflib.SequenceMatcher(None, net(t), net(lu)).ratio() - max(0, d - maxi) * .6
        if best is None or note > best[0]: best = (note, x, lu, d)
        if note > .97: break
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'aresample=44100,highpass=f=75,equalizer=f=130:t=q:w=1:g=3,equalizer=f=3200:t=q:w=1.2:g=4,acompressor=threshold=-22dB:ratio=4:attack=4:release=90:makeup=6dB,loudnorm=I=-14:TP=-1.5:LRA=5,aresample=44100', f'{sys.argv[2]}/voix-{k}.wav'], input=best[1].tobytes(), check=True); print(f'{best[0]:.2f} {best[3]:.2f}s/{maxi} {t} -> {best[2]}', flush=True)
