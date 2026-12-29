// Chronologie unique : image et son lisent tous les deux cette liste.
export const FPS = 60;
export function chronologie(c) {
  const n = c.nombre, reps = []; let t = c.premierImpact;
  const ecart = k => n < 3 ? c.ecartDebut : c.ecartDebut + (c.ecartFin - c.ecartDebut) * Math.min(1, k / (n - 2));
  for (let i = 0; i < n; i++) {
    const avant = ecart(Math.max(0, i - 1)), apres = ecart(Math.min(i, n - 2));
    reps.push({ n: i + 1, mouv: c.ordre[i % c.ordre.length], t, avant, apres,
      descente: t - .42 * avant, tenue: t + .10 * apres, haut: t + .42 * apres });
    t += apres;
  }
  const dernier = reps[n - 1].t, fin = dernier + .85;
  return { reps, fin, duree: Math.ceil(fin + 3.95), mi: Math.floor(n / 2) };
}
const lisse = x => x * x * x * (x * (x * 6 - 15) + 10);
export function posture(ch, t) {
  for (const r of ch.reps) {
    if (t < r.descente) return { d: 0, lat: 0, r: null };
    if (t <= r.haut) {
      const lat = r.mouv === 'gauche' ? -1 : r.mouv === 'droite' ? 1 : 0;
      let d;
      if (t < r.t) d = lisse((t - r.descente) / (r.t - r.descente));
      else if (t < r.tenue) d = 1;
      else { const x = (t - r.tenue) / (r.haut - r.tenue); d = 1 - lisse(Math.pow(x, .82)); }
      return { d, lat, r };
    }
  }
  return { d: 0, lat: 0, r: null };
}
