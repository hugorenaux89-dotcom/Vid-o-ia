"""Acteur piloté par une suite d'actions (courir, marcher, sauter, trébucher, se relever…).

    a = Actor(x=0)
    a.stand(1.0).run(500).trip().lie(1.2).getup().jump(800, ground=0)
    pose = a.pose(t)
"""
import math

from engine.core import lerp, smooth, stand_pose
from engine.poses import (crouch_pose, fall_down, get_up, jump_pose, kneel_pose, lying_pose, push_pose, run_pose,
                          sit_defeated, victory_pose, walk_pose)

BLEND = 0.18


class Actor:
    def __init__(self, x=0.0, ground=0.0, facing=1, t=0.0):
        self.seq = []
        self.t, self.x, self.g, self.f = t, x, ground, facing

    def _add(self, kind, d, x1=None, g1=None, **kw):
        s = dict(kind=kind, t0=self.t, t1=self.t + d, x0=self.x, x1=self.x if x1 is None else x1,
                 g0=self.g, g1=self.g if g1 is None else g1, f=self.f, **kw)
        self.seq.append(s)
        self.t, self.x, self.g = s["t1"], s["x1"], s["g1"]
        return self

    # ---------------------------------------------------------- actions
    def stand(self, d, **kw):
        return self._add("stand", d, **kw)

    def face(self, f):
        self.f = f
        return self

    def run(self, x1, speed=430.0, amp=1.0):
        return self._add("run", abs(x1 - self.x) / speed, x1=x1, amp=amp)

    def walk(self, x1, speed=150.0, amp=1.0, hunch=0.0):
        return self._add("walk", abs(x1 - self.x) / speed, x1=x1, amp=amp, hunch=hunch)

    def push(self, x1, speed=60.0, contact=None, g_fn=None):
        return self._add("push", abs(x1 - self.x) / speed, x1=x1, contact=contact, g_fn=g_fn)

    def jump(self, x1, ground=None, d=0.9, height=150):
        return self._add("jump", d, x1=x1, g1=ground, height=height)

    def trip(self, d=0.7):
        return self._add("trip", d, x1=self.x + self.f * 60)

    def lie(self, d):
        return self._add("lie", d)

    def getup(self, d=1.1):
        return self._add("getup", d, x1=self.x + self.f * 60)

    def kneel(self, d, hands_on_ground=True):
        return self._add("kneel", d, hog=hands_on_ground)

    def crouch(self, d, depth=1.0):
        return self._add("crouch", d, depth=depth)

    def sit(self, d, look_up=0.0, look_from=None):
        return self._add("sit", d, look=look_up, look_from=look_from)

    def victory(self, d, both=True):
        return self._add("victory", d, both=both)

    def custom(self, d, fn, x1=None, g1=None, thud_at=None):
        """fn(u, x0, x1, g0, g1, facing, t) -> Pose"""
        return self._add("custom", d, x1=x1, g1=g1, fn=fn, thud_at=thud_at)

    # ---------------------------------------------------------- évaluation
    def _seg_at(self, t):
        for i, s in enumerate(self.seq):
            if s["t0"] <= t < s["t1"]:
                return i, s
        return (len(self.seq) - 1, self.seq[-1]) if t >= self.seq[-1]["t1"] else (0, self.seq[0])

    def _pose(self, s, t):
        d = max(1e-6, s["t1"] - s["t0"])
        u = min(1.0, max(0.0, (t - s["t0"]) / d))
        k, f = s["kind"], s["f"]
        x = lerp(s["x0"], s["x1"], u)
        g = lerp(s["g0"], s["g1"], u)
        breath = 2.5 * math.sin(t * 2.3)
        if k == "stand":
            return stand_pose(x, g, f, breath, lean=s.get("lean", 0), tilt=s.get("tilt", 0))
        if k == "run":
            return run_pose(x, g, f, abs(x - s["x0"]) / 190 * 2 * math.pi, s["amp"])
        if k == "walk":
            return walk_pose(x, g, f, abs(x - s["x0"]) / 115 * 2 * math.pi, s["amp"], hunch=s["hunch"])
        if k == "push":
            if s.get("g_fn"):
                g = s["g_fn"](x)
            return push_pose(x, g, f, abs(x - s["x0"]) / 70 * 2 * math.pi, s.get("contact"))
        if k == "jump":
            return jump_pose(s["x0"], s["x1"], s["g0"], s["g1"], f, u, s["height"])
        if k == "trip":
            return fall_down(s["x0"], g, f, u, run_pose(s["x0"], g, f, 0.0))
        if k == "lie":
            return lying_pose(s["x0"], g, f)
        if k == "getup":
            return get_up(lerp(s["x0"], s["x1"], smooth(u)), g, f, u)
        if k == "kneel":
            return kneel_pose(x, g, f, s["hog"])
        if k == "crouch":
            return crouch_pose(x, g, f, s["depth"])
        if k == "sit":
            lf = s["look_from"] if s["look_from"] is not None else s["look"]
            return sit_defeated(x, g, f, lerp(lf, s["look"], smooth(u)), breath)
        if k == "victory":
            return victory_pose(x, g, f, s["both"], smooth(min(1, u * d / 0.8)))
        if k == "custom":
            return s["fn"](u, s["x0"], s["x1"], s["g0"], s["g1"], f, t)
        raise ValueError(k)

    def pose(self, t):
        i, s = self._seg_at(t)
        p = self._pose(s, t)
        if i > 0 and t - s["t0"] < BLEND and s["kind"] not in ("trip",):
            prev = self.seq[i - 1]
            pp = self._pose(prev, prev["t1"] - 1e-4)
            p = pp.blend(p, smooth((t - s["t0"]) / BLEND))
        return p

    def x_at(self, t):
        _, s = self._seg_at(t)
        u = min(1.0, max(0.0, (t - s["t0"]) / max(1e-6, s["t1"] - s["t0"])))
        return lerp(s["x0"], s["x1"], u)

    def g_at(self, t):
        _, s = self._seg_at(t)
        u = min(1.0, max(0.0, (t - s["t0"]) / max(1e-6, s["t1"] - s["t0"])))
        return lerp(s["g0"], s["g1"], u)

    def end(self):
        return self.t

    def footsteps(self, gain=1.0):
        ev = []
        for s in self.seq:
            if s["kind"] in ("run", "walk"):
                period = (190 if s["kind"] == "run" else 115) / 2
                dist = abs(s["x1"] - s["x0"])
                n = int(dist / period)
                for i in range(1, n + 1):
                    ev.append({"t": s["t0"] + (s["t1"] - s["t0"]) * i * period / max(dist, 1), "type": "step", "gain": gain})
            if s["kind"] == "jump":
                ev.append({"t": s["t1"] - 0.2 * (s["t1"] - s["t0"]), "type": "thud", "gain": 0.5 * gain})
            if s["kind"] == "custom" and s.get("thud_at") is not None:
                ev.append({"t": s["t0"] + s["thud_at"] * (s["t1"] - s["t0"]), "type": "thud_big", "gain": 0.8 * gain})
            if s["kind"] == "trip":
                ev.append({"t": s["t0"] + 0.6 * (s["t1"] - s["t0"]), "type": "thud_big", "gain": 0.8 * gain})
        return ev
