// Calculs simples et visibles : nuits, muscles, note du jour, courses, cycle. Rien n'est mesuré ici : tout vient de ce que la personne note.
import * as M from './memoire.js'; import { SPORTS as LISTE, CLES_SPORTS } from './sports.js'; import { muDe } from './muscu.js';
const E = () => M.etat, borne = (x, a, b) => Math.min(b, Math.max(a, x)), min = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
export const heure = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}`; }, dureeDite = m => `${Math.floor(m / 60)}\u00a0h${m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''}`;
// ---------- sommeil ----------
export const dormi = n => n ? (min(n.f) - min(n.d) + 1440) % 1440 : 0;
// Repères de sommeil : 7 à 9 h pour un adulte, 8 à 10 h de 13 à 17 ans, 9 à 12 h avant (AASM)
export const besoinNuit = (age = E().profil?.age) => age < 13 ? [540, 720] : age < 18 ? [480, 600] : [420, 540];
export const viseNuit = age => { const [a, b] = besoinNuit(age); return (a + b) / 2; };
export const nuitDe = (j = M.jour()) => E().nuits[j] || null;
export const semaineNuits = (auj = M.jour()) => Array.from({ length: 7 }, (_, i) => { const j = M.ajout(auj, i - 6); return { j, m: dormi(nuitDe(j)) }; });
// heure conseillée ce soir : lever habituel (milieu des 7 dernières nuits notées), moins le sommeil visé, moins 15 minutes pour s'endormir
export function coucher(auj = M.jour()) { const L = semaineNuits(auj).filter(n => n.m).map(n => min(nuitDe(n.j).f)).sort((a, b) => a - b); if (!L.length) return null; const lever = L[Math.floor(L.length / 2)]; return { lever, coucher: lever - viseNuit() - 15, sur: L.length }; }
// ---------- muscles : estimation d'après les séances notées des 3 derniers jours ----------
export const MUSCLES = { pectoraux: 'Pectoraux', epaules: 'Épaules', triceps: 'Triceps', dos: 'Dos', biceps: 'Biceps', ventre: 'Abdos', cuisses: 'Cuisses', fessiers: 'Fessiers', mollets: 'Mollets' };
const PAR = { pompes: { pectoraux: 1, triceps: .8, epaules: .6, ventre: .25 }, tractions: { dos: 1, biceps: .9, epaules: .3 }, squats: { cuisses: 1, fessiers: .9, mollets: .35 }, abdos: { ventre: 1 }, dips: { triceps: 1, pectoraux: .7, epaules: .6 },
  bas: { cuisses: .8, fessiers: .8, mollets: .3 }, haut: { pectoraux: .7, triceps: .6, epaules: .6, dos: .3 }, tire: { dos: .8, biceps: .7 }, pompe: { pectoraux: .7, triceps: .6, epaules: .4 }, souffle: { cuisses: .5, ventre: .4, mollets: .4 }, assis: { epaules: .5, triceps: .4 }, debout: { cuisses: .4, fessiers: .3 } };
const GROS = { pompes: 40, tractions: 16, squats: 60, abdos: 120, dips: 30 }, RESTE = [1, .55, .22];   // une grosse journée ; ce qu'il en reste le jour même, le lendemain, le surlendemain
// une séance de sport, de 0 à 1,2 : la distance pour courir, marcher ou rouler, sinon la durée et l'effort
const PLEIN = { course: 6000, velo: 20000, marche: 9000 }, grosse = s => Math.min(1.2, PLEIN[s.sp] && s.m ? s.m / PLEIN[s.sp] : s.s / 60 / LISTE[s.sp].t * [1, .7, 1, 1.25][s.e || 0]);
export function charge(auj = M.jour()) {
  const C = Object.fromEntries(Object.keys(MUSCLES).map(m => [m, 0])), met = (q, k) => { for (const m in PAR[q] || {}) C[m] += PAR[q][m] * k; };
  RESTE.forEach((r, i) => { const j = M.ajout(auj, -i); for (const [d, n] of Object.entries(E().parJour[j] || {})) met(d, r * Math.min(1.2, n / GROS[d])); for (const s of E().sorties) if (s.j === j) for (const m in LISTE[s.sp].mu) C[m] += LISTE[s.sp].mu[m] * r * grosse(s); for (const s of E().carnet.s) if (s.j === j) for (const l of s.L) { const mu = muDe(l.x, E().carnet.perso); for (const m in mu) C[m] += mu[m] * r * Math.min(1, l.s.length / 6); } for (const f of [...(E().prog?.faits || []), ...E().progs.flatMap(p => p.faits)]) if (f.j === j) met(f.f, r * Math.min(1, f.t / 1200)); });
  return C;
}
export function muscles(auj) { const C = charge(auj); return Object.keys(MUSCLES).map(k => ({ k, nom: MUSCLES[k], p: Math.round(100 - 75 * Math.min(1, C[k])) })); }
export const etatMuscle = p => p >= 80 ? ['Prêt', 'ok'] : p >= 50 ? ['Ça revient', 'mi'] : ['À reposer', 'non'];
// ---------- la note du jour : sommeil 40, muscles 40, énergie 20 ----------
export function note(auj = M.jour()) {
  const n = nuitDe(auj); if (!n) return null; const m = dormi(n), s = Math.round(40 * Math.min(1, m / besoinNuit()[0]) * [.75, .9, 1][n.q]), L = muscles(auj), r = Math.round(40 * L.reduce((a, x) => a + x.p, 0) / L.length / 100), e = [6, 13, 20][n.e], t = s + r + e;
  return { t, s, r, e, m, dit: t >= 80 ? 'En pleine forme' : t >= 60 ? 'Bonne forme' : t >= 40 ? 'Vas-y doucement' : 'Repose-toi', conseil: t >= 80 ? 'Fais ta séance normalement.' : t >= 60 ? 'Séance normale. Arrête-toi si tu es à bout.' : t >= 40 ? 'Choisis une séance douce, ou marche un peu.' : 'Le repos fait aussi partie du sport. Couche-toi plus tôt ce soir.' };
}
// ---------- courses ----------
export const metres = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(x))); };
export const VITE = Object.fromEntries(CLES_SPORTS.map(k => [k, LISTE[k].v || 30])), nomSport = k => k === 'autre' && E().sportNom || LISTE[k].nom, aPied = s => !!LISTE[s.sp].p;
// ce qu'on montre d'une séance : sa distance si elle en a une et que ça a du sens, sinon sa durée. [nombre, unité]
export const distance = s => s.sp === 'natation' ? [s.m.toLocaleString('fr-FR'), 'm'] : [km(s.m), 'km'], duree = s => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? [String(m), 'min'] : [`${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`, '']; };
export const mesure = s => s.m && LISTE[s.sp].d ? distance(s) : duree(s.s), dite = L => L.filter(Boolean).join(' ');
// la vitesse, comme on la dit dans ce sport : par km à pied, par 100 m dans l'eau, en km/h pour le reste
export const vitesse = s => !s.m || !LISTE[s.sp].d ? null : aPied(s) ? [allure(s.s, s.m), 'par km'] : s.sp === 'natation' ? [chrono(s.s / s.m * 100), 'par 100 m'] : [(s.m / s.s * 3.6).toLocaleString('fr-FR', { maximumFractionDigits: 1 }), 'km/h'];
export const EFFORTS = ['', 'Facile', 'Moyen', 'Dur'];
export function cocher(k, oui = true) { const L = E().sports; if (oui && !L.includes(k)) L.push(k); else if (!oui) E().sports = L.filter(x => x !== k); }
export const chrono = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; }, km = (m, n = 2) => (m / 1000).toLocaleString('fr-FR', { minimumFractionDigits: n, maximumFractionDigits: n }), allure = (s, m) => m < 50 ? '–' : chrono(s / m * 1000);
// Suivi en direct : ajoute un point s'il est sûr. Temps en secondes, pauses déjà enlevées.
export class Trace {
  constructor(sp = 'course') { this.sp = sp; this.m = 0; this.k = []; this.P = []; this.d = null; }
  point(p) {   // { lat, lon, t, pr }
    if (!(Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180) || p.pr > 35) return false; const d = this.d; if (!d) { this.d = p; this.P.push(this.P.length ? { ...p, saut: 1 } : p); return true; }
    const dt = p.t - d.t, l = metres(d, p); if (dt <= 0) return false; if (l / dt > VITE[this.sp]) { if (dt > 20) { this.d = p; this.P.push({ ...p, saut: 1 }); } return false; } if (l < Math.max(4, Math.min(12, (p.pr || 0) * .4))) return false;
    const av = this.m; this.m += l; while (this.m >= (this.k.length + 1) * 1000) { const f = ((this.k.length + 1) * 1000 - av) / l; this.k.push(Math.round(d.t + dt * f - this.k.reduce((a, b) => a + b, 0))); } this.d = p; this.P.push(p); return true;
  }
  reprendre() { this.d = null; }
}
// Le trajet exact, pour la carte : au mètre près, écrit très court (≈ 1,5 Ko). Un espace = une coupure (pause). Reste dans le téléphone
export function coder(P, max = 600) {
  const S = []; for (const p of P) { if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) continue; if (p.saut || !S.length) S.push([]); S.at(-1).push([p.lat, p.lon]); } if (S.flat().length < 3) return ''; const kx = Math.cos(S[0][0][0] * Math.PI / 180);
  const reduire = (L, e) => { const G = new Uint8Array(L.length), F = [[0, L.length - 1]]; G[0] = G[L.length - 1] = 1; while (F.length) { const [a, b] = F.pop(); let m = 0, k = 0; const X = (L[b][1] - L[a][1]) * kx, Y = L[b][0] - L[a][0], l2 = X * X + Y * Y; for (let i = a + 1; i < b; i++) { const x = (L[i][1] - L[a][1]) * kx, y = L[i][0] - L[a][0], t = l2 ? Math.max(0, Math.min(1, (x * X + y * Y) / l2)) : 0, d = Math.hypot(x - t * X, y - t * Y) * 111195; if (d > m) { m = d; k = i; } } if (m > e) { G[k] = 1; F.push([a, k], [k, b]); } } return L.filter((_, i) => G[i]); };
  let R, e = 2; do { R = S.map(L => reduire(L, e)); e *= 1.6; } while (R.flat().length > max && e < 500); const n = v => { v = v < 0 ? ~(v << 1) : v << 1; let o = ''; while (v >= 32) { o += String.fromCharCode((32 | v & 31) + 63); v >>= 5; } return o + String.fromCharCode(v + 63); };
  return R.slice(0, 60).map(L => { let a = 0, b = 0; return L.map(([x, y]) => { x = Math.round(x * 1e5); y = Math.round(y * 1e5); const o = n(x - a) + n(y - b); a = x; b = y; return o; }).join(''); }).join(' ');
}
export const decoder = t => t.split(' ').map(s => { const R = []; let i = 0, a = 0, b = 0; const n = () => { let r = 0, k = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << k; k += 5; } while (c >= 32 && i < s.length); return r & 1 ? ~(r >> 1) : r >> 1; }; while (i < s.length) { a += n(); b += n(); R.push([a / 1e5, b / 1e5]); } return R.filter(([x, y]) => Math.abs(x) <= 90 && Math.abs(y) <= 180); }).filter(s => s.length);
export const morceaux = P => P.reduce((S, p) => { if (p.saut || !S.length) S.push([]); S.at(-1).push([p.lat, p.lon]); return S; }, []);
// Le dessin du trajet, sans aucune coordonnée : des points de 0 à 1000, impossible de savoir où c'était
export function dessin(P, max = 160) {
  const L = P.filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lon)); if (L.length < 3) return []; const c = Math.cos(L[0].lat * Math.PI / 180), X = L.map(p => [(p.lon - L[0].lon) * c, -p.lat]), pas = Math.max(1, X.length / max), D = []; for (let i = 0; i < X.length; i += pas) D.push(X[Math.floor(i)]); D.push(X.at(-1));
  const x0 = Math.min(...D.map(p => p[0])), y0 = Math.min(...D.map(p => p[1])), t = Math.max(Math.max(...D.map(p => p[0])) - x0, Math.max(...D.map(p => p[1])) - y0) || 1; return D.map(([x, y]) => [Math.round((x - x0) / t * 1000), Math.round((y - y0) / t * 1000)]);
}
export const RONDS = [1000, 3000, 5000, 10000, 15000, 21097, 42195], nomRond = m => m === 21097 ? 'Semi-marathon' : m === 42195 ? 'Marathon' : `${m / 1000} km`;
export function records(L = E().sorties.filter(s => s.sp === 'course')) {
  if (!L.length) return null; const loin = L.reduce((a, s) => s.m > a.m ? s : a), long = L.reduce((a, s) => s.s > a.s ? s : a); let k1 = null, k5 = null;
  for (const s of L) { for (const v of s.k) if (!k1 || v < k1.v) k1 = { v, j: s.j }; for (let i = 0; i + 5 <= s.k.length; i++) { const v = s.k.slice(i, i + 5).reduce((a, b) => a + b, 0); if (!k5 || v < k5.v) k5 = { v, j: s.j }; } }
  return { loin, long, k1, k5, total: L.reduce((a, s) => a + s.m, 0), nb: L.length, ronds: RONDS.map(m => ({ m, s: L.filter(s => s.m >= m).sort((a, b) => a.j < b.j ? -1 : 1)[0] || null })) };
}
export function ajouterSortie(s) { const x = M.sortiePropre(s); if (!x) return null; if (E().sorties.some(y => y.j === x.j && y.h === x.h && Math.abs(y.m - x.m) < 30 && (x.src === 'fichier' || y.sp === x.sp))) return 'double'; cocher(x.sp); E().sorties.push(x); E().sorties.sort((a, b) => a.j + a.h < b.j + b.h ? -1 : 1); if (E().sorties.length > 600) E().sorties.shift(); M.marquer(x.j); return x; }
// ---------- cycle : seulement si la personne l'active. Une moyenne de ses propres dates, jamais un moyen de contraception ----------
export function cycle(auj = M.jour()) {
  const C = E().cycle; if (!C?.d.length) return null; const D = C.d.filter(j => j <= auj).sort(); if (!D.length) return null; const E2 = D.slice(1).map((j, i) => M.joursEntre(D[i], j) - 1).filter(n => n >= 15 && n <= 60).slice(-6), moy = E2.length ? Math.round(E2.reduce((a, b) => a + b, 0) / E2.length) : null, jour = M.joursEntre(D.at(-1), auj);
  return { jour, debut: D.at(-1), moy, sur: E2.length, suite: moy ? M.ajout(D.at(-1), moy) : null, regles: jour <= C.l, long: jour > 90 };
}
