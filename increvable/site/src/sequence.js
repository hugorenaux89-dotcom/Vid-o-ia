// La partition d'une séance : image, son, voix et compteur lisent tous cette même liste.
import { DOUX } from './mouvements.js';
import { DISCIPLINES, ECHAUFFER, ECHAUFFEMENTS, prevuDe, lentDe, nouveauxDe } from './niveaux.js';
export const DEPART = 5, CHANGER = 5, CLAC = .46;   // secondes avant le premier mouvement ; pour changer de place ; entre le point bas et le claquement
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lisse = x => { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); };
// blocs : [{ d, suite | temps, tempo, tempoFin, tenir, lent, vite, max }] ; plusieurs blocs = séance mélangée
export function assembler(blocs, { sansSaut = false, niveau = 1, chaise = false } = {}) {
  const ev = []; let prec = null, n = 0, k0 = 0;
  for (const B of blocs) {
    const D = DISCIPLINES[B.d], base = k0; k0 = n;
    if (prec) { const t = prec.haut + .3; prec = { place: 1, d: B.d, M: { nom: D.nom, f: {} }, c: '>', n, t, descente: t, tenue: t + CHANGER - .6, maintien: CHANGER - .6, haut: t + CHANGER - .6, libre: 1, lat: 0 }; ev.push(prec); }
    if (B.temps) {
      B.temps.forEach(([c, s], i) => { const M = (D?.mouvements || ECHAUFFER)[c], avant = i ? B.temps[i - 1][0] : null, tourne = avant && D && !!M.dos !== !!D.mouvements[avant].dos ? 2 : 0;
        const t = prec ? prec.haut + tourne + (prec.place ? .6 : 0) : DEPART; n += s; prec = { d: M.d || B.d, M, c, n, t, descente: t, tenue: t + s, maintien: s, haut: t + s, temps: s, special: M.special, lat: 0, cycle: (M.cycle || 0) * (B.vite || 1) * (B.lent || 1) }; ev.push(prec); });
      continue;
    }
    const codes = [...B.suite], total = codes.filter(c => !D.mouvements[c].libre).length; let i = 0;
    codes.forEach((c0, j) => {
      let c = c0, M = D.mouvements[c]; if (sansSaut && M.facile) { c = M.facile; M = D.mouvements[c]; }
      const lent = B.lent || 1, T = B.d === 'tractions', e = Math.max(M.mini || 0, M.fixe || (B.tempo + (B.tempoFin - B.tempo) * Math.min(1, i / Math.max(1, total - 1))) * lent);
      let pre = M.genre === 'negative' ? 3.3 : M.libre && !M.cible ? .35 : M.pre || (T ? Math.min(1.7, .38 * e) : M.genre === 'fente' ? .85 : M.genre === 'genoux' ? .65 : Math.min(1.1, .42 * e)); if (M.genre === 'genoux') pre = .65; if (M.genre === 'sol') pre = .5;
      const tenir = M.tenir ? (M.genre === 'sol' ? 6 : M.genre === 'suspendu' ? B.suspendu || M.tenir : B.tenir || M.tenir) : 0, tenue = M.tenir ? tenir : M.genre === 'demi' ? 1.0 : Math.min(.28, .10 * e);
      let post = M.libre && !M.cible && M.genre !== 'genoux' ? 0 : M.genre === 'claque' ? 1 : M.genre === 'saut' ? .95 : M.genre === 'negative' ? 4 : M.genre === 'fente' ? .8 : M.genre === 'genoux' ? .75 : M.post || (T ? Math.min(1.8, .42 * e) : Math.min(.95, .34 * e));
      const t = prec ? Math.max(prec.libre && !prec.cible ? 0 : prec.t + e, prec.haut + Math.min(.3, .10 * e) + pre + (prec.place ? .4 : 0)) : DEPART + (pre > 2 ? pre - 1.1 : 0);
      if (!M.libre) { i++; n++; } const sec = M.genre === 'claque' ? .05 : tenue;
      if (B.unite === 's') n += tenir;
      prec = { d: B.d, M, c, n, t, descente: t - pre, tenue: t + sec, maintien: tenir, haut: t + sec + post, libre: M.libre && B.unite !== 's' ? 1 : 0, cible: M.cible, temps: B.unite === 's' ? tenir : 0, special: M.special, lat: M.lat || 0 }; ev.push(prec);
    });
  }
  const multi = new Set(blocs.map(b => b.d)).size > 1;
  return { niveau, ev, blocs, multi, chaise, nombre: n, fin: prec.haut + .35, duree: prec.haut + 1.6, effort: prec.haut - ev[0].descente };
}
// coupe la suite d'une épreuve pour un entraînement, sans perdre les mouvements nouveaux
function couper(d, n, nb) {
  const D = DISCIPLINES[d], N = D.niveaux[n - 1]; let s;
  if (N.ordre) { s = ''; for (let k = 0, i = 0; i < nb; k++) { const c = N.ordre[k % N.ordre.length]; s += c; if (!D.mouvements[c].libre) i++; } return s; }
  if (nb >= N.but) return N.suite; let i = 0, j = 0; s = ''; while (i < nb) { const c = N.suite[j++]; s += c; if (!D.mouvements[c].libre) i++; }
  const reste = N.suite.slice(j), fin = [...reste].filter(c => D.mouvements[c].libre && c !== '_'); if (fin.length) { s += fin.slice(0, Math.ceil(fin.length / 2)).join(''); }
  for (const c of nouveauxDe(d, n)) if (!s.includes(c)) { const L = D.mouvements[c].libre; s = L ? s + c : s.slice(0, -1) + c; }
  return s;
}
export function sequence(d, n, etape = 3, o = {}) {
  const D = DISCIPLINES[d], N = D.niveaux[n - 1], lent = lentDe(d, etape), chaise = d === 'dips' && n <= D.chaise && !!o.chaise; let B;
  if (etape > 3) { const E = D.eclairs[etape - 4]; B = Array.isArray(E) ? { d, temps: E, vite: .85 } : { d, suite: E, tempo: N.tempo, tempoFin: N.tempoFin, tenir: N.tenir }; }
  else if (N.temps) { const p = prevuDe(d, n, etape); let r = p; B = { d, vite: N.vite, lent, temps: N.temps.map(([c, s], i) => { const x = i === N.temps.length - 1 ? r : Math.min(r, Math.max(3, Math.round(s * p / N.but))); r -= x; return [c, x]; }).filter(x => x[1] > 0) }; }
  else if (N.unite === 's') B = { d, suite: 'S', unite: 's', tempo: 1, tempoFin: 1, suspendu: prevuDe(d, n, etape) };
  else B = { d, suite: couper(d, n, prevuDe(d, n, etape)), tempo: N.tempo, tempoFin: N.tempoFin, tenir: N.tenir, lent };
  return Object.assign(assembler([B], { ...o, niveau: n, chaise }), { disc: d, etape });
}
export const echauffement = d => Object.assign(assembler([{ d: 'chaud', temps: ECHAUFFEMENTS[d] }], { niveau: 2 }), { disc: d, chaud: true });

