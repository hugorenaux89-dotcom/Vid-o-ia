// Progression gardée dans le téléphone. Rien n'est envoyé.
import { NIVEAUX, CLES, DISCIPLINES } from './niveaux.js';
import { grandPropre, cartesPropre } from './donnees90.js';
import { progPropre } from './plan.js';
const CLE = 'increvable-1', NB = NIVEAUX.length;
export const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const ajout = (s, n) => { const [a, m, d] = s.split('-').map(Number); return jour(new Date(a, m - 1, d + n)); }, semaine = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d).getDay(); };
const discVide = () => ({ niveau: 0, etapes: {}, gagnes: {}, avec: {}, total: 0, record: 0, recordLe: null, fini: null });
const REG = { son: true, arrivee: true, volume: 80, voix: true, musique: 0, vibration: true, effets: true, sansSaut: false, chaise: false, calories: false, eauBut: 200, calBut: null, pasBut: null, carte: true, profilVu: false, introVu: false };
const vide = () => ({ v: 2, disc: Object.fromEntries(CLES.map(d => [d, discVide()])), courante: 'pompes', jours: [], parJour: {}, debut: null, fini: null, prenom: '', consignes: {}, vus: {}, materiel: { barre: null, dips: null }, repos: [3, 0], badges: {}, defis: [], rate: {}, enCours: null, plans: [], grands: [], actif: '', cartes: cartesPropre(), repas: {}, boire: {}, filtres: [], courses: {}, achetes: [], profil: null, poids: {}, pas: {}, nuits: {}, sorties: [], cycle: null, essai: null, prog: null, progs: [], reglages: { ...REG } });
const ent = (x, a, b) => Math.min(b, Math.max(a, Math.round(Number(x)) || 0)), dat = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) ? s : null;
function discPropre(o = {}) { const e = discVide(); e.niveau = ent(o.niveau, 0, NB); e.total = ent(o.total, 0, 1e7); e.record = ent(o.record, 0, 1e5); e.recordLe = dat(o.recordLe); e.fini = dat(o.fini); for (let n = 1; n <= NB; n++) { const g = dat(o.gagnes?.[n]); if (g) e.gagnes[n] = g; if (g && o.avec?.[n]) e.avec[n] = 1; const k = ent(o.etapes?.[n], 0, 3); if (k) e.etapes[n] = k; } return e; }
const hm = s => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s) ? s : null;
export function sortiePropre(s) {   // une course, une marche ou un tour à vélo. `t` : la forme ; `g` : le trajet exact pour la carte, seulement dans ce téléphone
  if (!s || !dat(s.j)) return null; const m = ent(s.m, 0, 4e5), d = ent(s.s, 0, 2e5); if (m < 50 || d < 20 || m / d > 30) return null; const fc = ent(s.fc, 0, 240);
  return { j: s.j, h: hm(s.h) || '12:00', sp: ['course', 'marche', 'velo'].includes(s.sp) ? s.sp : 'course', m, s: d, k: (Array.isArray(s.k) ? s.k : []).slice(0, 400).map(v => ent(v, 1, 9999)), t: (Array.isArray(s.t) ? s.t : []).filter(p => Array.isArray(p) && p.length === 2).slice(0, 200).map(p => [ent(p[0], 0, 1000), ent(p[1], 0, 1000)]), ...(fc >= 30 ? { fc } : {}), ...(typeof s.g === 'string' && s.g && /^[ ?-~]{4,9000}$/.test(s.g) ? { g: s.g } : {}), src: ['gps', 'fichier', 'main'].includes(s.src) ? s.src : 'main' };
}
function propre(o) {   // ne garde que ce qui est valable ; reprend aussi l'ancienne version (pompes seulement)
  if (!o || typeof o !== 'object' || ![1, 2].includes(o.v)) return null; const e = vide(), L = Array.isArray(o.jours) ? [...new Set(o.jours.filter(dat))].sort() : [];
  if (o.v === 1) { e.disc.pompes = discPropre(o); if (o.consigne) e.consignes.pompes = 1; e.ancien = 1; } else for (const d of CLES) e.disc[d] = discPropre(o.disc?.[d]);
  e.jours = L; e.debut = dat(o.debut); e.prenom = typeof o.prenom === 'string' ? o.prenom.slice(0, 24) : ''; if (o.v === 2) e.fini = dat(o.fini); if (CLES.includes(o.courante)) e.courante = o.courante;
  if (o.v === 2) { for (const k of Object.keys(o.parJour || {}).filter(dat)) { const q = {}; for (const d of CLES) { const n = ent(o.parJour[k]?.[d], 0, 1e5); if (n) q[d] = n; } e.parJour[k] = q; } for (const d of CLES) { if (o.consignes?.[d]) e.consignes[d] = 1; if (dat(o.rate?.[d])) e.rate[d] = o.rate[d]; } for (const k of ['barre', 'dips']) e.materiel[k] = [true, false].includes(o.materiel?.[k]) ? o.materiel[k] : null; if (Array.isArray(o.repos)) e.repos = o.repos.filter(x => Number.isInteger(x) && x >= 0 && x < 7).slice(0, 5); for (const k in o.vus || {}) if (/^[a-z]{4,9}-[A-Za-z]$/.test(k)) e.vus[k] = 1; for (const k in o.badges || {}) if (/^[a-z0-9]{1,16}$/.test(k) && dat(o.badges[k])) e.badges[k] = o.badges[k]; if (Array.isArray(o.defis)) e.defis = o.defis.filter(dat).slice(-400); }
  if (Array.isArray(o.plans)) e.plans = o.plans.filter(p => Array.isArray(p) && dat(p[0]) && Array.isArray(p[1])).map(p => [p[0], p[1].filter(x => Number.isInteger(x) && x >= 0 && x < 7).slice(0, 5)]).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-400);
  if (Array.isArray(o.grands)) e.grands = o.grands.map(grandPropre).filter(Boolean).slice(-40); e.actif = typeof o.actif === 'string' ? o.actif.slice(0, 20) : ''; e.cartes = cartesPropre(o.cartes);
  for (const k of Object.keys(o.repas || {}).filter(dat).sort().slice(-400)) { const L = (Array.isArray(o.repas[k]) ? o.repas[k] : []).filter(m => m && typeof m.n === 'string' && m.n.trim()).slice(0, 40).map(m => { const libre = m.k === null || m.k === undefined; return { n: m.n.trim().slice(0, 60), k: libre ? null : ent(m.k, 0, 5000), ...(libre ? {} : { p: ent(m.p, 0, 900), c: ent(m.c, 0, 900), l: ent(m.l, 0, 900), fi: ent(m.fi, 0, 300), su: ent(m.su, 0, 900) }), s: ent(m.s, 0, 3) }; }); if (L.length) e.repas[k] = L; } for (const [src, f, max] of [[o.eau, 25, 8], [o.boire, 1, 500]]) for (const k of Object.keys(src || {}).filter(dat).sort().slice(-400)) { const n = ent(src[k], 0, max) * f; if (n) e.boire[k] = n; }   // eau : avant, on comptait des verres de 25 cl
  for (const k of Object.keys(o.pas || {}).filter(dat).sort().slice(-400)) { const n = ent(o.pas[k], 0, 1e5); if (n) e.pas[k] = n; }
  for (const k of Object.keys(o.nuits || {}).filter(dat).sort().slice(-400)) { const n = o.nuits[k]; if (hm(n?.d) && hm(n?.f) && n.d !== n.f) e.nuits[k] = { d: n.d, f: n.f, q: ent(n.q, 0, 2), e: ent(n.e, 0, 2) }; }
  if (Array.isArray(o.sorties)) e.sorties = o.sorties.map(sortiePropre).filter(Boolean).slice(-600);
  if (o.cycle && typeof o.cycle === 'object') { const N = {}; for (const k of Object.keys(o.cycle.n || {}).filter(dat).sort().slice(-400)) { const x = o.cycle.n[k], f = ent(x?.f, 0, 3), s = (Array.isArray(x?.s) ? x.s : []).filter(i => Number.isInteger(i) && i >= 0 && i < 6); if (f || s.length) N[k] = { f, s: [...new Set(s)] }; } e.cycle = { d: [...new Set((Array.isArray(o.cycle.d) ? o.cycle.d : []).filter(dat))].sort().slice(-60), l: ent(o.cycle.l || 5, 1, 10), n: N }; }
  e.essai = dat(o.essai); e.prog = progPropre(o.prog); if (Array.isArray(o.progs)) e.progs = o.progs.map(progPropre).filter(Boolean).slice(-12);
  const c = o.enCours; if (c && typeof c === 'object' && (c.d === undefined || CLES.includes(c.d))) e.enCours = { d: c.d || 'pompes', n: ent(c.n, 1, NB), etape: ent(c.etape, 0, 5), faites: ent(c.faites, 0, 1e4) };
  const r = o.reglages || {}; for (const k of ['son', 'voix', 'arrivee', 'vibration', 'effets', 'carte']) e.reglages[k] = r[k] !== false; e.reglages.volume = r.volume === undefined ? 80 : ent(r.volume, 0, 100); e.reglages.musique = ent(r.musique, 0, 5); e.reglages.sansSaut = !!(r.sansSaut || r.sansClaquee); e.reglages.chaise = !!r.chaise; e.reglages.calories = r.calories === true; e.reglages.eauBut = ent(r.eauBut || 200, 100, 350); if (r.calBut?.k) e.reglages.calBut = { k: ent(r.calBut.k, 1200, 5000), p: ent(r.calBut.p, 1, 400), c: ent(r.calBut.c, 1, 900), l: ent(r.calBut.l, 1, 400) }; e.reglages.profilVu = r.profilVu === true; e.reglages.introVu = r.introVu === true; e.reglages.aides = Object.fromEntries(Object.keys(r.aides && typeof r.aides === 'object' ? r.aides : {}).filter(k => /^[a-z0-9]{2,12}$/.test(k)).slice(0, 60).map(k => [k, 1])); e.reglages.pasBut = r.pasBut === undefined || r.pasBut === null ? null : r.pasBut ? ent(r.pasBut, 500, 50000) : 0;
  const f = o.profil; if (f && [0, 1].includes(f.h) && Number.isInteger(f.age) && f.age >= 10 && f.age < 18 && [-1, 0, 1, 2, 3].includes(f.act)) { e.profil = { h: f.h, age: f.age, act: f.act }; if (f.tai >= 120 && f.tai <= 230 && f.poi >= 25 && f.poi <= 300) Object.assign(e.profil, { tai: +f.tai, poi: +f.poi }); e.reglages.calories = false; e.reglages.calBut = null; } else if (f && [0, 1].includes(f.h) && f.age >= 18 && f.age <= 100 && f.tai >= 120 && f.tai <= 230 && f.poi >= 25 && f.poi <= 300 && [-1, 0, 1, 2, 3].includes(f.act) && ['garder', 'muscle', 'moins'].includes(f.but)) e.profil = { h: f.h, age: +f.age, tai: +f.tai, poi: +f.poi, act: f.act, but: f.but };
  const jo = /^\d{4}-\d\d-\d\d$/, po = x => typeof x === 'number' && x >= 25 && x <= 300; if (e.profil?.but === 'moins' && po(f.cib) && f.cib >= Math.ceil(18.5 * (f.tai / 100) ** 2) && jo.test(f.deb?.j) && po(f.deb.p) && f.deb.p > f.cib) { Object.assign(e.profil, { cib: f.cib, ry: f.ry === 0 ? 0 : 1, deb: { j: f.deb.j, p: f.deb.p } }); for (const [j, p] of Object.entries(o.poids || {}).filter(([j, p]) => jo.test(j) && po(p)).sort().slice(-400)) e.poids[j] = p; }
  if (Array.isArray(o.filtres)) e.filtres = [...new Set(o.filtres.filter(x => ['v', 'p', 'l', 'g', 'b', 'r'].includes(x)))]; for (let i = 0; i < 14; i++) { const n = ent(o.courses?.[i], 0, 20); if (n) e.courses[i] = n; } if (Array.isArray(o.achetes)) e.achetes = o.achetes.filter(x => Number.isInteger(x) && x >= 0 && x < 34); return e;
}
export let etat = vide(), durable = true;
try { etat = propre(JSON.parse(localStorage.getItem(CLE))) || vide(); localStorage.setItem(CLE + '-t', '1'); localStorage.removeItem(CLE + '-t'); } catch { durable = false; }
export const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { durable = false; } };
export const effacer = () => { const r = etat.reglages, m = etat.materiel; etat = vide(); etat.reglages = { ...r, calories: false, calBut: null, pasBut: null, profilVu: false, aides: {} }; etat.materiel = m; garder(); };
export const exporter = () => JSON.stringify(etat, null, 1);
export const importer = t => { let o; try { o = propre(JSON.parse(t)); } catch { return false; } if (!o) return false; etat = o; garder(); return true; };
// ---------- lecture ----------
export const D = d => etat.disc[d], commence = () => !!etat.essai || !!etat.prog || CLES.some(d => D(d).niveau > 0);
export const possible = d => { const m = DISCIPLINES[d].materiel; return !m || etat.materiel[m] !== false; };
export const finies = () => CLES.filter(d => D(d).fini), finaleOuverte = () => finies().length >= 3;
export const etapeDe = (d, n) => D(d).gagnes[n] ? 4 : n < D(d).niveau ? 3 : D(d).etapes[n] || 0;   // 0-2 entraînement à faire, 3 épreuve, 4 gagné
// plans : [date, repos] = les jours de repos qui valaient avant cette date. Changer son plan ne change jamais le passé.
export const reposDe = s => etat.plans.find(p => s < p[0])?.[1] || etat.repos;
const malade = s => etat.grands.some(g => g.pauses.some(p => s >= p[0] && (p[1] === null || s <= p[1])));
export const estRepos = s => reposDe(s).includes(semaine(s)) || malade(s) || !!etat.prog?.bouge.some(b => b[0] === s);
export function changerRepos(L, auj = jour()) { if (etat.plans.at(-1)?.[0] !== auj) etat.plans.push([auj, [...etat.repos]]); etat.repos = [...L]; garder(); }
export function serie(auj = jour()) {   // un jour de repos prévu ne casse pas la série
  const J = new Set(etat.jours); let d = auj, n = 0; if (!J.has(d)) d = ajout(d, -1); for (let k = 0; k < 4000; k++) { if (J.has(d)) n++; else if (!estRepos(d)) break; d = ajout(d, -1); } return n; }
