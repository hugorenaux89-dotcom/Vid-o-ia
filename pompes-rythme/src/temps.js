// Chronologie unique : image et son lisent tous les deux cette liste.
export const FPS = 60, CLAC = .46;   // CLAC : secondes entre le point bas et le claquement
// temps = durée en battements (4 = une pompe normale) ; avant = battements ajoutés pour descendre ; ecart = écartement des mains
export const MOUV = {
  bas: { col: 0 }, gauche: { col: -1, lat: -1 }, droite: { col: 1, lat: 1 },
  large: { col: 0, ecart: 1.22 }, serree: { col: 0, ecart: .56 },
  claquee: { col: 0, temps: 6 }, tenir: { col: 0, temps: 8 }, lente: { col: 0, avant: 4 } };
export function chronologie(c) {
  const n = c.nombre, reps = []; let t = c.premierImpact, av = c.ecartDebut;
  const ecart = k => n < 3 ? c.ecartDebut : c.ecartDebut + (c.ecartFin - c.ecartDebut) * Math.min(1, k / (n - 2)), suite = [], repos = {};
  // « haut » (tenir bras tendus) n'est pas une pompe : c'est une pause ajoutée après la pompe d'avant
  for (let k = 0; suite.length < n; k++) { const m = c.ordre[k % c.ordre.length]; if (m === 'haut') repos[suite.length - 1] = true; else suite.push(m); }
  const quoi = i => suite[i];
  for (let i = 0; i < n; i++) {
    const mouv = quoi(i), M = MOUV[mouv], e = ecart(Math.min(i, n - 2)), beats = (mouv === 'claquee' && e * (6 / 4 - .42) < 1.1 ? 8 : M.temps || 4) + (i < n - 1 && MOUV[quoi(i + 1)].avant || 0) + (repos[i] ? 4 : 0), apres = e * beats / 4;
    const maintien = mouv === 'tenir' ? e : 0, tenue = mouv === 'claquee' ? t + .05 : t + .10 * e + maintien;
    reps.push({ n: i + 1, mouv, t, avant: av, apres, e, beats, maintien, lat: M.lat || 0, col: M.col, ecart: M.ecart || 1, special: !!(M.temps || M.avant || M.ecart),
      descente: t - .42 * (i ? ecart(Math.max(0, i - 1)) : c.ecartDebut) - (M.avant ? .75 * ecart(Math.max(0, i - 1)) : 0), tenue, haut: mouv === 'claquee' ? t + 1.05 : tenue + .32 * e });
    if (repos[i]) reps[i].gele = { t: Math.max(reps[i].haut + .1, t + .85 * e), fin: t + 1.55 * e };
    t += apres; av = apres;
  }
  const d = reps[n - 1], fin = Math.max(d.t + .85, d.haut + .25);
  return { reps, fin, duree: Math.ceil(fin + 3.95), mi: Math.floor(n / 2) };
}
const cl = x => Math.min(1, Math.max(0, x)), lisse = x => { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export function posture(ch, t) {
  const p = { d: 0, lat: 0, ecart: 1, saut: 0, claque: 0, r: null };
  for (let i = 0; i <= ch.reps.length; i++) {
    const r = ch.reps[i], q = ch.reps[i - 1], a = q ? q.haut : r.descente - .5;
    if (t < a) break;
    if (!r) { p.ecart = q.ecart + (1 - q.ecart) * lisse((t - a) / .4); break; }
    if (t < r.descente) { const de = q ? q.ecart : 1; p.ecart = de + (r.ecart - de) * lisse((t - a) / Math.max(.05, r.descente - a)); break; }
    if (t > r.haut) continue;
    p.r = r; p.lat = r.lat; p.ecart = r.ecart;
    if (t < r.t) p.d = lisse((t - r.descente) / (r.t - r.descente));
    else if (t < r.tenue) p.d = 1;
    else if (r.mouv === 'claquee') {
      const x = t - r.t, dec = .28, pose = .64;   // décolle, claque, retombe
      if (x < dec) p.d = 1 - lisse((x - .05) / (dec - .05) * .5) * 2;
      else if (x < pose) { const k = (x - dec) / (pose - dec); p.saut = .85 * 4 * k * (1 - k); p.claque = lisse(1 - Math.abs(x - CLAC) / .17); }
      else p.d = .42 * Math.sin(Math.PI * Math.pow(cl((x - pose) / (r.haut - r.t - pose)), .7));
    } else p.d = 1 - lisse(Math.pow((t - r.tenue) / (r.haut - r.tenue), .82));
    break;
  }
  return p;
}