// Séance du programme : [{ c, s (secondes), r (repos avant), partie }]
export function enchainer(L, { niveau = 2 } = {}) {
  const ev = []; let n = 0, prec = null; for (const { c, s, r = 0, partie = 1, lent = 1 } of L) { const M = DOUX[c];
    if (prec && r) { const t = prec.haut + .2; prec = { place: 1, repos: r, d: M.d, M: { nom: 'Repos', f: {}, genre: 'repos' }, c: '>', n, t, descente: t, tenue: t + r, maintien: r, haut: t + r, libre: 1, lat: 0, partie }; ev.push(prec); }
    const t = prec ? prec.haut + (prec.place ? .2 : .7) : DEPART; n += s; prec = { d: M.d, M, c, n, t, descente: t, tenue: t + s, maintien: s, haut: t + s, temps: s, lat: 0, partie, cycle: (M.cycle || 0) * lent }; ev.push(prec); }
  return { niveau, ev, multi: true, prog: true, nombre: n, fin: prec.haut + .35, duree: prec.haut + 1.6, effort: prec.haut - ev[0].t };
}
// change un exercice pendant la séance : même durée, rien n'est perdu
export function adoucir(e, c, suivants = []) { const M = DOUX[c]; for (const x of [e, ...suivants]) { Object.assign(x, { M, c, d: M.d, cycle: M.cycle || 0 }); } }
// les bruits d'arrivée : « hop » quand le corps arrive au bon endroit, « tic » quand la répétition est finie. Le son, la vibration et les essais lisent cette liste.
const SOMMET = M => M.neg ? (M.d === 'tractions' ? .2 : .62) : .5;
export function arrivees(sq) {
  const A = []; let der = null; for (const r of sq.ev) { const M = r.M, G = M.genre; if (r.place || r.repos || G === 'sol') continue;
    if (r.temps) { const c = r.cycle; if (!c) { A.push({ t: r.t, nom: 'hop', ev: r, tient: 1 }); continue; }
      const L = [], g = c < 1.2 ? .6 : M.leger ? .7 : 1; for (let i = 0; ; i++) { const a = r.t + i * c, t = M.tient ? a + 1.1 : a + c * SOMMET(M); if (t > r.haut - .08) break; const h = { t, nom: 'hop', ev: r, cycle: 1, g }; L.push(h); A.push(h); if (c >= 1.8 && a + c < r.haut - .08) A.push({ t: a + c, nom: 'tic', ev: r, g }); }
      if (L.length > 2) L.at(-1).nom = 'hopfin'; continue; }
    const h = { t: r.t, nom: 'hop', ev: r, ...(r.libre ? { tient: 1 } : { rep: 1 }) }; A.push(h); if (!r.libre) der = h;
    if (!r.maintien && G !== 'saut' && G !== 'claque') A.push({ t: r.haut, nom: 'tic', ev: r, g: 1 }); }
  if (der) der.nom = 'hopfin'; return A; }
