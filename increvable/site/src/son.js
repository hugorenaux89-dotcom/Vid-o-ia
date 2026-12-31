// Musique et effets fabriqués par le téléphone lui-même : aucun fichier, aucun droit d'auteur.
// L'horloge audio commande toute la séance.
import { CLAC, arrivees } from './sequence.js';
const TAU = Math.PI * 2, f = m => 440 * 2 ** ((m - 69) / 12);
let ctx = null, sons = null, sortie = null; export let voix = {};
export const contexte = () => ctx;
export function reveiller() {   // à appeler dans un toucher de l'écran
  try { ctx ??= new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); if (ctx.state !== 'running') ctx.resume().catch(() => {}); } catch { ctx = null; }
  return ctx;
}
export function fabriquer(c) {
  const SR = c.sampleRate; let s = 12345; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
  const b = (d, fn) => { const n = Math.round(d * SR), u = c.createBuffer(1, n, SR), o = u.getChannelData(0); for (let i = 0; i < n; i++) o[i] = fn(i / SR, i / n) * Math.min(1, (n - i) / 200); return u; };
  const S = {};
  const kick = (d, k) => { let p = 0; return b(d, x => { p += TAU * (46 + 135 * Math.exp(-x * 34)) / SR; return Math.sin(p) * Math.exp(-x * k) + Math.exp(-x * 420) * .35; }); };
  S.kick = kick(.28, 11); S.gros = kick(.45, 8);
  { let a = 0; S.choc = b(.16, x => { a += .3 * (rnd() - a); return a * Math.exp(-x * 34); }); }
  { let a = 0, h = 0; S.hat = b(.06, x => { const w = rnd(), y = w - a; a = w; const o = y - h * .4; h = y; return o * .5 * Math.exp(-x * 55); }); }
  { let a = 0, z = 0; S.clap = b(.22, x => { const w = rnd(); a += .38 * (w - a); z += .09 * (a - z); return (a - z) * 1.5 * (x < .024 ? Math.exp(-(x % .012) * 220) : Math.exp(-(x - .024) * 24)); }); }
  S.basse = b(.42, (() => { let p = 0, q = 0, y1 = 0, y2 = 0; const w = f(33); return (x, k) => { p = (p + w / SR) % 1; q = (q + w * 1.006 / SR) % 1; const c0 = Math.min(.4, 1100 * (.35 + .65 * Math.exp(-x * 9)) * TAU / SR); y1 += c0 * ((p + q - 1) - y1); y2 += c0 * (y1 - y2); return (y2 * 1.1 + Math.sin(p * TAU) * .5) * Math.min(1, x * 300) * (1 - k * k); }; })());
  S.pluck = b(.32, x => Math.sin(TAU * f(69) * x + 1.6 * Math.exp(-x * 18) * Math.sin(TAU * f(69) * 2 * x)) * Math.exp(-x * 11) * Math.min(1, x * 500));
  S.nappe = b(2.4, (() => { const ph = [0, .3, .6]; let y = 0; return x => { let v = 0; for (let j = 0; j < 3; j++) { ph[j] = (ph[j] + f(57) * (1 + (j - 1) * .005) / SR) % 1; v += ph[j] * 2 - 1; } y += .075 * (v / 3 - y); return y; }; })());
  S.bip = b(.35, (x, k) => (Math.sin(TAU * f(76) * x) + .3 * Math.sin(TAU * f(76) * 2 * x)) * Math.min(1, x * 400) * Math.exp(-x * 6) * (1 - k));
  S.ton = b(.24, x => (Math.sin(TAU * f(57) * x) + .5 * Math.sin(TAU * f(57) * 2.01 * x)) * Math.exp(-x * 19));
  S.cloche = b(1.6, x => (Math.sin(TAU * f(69) * x) + .35 * Math.sin(TAU * f(69) * 2 * x)) * Math.exp(-x * 3.2) * Math.min(1, x * 300));
  { let p = 0, a = 0; S.grave = b(3.2, (x, k) => { p += TAU * (28 + 70 * Math.exp(-x * 5)) / SR; a += .02 * (rnd() - a); return (Math.sin(p) + .3 * Math.sin(2 * p) + a * 1.6 * Math.exp(-x * 2)) * Math.exp(-x * 1.5) * Math.min(1, x * 80); }); }
  { let a = 0, z = 0; S.montee = b(2, (x, k) => { const w = rnd(), c0 = .02 + .5 * k * k; a += c0 * (w - a); z += c0 * .25 * (a - z); return (a - z) * k * k; }); }
  { let p = 0, y = 0; S.scie = b(.4, x => { p = (p + f(45) / SR) % 1; const w = Math.tanh((p * 2 - 1) * 3.2 + Math.sin(TAU * p) * 1.5); y += (.05 + .3 * Math.exp(-x * 14)) * (w - y); return y * Math.exp(-x * 5) * Math.min(1, x * 400); }); }   // basse dure
  S.tenue = b(3, (x, k) => (Math.sin(TAU * f(57) * x) + .3 * Math.sin(TAU * f(64) * x)) * Math.min(1, x * 6) * (1 - .3 * k));
  { let a = 0, z = 0; S.eclat = b(.5, x => { const w = rnd(); a += .7 * (w - a); z += .25 * (a - z); return (a - z) * Math.exp(-x * 11) * 1.4; }); }
  { let a = 0; S.souffle = b(1.6, (x, k) => { a += .06 * (rnd() - a); return a * 2.2 * Math.sin(Math.PI * k) ** 2; }); }
  S.metal = b(.09, x => (Math.sin(TAU * 1900 * x) + .6 * Math.sin(TAU * 2870 * x) + .4 * Math.sin(TAU * 4310 * x)) * Math.exp(-x * 75) * .5);
  { let p = 0, a = 0; S.pierre = b(.32, x => { p += TAU * (62 + 90 * Math.exp(-x * 40)) / SR; a += .22 * (rnd() - a); return Math.sin(p) * Math.exp(-x * 20) * .9 + a * 1.7 * Math.exp(-x * 26) + a * .7 * Math.exp(-Math.abs(x - .09) * 60); }); }   // pierre posée
  { let a = 0, z = 0, e = 0; S.feu = b(1.5, (x, k) => { const w = rnd(); a += .10 * (w - a); if (rnd() > .9985) e = 1; e *= .992; z += .5 * (w * e - z); return (a * 1.7 + z * .8) * Math.sin(Math.PI * Math.min(1, k * 1.15)) ** .7; }); }   // flamme qui prend
  { let e = 0, q = 2600; const C = [0, .05, .09, .17, .22, .31, .42, .47, .60]; let i = 0; S.glace = b(.95, x => { while (i < C.length && x >= C[i]) { e = 1 - i * .05; q = 1900 + 2600 * Math.abs(rnd()); i++; } e *= 1 - 32 / SR; return (Math.sin(TAU * q * x) * .5 + Math.sin(TAU * q * 1.51 * x) * .3 + rnd() * .35) * e * e; }); }   // glace qui craque
  { let a = 0, z = 0; S.dechire = b(.5, (x, k) => { const w = rnd(); a += .55 * (w - a); z += .12 * (a - z); return (a - z) * (.45 + .55 * Math.abs(Math.sin(x * 190))) * Math.sin(Math.PI * k) * 1.3; }); }   // papier métal déchiré
  // bruits d'arrivée : une bulle ronde qui remonte, tout de suite reconnaissable à côté de la batterie
  const bulle = (d, a, z, k, clair) => { let p = 0, y = 0; return b(d, x => { const q = a + (z - a) * Math.min(1, x / .075); p += TAU * q / SR; y += .35 * (rnd() - y); return ((Math.sin(p) + .38 * Math.sin(2 * p) + clair * Math.sin(4.01 * p) * Math.exp(-x * 14)) * Math.exp(-x * k) + y * .5 * Math.exp(-x * 260)) * Math.min(1, x * 700) * .8; }); };
  S.hop = bulle(.2, 250, 470, 17, .05); S.hopfin = bulle(.24, 330, 660, 13, .3);
  S.tic = b(.07, x => (Math.sin(TAU * 1250 * x) + .3 * Math.sin(TAU * 2500 * x)) * Math.exp(-x * 70) * Math.min(1, x * 900));
  const ir = c.createBuffer(2, SR * .9, SR); for (let k = 0; k < 2; k++) { const o = ir.getChannelData(k); let y = 0; for (let i = 0; i < o.length; i++) { y += .4 * (rnd() - y); o[i] = y * Math.exp(-i / SR * 6); } } S.ir = ir;
  return S;
}
function chaine(c, S) {   // volume → compresseur → sortie
  const vol = c.createGain(), comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = .003; comp.release.value = .12; vol.connect(comp);
  const av = c.createGain(), doux = c.createWaveShaper(), n = 4097; av.gain.value = .5; doux.curve = Float32Array.from({ length: n }, (_, i) => { const x = (i / (n - 1) * 2 - 1) * 2, a = Math.abs(x); return a < .72 ? x : Math.sign(x) * (.72 + .24 * Math.tanh((a - .72) / .24)); }); comp.connect(av).connect(doux).connect(c.destination);   // les coups trop forts sont arrondis, jamais coupés net
 
  const rev = c.createConvolver(); rev.buffer = S.ir; const g = c.createGain(); g.gain.value = .22; rev.connect(g).connect(vol); return { vol, rev };
}
export function preparer() { if (ctx && !sons) { sons = fabriquer(ctx); sortie = chaine(ctx, sons); } return !!sons; }
export async function chargerVoix() {   // voix fabriquée hors ligne (Chatterbox, licence MIT ; timbre « gilles », CC0)
  if (!ctx || chargerVoix.fait) return chargerVoix.fait; return chargerVoix.fait = (async () => { const j = await (await fetch('voix.json')).json(); await Promise.all(Object.entries(j).map(async ([k, [d, b]]) => { try { const o = await ctx.decodeAudioData(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer), a = o.getChannelData(0); let i = 0; while (i < a.length && Math.abs(a[i]) < .02) i++; voix[k] = { b: o, i: Math.max(0, i / o.sampleRate - .01), d }; } catch {} })); })().catch(() => { chargerVoix.fait = null; }); }
