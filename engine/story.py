"""Base commune des histoires de figurines : sous-titres, compteur, carte finale, pluie,
rendu parallèle vers ffmpeg et bande-son (musique en sections + bruitages)."""
import math
import os
import random
import subprocess
import tempfile
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from engine import music as M
from engine.core import H, W, Camera, Canvas, clamp, composite, hash01, lerp, make_background, seg, smooth, \
    text_layer_lines, wrap

FPS = 30
SFX_DIR = os.path.join(os.path.dirname(__file__), "..", "assets", "sfx")


class Story:
    duration = 40.0
    captions = []          # [(t0, t1, texte)]
    title_t = None         # début de la carte finale
    title_lines = []       # ["LIGNE 1", "LIGNE 2"]
    title_sub = ""
    reflect = True
    horizon = True
    bg_dim = 1.0
    music = {}             # {"tension":, "build":, "silence":, "climax":, "outro":}
    accent = (255, 120, 40)

    # --- à surcharger
    def prepare(self):
        pass

    def camera(self, t):
        return (0, 250, 1.3)

    def draw(self, cv, t):
        pass

    def counter(self, t):
        return None

    def rain(self, t):
        return 0.0

    def bg_boost(self, t):
        return 0.0

    def extra_glow(self, t, cam):
        return None

    def events(self):
        return []

    # --- utilitaires de dessin communs
    def draw_rain(self, cv, t, amount):
        if amount <= 0.01:
            return
        for i in range(int(170 * amount)):
            sp = 2200 + 900 * hash01(i, 7)
            x0 = hash01(i, 8) * (W + 300) - 150
            y0 = (hash01(i, 9) * (H + 400) + t * sp) % (H + 400) - 200
            ln = 40 + 50 * hash01(i, 10)
            c = int((45 + 60 * hash01(i, 11)) * amount)
            cv.d.line([(x0 * 2, y0 * 2), ((x0 - ln * 0.18) * 2, (y0 + ln) * 2)], fill=(c, c, c), width=2)

    def draw_dust(self, cv, t):
        for i in range(60):
            sx = (hash01(i, 1) * W + 12 * math.sin(t * 0.3 + i)) * 2
            sy = ((hash01(i, 2) * H - t * (8 + 14 * hash01(i, 3))) % H) * 2
            r = 1.5 + 2.5 * hash01(i, 4)
            c = int(40 + 50 * hash01(i, 5))
            cv.d.ellipse([sx - r, sy - r, sx + r, sy + r], fill=(c, c, c))

    def spotlight(self, cam, x, y_top_world, y_feet_world, strength):
        if strength <= 0.01:
            return None
        hx, hy = cam.to_screen(x, y_top_world)
        fx, fy = cam.to_screen(x, y_feet_world)
        q = Image.new("L", (W // 4, H // 4), 0)
        dq = ImageDraw.Draw(q)
        dq.polygon([((hx - 30) / 4, 0), ((hx + 30) / 4, 0), ((fx + 120) / 4, fy / 4), ((fx - 120) / 4, fy / 4)], fill=255)
        q = q.filter(ImageFilter.GaussianBlur(10)).resize((W, H), Image.BILINEAR)
        return (np.asarray(q).astype(np.float32) / 255.0 * 0.32 * strength)[:, :, None]

    # --- rendu d'une image
    def frame(self, f, bg):
        t = f / FPS
        cam = Camera(*self.camera(t))
        cv = Canvas(cam)
        self.draw_dust(cv, t)
        self.draw(cv, t)
        self.draw_rain(cv, t, self.rain(t))
        timg = Image.new("RGB", (W, H), (0, 0, 0))
        for (a, b, txt) in self.captions:
            if a <= t < b:
                lines = wrap(txt, 22)
                alpha = smooth(seg(t, a, a + 0.15)) * (1 - smooth(seg(t, b - 0.35, b)))
                text_layer_lines(timg, lines, 395, 58, reveal=(t - a) * 34, alpha=alpha)
        c = self.counter(t)
        if c and (self.title_t is None or t < self.title_t):
            a = 1.0 if self.title_t is None else 1 - smooth(seg(t, self.title_t - 0.5, self.title_t))
            text_layer_lines(timg, [c], 225, 36, col=(200, 200, 200), weight="Bold", alpha=a)
            dd = ImageDraw.Draw(timg)
            cc = int(120 * a)
            half = 18 * len(c) / 2 + 30
            dd.line([(W / 2 - half - 90, 225), (W / 2 - half, 225)], fill=(cc, cc, cc), width=2)
            dd.line([(W / 2 + half, 225), (W / 2 + half + 90, 225)], fill=(cc, cc, cc), width=2)
        fg = cv.img
        extra = self.extra_glow(t, cam)
        if self.title_t is not None and t >= self.title_t:
            a = smooth(seg(t, self.title_t, self.title_t + 0.7))
            tsz = 128 if max(len(x) for x in self.title_lines) <= 12 else 100
            sub_y = max(1080, 860 + tsz * 1.3 * (len(self.title_lines) - 1) / 2 + tsz / 2 + 75)
            text_layer_lines(timg, self.title_lines, 860, tsz,
                             alpha=a, line_h=1.1)
            a2 = smooth(seg(t, self.title_t + 1.4, self.title_t + 2.1))
            if self.title_sub:
                sl = wrap(self.title_sub, 34)
                text_layer_lines(timg, sl, sub_y + 26 * (len(sl) - 1), 40, col=(190, 190, 190), weight="Medium", alpha=a2)
            k = 1 - 0.75 * smooth(seg(t, self.title_t - 0.2, self.title_t + 0.8))
            fg = Image.eval(fg, lambda v: int(v * k))
            if extra is not None:
                extra = extra * k
        bright = smooth(seg(t, 0.0, 0.8)) * (1 - smooth(seg(t, self.duration - 1.0, self.duration)))
        if self.bg_dim != 1.0:
            bg = bg * self.bg_dim
        return composite(bg, fg, cam, extra_glow=extra, brightness=bright, bg_boost=self.bg_boost(t),
                         reflect=self.reflect, grain_seed=f, text_img=timg,
                         horizon=self.horizon)


# ------------------------------------------------------------------ rendu parallèle
_STORY = None
_BG = None


def _init(story):
    global _STORY, _BG
    _STORY = story
    _BG = make_background()


def _work(f):
    return _STORY.frame(f, _BG).tobytes()


def render(story, out_path, jobs=None, seed=0):
    story.prepare()
    n = int(story.duration * FPS)
    tmp = tempfile.mkdtemp()
    wav = os.path.join(tmp, "audio.wav")
    make_soundtrack(story, wav, seed)
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
           "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-maxrate", "6M",
           "-bufsize", "12M", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac",
           "-b:a", "192k", "-ar", "44100", "-shortest", "-movflags", "+faststart", out_path]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with Pool(jobs or os.cpu_count(), initializer=_init, initargs=(story,)) as pool:
        for buf in pool.imap(_work, range(n), chunksize=4):
            proc.stdin.write(buf)
    proc.stdin.close()
    proc.wait()
    os.remove(wav)
    os.rmdir(tmp)


def preview(story, times, out_dir):
    story.prepare()
    bg = make_background()
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for t in times:
        p = os.path.join(out_dir, f"prev_{t:05.1f}.jpg")
        story.frame(int(t * FPS), bg).save(p, quality=88)
        paths.append(p)
    return paths


# ------------------------------------------------------------------ bande-son
_sfx_cache = {}


def sfx(name):
    if name not in _sfx_cache:
        wav = os.path.join(tempfile.gettempdir(), f"vidoia_{name}.wav")
        if not os.path.exists(wav):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(SFX_DIR, name + ".mp3"), "-ac", "2",
                            "-ar", str(M.SR), wav], check=True)
        _sfx_cache[name] = M.load_wav(wav)
    return _sfx_cache[name]


