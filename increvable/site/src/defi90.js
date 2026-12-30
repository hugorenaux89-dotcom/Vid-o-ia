// Le défi (sans fin, ou de 30 à 90 jours) : cases, règles, flamme, séance du jour, récompenses. Tout se calcule avec des dates du téléphone (AAAA-MM-JJ).
import { DISCIPLINES, CLES } from './niveaux.js';
import { REGLES, PROGRAMMES, ETAPES90, PHRASES, RARETES, CARTES } from './donnees90.js';
import * as M from './memoire.js';
export const MAX = 3; const E = () => M.etat;
export const actifs = () => E().grands.filter(g => !g.vuFin || g.sansFin), archives = () => E().grands.filter(g => g.vuFin && !g.sansFin);
export const courant = () => { const L = actifs(); return L.find(g => g.id === E().actif) || L[0] || null; };
export const programme = g => PROGRAMMES.find(p => p.id === g.prog);
// ---------- règles ----------
export function regle(g, k) { const p = g.perso.find(x => x.id === k); if (p) return p; const r = REGLES[k]; return r ? { id: k, coul: '#ffbe4d', ...r, ...(r.but ? { nom: `${g.pas.toLocaleString('fr-FR')} pas` } : {}) } : null; }
export const reglesDuJour = (g, j) => g.regles.filter(k => { const p = g.perso.find(x => x.id === k); return !p || !p.jours.length || p.jours.includes(M.semaine(j)); });
export const faite = (g, j, k) => k === 'seance' ? E().jours.includes(j) || M.estRepos(j) : !!g.faits[j]?.[k];
export const restantes = (g, j) => reglesDuJour(g, j).filter(k => !faite(g, j, k));
const agi = (g, j) => E().jours.includes(j) || Object.keys(g.faits[j] || {}).length > 0;
// note si la journée est pleine ; une fois passée, elle ne bouge plus même si les règles changent
function noter(g, j) { const L = reglesDuJour(g, j), ok = L.length > 0 && agi(g, j) && L.every(k => faite(g, j, k)), avant = !!g.plein[j]; if (ok) g.plein[j] = 1; else delete g.plein[j]; return ok && !avant; }
// ---------- cases ----------
const pauseLe = (g, j, auj) => g.pauses.some(p => j >= p[0] && j <= (p[1] === null ? auj : p[1]));
export const enPause = g => g.pauses.some(p => p[1] === null);
export function cases(g, auj = M.jour()) {
  const D = []; let j = g.depart; for (let k = 0; k < 9000; k++) { if (g.sansFin ? D.length >= g.duree && j > auj && D.length % 7 === 0 : D.length >= g.duree) break; if (!pauseLe(g, j, auj)) D.push(j); j = M.ajout(j, 1); }
  return D.map((j, i) => ({ i, j, n: i + 1, s: Math.floor(i / 7), ok: j <= auj && (!!g.plein[j] || M.estRepos(j)), auj: j === auj, etat: j > auj ? 'avenir' : g.plein[j] ? 'pleine' : M.estRepos(j) && j < auj ? 'repos' : agi(g, j) ? 'commencee' : M.estRepos(j) ? 'repos' : j < auj ? 'vide' : 'aujourdhui' }));
}
export const numero = (g, auj = M.jour()) => { const C = cases(g, auj).filter(c => c.j <= auj); return C.length; };   // 0 : pas commencé
export const derniere = (g, auj = M.jour()) => cases(g, auj).at(-1).j;
export const corrigeable = (g, j, auj = M.jour()) => (j === auj || j === M.ajout(auj, -1)) && j >= g.depart && !pauseLe(g, j, auj) && cases(g, auj).some(c => c.j === j);
// 'attente' (départ plus tard), 'pause', 'cours', 'bout' (dernière case passée ou pleine)
export function statut(g, auj = M.jour()) { if (auj < g.depart) return 'attente'; const d = g.sansFin ? null : derniere(g, auj); if (d && (d < auj || d === auj && g.plein[d])) return 'bout'; return enPause(g) ? 'pause' : 'cours'; }
export function toucher(g, j, k, auj = M.jour()) { if (k === 'seance' || !corrigeable(g, j, auj)) return null; const f = g.faits[j] ??= {}; if (f[k]) delete f[k]; else f[k] = 1; const plein = noter(g, j), R = recompenser(auj); M.garder(); return { fait: !!f[k], plein, ...R }; }
// à appeler quand une séance vient d'être faite, ou à l'ouverture
export function actualiser(auj = M.jour()) { let plein = null; for (const g of actifs()) for (const j of [M.ajout(auj, -1), auj]) if (corrigeable(g, j, auj) && noter(g, j) && j === auj) plein = g; const R = recompenser(auj); M.garder(); return { plein, ...R }; }
// ---------- flamme : une taille par semaine tenue, un seul pardon ----------
export function flamme(g, auj = M.jour()) {
  const C = cases(g, auj), hier = M.ajout(auj, -1), S = []; let taille = 0, max = 0, gel = null, eteinte = false, froide = false, danger = false;
  for (let w = 0; w * 7 < C.length; w++) { const L = C.slice(w * 7, w * 7 + 7), ok = L.filter(c => c.ok).length, besoin = Math.max(1, L.length - 1), peut = L.filter(c => !c.ok && c.j >= hier).length; let etat = 'cours'; if (L[0].j > auj) etat = 'avenir'; else if (ok >= besoin) etat = 'ok'; else if (ok + peut < besoin && L.at(-1).j < auj) etat = 'perdue';
    if (etat === 'ok') { taille = Math.min(13, taille + 1); max = Math.max(max, taille); eteinte = froide = false; } else if (etat === 'perdue') { if (gel === null || g.sansFin && w - gel >= 13) { gel = w; froide = true; etat = 'gel'; } else { taille = 0; eteinte = true; froide = false; } } else if (etat === 'cours') danger = ok + peut === besoin && L.some(c => !c.ok && c.j < hier) || L.length > 1 && L.some(c => !c.ok && c.j === hier); S.push({ w, etat, ok, besoin }); }
  return { taille, max, gel, eteinte, froide, danger, semaines: S };
}
export function etatCases(g, auj = M.jour()) { const F = flamme(g, auj), C = cases(g, auj); for (const c of C) { const e = F.semaines[c.s]?.etat; if (c.etat === 'pleine' && e === 'ok') c.etat = 'or'; else if (e === 'gel' && !c.ok) c.etat = 'gelee'; } return C; }
export function stats(g, auj = M.jour()) {
  const C = cases(g, auj).filter(c => c.j < auj || c.auj && c.ok && g.plein[c.j]), pleines = C.filter(c => g.plein[c.j]).length; let s = 0, serie = 0; for (const c of C) { s = c.ok ? s + 1 : 0; serie = Math.max(serie, s); }
  const R = g.regles.map(k => { const L = C.filter(c => reglesDuJour(g, c.j).includes(k)); return { k, n: L.length, t: L.length ? L.filter(c => faite(g, c.j, k)).length / L.length : 0 }; }).filter(r => r.n >= 3).sort((a, b) => b.t - a.t);
  return { passes: C.length, pleines, pct: C.length ? Math.round(C.filter(c => c.ok).length / C.length * 100) : 0, serie, mieux: R[0] || null, dure: R.length > 1 && R.at(-1).t < R[0].t ? R.at(-1) : null };
}
export function bilan(g, auj = M.jour()) { const fin = g.sansFin ? auj : derniere(g, auj), J = Object.entries(E().parJour).filter(([j]) => j >= g.depart && j <= fin), som = f => J.reduce((s, [, o]) => s + Object.entries(o).reduce((t, [d, n]) => t + f(d, n), 0), 0); return { sport: E().jours.filter(j => j >= g.depart && j <= fin).length, mouvements: som((d, n) => d === 'abdos' ? 0 : n), abdos: som((d, n) => d === 'abdos' ? n : 0), flamme: flamme(g, auj).max, cartes: Object.keys(E().cartes.a).length, ...stats(g, auj) }; }
// ---------- vie du défi ----------
export function creer({ prog = 'perso', nom = 'Mon défi', duree = 90, regles, perso = [], pas = 10000, depart = M.jour(), signature = [], route = false }) {
  if (actifs().length >= MAX) return null; const id = 'g' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), g = { id, prog, nom, duree, depart, regles: [...regles], perso, pas, faits: {}, plein: {}, notes: {}, pauses: [], signature, etapes: {}, fini: null, vuFin: false, sansFin: route ? depart : null, ...(route ? { route: 1, duree: 90 } : {}), gelVu: 0, froidVu: 0, cree: M.jour() }; if (depart <= M.jour() && E().grands.some(x => enPause(x))) reprendre(); E().grands.push(g); E().actif = id; actualiser(); return g; }
