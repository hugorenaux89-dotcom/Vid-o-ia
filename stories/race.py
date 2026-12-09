"""« La course » : le pressé part en flammes puis s'arrête sur son téléphone ;
le régulier trottine sans jamais s'arrêter et passe la ligne d'arrivée."""
import math

from engine.actions import Actor
from engine.core import HEAD_R, Pose, clamp, ease_out, lerp, seg, skeleton, smooth
from engine.poses import sit_defeated
from engine.story import Story

LANE_B = -250.0


def sit_phone(u, x0, x1, g0, g1, f, t):
    p = sit_defeated(x0, g0, f, 0.35, 2 * math.sin(t * 2))
    sh = p.shoulder()
    p.hands = [(sh[0] + f * 42, sh[1] - 30), (sh[0] + f * 50, sh[1] - 26)]
    p.tilt = 34
    return p


class Race(Story):
    reflect = False

    def __init__(self, v):
        self.v = v
        self.captions = v["captions"]
        self.title_lines = v["title"]
        self.title_sub = v.get("sub", "")
        self.phone = v.get("phone", True)

    def prepare(self):
        A = Actor(x=0)
        A.stand(1.2).run(3300, speed=560, amp=1.15).run(3560, speed=330, amp=0.8).walk(3660, speed=110, hunch=0.5)
        A.stand(0.5, lean=15, tilt=30)
        self.a_sit = A.t
        A.custom(13.5, sit_phone)
        self.a_up = A.t
        A.stand(0.6).walk(4300, speed=95, hunch=0.5).stand(20)
        B = Actor(x=0, ground=LANE_B)
        B.stand(1.6)
        self.finish = 5500
        B.run(self.finish, speed=232, amp=0.62)
        self.win = B.t
        B.run(self.finish + 80, speed=160, amp=0.5).victory(10)
        self.A, self.B = A, B
        self.title_t = self.win + 4.0
        self.duration = self.title_t + 4.5
        self.pass_t = next(t / 10 for t in range(0, 600) if B.x_at(t / 10) > 3660)
        self.music = dict(tension=self.a_sit, build=self.pass_t - 3, silence=self.win - 2.0, climax=self.win,
                          outro=self.title_t)

    def counter(self, t):
        if t < 1.5:
            return None
        km = self.B.x_at(t) / self.finish * self.v.get("dist", 10)
        return self.v.get("counter", "{:.1f} KM").format(min(km, self.v.get("dist", 10)))

    def camera(self, t):
        ax, bx = self.A.x_at(t), self.B.x_at(t)
        follow_a = (ax + 100, LANE_B / 2 + 300, 1.05)
        follow_b = (bx + 140, LANE_B / 2 + 300, 1.05)
        w = smooth(seg(t, self.a_sit + 2.0, self.a_sit + 4.0))
        c = tuple(lerp(p, q, w) for p, q in zip(follow_a, follow_b))
        if t > self.win - 1:
            k = smooth(seg(t, self.win - 1, self.win + 1.5))
            c = (lerp(c[0], self.finish, k), c[1], lerp(1.05, 1.1, k))
        return c

    def bg_boost(self, t):
        return 0.8 * math.exp(-(t - self.win) * 2.5) if t >= self.win else 0.0

    def extra_glow(self, t, cam):
        return self.spotlight(cam, self.finish + 80, LANE_B + 1800, LANE_B, smooth(seg(t, self.win, self.win + 1.0)))

    def draw(self, cv, t):
        cam = cv.cam
        x0w, x1w = cam.cx - 600 / cam.z, cam.cx + 600 / cam.z
        for g in (0, LANE_B):
            cv.rect(x0w, g - 6, x1w, g - 2, (55, 55, 55), radius=0)
            # repères de distance
            k0 = int(x0w // 500)
            for k in range(k0, k0 + int((x1w - x0w) / 500) + 2):
                cv.rect(k * 500 - 2, g - 16, k * 500 + 2, g - 6, (70, 70, 70), radius=0)
        # ligne d'arrivée
        for j in range(12):
            c = 230 if j % 2 == 0 else 80
            cv.rect(self.finish - 6, LANE_B - 6 + j * 30, self.finish + 6, LANE_B + 22 + j * 30, (c, c, c), radius=0)
            cv.rect(self.finish - 6, -6 + j * 30, self.finish + 6, 22 + j * 30, (c, c, c), radius=0)
        intro = smooth(seg(t, 0.6, 1.4)) * (1 - smooth(seg(t, 5, 6)))
        if intro > 0.02:
            c = int(190 * intro)
            cv.text_world(0, -34, self.v["labels"][0], 20, (c, c, c))
            cv.text_world(0, LANE_B - 34, self.v["labels"][1], 20, (c, c, c))
        pa = self.A.pose(t)
        dim = 1 - 0.3 * smooth(seg(t, self.a_sit, self.a_sit + 3))
        sk = cv.figure(pa, tuple(int(255 * dim) for _ in range(3)), tuple(int(150 * dim) for _ in range(3)))
        # flamme du pressé
        fs = ease_out(seg(t, 1.0, 1.6)) * (1 - smooth(seg(t, 5.5, self.a_sit)))
        cv.flame(sk["head"], fs * 1.1, t, 0.4)
        # téléphone
        if self.phone and self.a_sit + 0.4 < t < self.a_up:
            h = pa.hands[1]
            a = smooth(seg(t, self.a_sit + 0.4, self.a_sit + 0.9))
            cv.circle((h[0], h[1] + 16), 34, tuple(int(v * a * 0.35) for v in (60, 120, 255)))
            cv.rect(h[0] - 15, h[1] - 6, h[0] + 15, h[1] + 42, tuple(int(v * a) for v in (150, 200, 255)), radius=5)
        cv.figure(self.B.pose(t))

    def events(self):
        ev = self.A.footsteps(0.7) + self.B.footsteps(0.5)
        ev.append({"t": 1.2, "type": "whoosh"})
        ev.append({"t": self.win, "type": "impact"})
        ev.append({"t": self.title_t, "type": "impact", "gain": 0.6})
        return ev