export function dire(k, dans = .05) { if (!ctx || ctx.state !== 'running' || !voix[k]) return; const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = voix[k].b; g.gain.value = 1.25; n.connect(g).connect(sortie.vol); n.start(ctx.currentTime + dans, voix[k].i); }
export function volume(v) { if (sortie) sortie.vol.gain.value = v; }
const jouer = (c, S, bus, nom, t, g, { pan = 0, rate = 1, duree, monte } = {}) => { if (!S[nom]) return; const n = c.createBufferSource(), v = c.createGain(); n.buffer = S[nom]; n.playbackRate.value = rate; if (monte && duree) { n.playbackRate.setValueAtTime(rate, t); n.playbackRate.linearRampToValueAtTime(rate * monte, t + duree); } v.gain.setValueAtTime(g, t); if (duree) { v.gain.setValueAtTime(g, Math.max(t, t + duree - .08)); v.gain.linearRampToValueAtTime(0, t + duree); if (duree > 2.3) n.loop = true; }
  if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; n.connect(v).connect(p).connect(bus); } else n.connect(v).connect(bus); n.start(t); if (duree) n.stop(t + duree); };
// --- partition musicale : liste d'évènements triés ---
// 4 musiques. AC : basse et accord de chaque mesure ; ton : hauteur ; le reste règle la batterie et les notes.
// n : valeur gardée dans les réglages. 4 veut dire « Aucune » depuis le début : Élan prend 5, personne ne perd son choix.
export const SANS = 4, MUSIQUES = [ { n: 1, nom: 'Braise', dit: 'chaude et entraînante' }, { n: 2, nom: 'Acier', dit: 'dure et rapide' }, { n: 3, nom: 'Nuit', dit: 'grave et calme' }, { n: 5, nom: 'Élan', dit: 'monte jusqu’à la fin' } ];
const STYLES = [
  { AC: [[45, [57, 60, 64]], [41, [57, 60, 65]], [38, [57, 62, 65]], [40, [56, 59, 64]]], ton: 0, basse: 'basse', gb: .42, kick: .5, clap: .22, hat: .16, pas: 1, note: 12, nappe: .05 },
  { AC: [[45, [57, 60, 64]], [45, [57, 60, 63]], [43, [55, 58, 62]], [48, [55, 60, 63]]], ton: -2, basse: 'scie', gb: .34, kick: .62, clap: .30, hat: .24, pas: 2, note: 0, nappe: .03 },
  { AC: [[38, [57, 62, 65]], [34, [58, 62, 65]], [41, [57, 60, 65]], [36, [55, 60, 64]]], ton: -1, basse: 'basse', gb: .34, kick: .40, clap: .13, hat: .09, pas: .5, note: 12, nappe: .085, lent: 1 },
  { AC: [[45, [57, 60, 64]], [41, [57, 60, 65]], [48, [55, 60, 64]], [43, [55, 59, 62]]], ton: 0, basse: 'basse', gb: .44, kick: .56, clap: .27, hat: .2, pas: 1, note: 12, nappe: .06, monte: 1 },   // Élan : commence doucement, donne tout à la fin
];
export const styleDe = (choix, d) => choix >= 1 && choix <= 3 ? choix - 1 : choix === SANS ? -1 : choix === 5 ? 3 : ({ pompes: 3, tractions: 1, squats: 1, abdos: 2, dips: 0 })[d] ?? 0;
const h = m => 2 ** (m / 12);
export function partition(sq, { style = 0, parle = true, arrivee = true } = {}) {
  const E = [], add = (t, nom, g, o = {}) => E.push({ t, nom, g, ...o }), ev = sq.ev, n = ev.length, fort = sq.niveau / 10, Z = STYLES[Math.max(0, style)], mus = (...a) => style >= 0 && add(...a), ton = Z.ton + [0, 2, -1, 1, 3, 0, 2, -2, 1, 0][sq.niveau - 1], p1 = ev[0].t, avance = t => Math.min(1, Math.max(0, (t - p1) / Math.max(1, sq.fin - p1)));
  if (Z.monte && sq.fin - p1 > 14) mus(p1 + .78 * (sq.fin - p1) - 2, 'montee', .34, { mus: 1 });
  for (const m of Z.AC[0][1]) mus(0, 'nappe', Z.nappe, { mus: 1, rate: h(m + ton - 57), duree: p1 });
  for (let i = 0; i < 8; i++) mus(i * .5 + .5, 'pluck', .07, { mus: 1, rate: h([69, 76, 72, 76][i % 4] + ton - 69), pan: i % 2 ? .4 : -.4 }); mus(Math.max(0, p1 - 2), 'montee', .3, { mus: 1 });
  for (let i = 0; i < 3; i++) add(p1 - 3.6 + i, 'bip', .32, { fx: 1 }); add(p1 - .6, 'bip', .4, { fx: 1, rate: 2 });
  ev.forEach((r, i) => { const L = Math.max(.4, (i < n - 1 ? ev[i + 1].t : sq.fin) - r.t), nb = Math.max(2, Math.round(L / .5)), b = L / nb, pr = Z.monte ? avance(r.t) : i / n, [ba, ac] = Z.AC[(i >> 1) % 4], en = Z.monte ? pr : .5 * fort + .5 * pr, calme = r.place || r.M.genre === 'sol';
    for (const m of ac) mus(r.t, 'nappe', Z.nappe + .03 * en, { mus: 1, rate: h(m + ton - 57), duree: L });
    if (!calme) for (let k = 0; k < nb; k++) { const t = r.t + k * b, tient = r.maintien && !r.temps && t < r.tenue - .05, dt = Z.lent ? k % 2 === 0 : 1, x = Z.monte ? avance(t) : 1, fo = Z.monte ? .55 + .45 * x : 1, en = Z.monte ? x : .5 * fort + .5 * pr; if (k && !tient && dt) mus(t, 'kick', Z.kick * fo, { mus: 1 }); if ((Z.lent ? k % 4 === 2 : k % 2) && !tient && x > .12) mus(t, 'clap', Z.clap * fo + .14 * en, { mus: 1 }); mus(t + b / 2, 'hat', tient ? .3 : Z.hat + .1 * en, { mus: 1, pan: .25 });
      if ((en > .25 || Z.pas > 1) && !tient && !Z.lent) { mus(t + b / 4, 'hat', .09, { mus: 1, pan: -.3 }); mus(t + 3 * b / 4, 'hat', .1, { mus: 1, pan: -.3 }); }
      const nbB = Z.pas > 1 ? 4 : Z.lent ? 1 : 2; for (let j = 0; j < nbB; j++) mus(t + j * b / nbB, Z.basse, (tient ? .45 : 1) * Z.gb * fo * (Z.pas > 1 && j % 2 ? .6 : 1), { mus: 1, rate: h(ba + ton - (Z.basse === 'scie' ? 57 : (ba > 43 ? 12 : 0) + 33) + (k % 4 === 3 && j === nbB - 1 ? 12 : 0)), duree: Math.min(.4, b / nbB * .94) });
      const pas = Math.max(1, (en > .45 ? 4 : 2) * Z.pas); for (let j = 0; j < Math.min(4, pas); j++) mus(t + j * b / Math.min(4, pas), 'pluck', .05 + .07 * en, { mus: 1, rate: h(ac[(k * pas + j) % 3] + Z.note + (Z.monte && x > .78 && j % 2 ? 12 : 0) + ton - 69 + ((k + j) % 4 === 3 ? 12 : 0)), pan: j % 2 ? .45 : -.45 }); }
    const pan = r.lat * .6; if (arrivee) { add(r.t, 'gros', calme ? .35 : .55, { fx: 1, choc: 1 }); if (!calme) add(r.t, 'choc', .35, { fx: 1, pan }); } else mus(r.t, 'gros', calme ? .3 : .55, { mus: 1 });
    if (r.maintien && !calme) { add(r.t, 'tenue', .055, { fx: 1, duree: r.maintien, monte: 1.26 }); if (!r.temps) for (let k = 1; k < r.maintien - .2; k++) add(r.t + k, 'bip', .16, { fx: 1, rate: .75 }); add(r.tenue, 'bip', .3, { fx: 1, rate: 1.5 }); }
    if (r.temps) for (let k = 1; k <= 3 && k < r.temps; k++) add(r.tenue - k, 'bip', .2, { fx: 1, rate: .75 });
    const G = r.M.genre; if (G === 'claque') { add(r.t + CLAC, 'clap', 1.5, { fx: 1 }); add(r.t + CLAC, 'eclat', .35, { fx: 1 }); if (arrivee) add(r.t + .64, 'gros', .5, { fx: 1 }); } if (G === 'saut') { add(r.tenue + .1, 'eclat', .3, { fx: 1 }); if (arrivee) add(r.tenue + .66, 'gros', .7, { fx: 1 }); } if (G === 'explosif') add(r.d === 'tractions' ? r.t - .3 : r.tenue, 'eclat', .45, { fx: 1 }); if (G === 'demi') add(r.tenue, 'choc', .6, { fx: 1 }); });
  if (arrivee) for (const a of arrivees(sq)) add(a.t, a.nom, (a.nom === 'tic' ? .2 : .85) * (a.g || 1), { fx: 1, arr: 1, pan: a.nom === 'tic' ? 0 : a.ev.lat * .5, creux: a.nom !== 'tic' && a.cycle });
  add(sq.fin, 'gros', .9, { fx: 1 }); [69, 73, 76, 81].forEach((m, i) => add(sq.fin + i * .09, 'cloche', .16, { fx: 1, rate: h(m - 69), pan: i % 2 ? .35 : -.35 }));
  if (parle) paroles(sq, add);
  return E.sort((a, b) => a.t - b.t);
}
// La voix : le mouvement est annoncé avant, puis le nombre si on a le temps. Jamais deux paroles en même temps.
const DUREE = { bravo: 1, 'Au sol': 2.1 };
function paroles(sq, add) {
  const ev = sq.ev, P = [], d = k => (voix[k]?.d || DUREE[k] || .7) + .06, libre = (t, k) => P.every(p => t + d(k) <= p.t || t >= p.t + d(p.k)), dis = (t, k) => { if (t > .1 && libre(t, k)) { P.push({ t, k }); add(t, 'v:' + k, 1, { fx: 1, voix: 1 }); return true; } return false; };
  const mot = r => r.repos ? 'Repos' : r.place ? '>' + r.d : (r.M.dit || r.M.nom).replace(' !', ''), guide = ['tractions', 'abdos', 'dips', 'chaud'].includes(sq.disc) || sq.multi;
  const p1 = ev[0]; dis(.3, 'prepare'); [3, 2, 1].forEach((k, i) => dis(p1.t - 3.6 + i, String(k))); dis(Math.min(p1.descente, p1.t) - .06, mot(p1)) || dis(p1.t - .95, mot(p1));
  ev.forEach((r, i) => { const a = ev[i - 1], change = !a || a.c !== r.c; if (i && change && !r.repos) { const k = mot(r), av = r.temps || r.place || r.maintien ? 1 : .95; const t0 = Math.min(r.descente, r.t) - Math.max(d(k) + .05, guide ? av : .35), min = a.t + .12; dis(Math.max(min, t0), k) || dis(Math.max(min, r.descente - d(k)), k); }
    if (r.M.genre === 'negative') { dis(r.descente + .3, 'monte'); dis(r.t + .15, 'descends'); } });
  ev.forEach((r, i) => { if (r.repos) dis(r.t + .1, 'Repos'); if (r.repos && r.repos > 7 && ev[i + 1]) dis(r.t + 1.5, mot(ev[i + 1])); });
  const utile = ev.filter(e => !e.libre && !e.temps), m = Math.ceil(sq.nombre / 2); if (!sq.multi && utile.length > 7) { const c = utile.find(e => sq.nombre - e.n === 5); if (c) dis(c.tenue + .1, 'cinq') || dis(c.haut - .1, 'cinq'); const l = utile.at(-2); if (l) dis(l.tenue + .1, sq.disc === 'pompes' || sq.disc === 'tractions' ? 'derniere' : 'dernier'); const v = utile.find(e => e.n === m); if (v) dis(v.tenue + .15, 'vite'); }
  if (!sq.multi) for (const r of utile) if (r.n <= 30) dis(r.tenue + .12, String(r.n));   // le compte
  for (const r of ev) if (r.temps && r.temps >= 7) { dis(r.tenue - 5, 'secondes'); [3, 2, 1].forEach(k => dis(r.tenue - k, String(k))); }
  dis(sq.fin + .35, 'bravo');
}
// --- lecture synchronisée ---
export class Lecteur {
  constructor(sq, { hors = null, ...o } = {}) { this.sq = sq; this.E = partition(sq, o); this.parle = o.parle !== false; this.i = 0; this.t0 = null; this.saute = 0; this.hors = hors; this.derive = 0; this.muet = -1; }
  // la séance change en route : on refait la suite, sans couper le temps
  refaire(o) { this.E = partition(this.sq, o); if (this.t0 === null) return; const la = this.brut() - this.t0 + .5; this.i = this.E.findIndex(e => e.t >= la); if (this.i < 0) this.i = this.E.length; }
  get audio() { return !!(ctx && sons && ctx.state === 'running'); }
  brut() { return this.mode === 'audio' ? ctx.currentTime : performance.now() / 1000; }
  demarrer(pos = 0, premier = 0) {   // pos : instant de départ ; premier : index de la première pompe encore à faire
    this.stop(); this.mode = this.audio ? 'audio' : 'horloge'; this.premier = premier; this.muet = premier ? this.sq.ev[premier].descente - 1.2 : -1;
    this.t0 = this.brut() - pos + .06; this.pos0 = pos; this.i = this.E.findIndex(e => e.t >= pos); if (this.i < 0) this.i = this.E.length; this.liss = null;
    if (this.mode === 'audio') { this.mus = ctx.createGain(); this.mus.gain.value = .8; this.fx = ctx.createGain(); this.mus.connect(sortie.vol); this.fx.connect(sortie.vol); this.mus.connect(sortie.rev); this.fx.connect(sortie.rev); }
    this.minuteur = setInterval(() => this.programmer(), 60); this.programmer();
  }
  programmer() {
    if (this.mode !== 'audio' || this.t0 === null) return; const la = ctx.currentTime - this.t0;
    while (this.i < this.E.length && this.E[this.i].t < la + .45) { const e = this.E[this.i++], t = Math.max(ctx.currentTime, this.t0 + e.t); if (e.t < la - .05) continue; if (e.fx && e.t < this.muet) continue; if (e.voix) { this.parler(e.nom.slice(2), t); continue; }
      jouer(ctx, sons, e.mus ? this.mus : this.fx, e.nom, t, e.g, e);
      if (e.choc) { this.mus.gain.setValueAtTime(.3, t); this.mus.gain.linearRampToValueAtTime(.8, t + .24); } else if (e.creux && t > (this.parleFin || 0)) { this.mus.gain.setValueAtTime(.5, t); this.mus.gain.linearRampToValueAtTime(.8, t + .2); } }
  }
  parler(k, t) { const v = voix[k]; if (!v || this.mode !== 'audio') return; this.parleFin = t + v.d + .15; const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = v.b; g.gain.value = 1.2; n.connect(g).connect(this.fx); n.start(t, v.i); this.mus.gain.cancelScheduledValues(t); this.mus.gain.setValueAtTime(.8, t); this.mus.gain.linearRampToValueAtTime(.42, t + .05); this.mus.gain.setValueAtTime(.42, t + v.d - .05); this.mus.gain.linearRampToValueAtTime(.8, t + v.d + .15); }
  bip(t, rate = 1) { if (this.mode === 'audio') jouer(ctx, sons, this.fx, 'bip', this.t0 + t, .4, { rate }); }
  get temps() {   // position entendue, lissée pour une image fluide
    if (this.t0 === null) return this.arret || 0; if (this.mode !== 'audio') return this.brut() - this.t0;
    const p = performance.now() / 1000, d = ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0) - p; if (this.liss === null || Math.abs(d - this.liss) > .08) this.liss = d; else this.liss += (d - this.liss) * .06; return p + this.liss - this.t0; }
  coupe() { return this.mode === 'audio' && ctx.state !== 'running'; }   // appel téléphonique, verrouillage...
  avancer(s) { this.t0 -= s; }   // essais automatiques seulement
  stop() { if (this.t0 !== null) this.arret = this.temps; this.t0 = null; clearInterval(this.minuteur); for (const g of [this.mus, this.fx]) if (g) { try { g.gain.cancelScheduledValues(0); g.gain.value = 0; g.disconnect(); } catch {} } this.mus = this.fx = null; }
}
export function effet(nom, g = .6, o = {}) { if (ctx && sons && ctx.state === 'running') jouer(ctx, sons, sortie.vol, nom, ctx.currentTime + (o.dans || 0) + .01, g, o); }
export function accord(dans = 0, notes = [57, 64, 69, 73, 76, 81]) { notes.forEach((m, i) => effet('cloche', .17, { dans: dans + i * .1, rate: 2 ** ((m - 69) / 12), pan: i % 2 ? .4 : -.4 })); }