export function pause(auj = M.jour()) { for (const g of actifs()) if (statut(g, auj) === 'cours') g.pauses.push([g.plein[auj] ? M.ajout(auj, 1) : auj, null]); M.garder(); }
export function reprendre(auj = M.jour()) { const hier = M.ajout(auj, -1); for (const g of E().grands) { for (const p of g.pauses) if (p[1] === null) p[1] = hier; g.pauses = g.pauses.filter(p => p[1] >= p[0]); } M.garder(); }
export function continuer(g, auj = M.jour()) { const a = M.ajout(derniere(g, auj), 1), b = M.ajout(auj, -1); g.fini ??= derniere(g, auj); g.sansFin = auj; g.vuFin = true; if (b >= a) g.pauses.push([a, b]); E().actif = g.id; M.garder(); }
// enlever la date de fin en cours de route : rien d'autre ne change
export function rallonger(g, auj = M.jour()) { if (g.sansFin) return; if (statut(g, auj) === 'bout') return continuer(g, auj); g.sansFin = auj; M.garder(); }
export const prochaine = (g, auj = M.jour()) => ETAPES90.find(e => e > numero(g, auj) && (g.sansFin || e <= g.duree)) || null;
// le nombre de jours à fêter : la durée du défi, ou la plus grande étape passée
export const tenus = g => g.sansFin ? Math.max(g.route ? 7 : g.vuFin ? g.duree : 7, ...Object.keys(g.etapes).map(Number)) : g.duree;
export function clore(g, auj = M.jour()) { g.fini ??= derniere(g, auj); g.vuFin = true; M.garder(); }
export function arreter(g) { E().grands = E().grands.filter(x => x !== g); if (E().actif === g.id) E().actif = ''; M.garder(); }
export const phrase = (g, auj = M.jour()) => { const n = Math.max(1, numero(g, auj)); return PHRASES[(n <= 90 ? n - 1 : (n - 91) % 79)]; };
export const matiere = (g, auj = M.jour()) => { const n = numero(g, auj); return g.route ? Math.max(1, SAISONS.filter(x => n >= x).length) : Math.min(10, 1 + Math.floor(Math.max(0, n - 1) / (g.duree - 1) * 9 + 1e-9)); };   // pierre au jour 1, or au dernier jour, ou après 1 an sans fin
const SAISONS = [1, 7, 21, 45, 75, 110, 150, 210, 280, 365];
// ---------- séance du jour : jamais les mêmes muscles deux jours de suite ----------
export const MUSCLES = { pompes: 'pousse', dips: 'pousse', tractions: 'tire', squats: 'jambes', abdos: 'ventre' };
export function seanceDuJour(g, date = M.jour()) {
  const prevu = programme(g)?.ordre, finies = CLES.filter(d => M.D(d).fini); let T = (prevu || ['pompes', 'squats', 'dips', 'tractions', 'abdos'].filter(d => M.D(d).niveau > 0 || !DISCIPLINES[d].materiel)).filter(M.possible); const L = T.filter(d => !finies.includes(d)); if (new Set(L.map(d => MUSCLES[d])).size > 1) T = L; if (!T.length) T = ['pompes', 'squats', 'abdos'];
  let i = 0; for (let j = g.depart, k = 0; j < date && k < 9000; j = M.ajout(j, 1), k++) if (!M.estRepos(j)) i++; const hier = new Set(Object.keys(E().parJour[M.ajout(date, -1)] || {}).map(d => MUSCLES[d])); for (let k = 0; k < T.length; k++) { const d = T[(i + k) % T.length]; if (!hier.has(MUSCLES[d])) return d; }
  return ['squats', 'abdos', 'pompes'].find(d => !hier.has(MUSCLES[d])) || T[i % T.length];
}
// ---------- paquets et cartes ----------
export function recompenser(auj = M.jour()) {
  const K = E().cartes, etapes = []; let paquets = 0; const don = c => { if (K.recus[c]) return false; K.recus[c] = 1; K.paquets++; paquets++; return true; };
  for (const d of CLES) for (const n in M.D(d).gagnes) don(`n-${d}-${n}`);
  for (const g of E().grands) { const C = cases(g, auj); for (const c of C) if (g.plein[c.j] && c.j <= auj) don('j-' + c.j);
    for (let w = 0; w * 7 + 7 <= C.length; w++) { const L = C.slice(w * 7, w * 7 + 7); if (L.at(-1).j <= auj && L.every(c => g.plein[c.j] || c.ok) && L.filter(c => g.plein[c.j]).length >= 3) don(`s-${g.id}-${w}`); }
    for (const n of ETAPES90) if ((g.sansFin || n <= g.duree) && !g.etapes[n] && C[n - 1]?.j <= auj) { const L = C.slice(0, n); if (L.filter(c => c.ok).length >= n / 2 && L.some(c => g.plein[c.j])) { g.etapes[n] = auj; don(`e-${g.id}-${n}`); etapes.push([g, n]); } } }
  return { paquets, etapes };
}
export const gain = (rnd = Math.random) => { let x = rnd() * 100, r = 0; while (r < 5 && (x -= RARETES[r].chance) >= 0) r++; const L = CARTES.filter(c => c.r === r); return L[Math.min(L.length - 1, Math.floor(rnd() * L.length))]; };
export function ouvrir(rnd = Math.random) { const K = E().cartes; if (K.paquets < 1) return null; K.paquets--; K.ouverts++; const L = [0, 1, 2].map(() => { const c = gain(rnd), double = !!K.a[c.id], p = double ? RARETES[c.r].poudre : 0; K.a[c.id] = (K.a[c.id] || 0) + 1; K.poudre += p; return { c, double, poudre: p }; }); M.garder(); return L; }
export function fabriquerCarte(c) { const K = E().cartes, p = RARETES[c.r].prix; if (K.a[c.id] || K.poudre < p) return false; K.poudre -= p; K.a[c.id] = 1; M.garder(); return true; }
// ---------- rappel pour le calendrier ----------
export function calendrier(g, heure, auj = M.jour()) {
  const f = (g.depart > auj ? g.depart : auj).replace(/-/g, ''), h = heure.replace(':', '') + '00', n = g.sansFin ? 365 : Math.max(1, cases(g, auj).filter(c => c.j >= (g.depart > auj ? g.depart : auj)).length);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Increvable//Defi//FR', 'BEGIN:VEVENT', `UID:${g.id}@increvable`, `DTSTAMP:${f}T000000Z`, `DTSTART:${f}T${h}`, 'DURATION:PT10M', `RRULE:FREQ=DAILY;COUNT=${n}`, 'SUMMARY:INCREVABLE\\, ta case du jour', 'DESCRIPTION:Valide tes règles du jour.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:INCREVABLE\\, ta case du jour', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}
