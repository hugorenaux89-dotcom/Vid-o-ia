// Musique et effets fabriqués par le téléphone lui-même : aucun fichier, aucun droit d'auteur.
// L'horloge audio commande toute la séance.
import { CLAC } from './sequence.js';
const TAU = Math.PI * 2, f = m => 440 * 2 ** ((m - 69) / 12);
let ctx = null, sons = null, sortie = null, essai = 0;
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
  const ir = c.createBuffer(2, SR * .9, SR); for (let k = 0; k < 2; k++) { const o = ir.getChannelData(k); let y = 0; for (let i = 0; i < o.length; i++) { y += .4 * (rnd() - y); o[i] = y * Math.exp(-i / SR * 6); } } S.ir = ir;
  return S;
}
function chaine(c, S) {   // volume → compresseur → sortie
  const vol = c.createGain(), comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = .003; comp.release.value = .12; vol.connect(comp).connect(c.destination);
  const rev = c.createConvolver(); rev.buffer = S.ir; const g = c.createGain(); g.gain.value = .22; rev.connect(g).connect(vol); return { vol, rev };
}
export function preparer() { if (ctx && !sons) { sons = fabriquer(ctx); sortie = chaine(ctx, sons); } return !!sons; }
export function volume(v) { if (sortie) sortie.vol.gain.value = v; }
const jouer = (c, S, bus, nom, t, g, { pan = 0, rate = 1, duree } = {}) => { const n = c.createBufferSource(), v = c.createGain(); n.buffer = S[nom]; n.playbackRate.value = rate; v.gain.setValueAtTime(g, t); if (duree) { v.gain.setValueAtTime(g, Math.max(t, t + duree - .08)); v.gain.linearRampToValueAtTime(0, t + duree); if (duree > 2.3) n.loop = true; }
  if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; n.connect(v).connect(p).connect(bus); } else n.connect(v).connect(bus); n.start(t); if (duree) n.stop(t + duree); };