export const joursEntre = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5) + 1;
export const total = () => CLES.reduce((s, d) => s + D(d).total, 0), nbLogos = () => CLES.reduce((s, d) => s + Object.keys(D(d).gagnes).length, 0);
// ---------- enregistrement ----------
export function ajouter(d, nb, auj = jour()) { const q = D(d); q.total += nb; if (nb > 0) { (etat.parJour[auj] ??= {})[d] = (etat.parJour[auj][d] || 0) + nb; if (!etat.jours.includes(auj)) { etat.jours.push(auj); etat.jours.sort(); } etat.debut ??= auj; } }
// un jour de sport sans répétitions à compter (programme, essai)
export function marquer(auj = jour()) { if (!etat.jours.includes(auj)) { etat.jours.push(auj); etat.jours.sort(); } etat.debut ??= auj; garder(); }
const recordable = (d, n) => !(d === 'tractions' && n === 1);
export function valider(d, n, etape, faites, prevues, { elastique = false, auj = jour() } = {}) {
  const q = D(d), ok = faites >= prevues, R = { d, ok, faites, prevues, n, etape, record: recordable(d, n) && faites > q.record, gagne: false, fin: false, dejaGagne: !!q.gagnes[n], revanche: false };
  etat.enCours = null; ajouter(d, recordable(d, n) ? faites : 0, auj); if (!recordable(d, n) && faites) { if (!etat.jours.includes(auj)) { etat.jours.push(auj); etat.jours.sort(); } etat.debut ??= auj; } if (R.record) { q.record = faites; q.recordLe = auj; } etat.courante = d;
  if (ok && etape < 3) q.etapes[n] = Math.max(q.etapes[n] || 0, etape + 1);
  if (etape === 3) { if (!ok) etat.rate[d] = auj; else { R.revanche = !!etat.rate[d]; delete etat.rate[d]; if (!q.gagnes[n]) { q.gagnes[n] = auj; if (elastique) q.avec[n] = 1; R.gagne = true; if (n === q.niveau && n < NB) q.niveau = n + 1; if (n === NB && !q.fini) { q.fini = auj; R.fin = true; } } else if (!elastique && q.avec[n]) { delete q.avec[n]; R.sansElastique = true; } } }
  garder(); return R;
}
export function test(d, max, auj = jour()) { const q = D(d); if (max > q.record) { q.record = max; q.recordLe = auj; } ajouter(d, max, auj); garder(); }
