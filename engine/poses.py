"""Bibliothèque de poses et de cycles pour les figurines (marche, course, poussée, chute…)."""
import math

from engine.core import STAND_HIP, Pose, clamp, lerp, lerp_pt, skeleton, smooth, stand_pose


def walk_pose(x, ground, facing, phase, amp=1.0, lean=4.0, tilt=0.0, hunch=0.0):
    s, c = math.sin(phase), math.cos(phase)
    stride = 28 * amp
    lift = 16 * amp
    f1 = (x + facing * stride * s, ground + max(0.0, c) * lift)
    f2 = (x - facing * stride * s, ground + max(0.0, -c) * lift)
    hip = (x, ground + STAND_HIP - 5 - hunch * 20 + 4 * abs(c))
    p = Pose(hip, lean + hunch * 25, tilt + hunch * 20, [hip, hip], [f2, f1], facing)
    sh = p.shoulder()
    sw = 0.8 * stride * (1 - hunch * 0.6)
    p.hands = [(sh[0] - facing * sw * s, sh[1] - 102 + hunch * 8), (sh[0] + facing * sw * s, sh[1] - 102 + hunch * 8)]
    return p


def run_pose(x, ground, facing, phase, amp=1.0):
    s, c = math.sin(phase), math.cos(phase)
    stride = 48 * amp
    f1 = (x + facing * stride * s, ground + max(0.0, c) * 46 * amp)
    f2 = (x - facing * stride * s, ground + max(0.0, -c) * 46 * amp)
    hip = (x, ground + STAND_HIP - 10 + 10 * abs(c) * amp)
    p = Pose(hip, 14 * amp + 2, 4, [hip, hip], [f2, f1], facing)
    sh = p.shoulder()
    sw = 44 * amp
    p.hands = [(sh[0] - facing * sw * s, sh[1] - 62 + 18 * s), (sh[0] + facing * sw * s, sh[1] - 62 - 18 * s)]
    return p


def push_pose(x, ground, facing, phase, contact_y=None, effort=1.0):
    """Pousser un objet devant soi ; x = position des hanches."""
    s = math.sin(phase)
    f1 = (x - facing * (52 + 22 * s), ground + max(0.0, math.cos(phase)) * 8)
    f2 = (x - facing * (52 - 22 * s), ground + max(0.0, -math.cos(phase)) * 8)
    hip = (x, ground + STAND_HIP - 22)
    p = Pose(hip, 40 * effort, -8, [hip, hip], [f1, f2], facing)
    sh = p.shoulder()
    cy = contact_y if contact_y is not None else sh[1]
    p.hands = [(sh[0] + facing * 78, cy - 4), (sh[0] + facing * 84, cy + 6)]
    return p


def crouch_pose(x, ground, facing, depth=1.0, lean=30, hands=None):
    st = stand_pose(x, ground, facing)
    hip = (x + facing * 10 * depth, ground + STAND_HIP - 60 * depth)
    p = Pose(hip, lean * depth, 15 * depth, st.hands, st.feet, facing)
    if hands is None:
        sh = p.shoulder()
        hands = [(sh[0] + facing * 30, hip[1] - 10), (sh[0] + facing * 40, hip[1] - 6)]
    p.hands = hands
    return p


def sit_defeated(x, ground, facing, look_up=0.0, breath=0.0):
    hip = (x, ground + 20 + breath * 0.5)
    feet = [(x + facing * 74, ground), (x + facing * 84, ground)]
    p = Pose(hip, lerp(32, 8, look_up), lerp(38, -40, look_up), [hip, hip], feet, facing)
    head = skeleton(p)["head"]
    hh = [(head[0] + facing * 18, head[1] - 22), (head[0] + facing * 26, head[1] - 16)]
    hk = [(x + facing * 70, ground + 62), (x + facing * 78, ground + 66)]
    p.hands = [lerp_pt(a, b, look_up) for a, b in zip(hh, hk)]
    return p


def lying_pose(x, ground, facing):
    """Allongé face au sol après une chute (tête vers `facing`)."""
    hip = (x, ground + 16)
    p = Pose(hip, 84, 0, [hip, hip], [(x - facing * 128, ground + 4), (x - facing * 120, ground + 14)], facing)
    sk = skeleton(p)
    sh = sk["sh"]
    p.hands = [(sh[0] + facing * 30, ground + 4), (sh[0] - facing * 20, ground + 6)]
    return p


