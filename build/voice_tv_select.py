"""Choisit la meilleure prise de chaque réplique (transcription la plus fidèle, puis la plus courte),
puis mastering léger « voix télé » : on garde le naturel (pas de déformation de hauteur).
Sortie : assets/voice_tv/<ligne>.wav
"""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.environ.get("SEL_RAW") or os.path.join(ROOT, "assets", "voice_tv", "raw")
OUT = os.environ.get("SEL_OUT") or os.path.join(ROOT, "assets", "voice_tv")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# lecture des répliques sans importer chatterbox
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "voice_tv.py")).read()
LINES = eval(src[src.index("LINES = {") + 8: src.index("}\nSTYLE") + 1])
if os.environ.get("QUIZ"):
    import json as _json
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from timeline import voice_lines as _vl
    LINES = _vl(_json.load(open(os.environ["QUIZ"])))

TRIM = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse")
# voix de présentateur : coupe-bas, un peu de corps, présence, compression douce, pas de déformation
MASTER = ("highpass=f=70,equalizer=f=120:t=q:w=1:g=2,equalizer=f=300:t=q:w=1.2:g=-1.5,"
          "equalizer=f=3000:t=q:w=1.5:g=3,equalizer=f=10000:t=q:w=1:g=1.5,"
          "acompressor=threshold=-18dB:ratio=3:attack=5:release=80:makeup=3dB,deesser=i=0.3")
TEMPO = float(os.environ.get("TV_TEMPO", "1.08"))  # débit d'animateur, sans changer la hauteur


def norm(s):
    s = s.replace("-z-", " ")  # graphie de liaison forcée (« fans-z-auront »)
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.replace("%", " pour cent ")
    try:
        from num2words import num2words
        s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="fr") + " ", s)
    except ImportError:
        s = s.replace("10", "dix")
    return re.sub(r"[^a-z ]", " ", s).split()


_ASR = None


def _local_words(path):
    """Transcription locale (Whisper small, gratuit, illimité) avec horodatage par mot."""
    global _ASR
    if _ASR is None:
        import torch, transformers
        transformers.logging.set_verbosity_error()
        torch.set_num_threads(os.cpu_count() or 4)
        _ASR = transformers.pipeline("automatic-speech-recognition", model="openai/whisper-small", device="cpu")
    r = _ASR(path, return_timestamps="word", generate_kwargs={"language": "french", "task": "transcribe"})
    return [dict(text=c["text"], end=c["timestamp"][1] or c["timestamp"][0], type="word") for c in r.get("chunks", [])]


def stt_words(path):
    if os.environ.get("STT", "local") == "local":
        return _local_words(path)
    r = subprocess.run(["curl", "-s", "-m", "60", "-F", "model_id=scribe_v1", "-F", "language_code=fr",
                        "-F", "tag_audio_events=false", "-F", f"file=@{path}",
                        "https://api.elevenlabs.io/v1/speech-to-text"], capture_output=True, text=True).stdout
    try:
        d = json.loads(r)
        return [w for w in d.get("words", []) if w.get("type") == "word"]
    except Exception:
        return []


def cut_after_expected(path, text):
    """Coupe ce que le modèle a « inventé » après la dernière parole attendue."""
    words = stt_words(path)
    exp = norm(text)
    heard = [(norm(w["text"]), w) for w in words]
    best_end, best_score, best_heard = None, -1, ""
    acc = []
    for i, (toks, w) in enumerate(heard):
        acc += toks
        sc = difflib.SequenceMatcher(None, "".join(exp), "".join(acc)).ratio()  # comparaison lettre à lettre
        if sc > best_score + 1e-9:
            best_score, best_end, best_heard = sc, w["end"], " ".join(acc)
    if best_end is None:
        return 0.0, "", None
    fillers = {"euh", "heu", "hum", "bah", "ben", "hein"}
    if any(t in fillers and t not in exp for t in best_heard.split()):
        best_score -= 0.3  # hésitation : prise refusée
    return best_score, best_heard, best_end