def clink(vel=0.6, seed=0):
    n = int(0.5 * M.SR)
    t = np.arange(n) / M.SR
    rng = np.random.default_rng(seed)
    out = np.zeros(n)
    for f in (1850, 2630, 3410, 4720):
        f *= 1 + rng.uniform(-0.04, 0.04)
        out += np.sin(2 * np.pi * f * t) * np.exp(-t * rng.uniform(9, 16))
    nz = rng.normal(0, 1, n) * np.exp(-t * 60)
    out = (out * 0.18 + nz * 0.35) * vel
    th = M.thud(0.6 * vel)
    out[: len(th)] += th
    return out


def footstep(vel=0.3, seed=0):
    n = int(0.12 * M.SR)
    t = np.arange(n) / M.SR
    rng = np.random.default_rng(seed)
    nz = M.lowpass_fast(rng.normal(0, 1, n), 1800) * np.exp(-t * 45)
    return nz * vel


def sparkle(vel=0.5):
    n = int(2.5 * M.SR)
    t = np.arange(n) / M.SR
    out = np.zeros(n)
    for i, f in enumerate([1760, 2217, 2637, 3520, 2960, 4186]):
        st = int(i * 0.07 * M.SR)
        tt = t[: n - st]
        out[st:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 3.5) * 0.15
    return out * vel