// prend le son de l'appli pour l'ajouter à la vidéo à partager
export function flux() { if (!ctx || !sortie || ctx.state !== 'running' || !ctx.createMediaStreamDestination) return null; const d = ctx.createMediaStreamDestination(); sortie.vol.connect(d); return { piste: d.stream.getAudioTracks()[0], fin: () => { try { sortie.vol.disconnect(d); } catch {} } }; }
// fabrique la bande son complète d'une séance, plus vite que le temps réel (vidéos et contrôle à l'oreille)
export async function bande(sq, { style = 0, parle = true, arrivee = true } = {}) {
  await chargerVoix(); const SR = 44100, c = new OfflineAudioContext(2, Math.ceil((sq.duree + 1) * SR), SR), S = fabriquer(c), so = chaine(c, S), mus = c.createGain(), fx = c.createGain(), duck = [[0, .8]]; so.vol.gain.value = .8; for (const g of [mus, fx]) { g.connect(so.vol); g.connect(so.rev); }
  for (const e of partition(sq, { style, parle, arrivee })) if (e.voix) { const v = voix[e.nom.slice(2)]; if (!v) continue; const n = c.createBufferSource(), g = c.createGain(); n.buffer = v.b; g.gain.value = 1.2; n.connect(g).connect(fx); n.start(e.t, v.i); duck.push([e.t, .8], [e.t + .05, .42], [e.t + v.d - .05, .42], [e.t + v.d + .15, .8]); } else jouer(c, S, e.mus ? mus : fx, e.nom, e.t, e.g, e);
  mus.gain.setValueAtTime(.8, 0); for (const [t, g] of duck) mus.gain.linearRampToValueAtTime(g, Math.max(.001, t)); return c.startRendering();
}