def stt(path):
    r = subprocess.run(["curl", "-s", "-m", "60", "-F", "model_id=scribe_v1", "-F", "language_code=fr",
                        "-F", "tag_audio_events=false", "-F", f"file=@{path}",
                        "https://api.elevenlabs.io/v1/speech-to-text"], capture_output=True, text=True).stdout
    try:
        return json.loads(r).get("text") or ""
    except Exception:
        return ""


def cache_key(text, style):
    import hashlib
    return hashlib.sha1(f"{text}|{style}|{TEMPO}".encode()).hexdigest()[:16]


def ffmpeg(i, o, af):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", i, "-af", af, "-ar", "44100", "-ac", "1", o], check=True)


def whisperize(path_in, path_out):
    import pyworld as pw
    x, fs = sf.read(path_in)
    x = x.astype(np.float64)
    f0, t = pw.harvest(x, fs, f0_floor=60, f0_ceil=400, frame_period=5.0)
    sp = pw.cheaptrick(x, f0, t, fs)
    ap = np.ones_like(pw.d4c(x, f0, t, fs))
    y = pw.synthesize(np.zeros_like(f0), sp, ap, fs, frame_period=5.0)
    sf.write(path_out, y / (np.abs(y).max() + 1e-9) * 0.9, fs)


def main():
    report = []
    only = set(sys.argv[1:])
    for name, (text, style) in LINES.items():
        if only and name not in only:
            continue
        if os.environ.get("SEL_MISSING") and not only and os.path.exists(os.path.join(OUT, name + ".wav")):
            continue
        takes = sorted(glob.glob(os.path.join(RAW, f"{name}_*.wav")))
        best = None
        for p in takes:
            if p.endswith(("_t.wav", "_w.wav", "_c.wav")):
                continue
            tmp = p.replace(".wav", "_t.wav")
            ffmpeg(p, tmp, TRIM)
            score, heard, end = cut_after_expected(tmp, text)
            if end is None:
                continue
            x, fs = sf.read(tmp)
            cut = p.replace(".wav", "_c.wav")
            n = min(len(x), int((end + 0.15) * fs))
            y = x[:n].copy(); f = int(0.04 * fs); y[-f:] *= np.linspace(1, 0, f)
            sf.write(cut, y, fs)
            d = n / fs
            key = (round(score, 2), -d)
            if best is None or key > best[0]:
                best = (key, cut, heard, d)
        if best is None:
            print("MANQUE", name); continue
        (score, _), tmp, heard, d = best
        out = os.path.join(OUT, name + ".wav")
        if style == "whisper":
            w = tmp.replace("_c.wav", "_w.wav")
            whisperize(tmp, w)
            ffmpeg(w, out, f"atempo={TEMPO},{MASTER},highpass=f=200,aecho=0.8:0.6:60:0.25,loudnorm=I=-17:TP=-2")
        else:
            ffmpeg(tmp, out, f"atempo={TEMPO},{MASTER},loudnorm=I=-14:TP=-1.5")
        d2 = len(sf.read(out)[0]) / 44100
        flag = "" if score >= 0.85 else "   <-- À REVOIR"
        print(f"{name:<22} {d2:4.2f}s  fidélité {score:.2f}  « {heard} »{flag}")
        if score >= 0.85 and os.environ.get("VOICE_CACHE"):
            import shutil
            os.makedirs(os.environ["VOICE_CACHE"], exist_ok=True)
            shutil.copy(out, os.path.join(os.environ["VOICE_CACHE"], cache_key(text, style) + ".wav"))
        report.append(dict(name=name, score=score, heard=heard, dur=d2))
    if not only and not os.environ.get("SEL_MISSING"):
        json.dump(report, open(os.path.join(OUT, "selection.json"), "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
