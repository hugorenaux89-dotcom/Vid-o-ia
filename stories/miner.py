"""« Le mineur » : deux tunnels, deux personnages creusent vers une veine de diamants.
Celui du haut abandonne à un seul coup du but ; celui du bas continue et trouve le trésor."""
import math

from engine.core import HEAD_R, clamp, ease_out, hash01, lerp, seg, smooth, stand_pose
from engine.poses import swing_pick, victory_pose, walk_pose
from engine.story import Story

CELL = 60
TU, TL = 0.0, -560.0         # sol des tunnels (haut, bas)
TH = 6                        # hauteur d'un tunnel en cellules (360)
X0 = 120.0                    # front de taille initial
XD = X0 + 22 * CELL           # début de la veine de diamants
SURF = TU + TH * CELL + 4 * CELL


class Miner(Story):
    reflect = False
    horizon = False
    bg_dim = 0.45

    def __init__(self, v):
        self.v = v
        self.duration = 36.0
        self.captions = v["captions"]
        self.title_t = 30.5
        self.title_lines = v["title"]
        self.title_sub = v.get("sub", "")
        self.gem = v.get("gem", (90, 225, 255))

    # --------------------------------------------------- planning des coups
    def prepare(self):
        self.up = []      # temps des coups (frappe à 0.62 de la période)
        t = 2.6
        for i in range(21):
            p = 0.62 if i < 15 else 0.62 + 0.18 * (i - 14)
            self.up.append((t, p))
            t += p
        self.up_end = t                     # dernier coup terminé
        self.low = []
        t = 2.9
        for i in range(22):
            p = 0.95 if i < 16 else 1.05
            if i == 21:
                p = 1.5
            self.low.append((t, p))
            t += p
        self.found = self.low[-1][0] + 0.62 * self.low[-1][1]
        self.music = dict(tension=7.0, build=12.0, silence=self.found - 1.8, climax=self.found, outro=self.title_t)

    @staticmethod
    def strikes_done(lst, t):
        return sum(1 for (s, p) in lst if t >= s + 0.62 * p)

    @staticmethod
    def active(lst, t):
        for (s, p) in lst:
            if s <= t < s + p:
                return (t - s) / p
        return None

    # --------------------------------------------------- caméra
    def camera(self, t):
        fx = X0 + self.strikes_done(self.low, t) * CELL
        close = (fx - 170, (TU + TL) / 2 + 230, 0.95)
        wide = (XD - 330, (TU + TL) / 2 + 250, 0.66)
        w = smooth(seg(t, 19.0, 21.0))
        w2 = 1 - smooth(seg(t, 22.3, 23.8))
        w = w * w2
        if t > self.found - 0.5:
            fin = smooth(seg(t, self.found - 0.5, self.found + 2.0))
            close = (lerp(fx - 170, XD - 80, fin), lerp(close[1], TL + 330, fin), lerp(0.95, 1.2, fin))
        start = smooth(seg(t, 0, 3))
        intro = (X0 - 200, (TU + TL) / 2 + 250, 0.62)
        c = tuple(lerp(a, b, start) for a, b in zip(intro, close))
        return tuple(lerp(a, b, w) for a, b in zip(c, wide))

    def counter(self, t):
        if t < 2.6:
            return None
        n = self.strikes_done(self.low, t)
        f = self.v.get("counter")
        return f(n) if f else None

    def bg_boost(self, t):
        return 0.8 * math.exp(-(t - self.found) * 2.5) if t >= self.found else 0.0

    def extra_glow(self, t, cam):
        if t < self.found:
            return None
        return self.spotlight(cam, XD - 70, TL + 2000, TL, smooth(seg(t, self.found, self.found + 1.0)))

    # --------------------------------------------------- dessin
    def draw_rock(self, cv, t, face_u, face_l):
        cam = cv.cam
        x0w = cam.cx - 560 / cam.z - CELL
        x1w = cam.cx + 560 / cam.z + CELL
        yb = cam.cy - 980 / cam.z - CELL
        yt = cam.cy + 980 / cam.z + CELL
        i0, i1 = int(math.floor(x0w / CELL)), int(math.ceil(x1w / CELL))
        j0, j1 = int(math.floor(yb / CELL)), int(math.ceil(min(yt, SURF) / CELL))
        reveal = smooth(seg(t, self.found - 0.1, self.found + 0.6))
        for i in range(i0, i1):
            x = i * CELL
            vein = XD <= x < XD + 2 * CELL
            for j in range(j0, j1):
                y = j * CELL
                if y >= SURF:
                    continue
                in_u = TU <= y < TU + TH * CELL and x < face_u and x >= X0 - 4 * CELL
                in_l = TL <= y < TL + TH * CELL and x < face_l and x >= X0 - 4 * CELL
                if x < X0 - 4 * CELL and (TU <= y < TU + TH * CELL or TL <= y < TL + TH * CELL):
                    in_u = in_u or TU <= y < TU + TH * CELL
                    in_l = in_l or TL <= y < TL + TH * CELL
                if in_u or in_l:
                    continue
                h = hash01(i * 131 + j, 3)
                c = int(26 + 18 * h)
                cv.rect_outline(x + 3, y + 3, x + CELL - 3, y + CELL - 3, (c, c, c), width=2)
                if vein and hash01(i * 7 + j, 5) < 0.75:
                    cx, cy = x + CELL / 2 + 10 * (hash01(i + j, 6) - 0.5), y + CELL / 2 + 10 * (hash01(i - j, 7) - 0.5)
                    near_l = TL - CELL <= y < TL + (TH + 1) * CELL
                    k = 1.0 + (1.2 * reveal if near_l else 0)
                    tw = 0.75 + 0.25 * math.sin(t * 3 + i * 1.7 + j)
                    r = 17 * k
                    g = tuple(int(v * tw) for v in self.gem)
                    cv.polygon([(cx, cy + r), (cx + r * 0.7, cy), (cx, cy - r), (cx - r * 0.7, cy)], g)
                    cv.polygon([(cx, cy + r * 0.45), (cx + r * 0.3, cy), (cx, cy - r * 0.45), (cx - r * 0.3, cy)],
                               (235, 250, 255))
        # surface
        cv.rect(x0w, SURF - 6, x1w, SURF, (70, 70, 70), radius=0)

    def draw_pick(self, cv, hands, ang, facing, col=(200, 200, 200)):
        dx, dy = facing * math.cos(ang), math.sin(ang)
        base = (hands[0] - dx * 25, hands[1] - dy * 25)
        tip = (hands[0] + dx * 95, hands[1] + dy * 95)
        cv.line(base, tip, 8, col)
        px, py = -dy, dx
        a = (tip[0] + px * 42 - dx * 10, tip[1] + py * 42 - dy * 10)
        b = (tip[0] - px * 42 - dx * 10, tip[1] - py * 42 - dy * 10)
        cv.line(a, tip, 9, col)
        cv.line(tip, b, 9, col)

    def debris(self, cv, lst, t, face_fn, floor):
        for k, (s, p) in enumerate(lst):
            ts = s + 0.62 * p
            dt = t - ts
            if 0 <= dt < 0.9:
                fx = face_fn(k)
                for q in range(7):
                    vx = -(120 + 220 * hash01(k * 9 + q, 1))
                    vy = 150 + 260 * hash01(k * 9 + q, 2)
                    x = fx + vx * dt
                    y = max(floor, floor + 120 + 120 * hash01(k * 9 + q, 3) + vy * dt - 900 * dt * dt)
                    r = 5 + 7 * hash01(k * 9 + q, 4)
                    c = int(150 * (1 - dt / 0.9))
                    cv.rect(x - r, y - r, x + r, y + r, (c, c, c), radius=1)

    def draw(self, cv, t):
        nu = self.strikes_done(self.up, t)
        nl = self.strikes_done(self.low, t)
        face_u = X0 + nu * CELL
        face_l = X0 + nl * CELL
        self.draw_rock(cv, t, face_u, face_l)

        intro = smooth(seg(t, 0.8, 1.8)) * (1 - smooth(seg(t, 6.0, 7.0)))
        if intro > 0.02:
            c = int(190 * intro)
            cv.text_world(X0 - 60, TU - 40, self.v["labels"][0], 24, (c, c, c))
            cv.text_world(X0 - 60, TL - 40, self.v["labels"][1], 24, (c, c, c))

        # --- haut : creuse puis abandonne
        breath = 2.5 * math.sin(t * 2.4)
        u = self.active(self.up, t)
        if t < self.up_end or u is not None:
            x = face_u - 95
            if u is not None:
                p, ang, hands = swing_pick(x, TU, 1, u)
            else:
                p = stand_pose(x, TU, 1, breath)
                hands, ang = p.hands[1], 0.1
                p.hands = [(x + 34, TU + 150), (x + 40, TU + 154)]
                hands = p.hands[0]
            cv.figure(p)
            self.draw_pick(cv, hands, ang, 1)
        else:
            dt = t - self.up_end
            xs = face_u - 95
            pick_fall = smooth(seg(dt, 1.0, 1.4))
            # pioche lâchée
            if dt < 1.0:
                p = stand_pose(xs, TU, 1, breath - 4 * smooth(dt), lean=10 * smooth(dt), tilt=25 * smooth(dt))
                hands = (xs + 34, TU + 150)
                p.hands = [hands, (hands[0] + 6, hands[1] + 4)]
                cv.figure(p)
                self.draw_pick(cv, hands, 0.1 - 0.4 * dt, 1)
            else:
                pk = (xs + 60, lerp(TU + 150, TU + 10, pick_fall))
                self.draw_pick(cv, pk, lerp(-0.3, -1.45, pick_fall), 1, (150, 150, 150))
                if dt < 1.8:
                    p = stand_pose(xs, TU, 1, breath - 4, lean=10, tilt=25)
                    p.hands = [(xs + 10, TU + 112), (xs + 20, TU + 112)]
                    cv.figure(p)
                else:
                    wx = xs - (dt - 1.8) * 62
                    p = walk_pose(wx, TU, -1, (dt - 1.8) * 5.5, amp=0.7, hunch=0.6)
                    dim = int(255 * (1 - 0.35 * smooth(seg(dt, 2, 6))))
                    cv.figure(p, (dim, dim, dim), (int(dim * 0.58),) * 3)

        # --- bas : continue
        u = self.active(self.low, t)
        x = face_l - 95
        if t < self.found + 0.3:
            if u is not None:
                p, ang, hands = swing_pick(x, TL, 1, u)
            else:
                p = stand_pose(x, TL, 1, breath)
                hands = (x + 34, TL + 150)
                p.hands = [hands, (hands[0] + 6, hands[1] + 4)]
                ang = 0.1
            cv.figure(p)
            self.draw_pick(cv, hands, ang, 1)
        else:
            k = smooth(seg(t, self.found + 0.3, self.found + 1.2))
            p = victory_pose(x + 30 * k, TL, 1, both=False, k=k)
            cv.figure(p)
            self.draw_pick(cv, p.hands[1], lerp(0.1, 1.45, k), 1)

        self.debris(cv, self.up, t, lambda k: X0 + (k + 1) * CELL - 10, TU)
        self.debris(cv, self.low, t, lambda k: X0 + (k + 1) * CELL - 10, TL)
        # éclat de lumière à la découverte
        if t >= self.found:
            dt = t - self.found
            for q in range(18):
                a = q / 18 * 6.283
                r = 60 + 500 * ease_out(dt / 1.2)
                c = int(200 * max(0, 1 - dt / 1.2))
                if c > 3:
                    cx, cy = XD + 30, TL + 180
                    g = tuple(int(c * v / 255) for v in self.gem)
                    cv.circle((cx + math.cos(a) * r, cy + math.sin(a) * r), 6, g)

    def events(self):
        ev = []
        for (s, p) in self.up:
            ev.append({"t": s + 0.62 * p, "type": "clink", "gain": 0.7})
        for (s, p) in self.low:
            ev.append({"t": s + 0.62 * p, "type": "clink", "gain": 0.9})
        ev.append({"t": self.up_end + 1.4, "type": "thud", "gain": 0.6})
        ev.append({"t": self.found, "type": "impact"})
        ev.append({"t": self.found, "type": "sparkle"})
        ev.append({"t": self.title_t, "type": "impact", "gain": 0.7})
        return ev
