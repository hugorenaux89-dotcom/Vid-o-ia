// Les séances en plus : défi du jour, mélange, mon défi, final, badges et semaine.
import { DISCIPLINES, CLES, PRETES } from './niveaux.js';
import { assembler } from './sequence.js';
import * as M from './memoire.js';
import { bloque as enPause } from './bien.js';
export const graine = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
// remplit un bloc jusqu'à la durée voulue, avec les mouvements d'un niveau
export function bloc(d, n, secondes, rnd = Math.random, simple = false) {
  const D = DISCIPLINES[d], N = D.niveaux[n - 1]; if (N.temps) { const L = N.temps.map(x => x[0]).sort(() => rnd() - .5).slice(0, Math.max(1, Math.min(N.temps.length, Math.floor(secondes / 6)))).sort((a, b) => !!D.mouvements[b].dos - !!D.mouvements[a].dos), s = Math.floor((secondes - (new Set(L.map(c => !!D.mouvements[c].dos)).size > 1 ? 2 : 0)) / L.length); return { d, temps: L.map(c => [c, s]) }; }
  if (N.unite === 's') return { d, suite: 'S', unite: 's', tempo: 1, tempoFin: 1, suspendu: Math.round(secondes) };
  const dispo = [...(N.suite || N.ordre)].filter(c => c !== '_' && !(simple && D.mouvements[c].genre && D.mouvements[c].genre !== 'fente') && !(D.mouvements[c].p?.paumes) && !(d === 'tractions' && D.mouvements[c].p)); let suite = '', k = Math.floor(rnd() * dispo.length);
  const B = s => ({ d, suite: s, tempo: N.tempo, tempoFin: N.tempoFin, tenir: Math.min(2.5, N.tenir || 2) }); for (let g = 0; g < 40; g++) { const c = dispo[k++ % dispo.length], s = suite + c; if (assembler([B(s)]).effort > secondes) break; suite = s; } return B(suite || dispo[0]);
}
export function defiDuJour(date = M.jour()) {   // le même pour tout le monde : il ne dépend que de la date
  const r = graine('increvable ' + date), L = ['pompes', 'squats', 'abdos'], n = 3 + Math.floor(r() * 4), seul = r() < .4; let ds = L.sort(() => r() - .5).slice(0, seul ? 1 : 2); const part = seul ? 45 : 20;
  const blocs = ds.map(d => bloc(d, n, part, r, true)); return { nom: 'Défi du jour', blocs, dit: ds.map(d => DISCIPLINES[d].nom).join(' et '), date, niveau: 6 };
}
// le même, à ma portée : mon niveau, et jamais une zone qui fait mal. Rien si tout est en pause
export function defiAMoi(date = M.jour()) {
  const J = defiDuJour(date), L = ['pompes', 'squats', 'abdos'].filter(d => !enPause(d)); let ds = J.blocs.map(b => b.d).filter(d => L.includes(d)); if (!ds.length) ds = L.slice(0, 1); if (!ds.length) return null;
  const r = graine('à moi ' + date), base = 3 + Math.floor(r() * 4), niv = d => Math.max(1, Math.min(base, (M.D(d).niveau || 1) + 1)), part = (ds.length > 1 ? 20 : 45) * Math.min(...ds.map(d => M.D(d).niveau <= 2 ? .5 : M.D(d).niveau === 3 ? .7 : 1));
  return { ...J, blocs: ds.map(d => bloc(d, niv(d), part, r, true)), dit: ds.map(d => DISCIPLINES[d].nom).join(' et '), ds, niveau: Math.max(...ds.map(niv)) };
}
const jouables = () => CLES.filter(d => M.possible(d) && M.D(d).niveau > 0 && !enPause(d));
export function melange(rnd = Math.random) { let L = jouables(); if (L.length < 2) { L = ['pompes', 'squats', 'abdos'].filter(d => !enPause(d)); if (L.length < 2) L = ['pompes', 'squats', 'abdos']; } const ds = L.sort(() => rnd() - .5).slice(0, L.length > 2 && rnd() < .5 ? 3 : 2), part = (50 - 5.4 * (ds.length - 1)) / ds.length; return { nom: 'Le mélange', dit: ds.map(d => DISCIPLINES[d].nom).join(', '), blocs: ds.map(d => bloc(d, Math.max(d === 'tractions' ? 4 : 1, M.D(d).niveau || 1), part, rnd)), niveau: Math.max(1, ...ds.map(d => M.D(d).niveau)) }; }
export function finale(ds = M.finies(), rnd = graine('final')) { const L = ds.slice(0, 4), part = (59 - 5.6 * (L.length - 1)) / L.length; return { nom: 'Le grand final', dit: L.map(d => DISCIPLINES[d].nom).join(', '), blocs: L.map(d => bloc(d, 9, part, rnd)), niveau: 10, finale: true }; }
export const pretes = () => PRETES.filter(p => !p.blocs || p.blocs.every(b => M.possible(b.d))).map(p => p.blocs ? { ...p, niveau: 5 } : { ...p, ...(() => { const L = jouables(), ds = (L.length ? L : ['pompes']).slice().sort((a, b) => M.D(b).niveau - M.D(a).niveau).slice(0, 3), part = (59 - 5.6 * (ds.length - 1)) / ds.length; return { dit: ds.map(d => DISCIPLINES[d].nom).join(', '), niveau: Math.max(1, ...ds.map(d => M.D(d).niveau)), blocs: ds.map(d => bloc(d, Math.max(d === 'tractions' ? 4 : 1, M.D(d).niveau || 1), part, graine('minute'))) }; })() });
// Mon défi : code court à envoyer, par exemple « pompes-BBGDC-22 »
export const coder = o => `${o.d}-${o.suite.replace(/_/g, '.')}-${Math.round(o.tempo * 10)}`;
export function decoder(txt) { const m = /(pompes|tractions|squats|abdos|dips)-([A-Za-z.]{1,40})-(\d{1,3})/.exec(String(txt)); if (!m) return null; const [, d, s, t] = m, suite = s.replace(/\./g, '_'), D = DISCIPLINES[d]; if ([...suite].some(c => !D.mouvements[c])) return null; const tempo = Math.min(d === 'abdos' ? 15 : 9, Math.max(d === 'abdos' ? 3 : mini(d), t / 10)); return { d, suite, tempo }; }
export const mini = d => ({ pompes: .9, tractions: 3.2, squats: 1.2, abdos: 4, dips: 1.8 })[d];
export const programmeDefi = o => ({ nom: 'Mon défi', dit: DISCIPLINES[o.d].nom, niveau: 7, blocs: [o.d === 'abdos' ? { d: 'abdos', temps: [...o.suite].map(c => [c, Math.round(o.tempo)]) } : { d: o.d, suite: o.suite, tempo: o.tempo, tempoFin: Math.max(mini(o.d), o.tempo * .85), tenir: 2 }] });
// ---------- semaine ----------
export function disciplineDuJour(date = M.jour()) { const tous = CLES.filter(d => M.possible(d) && M.D(d).niveau > 0), L = tous.filter(d => !M.D(d).fini), T = L.length ? L : tous; if (!T.length) return M.etat.courante; let i = 0, d = '2026-01-05'; const n = M.joursEntre(d, date) - 1, sem = Math.floor(n / 7), actifs = 7 - M.etat.repos.length; i = sem * actifs; for (let k = sem * 7; k < n; k++) if (!M.estRepos(M.ajout(d, k))) i++; return T[((i % T.length) + T.length) % T.length]; }
// ---------- badges ----------
const g = (d, n) => !!M.D(d).gagnes[n], nb = d => Object.keys(M.D(d).gagnes).length;
export const BADGES = [
  ['premier', 'Premier logo', 'Gagne ton premier logo', () => M.nbLogos() >= 1, 'E'], ['claque', 'Première claquée', 'Réussis une séance avec une claquée', c => c.genres?.has('claque'), 'C'], ['traction', 'Première traction', 'Réussis ta première traction', c => c.codes?.has('T') && c.d === 'tractions', 'T'],
  ['saut', 'Décollage', 'Réussis une séance avec un squat sauté', c => c.genres?.has('saut'), 'J'], ['creux', 'Tout le ventre', 'Tiens le creux dans une séance réussie', c => c.codes?.has('C') && c.d === 'abdos', 'V'], ['sept', '7 jours', '7 jours d’affilée', () => M.serie() >= 7, '7'], ['trente', '30 jours', '30 jours d’affilée', () => M.serie() >= 30, '30'],
  ['cent', '100 pompes', '100 pompes au total', () => M.D('pompes').total >= 100, '100'], ['mille', '1 000 pompes', '1 000 pompes au total', () => M.D('pompes').total >= 1000, '1K'], ['centt', '100 tractions', '100 tractions au total', () => M.D('tractions').total >= 100, '100'], ['milles', '1 000 squats', '1 000 squats au total', () => M.D('squats').total >= 1000, '1K'],
  ['revanche', 'Revanche', 'Réussis une épreuve après un échec', c => c.revanche, 'R'], ['trois', 'Trois disciplines', 'Commence 3 disciplines', () => CLES.filter(d => M.D(d).total > 0).length >= 3, '3'], ['cinq', 'Complet', 'Commence les 5 disciplines', () => CLES.every(d => M.D(d).total > 0 || nb(d)), '5'], ['moitie', 'Mi-chemin', 'Atteins le niveau 5 quelque part', () => CLES.some(d => g(d, 5)), '½'],
  ['defi', 'Défi du jour', 'Termine un défi du jour', () => M.etat.defis.length >= 1, 'D'], ['defi7', '7 défis', 'Termine 7 défis du jour', () => M.etat.defis.length >= 7, 'D7'], ['duel', 'Duel', 'Termine un duel', c => c.duel, 'VS'], ['vingt', '20 logos', 'Gagne 20 logos', () => M.nbLogos() >= 20, '20'], ['fini1', 'Jusqu’au bout', 'Termine une discipline', () => M.finies().length >= 1, 'X'],
];
export function nouveauxBadges(c = {}) { const L = []; for (const [id, nom, , f] of BADGES) if (!M.etat.badges[id]) { let ok = false; try { ok = f(c); } catch {} if (ok) { M.etat.badges[id] = M.jour(); L.push(nom); } } if (L.length) M.garder(); return L; }
export const contexte = (sq, ok, o = {}) => ({ d: sq.disc, genres: ok ? new Set(sq.ev.map(e => e.M.genre)) : new Set(), codes: ok ? new Set(sq.ev.map(e => e.c)) : new Set(), ...o });
