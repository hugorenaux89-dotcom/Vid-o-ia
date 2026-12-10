"""« Le poids » : un personnage traîne des sacs étiquetés (peur, excuses…), s'arrête,
coupe les cordes une à une, se redresse et finit par courir vers la lumière."""
import math

from engine.actions import Actor
from engine.core import Pose, lerp, lerp_pt, seg, smooth, stand_pose
from engine.story import Story

BAG_W, BAG_H = 170, 96


def look_back(hunch0, hunch1, cuts):
    """Debout, tourné vers les sacs ; la posture se redresse au fil des coupes."""
    def fn(u, x0, x1, g0, g1, f, t):
        d = sum(1 for c in cuts if t >= c)
        h = lerp(hunch0, hunch1, smooth(min(1.0, d / max(1, len(cuts)))))
        p = stand_pose(x0, g0, f, 2 * math.sin(t * 2.3), lean=22 * h, tilt=20 * h)
        sh = p.shoulder()
        rest = p.hands[1]
        up = (sh[0] + f * 75, sh[1] + 35)
        down = (sh[0] + f * 100, sh[1] - 95)
        c = min(cuts, key=lambda c: abs(c - t))
        if c - 0.5 <= t < c - 0.08:
            p.hands[1] = lerp_pt(rest, up, smooth((t - (c - 0.5)) / 0.42))
        elif c - 0.08 <= t < c + 0.06:
            p.hands[1] = lerp_pt(up, down, smooth((t - (c - 0.08)) / 0.14))
        elif c + 0.06 <= t < c + 0.5:
            p.hands[1] = lerp_pt(down, rest, smooth((t - (c + 0.06)) / 0.44))
        return p
    return fn


class Weight(Story):
    reflect = False
    def __init__(self, v):
        self.v = v
        self.captions = v["captions"]
        self.title_lines = v["title"]
        self.title_sub = v.get("sub", "")
        self.bags = v["bags"]

    def prepare(self):
        a = Actor(x=0)
        a.stand(1.8, lean=22, tilt=22)
        a.walk(520, speed=46, amp=0.55, hunch=0.85)
        self.stop_x = a.x
        self.stop_t = a.t
        a.stand(0.8, lean=22, tilt=24)
        a.face(-1)
        n = len(self.bags)
        self.cuts = [a.t + 1.6 + i * 1.9 for i in range(n)]
        dur = (self.cuts[-1] - a.t) + 1.3
        a.custom(dur, look_back(0.85, 0.0, self.cuts))
        a.face(1).stand(0.9)
        self.go_t = a.t
        a.walk(a.x + 200, speed=150).run(a.x + 2200, speed=520, amp=1.1)
        self.arrive = a.t
        a.run(a.x + 120, speed=200, amp=0.5).victory(10)
        self.end_x = a.x
        self.a = a
        self.title_t = self.arrive + 3.0
        self.duration = self.title_t + 4.5
        self.music = dict(tension=4.0, build=self.cuts[0] - 0.5, silence=self.go_t - 1.5, climax=self.go_t + 0.4,
                          outro=self.title_t)

    def bag_x(self, i, t):
        fx = self.a.x_at(min(t, self.stop_t))
        return fx - 200 - i * 195

    def camera(self, t):
        x = self.a.x_at(t)
        k = smooth(seg(t, self.go_t, self.go_t + 2.0))
        z = lerp(1.0, 0.95, k)
        return (x - lerp(330, -60, k), 360, z)

    def bg_boost(self, t):
        return 0.7 * math.exp(-(t - self.arrive) * 2.5) if t >= self.arrive else 0.0

    def extra_glow(self, t, cam):
        return self.spotlight(cam, self.end_x, 1800, 0, smooth(seg(t, self.arrive - 0.3, self.arrive + 1.0)))

    def draw(self, cv, t):
        p = self.a.pose(t)
        hand = p.hands[0]
        for i, lab in enumerate(self.bags):
            bx = self.bag_x(i, t)
            cut = t >= self.cuts[i]
            dim = 1 - 0.65 * smooth(seg(t, self.cuts[i], self.cuts[i] + 0.8))
            # secousse du sac pendant la traction
            jig = 3 * math.sin(t * 9 + i) if t < self.stop_t else 0
            c = int(46 * dim)
            o = int(200 * dim)
            cv.rect(bx - BAG_W / 2, 0, bx + BAG_W / 2, BAG_H + jig, (c, c, c), radius=14)
            cv.rect_outline(bx - BAG_W / 2, 0, bx + BAG_W / 2, BAG_H + jig, (o, o, o), width=4)
            cv.rect_outline(bx - 18, BAG_H + jig, bx + 18, BAG_H + 16 + jig, (o, o, o), width=4)
            tc = int(235 * dim)
            lines = [lab]
            if len(lab) > 13 and " " in lab:
                sp = [q for q, ch in enumerate(lab) if ch == " "]
                cp = min(sp, key=lambda q: abs(q - len(lab) / 2))
                lines = [lab[:cp], lab[cp + 1:]]
            sz = min(19, BAG_W * 0.92 / (0.66 * max(len(x) for x in lines)))
            for j, ln in enumerate(lines):
                yy = BAG_H / 2 + jig + (len(lines) - 1) * sz * 0.65 - j * sz * 1.3
                cv.text_world(bx, yy, ln, sz, (tc, tc, tc), spacing=0.06)
            if not cut:
                knot = (bx + BAG_W / 2 - 10, BAG_H - 10)
                mid = ((knot[0] + hand[0]) / 2, (knot[1] + hand[1]) / 2 - (10 if t < self.stop_t else -25))
                cv.line(knot, mid, 4, (170, 170, 170))
                cv.line(mid, hand, 4, (170, 170, 170))
            elif t < self.cuts[i] + 0.5:
                # bout de corde qui retombe + étincelle
                k = (t - self.cuts[i]) / 0.5
                knot = (bx + BAG_W / 2 - 10, BAG_H - 10)
                end = (knot[0] + 60 * (1 - k), knot[1] - 40 * k)
                cv.line(knot, end, 4, (int(170 * (1 - k)),) * 3)
        if t < 6:
            k = int(190 * smooth(seg(t, 0.6, 1.4)) * (1 - smooth(seg(t, 4.5, 5.5))))
            cv.text_world(0, -34, self.v.get("label", "TOI"), 20, (k, k, k))
        cv.figure(p)

    def events(self):
        ev = self.a.footsteps(0.6)
        for c in self.cuts:
            ev.append({"t": c, "type": "whoosh", "gain": 0.6})
            ev.append({"t": c + 0.05, "type": "thud", "gain": 0.7})
        ev.append({"t": self.go_t + 0.4, "type": "impact", "gain": 0.7})
        ev.append({"t": self.arrive, "type": "sparkle"})
        ev.append({"t": self.title_t, "type": "impact", "gain": 0.6})
        return ev
