// La partition d'une séance : image, son et compteur lisent tous cette même liste.
import { NIVEAUX, CODES, MOUVEMENTS } from './niveaux.js';
export const DEPART = 5;   // secondes avant la première pompe (3, 2, 1 compris)
export function sequence(niveau, nombre, { sansClaquee = false } = {}) {
  const N = NIVEAUX[niveau - 1], ev = []; let k = 0, n = 0, prec = null;
  while (n < nombre) {
    let mouv = CODES[N.ordre[k++ % N.ordre.length]]; if (mouv === 'claquee' && sansClaquee) mouv = 'bas';
    const M = MOUVEMENTS[mouv], part = n / nombre;
    let e = N.accelere && part >= N.accelere.apres ? N.accelere.tempo : N.tempo;
    if (N.varie) e *= [1, 1, .88, 1.12][Math.floor(n / 5) % 4];
    const pre = M.sansPompe ? .35 : M.descente || Math.min(1.1, .42 * e), tenue = M.tenir ? (N.tenir || M.tenir) : Math.min(.28, .10 * e), post = M.sansPompe ? 0 : mouv === 'claquee' ? 1.0 : Math.min(.95, .34 * e);
    const t = prec ? Math.max(prec.sansPompe ? 0 : prec.t + e, prec.haut + Math.min(.3, .10 * e) + pre) : DEPART;
    if (!M.sansPompe) n++;
    prec = { mouv, n, t, descente: t - pre, tenue: mouv === 'claquee' ? t + .05 : t + tenue, maintien: M.tenir ? tenue : 0, sansPompe: !!M.sansPompe, special: !!M.special, haut: (mouv === 'claquee' ? t + .05 : t + tenue) + post, ecart: M.ecart || 1, lat: M.case };
    ev.push(prec);
  }
  return { niveau, nombre, ev, fin: prec.haut + .35, duree: prec.haut + 1.6 };
}
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lisse = x => { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const CLAC = .46;   // secondes entre le point bas et le claquement
// position du corps à l'instant t
export function posture(sq, t, debut = 0) {
  const p = { d: 0, lat: 0, ecart: 1, saut: 0, claque: 0, ev: null };
  // les mains glissent vers la bonne largeur entre deux pompes
  for (let i = debut; i < sq.ev.length; i++) {
    const r = sq.ev[i], a = i > debut ? sq.ev[i - 1].haut : r.descente - .6;
    if (t < a) break;
    if (t < r.descente) { const de = i > debut ? sq.ev[i - 1].ecart : 1; p.ecart = de + (r.ecart - de) * lisse((t - a) / Math.max(.05, r.descente - a)); break; }
    p.ecart = r.ecart;
    if (t > r.haut) continue;
    p.ev = r; p.lat = r.lat; if (r.sansPompe) break;
    if (t < r.t) p.d = lisse((t - r.descente) / (r.t - r.descente));
    else if (t < r.tenue) p.d = 1;
    else if (r.mouv === 'claquee') {
      const x = t - r.t, dec = .28, pose = .64;   // décolle, claque, retombe
      if (x < dec) p.d = 1 - lisse((x - .05) / (dec - .05) * .5) * 2; 
      else if (x < pose) { const q = (x - dec) / (pose - dec); p.saut = .85 * 4 * q * (1 - q); p.claque = lisse(1 - Math.abs(x - CLAC) / .17); }
      else { const q = (x - pose) / (r.haut - r.t - pose); p.d = .42 * Math.sin(Math.PI * Math.pow(cl(q), .7)); }
    } else p.d = 1 - lisse(Math.pow((t - r.tenue) / (r.haut - r.tenue), .82));
    break;
  }
  return p;
}