export const mouvementsFaits = L => L.reduce((n, { c, s }) => n + (DOUX[c].cycle && !DOUX[c].tient ? Math.floor(s / DOUX[c].cycle) : 0), 0);
export function demoDouce(c) { const M = DOUX[c], sq = enchainer([{ c, s: Math.max(6, (M.cycle || 0) * 4) }]), e = sq.ev[0]; return Object.assign(sq, { de: e.t - .6, a: e.haut + .4 }); }

// ---------- position du corps à l'instant t ----------
const ampDe = (M, d) => M.amp ?? (d === 'pompes' || d === 'squats' ? .95 : 0);
const REPOS = { ecart: 1, paumes: 0, pench: 0 };
const cycle = (r, t) => { const x = Math.max(0, t - r.t), c = r.cycle; if (!c) return { k: 0, phase: r.M.cote || 0 }; const i = Math.floor(x / c), f = x / c - i, M = r.M;
  if (M.neg) return M.d === 'tractions' ? { k: f < .2 ? lisse(f / .2) : 1 - cl((f - .22) / .78), phase: 0, caisse: Math.max(1 - cl((f - .2) / .1), cl((f - .94) / .06)) } : { k: f < .62 ? lisse(f / .62) : 1 - lisse((f - .62) / .3), phase: 0 };
  if (M.tient) return { k: cl(Math.min(f, 1 - f) * c / 1.1), phase: M.seul ? 0 : i % 2 }; if (M.alt) return { k: f, phase: i % 2 };
  if (M.pose === 'cercles' || M.pose === 'poignets' || M.pose === 'hanches') return { k: f, phase: 0 }; if (M.pose === 'epaules' || M.pose === 'genou' || M.pose === 'chevilles') return { k: f, phase: i % 2 };
  return { k: .5 - .5 * Math.cos(f * Math.PI * 2), phase: i % 2 }; };