def kneel_pose(x, ground, facing, hands_on_ground=True):
    hip = (x, ground + 70)
    feet = [(x - facing * 60, ground), (x + facing * 50, ground)]
    p = Pose(hip, 45 if hands_on_ground else 10, 20, [hip, hip], feet, facing)
    sh = p.shoulder()
    if hands_on_ground:
        p.hands = [(sh[0] + facing * 10, ground + 2), (sh[0] + facing * 30, ground + 2)]
    else:
        p.hands = [(x + facing * 40, ground + 72), (x + facing * 50, ground + 76)]
    return p


def get_up(x, ground, facing, u):
    """Se relever : allongé -> à genoux -> debout (u de 0 à 1)."""
    a, b, c = lying_pose(x, ground, facing), kneel_pose(x, ground, facing), stand_pose(x, ground, facing)
    if u < 0.5:
        return a.blend(b, smooth(u / 0.5))
    return b.blend(c, smooth((u - 0.5) / 0.5))


def fall_down(x, ground, facing, u, start=None):
    """Chute vers l'avant (u de 0 à 1)."""
    st = start or run_pose(x, ground, facing, 0.0)
    ly = lying_pose(x + facing * 60, ground, facing)
    if u < 0.55:
        v = smooth(u / 0.55)
        mid = Pose((x + facing * 40, ground + 90), 60, 10,
                   [(x + facing * 130, ground + 60), (x + facing * 140, ground + 70)],
                   [(x - facing * 60, ground + 40), (x - facing * 20, ground + 10)], facing)
        return st.blend(mid, v)
    v = smooth((u - 0.55) / 0.45)
    mid = Pose((x + facing * 40, ground + 90), 60, 10,
               [(x + facing * 130, ground + 60), (x + facing * 140, ground + 70)],
               [(x - facing * 60, ground + 40), (x - facing * 20, ground + 10)], facing)
    return mid.blend(ly, v)


def jump_pose(x0, x1, ground0, ground1, facing, u, height=160):
    """Saut d'un point à un autre (u de 0 à 1), avec impulsion et réception."""
    if u < 0.2:
        return crouch_pose(x0, ground0, facing, smooth(u / 0.2) * 0.8, 20)
    if u < 0.8:
        v = (u - 0.2) / 0.6
        x = lerp(x0, x1, smooth(v))
        base = lerp(ground0, ground1, smooth(v))
        y = base + 110 + height * math.sin(math.pi * v)
        return Pose((x, y), 18, 0, [(x + facing * 40, y + 170 - 60 * v), (x + facing * 54, y + 176 - 60 * v)],
                    [(x - facing * 24, y - 72), (x + facing * 26, y - 60)], facing)
    w = smooth((u - 0.8) / 0.2)
    return crouch_pose(x1, ground1, facing, 0.8 * (1 - w), 20).blend(stand_pose(x1, ground1, facing), w)


def victory_pose(x, ground, facing, both=True, k=1.0):
    st = stand_pose(x, ground, facing, lean=-3, tilt=-8)
    sh = st.shoulder()
    up1 = (sh[0] + 30, sh[1] + 105)
    up0 = (sh[0] - 30, sh[1] + 105)
    st.hands[1] = lerp_pt(st.hands[1], up1, k)
    if both:
        st.hands[0] = lerp_pt(st.hands[0], up0, k)
    return st


def swing_pick(x, ground, facing, u):
    """Coup de pioche horizontal : lève (0-0.55), frappe (0.55-0.7), retour.
    Renvoie (pose, angle de la pioche en radians, mains)."""
    st = stand_pose(x, ground, facing)
    sh = st.shoulder()
    if u < 0.55:
        k = smooth(u / 0.55)
        hands = (sh[0] - facing * 30 * k + facing * 30 * (1 - k), sh[1] + 70 * k - 40 * (1 - k))
        ang = lerp(0.1, 1.9, k)
        lean = lerp(10, -10, k)
    elif u < 0.7:
        k = smooth((u - 0.55) / 0.15)
        hands = (lerp(sh[0] - facing * 30, sh[0] + facing * 70, k), lerp(sh[1] + 70, sh[1] - 20, k))
        ang = lerp(1.9, -0.25, k)
        lean = lerp(-10, 25, k)
    else:
        k = smooth((u - 0.7) / 0.3)
        hands = (lerp(sh[0] + facing * 70, sh[0] + facing * 30, k), lerp(sh[1] - 20, sh[1] - 40, k))
        ang = lerp(-0.25, 0.1, k)
        lean = lerp(25, 10, k)
    p = Pose(st.hip, lean, 8, [hands, (hands[0] + facing * 6, hands[1] + 4)], st.feet, facing)
    return p, ang, hands