PROGS = [
    [("A2", ["A3", "C4", "E4"]), ("F2", ["F3", "A3", "C4"]), ("C3", ["C3", "E3", "G3"]), ("G2", ["G3", "B3", "D4"])],
    [("D2", ["D3", "F3", "A3"]), ("Bb1", ["Bb2", "D3", "F3"]), ("F2", ["F3", "A3", "C4"]), ("C2", ["C3", "E3", "G3"])],
    [("E2", ["E3", "G3", "B3"]), ("C2", ["C3", "E3", "G3"]), ("G2", ["G3", "B3", "D4"]), ("D2", ["D3", "F#3", "A3"])],
    [("C2", ["C3", "Eb3", "G3"]), ("Ab1", ["Ab2", "C3", "Eb3"]), ("Eb2", ["Eb3", "G3", "Bb3"]), ("Bb1", ["Bb2", "D3", "F3"])],
]


def make_soundtrack(story, out_wav, seed=0):
    N = M.note_freq
    rng = random.Random(seed)
    dur = story.duration
    plan = dict(tension=dur * 0.25, build=dur * 0.5, silence=dur * 0.68, climax=dur * 0.72, outro=dur * 0.9)
    plan.update(story.music)
    prog = PROGS[seed % len(PROGS)]
    bpm = rng.choice([76, 80, 84])
    BAR = 4 * 60 / bpm
    BEAT = BAR / 4
    mus = M.Track(dur + 2)
    nb = int(dur / BAR) + 2
    for b in range(nb):
        t0 = b * BAR
        bass, tones = prog[b % 4]
        fb, ft = N(bass), [N(x) for x in tones]
        if t0 >= plan["outro"]:
            break
        sec = ("intro" if t0 < plan["tension"] else "tension" if t0 < plan["build"] else
               "build" if t0 < plan["silence"] else "silence" if t0 < plan["climax"] else "climax")
        if sec == "intro":
            for i in range(8):
                pat = [ft[0], ft[2], ft[0] * 2, ft[1] * 2, ft[0] * 2, ft[1] * 2, ft[0] * 2, ft[2]]
                mus.add(t0 + i * BEAT / 2, M.piano(pat[i], 2.2, 0.32 * (1 if i % 4 == 0 else 0.75)), pan=-0.2 + 0.4 * (i % 2))
            mus.add(t0, M.pad(ft, BAR + 1.5, 0.06, attack=1.0, cutoff=900))
        elif sec == "tension":
            mus.add(t0, M.pad([fb, fb * 2] + ft, BAR + 2, 0.11, attack=1.5, cutoff=700, vibrato=0.002))
            for k in range(4):
                mus.add(t0 + k * BEAT, M.piano(ft[k % 3] * 2, 2.0, 0.24))
            for k in (0, 2):
                mus.add(t0 + k * BEAT, M.kick(0.5, 70, 40, 0.4))
                mus.add(t0 + k * BEAT + 0.24, M.kick(0.32, 70, 40, 0.4))
        elif sec == "build":
            g = clamp((t0 - plan["build"]) / max(1, plan["silence"] - plan["build"]))
            mus.add(t0, M.pad([fb, fb * 2] + ft + [ft[0] * 2], BAR + 1.5, 0.12 + 0.12 * g, attack=0.6,
                              cutoff=900 + 1600 * g, vibrato=0.003))
            for i in range(8):
                pat = [ft[0], ft[2], ft[0] * 2, ft[1] * 2, ft[0] * 4, ft[1] * 2, ft[0] * 2, ft[2]]
                mus.add(t0 + i * BEAT / 2, M.piano(pat[i], 2.0, (0.3 + 0.12 * g) * (1 if i % 4 == 0 else 0.75)))
            for k in range(4):
                mus.add(t0 + k * BEAT, M.tom(0.35 + 0.35 * g, 90 if k % 2 == 0 else 120))
            mus.add(t0, M.kick(0.8))
            mus.add(t0 + 2 * BEAT, M.snare(0.25 + 0.3 * g))
        elif sec == "climax":
            mus.add(t0, M.pad([fb / 2, fb, fb * 2] + ft + [f * 2 for f in ft], BAR + 1.2, 0.3, attack=0.15,
                              cutoff=2600, vibrato=0.004))
            for i in range(16):
                pat = [ft[0], ft[2], ft[0] * 2, ft[1] * 2, ft[0] * 4, ft[1] * 2, ft[0] * 2, ft[2]]
                mus.add(t0 + i * BEAT / 4, M.piano(pat[i % 8] * 2, 1.5, 0.4 * (1 if i % 4 == 0 else 0.7)))
            for k in range(4):
                mus.add(t0 + k * BEAT, M.kick(1.0 if k % 2 == 0 else 0.6))
                mus.add(t0 + k * BEAT, M.tom(0.5, 80))
            mus.add(t0 + BEAT, M.snare(0.6))
            mus.add(t0 + 3 * BEAT, M.snare(0.6))
            mus.add(t0, M.piano(fb, BAR, 0.8))
            mel = [ft[0] * 4, ft[2] * 2, ft[1] * 4, ft[0] * 4]
            for i, f in enumerate(mel):
                mus.add(t0 + i * BEAT, M.piano(f, 2.5, 0.55), pan=0.1)
    # silence + montée avant l'apogée
    if plan["climax"] - plan["silence"] > 0.5:
        mus.add(plan["silence"], M.riser(plan["climax"] - plan["silence"], 0.55))
        mus.add(plan["silence"], M.pad([N("A1"), N("E2")], plan["climax"] - plan["silence"] + 0.5, 0.1, attack=0.3, cutoff=400))
    # résolution
    o = plan["outro"]
    bass, tones = prog[0]
    for i, nm in enumerate([bass] + tones + [tones[0][:-1] + str(int(tones[0][-1]) + 1)]):
        mus.add(o + i * 0.12, M.piano(N(nm), 5.0, 0.45))
    mus.add(o, M.pad([N(bass)] + [N(x) for x in tones], max(2.0, dur - o + 1), 0.12, attack=0.3, release=2.5, cutoff=1500))
    mus_r = M.reverb(mus.buf, 2.8, 0.32, seed=seed % 50)

    fx = M.Track(dur + 2)
    rain_spans = []
    for e in story.events():
        ty, t, g = e["type"], e["t"], e.get("gain", 1.0)
        if ty == "thud":
            fx.add(t, M.thud(0.5 * g))
        elif ty == "thud_big":
            fx.add(t, M.thud(0.9 * g))
            fx.add(t, M.kick(0.4 * g))
        elif ty == "clink":
            fx.add(t, clink(0.6 * g, int(t * 100)))
        elif ty == "step":
            fx.add(t, footstep(0.25 * g, int(t * 100)))
        elif ty == "sparkle":
            fx.add(t, sparkle(0.8 * g))
        elif ty == "rain":
            rain_spans.append((t, e["end"]))
        elif ty in ("thunder", "impact", "whoosh", "hiss"):
            off = {"impact": -0.05, "whoosh": -0.15}.get(ty, 0)
            fx.add(t + off, sfx(ty), {"thunder": 0.75, "impact": 0.9, "whoosh": 0.7, "hiss": 0.7}[ty] * g)
    for t0, t1 in rain_spans:
        rain = sfx("rain")
        tr = M.Track(dur + 2)
        t = t0
        while t < t1:
            s = rain.copy()
            fade = int(1.0 * M.SR)
            ramp = np.linspace(0, 1, fade)[:, None]
            s[:fade] *= ramp
            s[-fade:] *= ramp[::-1]
            tr.add(t, s)
            t += len(rain) / M.SR - 1.0
        tt = np.arange(len(tr.buf)) / M.SR
        env = np.clip((tt - t0) / 1.5, 0, 1) * np.clip((t1 - tt) / 3.0, 0, 1)
        fx.buf += tr.buf * (env * 0.45)[:, None]
    n = int(dur * M.SR)
    mix = (mus_r * 0.85 + fx.buf * 0.9)[:n]
    tt = np.arange(n) / M.SR
    mix *= np.clip((dur - tt) / 1.5, 0, 1)[:, None] * np.clip(tt / 0.3, 0, 1)[:, None]
    mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.6) / np.tanh(1.6) * 0.89
    M.save_wav(out_wav, mix)
