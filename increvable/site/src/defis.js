// Les défis, sans écran : le défi du mois, le boss du dimanche, la traversée de la France, toi contre toi et les défis courts. Un jour raté n'efface rien, le repos compte, et tout reste dans le téléphone.
import { estAnniversaire } from './age.js';
import * as M from './memoire.js';
import { bloc } from './plus.js'; import { SPORTS } from './sports.js';
import { CARTES } from './donnees90.js';
const E = () => M.etat, nb = n => n.toLocaleString('fr-FR'), s = n => n > 1 ? 's' : '';
export const NOMS_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const cleMois = (j = M.jour()) => j.slice(0, 7), suivant = m => { const [a, n] = m.split('-').map(Number); return n === 12 ? `${a + 1}-01` : `${a}-${String(n + 1).padStart(2, '0')}`; }, finMois = m => M.ajout(suivant(m) + '-01', -1), deMois = m => (/^[ao]/.test(NOMS_MOIS[+m.slice(5) - 1]) ? 'd’' : 'de ') + NOMS_MOIS[+m.slice(5) - 1];
const jours = (a, b) => { const L = []; for (let j = a; j <= b && L.length < 800; j = M.ajout(j, 1)) L.push(j); return L; };
// ---------- ce qu'on compte, entre deux dates ----------
const reps = (d, a, b) => jours(a, b).reduce((n, j) => n + (E().parJour[j]?.[d] || 0), 0), dureeS = n => n < 60 ? `${n} seconde${s(n)}` : n % 60 ? `${Math.floor(n / 60)} min ${n % 60} s` : `${n / 60} minute${s(n / 60)}`;
const pied = x => !!SPORTS[x.sp].p;   // course, marche, randonnée
export const km = (a, b) => E().sorties.filter(x => x.j >= a && x.j <= b && pied(x)).reduce((n, x) => n + x.m, 0) / 1000;
export const ditKm = n => `${n.toLocaleString('fr-FR', { maximumFractionDigits: n < 100 ? 1 : 0 })} km`;
const COMPTES = {
  pompes: { d: 'pompes', f: (a, b) => reps('pompes', a, b), dit: n => `${nb(n)} pompe${s(n)}` }, squats: { d: 'squats', f: (a, b) => reps('squats', a, b), dit: n => `${nb(n)} squat${s(n)}` },
  tractions: { d: 'tractions', mat: 'barre', f: (a, b) => reps('tractions', a, b), dit: n => `${nb(n)} traction${s(n)}` }, dips: { d: 'dips', mat: 'dips', f: (a, b) => reps('dips', a, b), dit: n => `${nb(n)} dips` },
  planche: { d: 'abdos', f: (a, b) => reps('abdos', a, b), dit: dureeS, mot: 'de planche' }, km: { photo: 'route', f: km, dit: ditKm, mot: 'à pied' },
  pas: { photo: 'route', f: (a, b) => jours(a, b).reduce((n, j) => n + (E().pas[j] || 0), 0), dit: n => `${nb(n)} pas` }, eau: { photo: 'eau', f: (a, b) => jours(a, b).filter(j => (E().boire[j] || 0) >= E().reglages.eauBut).length, dit: n => `${n} jour${s(n)}`, mot: 'd’eau' },
  bouge: { d: 'squats', f: (a, b) => jours(a, b).filter(j => E().jours.includes(j) || E().sorties.some(x => x.j === j)).length, dit: n => `${n} jour${s(n)}`, mot: 'de sport' }, etire: { d: 'abdos', f: (a, b) => jours(a, b).filter(j => E().etires[j]).length, dit: n => `${n} jour${s(n)}`, mot: 'd’étirements' },
  tout: { d: 'dips', f: (a, b) => ['pompes', 'tractions', 'squats', 'dips'].reduce((n, d) => n + reps(d, a, b), 0), dit: n => `${nb(n)} répétition${s(n)}` },
};
export const compte = q => COMPTES[q];
// ---------- le défi du mois : [ce qu'on compte, doux, normal, dur, ce qu'on compte sans le matériel, ses trois tailles] ----------
const MOIS = [['pompes', 300, 1000, 2000], ['planche', 600, 1200, 2400], ['km', 40, 100, 160], ['squats', 500, 1500, 3000], ['tractions', 40, 150, 300, 'pompes', [300, 1000, 2000]], ['pas', 100000, 180000, 250000], ['eau', 10, 18, 25], ['bouge', 8, 14, 20], ['tout', 500, 1500, 3000], ['dips', 100, 400, 800, 'squats', [500, 1500, 3000]], ['etire', 8, 15, 22], ['bouge', 10, 16, 22]];
export const TAILLES = ['Doux', 'Normal', 'Dur'];
export function defiMois(m = cleMois()) { const [q, a, b, c, q2, L2] = MOIS[+m.slice(5) - 1], sans = COMPTES[q].mat && !M.possible(COMPTES[q].mat === 'barre' ? 'tractions' : 'dips'), k = sans ? q2 : q; return { m, q: k, ...COMPTES[k], buts: sans ? L2 : [a, b, c], nom: `Défi ${deMois(m)}` }; }
// on arrive en cours de mois : le but est réduit aux jours qui restent, arrondi à un nombre simple
export function butReduit(but, m, j = M.jour()) { const n = +finMois(m).slice(8), reste = m > cleMois(j) ? n : n - +j.slice(8) + 1; if (reste >= n - 1) return but; const x = but * reste / n, p = but >= 1e5 ? 5000 : but >= 1000 ? 50 : but >= 200 ? 10 : 1; return Math.max(p, Math.min(but, Math.round(x / p) * p)); }
// le mois proposé : celui-ci, ou le prochain quand il reste moins de 3 jours et qu'on n'a pas commencé
export const moisPropose = (j = M.jour()) => { const m = cleMois(j); return !E().mois[m] && M.joursEntre(j, finMois(m)) <= 3 ? suivant(m) : m; };
export function participer(m, t, j = M.jour()) { const D = defiMois(m); E().mois[m] = { t, q: D.q, but: butReduit(D.buts[t], m, j), de: m > cleMois(j) ? m + '-01' : j, ok: null }; M.garder(); return E().mois[m]; }
export const changerTaille = (m, t) => { const x = E().mois[m], D = defiMois(m); x.t = t; x.but = butReduit(D.buts[t], m, x.de); M.garder(); };
export function etatMois(m = cleMois(), j = M.jour()) { const x = E().mois[m]; if (!x) return null; const c = COMPTES[x.q], fin = finMois(m), fait = x.de > j ? 0 : c.f(x.de, j < fin ? j : fin), reste = Math.max(0, x.but - fait), nj = j > fin ? 0 : M.joursEntre(j < x.de ? x.de : j, fin); return { ...x, m, c, fait, reste, v: fait / x.but, avenir: x.de > j, nj, parJour: nj ? Math.ceil(reste / Math.max(1, Math.round(nj * 5 / 7))) : 0 }; }
// ---------- le boss du dimanche : 60 secondes. Battu, il revient un peu plus fort ----------
export const BOSS = ['Caillou', 'Gravier', 'Pavé', 'Rocher', 'Falaise', 'Granit', 'Orage', 'Volcan', 'Séisme', 'Comète', 'Colosse', 'Géant'];
export const nomBoss = v => BOSS[v % BOSS.length] + (v >= BOSS.length ? ` ${Math.floor(v / BOSS.length) + 1}` : '');
export const prochainDimanche = (j = M.jour()) => M.ajout(j, (7 - M.semaine(j)) % 7), estDimanche = (j = M.jour()) => M.semaine(j) === 0;
export function leBoss(j = M.jour()) {
  const B = E().boss, L = ['pompes', 'squats', 'abdos', 'dips', 'tractions'].filter(d => M.possible(d) && (M.D(d).niveau || !['dips', 'tractions'].includes(d))), dim = prochainDimanche(j), n = Math.floor(M.joursEntre('2026-01-04', dim) / 7), d = L[((n % L.length) + L.length) % L.length], base = Math.max(d === 'tractions' ? 3 : 1, M.D(d).niveau || 1), niv = Math.min(10, Math.max(d === 'tractions' ? 3 : 1, base - 1) + Math.floor(B.v / 2)), rnd = suite(B.v * 97 + n);
  return { d, niv, v: B.v, nom: nomBoss(B.v), dim, ouvert: j === dim && B.le !== dim, battu: B.le === dim, dans: M.joursEntre(j, dim) - 1, O: { nom: `Boss : ${nomBoss(B.v)}`, dit: '60 secondes', niveau: niv, blocs: [d === 'abdos' ? { ...bloc(d, niv, 59, rnd) } : bloc(d, niv, 59, rnd)] } };
}
const suite = g => { let x = (g * 2654435761 >>> 0) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
export function battreBoss(j = M.jour()) { const B = E().boss; if (B.le === j) return false; B.le = j; B.v++; don('boss-' + j); M.garder(); return true; }
// ---------- la traversée de la France, à pied : distances arrondies par la route ----------
export const VILLES = [['Lille', 0, 50.63, 3.06], ['Arras', 52, 50.29, 2.78], ['Amiens', 118, 49.89, 2.30], ['Paris', 263, 48.86, 2.35], ['Fontainebleau', 331, 48.40, 2.70], ['Auxerre', 441, 47.80, 3.57], ['Dijon', 591, 47.32, 5.04], ['Beaune', 631, 47.02, 4.84], ['Lyon', 786, 45.76, 4.84], ['Valence', 886, 44.93, 4.89], ['Avignon', 1011, 43.95, 4.81], ['Aix-en-Provence', 1096, 43.53, 5.45], ['Marseille', 1129, 43.30, 5.37]];
// un jour noté deux fois (une sortie et des pas) ne compte qu'une fois : la plus grande des deux distances. 1 000 pas, environ 700 m
export const kmPied = (a, b = M.jour()) => { const S = {}; for (const x of E().sorties) if (x.j >= a && x.j <= b && pied(x)) S[x.j] = (S[x.j] || 0) + x.m / 1000; for (const j in E().pas) if (j >= a && j <= b) S[j] = Math.max(S[j] || 0, E().pas[j] * .0007); return Object.values(S).reduce((n, x) => n + x, 0); };
export function etatRoute(j = M.jour()) { const r = E().route; if (!r) return null; const k = kmPied(r.de, j), i = VILLES.findLastIndex(v => k >= v[1]), a = VILLES[i], b = VILLES[i + 1]; return { ...r, km: k, i, ici: a, vers: b, reste: b ? b[1] - k : 0, v: Math.min(1, k / VILLES.at(-1)[1]) }; }
export const partirRoute = () => { E().route = { de: M.jour(), ok: null }; M.garder(); };
// ---------- toi contre toi : la semaine contre celle d'avant ----------
export const lundi = (j = M.jour()) => M.ajout(j, -((M.semaine(j) + 6) % 7));
// 1 point par répétition, 1 point pour 2 secondes de planche, 10 points par kilomètre à pied, 1 point par minute des autres sports
export const points = j => { const P = E().parJour[j] || {}; return Math.round(Object.entries(P).reduce((n, [d, x]) => n + (d === 'abdos' ? x / 2 : x), 0) + km(j, j) * 10 + E().sorties.reduce((n, x) => n + (x.j === j && !(pied(x) && x.m) ? x.s / 60 : 0), 0)); };
export function duelSemaine(j = M.jour()) { const l = lundi(j), A = jours(l, M.ajout(l, 6)), B = jours(M.ajout(l, -7), M.ajout(l, -1)), a = A.map(x => x > j ? null : points(x)), b = B.map(points), S = L => L.reduce((n, x) => n + (x || 0), 0); return { l, a, b, sa: S(a), sb: S(b), gagne: S(b) > 0 && S(a) > S(b) }; }
// ---------- les défis courts ----------
export const COURTS = [
  { id: 'planche', g: 'sport', d: 'abdos', nom: 'Planche 2 minutes', dit: 'Tu commences à 20 secondes.', duree: '30 jours', n: 20, mot: 'planches', apres: 'traction', explique: ['20 planches, de 20 secondes à 2 minutes.', 'Deux jours de planche, puis un jour de repos.', 'Un jour raté ? Tu reprends où tu en étais.'] },
  { id: 'traction', g: 'sport', d: 'tractions', nom: 'Première traction', dit: 'De zéro à une vraie traction.', duree: '8 semaines', n: 24, mot: 'séances', apres: 'planche', mat: 'tractions', explique: ['3 petites séances par semaine.', 'Tu te suspends, tu descends lentement, puis tu montes.', 'Toujours un jour de repos entre deux séances.'] },
  { id: 'km', g: 'marche', photo: 'route', nom: '100 km', dit: 'En marchant ou en courant.', duree: 'À ton rythme', n: 100, mot: 'km', apres: 'eau', explique: ['Chaque sortie notée dans l’appli compte.', 'Il n’y a pas de date de fin.'] },
  { id: 'eau', g: 'sante', photo: 'eau', nom: '7 jours d’eau', dit: 'Bois assez, 7 jours.', duree: '7 jours', n: 7, mot: 'jours', apres: 'maison', explique: ['Le jour compte quand ton eau est au bout.', 'Les 7 jours n’ont pas besoin de se suivre.'] },
  { id: 'reveil', g: 'sante', d: 'squats', nom: 'Réveil actif', dit: '3 minutes pour se réveiller.', duree: '10 matins', n: 10, mot: 'matins', apres: 'ecran', explique: ['Des mouvements tout doux, montrés un par un.', 'Un réveil par jour, avant midi si tu peux.'] },
  { id: 'ecran', g: 'sante', photo: 'etoiles', nom: 'Soir sans téléphone', dit: 'Une heure avant de dormir.', duree: '7 soirs', n: 7, mot: 'soirs', apres: 'reveil', explique: ['Pose ton téléphone une heure avant de dormir.', 'Le lendemain, dis si tu as réussi.'] },
  { id: 'maison', g: 'sante', photo: 'assiette', nom: 'Repas fait maison', dit: 'Même tout simple.', duree: '7 repas', n: 7, mot: 'repas', apres: 'km', explique: ['Un repas cuisiné à la maison, par toi ou avec quelqu’un.', 'Un repas par jour au plus.'] },
];
export const COURT = Object.fromEntries(COURTS.map(c => [c.id, c]));
export const commencer = (id, j = M.jour()) => { E().courts[id] = { de: j, j: {}, ok: null }; M.garder(); }, arreter = id => { delete E().courts[id]; M.garder(); };
export const commence = id => !!E().courts[id];
export function etatCourt(id, auj = M.jour()) {
  const x = E().courts[id], C = COURT[id]; if (!x) return null; const fait = id === 'km' ? km(x.de, auj) : id === 'eau' ? COMPTES.eau.f(x.de, auj) : id === 'ecran' ? Object.keys(E().ecran).filter(j => j >= x.de && j <= auj).length : Object.keys(x.j).length, L = Object.keys(x.j).sort(), hier = M.ajout(auj, -1);
  const repos = id === 'planche' ? !!x.j[hier] && !!x.j[M.ajout(auj, -2)] : id === 'traction' ? !!x.j[hier] : false; return { ...x, id, C, fait: x.ok ? C.n : Math.min(fait, C.n), v: x.ok ? 1 : fait / C.n, auj: !!x.j[auj], repos, dernier: L.at(-1) || null };
}
export const secPlanche = k => 20 + Math.round(100 * Math.min(19, k) / 19 / 5) * 5;   // 20 s, puis un peu plus à chaque fois, jusqu'à 120 s
export const nivTraction = k => [1, 1, 2, 2, 2, 3, 3, 3][Math.min(7, Math.floor(k / 3))];
export const noter = (id, j = M.jour(), v = 1) => { const x = E().courts[id]; if (x) { x.j[j] = v; M.garder(); } };
// ---------- ce qui vient d'être gagné : une seule fois chacun ----------
const don = c => { const K = E().cartes; if (K.recus[c]) return false; K.recus[c] = 1; K.paquets++; return true; };
// la carte rare du mois : une carte Lave, Or ou Légende qu'on n'a pas encore
export function carteRare(cle, rnd = Math.random) { const K = E().cartes; if (K.recus[cle]) return null; K.recus[cle] = 1; const L = CARTES.filter(c => c.r >= 3 && !K.a[c.id]); if (!L.length) { K.paquets++; return null; } const c = L[Math.floor(rnd() * L.length)]; K.a[c.id] = 1; return c; }
export function actualiser(auj = M.jour()) {
  const F = [], an = auj.slice(0, 4); if (E().anniv !== an && estAnniversaire(E().naissance, auj)) { E().anniv = an; const c = carteRare('anniv-' + an); F.push({ t: 'anniv', titre: 'Bon anniversaire !', texte: c ? 'Une carte rare, rien que pour toi.' : 'Un paquet de cartes, rien que pour toi.', carte: c }); }
  for (const m in E().mois) { const x = etatMois(m, auj); if (!x.ok && x.fait >= x.but) { E().mois[m].ok = auj; F.push({ t: 'mois', titre: defiMois(m).nom, texte: 'Tu es allé au bout. Une carte rare est à toi.', carte: carteRare('mois-' + m) }); } }
  for (const id in E().courts) { const x = etatCourt(id, auj); if (!x.ok && x.v >= 1) { E().courts[id].ok = auj; don(`court-${id}-${x.de}`); F.push({ t: 'court', id, titre: x.C.nom, texte: 'Défi réussi. Tu gagnes un paquet de cartes.' }); } }
  const r = etatRoute(auj); if (r) { let v = 0; for (let i = 1; i <= r.i; i++) if (don(`ville-${i}`)) v = i; if (v) F.push({ t: 'route', titre: VILLES[v][0], texte: v === VILLES.length - 1 ? 'Tu as traversé la France.' : `Tu es arrivé à ${VILLES[v][0]}. Tu gagnes un paquet de cartes.` }); if (r.v >= 1 && !E().route.ok) E().route.ok = auj; }
  const S = duelSemaine(auj); if (S.gagne && don('contre-' + S.l)) F.push({ t: 'contre', titre: 'Tu t’es dépassé', texte: 'Ta semaine bat la précédente. Tu gagnes un paquet de cartes.' });
  if (F.length) M.garder(); return F;
}
