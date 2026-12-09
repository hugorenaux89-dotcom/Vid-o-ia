"""« Tomber » : un personnage court vers des murs de plus en plus hauts, tombe, se relève,
recommence, et finit par franchir le dernier mur."""
import math

from engine.actions import Actor
from engine.core import Pose
from engine.poses import lying_pose, run_pose
from engine.core import clamp, lerp, seg, smooth
from engine.story import Story

BW, BH, BP = 96, 26, 30


def bonk(h):
    """Saute vers le mur, le heurte, retombe sur le dos devant."""
    def fn(u, x0, x1, g0, g1, f, t):
        top = min(h * 0.7, 220) + 110
        hit_x = x0 + f * 55
        if u < 0.4:
            v = u / 0.4
            x = x0 + (hit_x - x0) * v
            y = 110 + (top - 110) * math.sin(v * math.pi / 2)
            return Pose((x, y), 15, 0, [(x + f * 60, y + 150), (x + f * 70, y + 150)],
                        [(x - f * 30, y - 80), (x + f * 20, y - 70)], f)
        v = smooth((u - 0.4) / 0.6)
        x = hit_x + (x1 - hit_x) * v
        y = top + (16 - top) * v
        tilt = -70 * v
        if v < 0.95:
            return Pose((x, max(y, 16)), tilt, 0, [(x - f * 40, y + 120), (x - f * 30, y + 140)],
                        [(x + f * 60, max(0, y - 60)), (x + f * 40, max(0, y - 80))], f)
        return lying_pose(x, 0, -f)
    return fn


class Falls(Story):
    def __init__(self, v):
        self.v = v
        self.captions = v["captions"]
        self.title_lines = v["title"]
        self.title_sub = v.get("sub", "")
        # murs : (x, nombre de blocs, étiquette, nombre d'échecs avant de passer)
        self.walls = v.get("walls", [(700, 3, "ÉCHEC", 1), (1500, 5, "REFUS", 2), (2300, 7, "DOUTE", 1),
                                     (3100, 10, "IMPOSSIBLE", 0)])

    def prepare(self):
        a = Actor(x=0)
        a.stand(2.2)
        self.falls = []      # temps des chutes
        self.ups = []
        for i, (wx, n, lab, fails) in enumerate(self.walls):
            h = n * BP
            last = i == len(self.walls) - 1
            for k in range(fails):
                a.run(wx - BW / 2 - 150, speed=470)
                land = wx - BW / 2 - 175
                a.custom(1.0, bonk(h), x1=land, thud_at=0.42)
                self.falls.append(a.t - 0.35)
                a.face(-1).lie(1.6 if (i == 1 and k == 1) else 0.9)
                a.getup(1.0 if k == 0 else 1.3)
                self.ups.append(a.t)
                # recule pour reprendre de l'élan
                a.walk(a.x - 180, speed=240).face(1).stand(0.25)
            a.run(wx - BW / 2 - 140, speed=500)
            if last:
                a.jump(wx, ground=h, d=1.2, height=150)
                self.top_t = a.t
                a.victory(6.0)
            else:
                a.jump(wx + BW / 2 + 160, ground=0, d=0.95, height=max(140, h + 40))
                a.stand(0.2)
        self.a = a
        self.duration = self.top_t + 7.5
        self.title_t = self.top_t + 3.0
        self.music = dict(tension=self.falls[1] - 1 if len(self.falls) > 1 else 8, build=self.duration * 0.45,
                          silence=self.top_t - 2.6, climax=self.top_t, outro=self.title_t)

    def counter(self, t):
        if t < 2.0:
            return None
        nf = sum(1 for x in self.falls if t >= x)
        nu = sum(1 for x in self.ups if t >= x) + 1
        return f"TOMBÉ {nf} · RELEVÉ {nu}" if nf else None

    def camera(self, t):
        x = self.a.x_at(t)
        g = self.a.g_at(t)
        z = 1.05
        cy = 330 + 0.5 * g
        if t > self.top_t - 0.5:
            k = smooth(seg(t, self.top_t - 0.5, self.top_t + 2))
            z = lerp(1.05, 0.9, k)
        return (x + 150, cy, z)

    def rain(self, t):
        a, b = self.v.get("rain", (self.falls[2] - 1 if len(self.falls) > 2 else 12, self.top_t - 3))
        return smooth(seg(t, a, a + 1.5)) * (1 - smooth(seg(t, b - 2, b)))

    def bg_boost(self, t):
        return 0.8 * math.exp(-(t - self.top_t) * 2.5) if t >= self.top_t else 0.0

    def extra_glow(self, t, cam):
        wx, n = self.walls[-1][0], self.walls[-1][1]
        return self.spotlight(cam, wx, n * BP + 1500, n * BP, smooth(seg(t, self.top_t, self.top_t + 1.2)))

    def draw(self, cv, t):
        for i, (wx, n, lab, fails) in enumerate(self.walls):
            for j in range(n):
                y = j * BP
                c = 225
                cv.rect(wx - BW / 2, y, wx + BW / 2, y + BH, (c, c, c), radius=3)
            cv.text_world(wx, -34, lab, 17, (190, 190, 190))
        if t < 6:
            k = int(190 * smooth(seg(t, 0.6, 1.4)) * (1 - smooth(seg(t, 4, 5))))
            cv.text_world(0, -34, self.v.get("label", "TOI"), 17, (k, k, k))
        cv.figure(self.a.pose(t))

    def events(self):
        ev = self.a.footsteps(0.8)
        ev.append({"t": self.top_t, "type": "impact"})
        ev.append({"t": self.title_t, "type": "impact", "gain": 0.6})
        r0, r1 = self.v.get("rain", (self.falls[2] - 1 if len(self.falls) > 2 else 12, self.top_t - 3))
        ev.append({"t": r0, "end": r1, "type": "rain"})
        ev.append({"t": r0 + 3.5, "type": "thunder"})
        return ev
