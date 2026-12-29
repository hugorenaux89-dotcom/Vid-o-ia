// Progression gardée dans le téléphone. Rien n'est envoyé.
import { NIVEAUX } from './niveaux.js';
const CLE = 'increvable-1';
export const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const vide = () => ({ v: 1, niveau: 0, etapes: {}, gagnes: {}, total: 0, record: 0, jours: [], debut: null, fini: null, prenom: '', consigne: false, enCours: null, reglages: { son: true, volume: 80, vibration: true, sansClaquee: false } });
const ent = (x, a, b) => Math.min(b, Math.max(a, Math.round(Number(x)) || 0)), dat = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) ? s : null;
function propre(o) {   // ne garde que ce qui est valable
  const e = vide(); if (!o || typeof o !== 'object' || o.v !== 1) return null; e.niveau = ent(o.niveau, 0, 10); e.total = ent(o.total, 0, 1e7); e.record = ent(o.record, 0, 1e5); e.debut = dat(o.debut); e.fini = dat(o.fini); e.consigne = !!o.consigne;
  e.prenom = typeof o.prenom === 'string' ? o.prenom.slice(0, 24) : ''; e.jours = Array.isArray(o.jours) ? [...new Set(o.jours.filter(dat))].sort() : [];
  for (let n = 1; n <= NIVEAUX.length; n++) { const g = dat(o.gagnes?.[n]); if (g) e.gagnes[n] = g; const k = ent(o.etapes?.[n], 0, 3); if (k) e.etapes[n] = k; }
  if (o.enCours && ent(o.enCours.n, 0, 10)) e.enCours = { n: ent(o.enCours.n, 1, 10), etape: ent(o.enCours.etape, 0, 3), faites: ent(o.enCours.faites, 0, 1e4) };
  const r = o.reglages || {}; e.reglages = { son: r.son !== false, volume: r.volume === undefined ? 80 : ent(r.volume, 0, 100), vibration: r.vibration !== false, sansClaquee: !!r.sansClaquee }; return e; }
export let etat = vide(), durable = true;
try { etat = propre(JSON.parse(localStorage.getItem(CLE))) || vide(); localStorage.setItem(CLE + '-t', '1'); localStorage.removeItem(CLE + '-t'); } catch { durable = false; }
export const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { durable = false; } };
export const effacer = () => { const r = etat.reglages, c = etat.consigne; etat = vide(); etat.reglages = r; etat.consigne = c; garder(); };
export const exporter = () => JSON.stringify(etat, null, 1);
export const importer = t => { let o; try { o = propre(JSON.parse(t)); } catch { return false; } if (!o) return false; etat = o; garder(); return true; };
const ajout = (s, n) => { const [a, m, d] = s.split('-').map(Number); return jour(new Date(a, m - 1, d + n)); };
export function serie(auj = jour()) { const J = new Set(etat.jours); let d = J.has(auj) ? auj : ajout(auj, -1), n = 0; while (J.has(d)) { n++; d = ajout(d, -1); } return n; }
export const joursEntre = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5) + 1;
// Enregistre une séance. Renvoie ce qui a changé.
export function valider(n, etape, faites, prevues, auj = jour()) {
  const ok = faites >= prevues, R = { ok, faites, prevues, n, etape, record: faites > etat.record, gagne: false, fin: false, dejaGagne: !!etat.gagnes[n] };
  etat.enCours = null; etat.total += faites; etat.record = Math.max(etat.record, faites); if (faites > 0) { if (!etat.jours.includes(auj)) { etat.jours.push(auj); etat.jours.sort(); } etat.debut ??= auj; }
  if (ok && etape < 3) etat.etapes[n] = Math.max(etat.etapes[n] || 0, etape + 1);
  if (ok && etape === 3 && !etat.gagnes[n]) { etat.gagnes[n] = auj; R.gagne = true; if (n === etat.niveau && n < 10) etat.niveau = n + 1; if (n === 10 && !etat.fini) { etat.fini = auj; R.fin = true; } }
  garder(); return R;
}
export const etapeDe = n => etat.gagnes[n] ? 4 : n < etat.niveau ? 3 : etat.etapes[n] || 0;   // 0-2 entraînement à faire, 3 épreuve, 4 gagné