export function posture(sq, t, debut = 0) {
  const E = sq.ev, premier = E[debut]; let i = debut; while (i < E.length - 1 && t >= E[i].haut) i++;   // l'évènement en cours ou à venir
  let r = E[i]; const avant = i > debut ? E[i - 1] : null, dans = t >= r.descente && t <= r.haut;
  const o = { disc: r.d, ev: dans ? r : null, d: 0, lat: 0, force: r.M.f, eff: 0, fondu: 1, special: r.special }, p = {};
  if (r.repos) { const s = E[i + 1], x = t - r.t; Object.assign(p, s.M.p || {}, s.M.pose ? { pose: s.M.pose } : {}, x > .5 ? cycle({ ...s, t: r.t + .5 }, t) : { k: 0, phase: s.M.cote || 0 }); if (s.M.fente) p.fente = p.phase ? -1 : 1; o.disc = s.d; o.force = s.M.f; o.eff = .12; o.d = (p.k || 0) * ampDe(s.M, s.d); o.fondu = Math.min(cl(x / .4), cl((r.haut - t) / .2)) * .8; o.repos = 1; return Object.assign(o, { p: { ...p, d: o.d } }); }
  if (r.place) { o.disc = t < r.t + r.maintien * .5 && avant ? avant.d : r.d; o.force = {}; const x = (t - r.t) / r.maintien; o.fondu = Math.min(1, Math.abs(x - .5) * 6); if (avant) o.disc === avant.d && avant.temps && avant.M.pose && (p.pose = avant.M.pose); else o.disc = r.d; }
  if (r.temps && r.M.genre === 'temps') { const c = t < r.t ? { k: 0, phase: r.M.cote || 0 } : cycle(r, t); if (r.M.pose) p.pose = r.M.pose; if (r.M.cote !== undefined) c.phase = r.M.cote; Object.assign(p, r.M.p || {}, c); o.d = c.k * ampDe(r.M, r.d); if (r.M.fente) p.fente = c.phase ? -1 : 1;
    o.eff = dans ? 1 : .3; const deb = avant && avant.temps && !avant.place ? cl((t - (r.t - (r.t - avant.haut) * .5)) / .3) : 1, fin = E[i + 1]?.temps && !E[i + 1].place ? cl((r.haut - t) / .22) : 1; o.fondu = Math.min(o.fondu, deb, fin); if (avant && avant.temps && !avant.place && t < r.t - (r.t - avant.haut) * .5) { for (const x in p) delete p[x]; Object.assign(p, avant.M.p || {}, { pose: avant.M.pose, phase: avant.M.cote || 0, k: 0 }); o.d = 0; o.disc = avant.d; o.fondu = cl((r.t - (r.t - avant.haut) * .5 - t) / .3); } o.d ||= 0; return Object.assign(o, { p: { ...p, d: o.d } }); }
  // réglages de prise : ils glissent entre deux mouvements
  const reg = e => ({ ...REPOS, ...(e?.M.p || {}) }), a = r.c === '_' && avant ? reg(t < r.t + r.maintien * .5 ? avant : E[i + 1] || avant) : reg(r), b0 = avant && !avant.place && avant.d === r.d ? (avant.c === '_' || r.c === '_' ? a : reg(avant)) : r.d === 'pompes' ? REPOS : { ...a, pench: 0, ...(r.d === 'squats' ? { ecart: 1 } : {}) }, deb = avant ? avant.haut : r.descente - .6, kp = lisse((t - deb) / Math.max(.05, r.descente - deb));
  for (const k of ['ecart', 'paumes', 'pench']) p[k] = b0[k] + (a[k] - b0[k]) * kp; if (a.fente && dans) p.fente = a.fente;
  if (sq.chaise && r.d === 'dips') p.chaise = 1; const N = r.M.genre === 'negative';
  if (N) p.caisse = t < r.t ? 1 : 0; if (r.c === '_') { const x = t - r.t, F = r.maintien; p.sol = Math.min(lisse((x + .3) / .7), lisse((F + .1 - x) / .7)); }
  o.p = p; if (!dans) { o.eff = 0; p.d = 0; if (N && avant) p.caisse = 1; return o; }
  o.lat = r.d === 'pompes' ? r.lat : 0; p.lat = o.lat; const post = r.haut - r.tenue, G = r.M.genre, X = r.cible || 1; let d = 0;
  if (r.libre && !r.cible && G !== 'genoux' || G === 'suspendu') { o.eff = G === 'sol' ? 0 : 1; p.d = 0; return o; }
  if (t < r.t) d = X * lisse((t - r.descente) / (r.t - r.descente) * (G === 'explosif' && r.d === 'tractions' ? 1 : 1));
  else if (t < r.tenue) d = G === 'demi' ? 1 - .5 * lisse(1 - Math.abs((t - r.t) / (r.tenue - r.t) * 2 - 1)) : X;
  else if (G === 'claque') { const x = t - r.t, dec = .28, pose = .64; if (x < dec) d = 1 - lisse((x - .05) / (dec - .05) * .5) * 2; else if (x < pose) { const q = (x - dec) / (pose - dec); p.saut = .85 * 4 * q * (1 - q); p.claque = lisse(1 - Math.abs(x - CLAC) / .17); } else d = .42 * Math.sin(Math.PI * Math.pow(cl((x - pose) / (r.haut - r.t - pose)), .7)); }
  else if (G === 'saut') { const x = t - r.tenue, dec = .26, air = .40; if (x < dec) d = 1 - lisse(x / dec * .5) * 2; else if (x < dec + air) { const q = (x - dec) / air; p.saut = 1.9 * 4 * q * (1 - q); } else d = .45 * Math.sin(Math.PI * Math.pow(cl((x - dec - air) / (post - dec - air)), .7)); p.pointe = x < dec ? lisse(x / dec) : x < dec + air ? 1 : 1 - lisse((x - dec - air) / .12); }
  else { const q = (t - r.tenue) / post; d = X * (1 - (G === 'negative' ? cl(q) * .55 + .45 * lisse(q) : lisse(Math.pow(q, r.d === 'tractions' ? 1 : .82)))); if (G === 'pointe') p.pointe = Math.sin(Math.PI * cl(q)); }
  if (G === 'genoux') { p.genoux = d; d = 0; o.eff = p.genoux; } else o.eff = Math.max(d / X, p.saut ? 1 : 0); if (G === 'explosif' && r.d === 'tractions') d *= 1.12;
  o.d = p.d = d; if (p.claque) o.claque = p.claque; return o;
}
// démonstration d'un seul mouvement, en boucle
export function demo(d, c, chaise = false) { const M = DISCIPLINES[d].mouvements[c], sq = M.genre === 'temps' ? assembler([{ d, temps: [[c, Math.max(4, (M.cycle || 0) * 4)]] }], { niveau: 2 }) : assembler([{ d, suite: c, tempo: d === 'tractions' ? 4.4 : 2.7, tempoFin: 3, tenir: 2, suspendu: 4 }], { chaise }); const e = sq.ev[0]; return Object.assign(sq, { de: Math.min(e.descente, e.t) - .7, a: e.haut + .5 }); }
