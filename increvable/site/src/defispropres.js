// Ce qui est gardé des défis (mois, boss, France, défis courts) est vérifié ici avant de servir. Fichier à part : memoire.js le lit avant tout le reste.
export const QUOI = ['pompes', 'squats', 'tractions', 'dips', 'planche', 'km', 'pas', 'eau', 'bouge', 'etire', 'tout'], IDS = ['planche', 'traction', 'km', 'eau', 'reveil', 'ecran', 'maison', 'cinquante', 'squats', 'ventre', 'pas8', 'dehors', 'coucher', 'soda', 'fruits'];
// un défi créé soi-même : [le moins, le plus, le pas des boutons, proposé au départ] par jour. « libre » : une phrase à soi, on coche
export const CREER = { pompes: [1, 500, 5, 20], squats: [1, 500, 5, 30], planche: [10, 600, 10, 60], tractions: [1, 100, 1, 5], dips: [1, 200, 5, 10], pas: [1000, 40000, 1000, 8000], eau: [50, 350, 25, 200], libre: [0, 0, 0, 0] }, DUREES = [7, 14, 30, 100];
export const phrase = t => String(t ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ’'-]/gu, ' ').replace(/ +/g, ' ').trim().slice(0, 32).trim();
export function mienPropre(o) { if (!o || !Object.hasOwn(CREER, o.q) || !DUREES.includes(Number(o.jours))) return null; const [a, b] = CREER[o.q], nom = phrase(o.nom); if (o.q === 'libre' && !nom) return null; return { q: o.q, n: ent(o.n, a, b), jours: Number(o.jours), nom: o.q === 'libre' ? nom : '' }; }
const dat = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) ? x : null, ent = (x, a, b) => Math.min(b, Math.max(a, Math.round(Number(x)) || 0));
export function defisPropres(o, e) {
  for (const m of Object.keys(o.mois && typeof o.mois === 'object' ? o.mois : {}).filter(k => /^\d{4}-(0[1-9]|1[0-2])$/.test(k)).sort().slice(-24)) { const x = o.mois[m]; if (x && dat(x.de) && QUOI.includes(x.q) && x.but > 0) e.mois[m] = { t: ent(x.t, 0, 2), q: x.q, but: ent(x.but, 1, 1e6), de: x.de, ok: dat(x.ok) }; }
  if (o.boss) e.boss = { v: ent(o.boss.v, 0, 999), le: dat(o.boss.le) }; if (dat(o.route?.de)) e.route = { de: o.route.de, ok: dat(o.route.ok) };
  for (const id of IDS) { const x = o.courts?.[id]; if (!dat(x?.de)) continue; const j = {}; for (const k of Object.keys(x.j || {}).filter(dat).sort().slice(-400)) j[k] = ent(x.j[k], 1, 999); e.courts[id] = { de: x.de, j, ok: dat(x.ok), ...(x.b ? { b: ent(x.b, 1, 50) } : {}) }; }
  if (dat(o.an?.de)) e.an = { de: o.an.de, ok: dat(o.an.ok) };
  for (const x of (Array.isArray(o.miens) ? o.miens : []).slice(-60)) { const m = mienPropre(x); if (!m || !dat(x.de) || !/^[a-z0-9]{4,16}$/.test(x.id) || e.miens.some(y => y.id === x.id)) continue; const j = {}; for (const k of Object.keys(x.j || {}).filter(dat).sort().slice(-400)) j[k] = 1; e.miens.push({ id: x.id, ...m, de: x.de, j, ok: dat(x.ok) }); }
}
