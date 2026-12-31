// Toutes les positions de l'athlète. Unité : 1 = 10 cm. Sol à y = 0. L'athlète regarde vers +z.
import { V, Q, ax, cl, mix } from './corps.js';
import { doux as douces, MEUBLES } from './poses-doux.js';
const S = [['L', 1], ['R', -1]], deux = f => Object.fromEntries(S.map(([s, g]) => [s, f(g, s)])), rad = Math.PI / 180;
const lis = x => { x = cl(x); return x * x * (3 - 2 * x); }, dir = (a, z = 1) => V(0, -Math.cos(a * rad), Math.sin(a * rad) * z);
export const BARRE = 21, BARRES = { y: 9.6, x: 2.75 }, CAISSE = { traction: 6.3, dips: 4.3 }, CHEV = .72;
let HAUT = 5.45;   // hauteur des épaules, bras tendus (réglée au chargement)

// ---------- pompes : exactement le même corps que dans les vidéos ----------
function pompes({ d = 0, lat = 0, souffle = 0, ecart = 1, saut = 0, claque = 0, vrai = 0, force }) {
  const hautE = HAUT - Math.max(0, ecart - 1) * 2.6 + Math.max(0, 1 - ecart) * .35, hy = mix(hautE, 1.75, d) + souffle * .05 + saut, x = lat * 1.45 * d, reel = 90 - Math.asin((hy - 1.15) / 13.4) / rad, pitch = mix(mix(60, 72, d), reel, vrai);
  const R = ax(0, 0, 1, -lat * d * 5).multiply(ax(0, 1, 0, lat * d * 3)).multiply(ax(1, 0, 0, pitch)), kp = cl(d * 1.6);
  return { C: V(x, hy, .1), R, ancre: 'epaules', tete: ax(0, 0, 1, -lat * d * 2).multiply(ax(1, 0, 0, mix(mix(28, 40, d), pitch - 24, vrai))), fondu: 1 - vrai, force,
    jambes: vrai ? deux(g => ({ cheville: h => h.clone().add(V(0, 0, -1).applyAxisAngle(V(1, 0, 0), -(90 - pitch) * rad).multiplyScalar(8.9).setX(g * -.35)).setY(1.32), genou: V(0, -1, 0), pied: ax(1, 0, 0, 62) })) : null,
    bras: deux(g => ({ av: mix(16, -6, d), main: V(mix(g * 4.5 * ecart, g * .22 + x, claque), mix(.46 + saut * .9, hy - 2.35, claque), mix(.55, 1.5, claque)), coude: V(g * mix(.75, 1, kp), mix(.3, .55, kp), -.75), eventail: mix(1, .35, claque),
      doigts: V(mix(g * .10, 0, claque), mix(-.16, .25, claque), 1), index: claque > .001 ? V(-g * (1 - claque), claque, .12) : V(-g, 0, .12) })) };
}
// ---------- tractions ----------
function tractions({ d = 0, souffle = 0, ecart = 1, paumes = 0, genoux = 0, sol = 0, caisse = 0, appui = 0, force }) {
  const e = 3.05 * ecart, reach = 1.52 + Math.sqrt(28.3 - (e - 2.25) ** 2), sm = lis(sol), hy = mix(mix(BARRE - reach, BARRE - .62, d) + souffle * .04, 14.2, sm), z = mix(-.15 - 1.15 * Math.sin(Math.min(1, d) * Math.PI / 2), -.4, sm), P = paumes;
  const lean = mix(mix(-3, -13, d), 0, sm), balance = souffle * .8 * (1 - sm);
  return { C: V(0, hy, z), R: ax(1, 0, 0, lean + balance - genoux * 14), ancre: 'epaules', flex: mix(4, -4, d) + genoux * 22, tete: ax(1, 0, 0, mix(mix(-14, -8, d), 0, sm)), force,
    bras: deux(g => ({ monte: mix(mix(20, 2, d), 0, sm), av: mix(4, -8, d) * (1 - sm), prise: sm > .5 ? .35 : 1, main: V(mix(g * e, g * 3.05, sm), mix(BARRE - .80, 9.35, sm), mix(P ? .42 : -.20, .35, sm)), coude: V(g * mix(P ? .35 : 1, .3, sm), mix(-.35, 0, sm), mix(P ? 1 : mix(.55, .15, d), -1, sm)),
      doigts: sm > .5 ? V(g * .05, -1, .1) : V(0, 1, P ? -.12 : .12), index: sm > .5 ? V(0, .1, 1) : V(P ? g : -g, 0, 0) })),
    jambes: deux(g => { const pend = genoux ? V(g * -.05, mix(-7.2, -3.0, genoux), mix(-4.6, 2.3, genoux)) : V(g * -.05, -7.2, -4.6);
      return { cheville: h => { const c = h.clone().add(pend); c.lerp(V(g * 1.5, CHEV, -.3), sm); if (appui) c.set(g * 1.3, CHEV, .35); if (caisse) c.lerp(V(g * 1.1, CAISSE.traction + CHEV, 1.5), lis(caisse)); return c; }, genou: V(g * .08, .1, 1), pied: ax(1, 0, 0, mix(mix(58, 30, genoux), 0, Math.max(sm, lis(caisse), appui))) }; }) };
}
// ---------- squats ----------
function squats({ d = 0, souffle = 0, ecart = 1, fente = 0, saut = 0, pointe = 0, force }) {
  const dn = cl(d, 0, 1.05);
  if (fente) { const k = lis(dn * 1.7), leve = Math.sin(Math.PI * cl(dn * 1.7)) * .7, hy = mix(9.55, 5.35, lis(dn)), C = V(0, hy + souffle * .03, mix(0, .25, k));   // fente : 1 = jambe gauche écran devant
    return { C, R: ax(1, 0, 0, mix(2, 7, dn)), flex: 3, force, tete: ax(1, 0, 0, 2),
      jambes: deux(g => { const av = g === fente; return { cheville: V(g * 1.35, CHEV + (av ? leve : 0) + (av ? 0 : mix(0, .75, k)), av ? mix(-.3, 4.0, k) : mix(-.3, -4.3, k)), genou: V(g * .06, 0, 1), pied: av ? ax(0, 1, 0, g * 3) : ax(1, 0, 0, mix(0, 52, k)) }; }),
      bras: deux(g => ({ av: 0, prise: .25, main: s => s.clone().add(V(g * mix(.75, .15, dn), mix(-5.2, -3.2, dn), mix(.2, 1.4, dn))), coude: V(g * mix(.2, 1, dn), 0, -1), doigts: V(-g * mix(0, .75, dn), mix(-1, -.55, dn), .25), index: V(0, .1, 1) })) }; }
  const l = lis(dn / 1.05) * 1.02, x = 1.75 * ecart, o = mix(9, 22, cl((ecart - 1) * 2)), hy = mix(9.52 - Math.max(0, ecart - 1) * .45, 4.85, l), hz = mix(-.15, -2.45, l), t = 90 * lis(dn) * (1 - Math.min(1, saut) * .9) - 25 * Math.min(1, saut), p = Math.max(pointe, Math.min(1, saut * 2));
  return { C: V(0, hy + saut + p * .5 + souffle * .03, hz), R: ax(1, 0, 0, mix(1, 30, l)), flex: mix(2, 9, l), tete: ax(1, 0, 0, mix(0, 10, l)), force,
    jambes: deux(g => ({ cheville: V(g * x, CHEV + saut + p * .55, -.35 - p * .1), genou: V(g * Math.sin(o * 1.35 * rad), 0, Math.cos(o * rad)), pied: ax(0, 1, 0, g * o).multiply(ax(1, 0, 0, p * 34)) })),
    bras: deux(g => ({ av: 12 * dn, prise: .12, main: s => s.clone().add(dir(t).multiplyScalar(5.2).setX(g * mix(.6, -.55, dn))), coude: V(g * .8, -.2, -1), doigts: dir(t).setX(-g * .05), index: V(-g * .35 * dn, Math.sin(t * rad), Math.cos(t * rad)) })) };
}
// ---------- abdos : tête vers +z, sauf planche gauche et mouvements sur le dos ----------
const couche = (o) => ({ R: ax(1, 0, 0, -90), ...o });
function abdos({ pose = 'planche', k = 0, souffle = 0, phase = 0, force, d = 0 }) {   // k : 0 à 1 dans le mouvement ; phase : quel côté
  const b = souffle * .04;
  if (pose === 'planche') return { C: V(0, 3.02 + b, 0), R: ax(1, 0, 0, 82), ancre: 'epaules', flex: 2, tete: ax(1, 0, 0, 66), force,
    jambes: deux(g => ({ cheville: h => V(g * .85, 1.32, h.z - 8.8), genou: V(0, -1, 0), pied: ax(1, 0, 0, 64) })),
    bras: deux(g => ({ av: 8, prise: .85, main: V(g * 1.75, .5, 2.75), coude: V(g * .1, -1, -.2), doigts: V(-g * .12, 0, 1), index: V(-g * .15, 1, 0) })) };
  if (pose === 'cote') { const g0 = phase ? -1 : 1, z = -g0, up = V(0, .17, z).normalize(), xb = V(0, -g0, 0), xx = xb.clone().addScaledVector(up, -xb.dot(up)).normalize(), R = new Q().setFromRotationMatrix(new (mat4())().makeBasis(xx, up, xx.clone().cross(up)));   // appui sur le bras gauche ou droit, toujours de face
    return { C: V(0, 5.05 + b, z * 0), R, ancre: 'epaules', tete: R.clone().multiply(ax(0, 1, 0, 0)), force,
      jambes: deux(g => ({ cheville: h => V(g === g0 ? .25 : -.05, g === g0 ? .95 : 2.05, h.z - z * 8.85), genou: V(1, 0, 0), pied: R.clone().multiply(ax(1, 0, 0, 14)) })),
      bras: deux(g => g === g0 ? { prise: .85, main: V(2.6, .5, 0), coude: V(-1, -.6, 0), doigts: V(1, 0, 0), index: V(0, 1, 0), av: 0, monte: 8 } : { prise: .15, main: s => s.clone().add(V(-.1, 5.2, 0)), coude: V(-1, 0, 0), doigts: V(0, 1, 0), index: V(0, 0, -z), av: 0 }) }; }
  if (pose === 'releve') { const f = k * 46; return couche({ C: V(0, 1.12, 0), flex: 4 + f, tete: ax(1, 0, 0, -88 + f * .95 + 8 * k), force,
    jambes: deux(g => ({ cheville: V(g * 1.35, CHEV, 5.3), genou: V(g * .05, 1, .2) })), bras: tempes(k) }); }
  if (pose === 'jambes') { const a = mix(7, 84, k) * rad; return couche({ C: V(0, 1.12, 0), flex: 3, tete: ax(1, 0, 0, -80), force,
    jambes: deux(g => ({ cheville: h => h.clone().add(V(-g * .72, Math.sin(a) * 8.85, Math.cos(a) * 8.85)), genou: V(0, 1, .02 - Math.sin(a)), pied: ax(1, 0, 0, 38 - a / rad) })),
    bras: deux(g => ({ av: 0, main: V(g * 2.7, .42, .35), coude: V(g, .1, 0), doigts: V(-g * .06, -.05, 1), index: V(-g, 0, 0), eventail: .4 })) }); }
  if (pose === 'velo') { const c = phase ? -1 : 1; return couche({ C: V(0, 1.12, 0), flex: 44, tors: -c * 34 * k, tete: ax(0, 1, 0, 0).multiply(ax(1, 0, 0, -46)).multiply(ax(0, 1, 0, -c * 26 * k)), force,
    jambes: deux(g => { const pl = g === c ? k : 0, rest = 1 - k; return { cheville: h => h.clone().add(V(-g * .55, mix(1.6, 2.9, pl), mix(mix(7.9, 5.6, rest), 2.2, pl))), genou: V(-g * .1 * pl, 1, -.35), pied: ax(1, 0, 0, 20) }; }), bras: tempes(1) }); }
  if (pose === 'creux') return couche({ C: V(0, 1.02, 0), flex: 24 + souffle * 1.2, tete: ax(1, 0, 0, -58), force,
    jambes: deux(g => ({ cheville: h => h.clone().add(V(-g * .85, 2.35 + souffle * .12, 8.55)), genou: V(0, 1, .1), pied: ax(1, 0, 0, 30) })),
    bras: deux(g => ({ monte: 24, main: s => s.clone().add(V(g * -.9, 2.1 + souffle * .1, -4.85)), coude: V(g, -.1, 0), doigts: V(-g * .04, .35, -1), index: V(-g, 0, 0), eventail: .3 })) });
  if (pose === 'grimpeur') { const c = phase ? -1 : 1; return { C: V(0, 5.75 + b, 0), R: ax(1, 0, 0, mix(70, 73, k)), ancre: 'epaules', flex: 10 * k, tete: ax(1, 0, 0, 52), force,
    jambes: deux(g => g === c ? { cheville: h => V(g * .85, mix(1.32, 2.7, k), mix(h.z - 8.2, h.z + .1, k)), genou: V(0, mix(-1, -.55, k), mix(.1, 1, k)), pied: ax(1, 0, 0, mix(62, 70, k)) } : { cheville: h => V(g * .85, 1.32, h.z - 8.2), genou: V(0, -1, 0), pied: ax(1, 0, 0, 62) }),
    bras: deux(g => ({ av: 14, main: V(g * 2.35, .46, .5), coude: V(g * .5, 0, -1), doigts: V(g * .08, -.14, 1), index: V(-g, 0, .1) })) }; }
  if (pose === 'chat') return { C: V(0, 5.3, 0), R: ax(1, 0, 0, mix(86, 66, k)), ancre: 'epaules', flex: mix(-8, 40, k), tete: ax(1, 0, 0, mix(60, 112, k)), force,
    jambes: deux(g => ({ cheville: h => V(g * 1.2, .55, h.z - 4.4), genou: V(0, -1, .6), pied: ax(1, 0, 0, 86) })), bras: deux(g => ({ av: 10, main: V(g * 2.2, .46, .4), coude: V(g * .6, 0, -1), doigts: V(g * .08, -.14, 1), index: V(-g, 0, .1) })) };
  return couche({ C: V(0, 1.12 + .22 * k, 0), R: ax(1, 0, 0, -90 - 9 * k), flex: 12 * k, tete: ax(1, 0, 0, -82), force,   // bassin
    jambes: deux(g => ({ cheville: V(g * 1.35, CHEV, 5.3), genou: V(g * .05, 1, .2) })), bras: deux(g => ({ main: V(g * 2.7, .42, .35), coude: V(g, .1, 0), doigts: V(-g * .06, -.05, 1), index: V(-g, 0, 0), eventail: .4 })) });
}
let M4; const mat4 = () => M4; export const donnerMatrice = m => { M4 = m; };
let athlete; const tempes = k => deux(g => ({ av: -10, prise: .1, eventail: .3, main: () => athlete.pt('head', V(g * 1.35, 8.05, -.25)), coude: V(g, mix(-.2, .5, k), -.35), doigts: V(-g * .55, .15, -1).applyQuaternion(athlete.rot[athlete.id.head]), index: V(0, 1, .1).applyQuaternion(athlete.rot[athlete.id.head]) }));
// ---------- dips ----------
function dips({ d = 0, souffle = 0, pench = 0, chaise = 0, pres = 0, force }) {
  if (chaise) { const h = CAISSE.dips, hy = mix(h + 5.72, h + 2.75, d) + souffle * .03; return { C: V(0, hy, mix(1.25, 1.65, d)), R: ax(1, 0, 0, mix(-4, -1, d)), ancre: 'epaules', flex: mix(2, 7, d), tete: ax(1, 0, 0, 2), force,
    jambes: deux(g => ({ cheville: V(g * 1.1, pres ? CHEV : .85, pres ? 5.6 : 9.2), genou: V(g * .04, 1, .2), pied: ax(1, 0, 0, pres ? 0 : -24) })), bras: deux(g => ({ monte: mix(-4, 8, d), av: -14, prise: .45, main: V(g * 2.55, h + .42, -.02), coude: V(g * .22, .1, -1), doigts: V(g * .12, -.42, 1), index: V(-g, 0, .1) })) }; }
  const b = BARRES, dn = Math.min(1.06, d), hy = mix(b.y + 6.12, b.y + 3.02, dn) + souffle * .03, P = Math.max(pench, .25 * dn);
  return { C: V(0, hy, mix(.05, .95, dn) + pench * .5), R: ax(1, 0, 0, mix(3, 17, dn) + 19 * pench), ancre: 'epaules', flex: 5 + 7 * pench, tete: ax(1, 0, 0, mix(0, 10, dn) + 8 * P), force,
    jambes: deux(g => ({ cheville: h => h.clone().add(V(-g * .55, -5.3, -5.9 - pench)), genou: V(0, 0, 1), pied: ax(1, 0, 0, 82) })),
    bras: deux(g => ({ monte: mix(-10, 10, dn), av: mix(0, -9, dn), prise: 1, main: V(g * (b.x - .14), b.y + .66, .05), coude: V(g * .25, .15, -1), doigts: V(g * .50, -.86, .05), index: V(0, .05, 1) })) };
}
// ---------- debout : échauffement, repos et victoire ----------
function debout({ pose = 'repos', k = 0, souffle = 0, phase = 0, force }) {
  const C = V(0, 9.52, -.15), R = ax(1, 0, 0, 1), a = k * Math.PI * 2;
  const bras = { cercles: deux(g => ({ monte: 8 - 8 * Math.cos(a), prise: .1, eventail: .4, main: s => s.clone().add(V(g * (1.1 + Math.abs(Math.sin(a)) * 1.6), -Math.cos(a), Math.sin(a)).normalize().multiplyScalar(5.2)), coude: V(g * .6, 0, -1) })),
    epaules: deux(g => ({ monte: 16 * Math.sin(k * Math.PI) - 3, prise: .3, main: s => s.clone().add(V(g * .75, -5.25, .2)), coude: V(g * .2, 0, -1), doigts: V(0, -1, .1), index: V(0, .1, 1) })),
    poignets: deux(g => ({ prise: .8, main: V(g * 1.15 + Math.cos(a) * .12, 12.3 + Math.sin(a) * .16, 3.3), coude: V(g * .7, -1, -.2), doigts: V(-g * .25 + Math.cos(a + g) * .45, .75 + Math.sin(a) * .5, .55), index: V(-g, .2, .3) })),
    victoire: deux(g => ({ monte: 20, prise: 1, main: s => s.clone().add(V(g * 1.7, 5.0, .2)), coude: V(g, -.2, 0), doigts: V(0, 1, .1), index: V(-g, 0, 0) })) }[pose] || deux(g => ({ monte: -11, prise: .3, main: s => s.clone().add(V(g * 1.5, -5.05 + souffle * .03, .35)), coude: V(g * .3, 0, -1), doigts: V(-g * .03, -1, .12), index: V(-g * .15, .1, 1) }));
  if (pose === 'genou') return { C, R: ax(1, 0, 0, 3), force, tete: ax(1, 0, 0, 0), jambes: deux(g => { const l = (phase ? -1 : 1) === g ? Math.sin(k * Math.PI) : 0; return { cheville: V(g * mix(1.5, 1.1, l), CHEV + 4.6 * l, -.35 + 2.3 * l), genou: V(0, .1, 1), pied: ax(1, 0, 0, 18 * l) }; }),
    bras: deux(g => { const l = (phase ? 1 : -1) === g ? Math.sin(k * Math.PI) : 0; return { prise: .8, main: s => s.clone().add(V(-g * .1, mix(-4.2, -.9, l), mix(-.2, 3.1, l))), coude: V(g * .3, -.3, -1), doigts: V(0, mix(-.4, 1, l), mix(1, .6, l)), index: V(-g * .2, mix(1, .2, l), 0) }; }) };
  if (pose === 'defaite') return { C: V(0, 5.35, -.6), R: ax(1, 0, 0, 16), flex: 30, tete: ax(1, 0, 0, 62), force, jambes: deux(g => ({ cheville: V(g * 1.25, .55, -4.5), genou: V(g * .12, -.6, 1), pied: ax(1, 0, 0, 86) })), bras: deux(g => ({ prise: .3, main: V(g * 1.75, 5.3, 3.3), coude: V(g, -.2, -.6), doigts: V(-g * .1, -.35, 1), index: V(-g, 0, .1) })) };
  const h = pose === 'hanches' ? V(Math.cos(a) * .9, 0, Math.sin(a) * .7) : V(0, 0, 0), ch = pose === 'chevilles' ? Math.sin(k * Math.PI) : 0;
  return { C: C.clone().add(h).add(V(0, souffle * .03 + ch * .62, 0)), R: R.multiply(ax(0, 0, 1, h.x * 5)), force, flex: 2, tete: ax(1, 0, 0, pose === 'victoire' ? -14 : 1), jambes: deux(g => ({ cheville: V(g * 1.7, CHEV + ch * .62, -.35), genou: V(g * .12, 0, 1), pied: ax(0, 1, 0, g * 9).multiply(ax(1, 0, 0, ch * 34)) })), bras: pose === 'hanches' ? deux(g => ({ prise: .3, main: V(g * 2.15 + h.x, 10.6, .3 + h.z), coude: V(g, 0, -.5), doigts: V(-g * .6, -.5, .6), index: V(-g * .2, .5, .7) })) : bras };
}
// les positions du programme ; les squats aidés reprennent le vrai squat, avec un appui
function doux(o) {
  if (o.pose === 'chaise') return squats({ ...o, d: o.k * .87 });
  if (o.pose === 'appui') { const P = squats({ ...o, d: o.k * .8 }), [h, z] = MEUBLES.dossier; P.bras = deux(g => ({ prise: .75, main: V(g * 1.55, h + .42, z - .35), coude: V(g * .5, -.6, -1), doigts: V(-g * .1, -.35, 1), index: V(-g, 0, .1) })); return P; }
  return douces(o);
}
export const POSES = { pompes, tractions, squats, abdos, dips, debout, doux };
export function preparer(A) {   // règle la hauteur de départ des pompes : bras tendus
  athlete = A; for (let i = 0; i < 30; i++) { A.poser(pompes({})); HAUT += cl(.993 - A.res.ext.L, -.05, .05) * 4; }
}