// --- partition musicale : liste d'évènements triés ---
const AC = [[45, [57, 60, 64]], [41, [57, 60, 65]], [38, [57, 62, 65]], [40, [56, 59, 64]]];
export function partition(sq) {
  const E = [], add = (t, nom, g, o = {}) => E.push({ t, nom, g, ...o }), ev = sq.ev, n = ev.length, fort = sq.niveau / 10, ton = [0, 2, -1, 1, 3, 0, 2, -2, 1, 0][sq.niveau - 1], h = m => 2 ** (m / 12);
  const p1 = ev[0].t; for (const m of [45, 57, 60, 64]) add(0, 'nappe', .055, { mus: 1, rate: h(m + ton - 57), duree: p1 });
  for (let i = 0; i < 8; i++) add(i * .5 + .5, 'pluck', .07, { mus: 1, rate: h([69, 76, 72, 76][i % 4] + ton - 69), pan: i % 2 ? .4 : -.4 }); add(p1 - 2, 'montee', .3, { mus: 1 });
  for (let i = 0; i < 3; i++) add(p1 - 3.6 + i, 'bip', .4, { fx: 1 }); add(p1 - .6, 'bip', .45, { fx: 1, rate: 2 });
  ev.forEach((r, i) => { const L = (i < n - 1 ? ev[i + 1].t : sq.fin) - r.t, nb = Math.max(2, Math.round(L / .5)), b = L / nb, pr = i / n, [ba, ac] = AC[(i >> 1) % 4], en = .5 * fort + .5 * pr;
    for (const m of ac) add(r.t, 'nappe', .05 + .03 * en, { mus: 1, rate: h(m + ton - 57), duree: L });
    for (let k = 0; k < nb; k++) { const t = r.t + k * b, tient = r.maintien && t < r.tenue - .05; if (k && !tient) add(t, 'kick', .5, { mus: 1 }); if (k % 2 && !tient) add(t, 'clap', .22 + .14 * en, { mus: 1 }); add(t + b / 2, 'hat', tient ? .3 : .16 + .1 * en, { mus: 1, pan: .25 });
      if (en > .25 && !tient) { add(t + b / 4, 'hat', .09, { mus: 1, pan: -.3 }); add(t + 3 * b / 4, 'hat', .1, { mus: 1, pan: -.3 }); }
      for (let j = 0; j < 2; j++) add(t + j * b / 2, 'basse', tient ? .2 : .42, { mus: 1, rate: h(ba + ton - (ba > 43 ? 12 : 0) - 33 + (k % 4 === 3 && j ? 12 : 0)), duree: Math.min(.4, b * .47) });
      const pas = en > .45 ? 4 : 2; for (let j = 0; j < pas; j++) add(t + j * b / pas, 'pluck', .05 + .07 * en, { mus: 1, rate: h(ac[(k * pas + j) % 3] + 12 + ton - 69 + ((k + j) % 4 === 3 ? 12 : 0)), pan: j % 2 ? .45 : -.45 }); }
    const pan = r.lat * .6; add(r.t, 'gros', r.sansPompe ? .5 : 1.0, { fx: 1, choc: 1 }); add(r.t, 'choc', .6, { fx: 1, pan }); add(r.t, 'ton', .3, { fx: 1, pan, rate: h(r.special ? 12 : r.lat < 0 ? 7 : r.lat > 0 ? 10 : 0) });
    if (r.maintien) for (let k = 1; k < r.maintien - .2; k++) add(r.t + k, 'bip', .22, { fx: 1, rate: .75 }); if (r.maintien) add(r.tenue, 'bip', .3, { fx: 1, rate: 1.5 });
    if (r.mouv === 'claquee') add(r.t + CLAC, 'clap', 1.5, { fx: 1 }); });
  add(sq.fin, 'gros', .9, { fx: 1 }); [69, 73, 76, 81].forEach((m, i) => add(sq.fin + i * .09, 'cloche', .16, { fx: 1, rate: h(m - 69), pan: i % 2 ? .35 : -.35 }));
  return E.sort((a, b) => a.t - b.t);
}
// --- lecture synchronisée ---
export class Lecteur {
  constructor(sq, { hors = null } = {}) { this.sq = sq; this.E = partition(sq); this.i = 0; this.t0 = null; this.saute = 0; this.hors = hors; this.derive = 0; this.muet = -1; }
  get audio() { return !!(ctx && sons && ctx.state === 'running'); }
  brut() { return this.mode === 'audio' ? ctx.currentTime : performance.now() / 1000; }
  demarrer(pos = 0, premier = 0) {   // pos : instant de départ ; premier : index de la première pompe encore à faire
    this.stop(); this.mode = this.audio ? 'audio' : 'horloge'; this.premier = premier; this.muet = premier ? this.sq.ev[premier].descente - .4 : -1;
    this.t0 = this.brut() - pos + .06; this.pos0 = pos; this.i = this.E.findIndex(e => e.t >= pos); if (this.i < 0) this.i = this.E.length; this.liss = null;
    if (this.mode === 'audio') { this.mus = ctx.createGain(); this.mus.gain.value = .8; this.fx = ctx.createGain(); this.mus.connect(sortie.vol); this.fx.connect(sortie.vol); this.mus.connect(sortie.rev); this.fx.connect(sortie.rev); }
    this.minuteur = setInterval(() => this.programmer(), 60); this.programmer();
  }
  programmer() {
    if (this.mode !== 'audio' || this.t0 === null) return; const la = ctx.currentTime - this.t0;
    while (this.i < this.E.length && this.E[this.i].t < la + .45) { const e = this.E[this.i++], t = Math.max(ctx.currentTime, this.t0 + e.t); if (e.t < la - .05) continue; if (e.fx && e.t < this.muet) continue;
      jouer(ctx, sons, e.mus ? this.mus : this.fx, e.nom, t, e.g, e);
      if (e.choc) { this.mus.gain.setValueAtTime(.3, t); this.mus.gain.linearRampToValueAtTime(.8, t + .24); } }
  }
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
