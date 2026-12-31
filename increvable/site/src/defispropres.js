// Ce qui est gardé des défis (mois, boss, France, défis courts) est vérifié ici avant de servir. Fichier à part : memoire.js le lit avant tout le reste.
export const QUOI = ['pompes', 'squats', 'tractions', 'dips', 'planche', 'km', 'pas', 'eau', 'bouge', 'etire', 'tout'], IDS = ['planche', 'traction', 'km', 'eau', 'reveil', 'ecran', 'maison'];
const dat = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) ? x : null, ent = (x, a, b) => Math.min(b, Math.max(a, Math.round(Number(x)) || 0));
export function defisPropres(o, e) {
  for (const m of Object.keys(o.mois && typeof o.mois === 'object' ? o.mois : {}).filter(k => /^\d{4}-(0[1-9]|1[0-2])$/.test(k)).sort().slice(-24)) { const x = o.mois[m]; if (x && dat(x.de) && QUOI.includes(x.q) && x.but > 0) e.mois[m] = { t: ent(x.t, 0, 2), q: x.q, but: ent(x.but, 1, 1e6), de: x.de, ok: dat(x.ok) }; }
  if (o.boss) e.boss = { v: ent(o.boss.v, 0, 999), le: dat(o.boss.le) }; if (dat(o.route?.de)) e.route = { de: o.route.de, ok: dat(o.route.ok) };
  for (const id of IDS) { const x = o.courts?.[id]; if (!dat(x?.de)) continue; const j = {}; for (const k of Object.keys(x.j || {}).filter(dat).sort().slice(-400)) j[k] = ent(x.j[k], 1, 999); e.courts[id] = { de: x.de, j, ok: dat(x.ok) }; }
}
