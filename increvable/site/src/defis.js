// Les défis, sans écran : le défi du mois, le boss du dimanche, la traversée de la France, toi contre toi et les défis courts. Un jour raté n'efface rien, le repos compte, et tout reste dans le téléphone.
import { estAnniversaire } from './age.js';
import * as M from './memoire.js';
import { bloc, defiAMoi } from './plus.js'; import { SPORTS } from './sports.js'; import { CREER, DUREES, mienPropre } from './defispropres.js'; import { refuse } from './comprendre.js'; export { CREER, DUREES };
import { CARTES } from './donnees90.js'; import { gains, bonnes } from './jeux.js';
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
  { id: 'cinquante', g: 'sport', d: 'pompes', nom: '50 pompes d’affilée', dit: 'Une seule série, un peu plus longue à chaque fois.', duree: '8 semaines', n: 24, mot: 'séances', apres: 'squats', explique: ['24 séances, une seule série à chaque fois.', 'Tu commences doucement et tu finis à 50.', 'Un jour de repos entre deux séances. Genoux au sol, c’est permis.'] },
  { id: 'squats', g: 'sport', d: 'squats', nom: '30 jours de squats', dit: 'Jusqu’à 40 squats d’affilée.', duree: '30 jours', n: 20, mot: 'séances', apres: 'ventre', explique: ['20 séances de moins d’une minute.', 'Deux jours de squats, puis un jour de repos.', 'Un jour raté ? Tu reprends où tu en étais.'] },
  { id: 'ventre', g: 'sport', d: 'abdos', nom: '10 séances d’abdos', dit: '45 secondes, jamais la même.', duree: 'À ton rythme', n: 10, mot: 'séances', apres: 'planche', explique: ['Une séance de 45 secondes, à ton niveau.', 'Une par jour au plus.'] },
  { id: 'chaise', g: 'sport', d: 'squats', nom: 'La chaise', dit: 'Dos au mur, jusqu’à 2 minutes.', duree: '30 jours', n: 20, mot: 'chaises', apres: 'squats', explique: ['Dos collé au mur, cuisses à plat, comme sur une chaise.', '20 fois, de 20 secondes à 2 minutes.', 'Deux jours de chaise, puis un jour de repos.'] },
  { id: 'chanson', g: 'sport', d: 'squats', nom: 'Toute la chanson', dit: 'Des squats au rythme de la musique.', duree: '6 chansons', n: 6, mot: 'chansons', apres: 'chaise', explique: ['6 musiques, de plus en plus longues. La dernière dure presque une minute.', 'Un squat à chaque temps fort. Tu peux descendre moins bas.', 'Une par jour au plus.'] },
  { id: 'cinqsports', g: 'sport', photo: 'sports', nom: '5 sports différents', dit: 'Vélo, foot, natation, danse…', duree: 'Un mois pour essayer', n: 5, mot: 'sports', apres: 'dehors', explique: ['Chaque nouveau sport noté dans l’appli compte une fois.', 'Même 10 minutes, même pour rire.', 'Plus d’un mois ? Ce n’est pas grave, ça compte encore.'] },
  { id: 'pas8', g: 'marche', photo: 'marche', nom: '7 jours à 8 000 pas', dit: 'Environ 1 h 20 de marche, en plusieurs fois.', duree: '7 jours', n: 7, mot: 'jours', apres: 'dehors', explique: ['Le jour compte quand tu notes 8 000 pas ou plus.', 'Les 7 jours n’ont pas besoin de se suivre.'] },
  { id: 'dehors', g: 'marche', photo: 'route', nom: '10 sorties dehors', dit: 'Marche, course, vélo, roller…', duree: 'À ton rythme', n: 10, mot: 'sorties', apres: 'km', explique: ['Chaque sortie dehors notée dans l’appli compte.', 'Longue ou courte, c’est pareil.'] },
  { id: 'km', g: 'marche', photo: 'route', nom: '100 km', dit: 'En marchant ou en courant.', duree: 'À ton rythme', n: 100, mot: 'km', apres: 'eau', explique: ['Chaque sortie notée dans l’appli compte.', 'Il n’y a pas de date de fin.'] },
  { id: 'eau', g: 'sante', photo: 'eau', nom: '7 jours d’eau', dit: 'Bois assez, 7 jours.', duree: '7 jours', n: 7, mot: 'jours', apres: 'maison', explique: ['Le jour compte quand ton eau est au bout.', 'Les 7 jours n’ont pas besoin de se suivre.'] },
  { id: 'reveil', g: 'sante', d: 'squats', nom: 'Réveil actif', dit: '3 minutes pour se réveiller.', duree: '10 matins', n: 10, mot: 'matins', apres: 'ecran', explique: ['Des mouvements tout doux, montrés un par un.', 'Un réveil par jour, avant midi si tu peux.'] },
  { id: 'ecran', g: 'sante', photo: 'etoiles', nom: 'Soir sans téléphone', dit: 'Une heure avant de dormir.', duree: '7 soirs', n: 7, mot: 'soirs', apres: 'reveil', explique: ['Pose ton téléphone une heure avant de dormir.', 'Le lendemain, dis si tu as réussi.'] },
  { id: 'maison', g: 'sante', photo: 'assiette', nom: 'Repas fait maison', dit: 'Même tout simple.', duree: '7 repas', n: 7, mot: 'repas', apres: 'km', explique: ['Un repas cuisiné à la maison, par toi ou avec quelqu’un.', 'Un repas par jour au plus.'] },
  { id: 'coucher', g: 'sante', photo: 'etoiles', nom: '7 nuits à l’heure', dit: 'Couche-toi à la même heure.', duree: '7 nuits', n: 7, mot: 'nuits', apres: 'ecran', explique: ['Choisis ton heure, et garde-la 7 nuits.', 'Le lendemain, dis si tu as réussi.'] },
  { id: 'soda', g: 'sante', photo: 'eau', nom: '7 jours sans soda', dit: 'De l’eau à la place.', duree: '7 jours', n: 7, mot: 'jours', apres: 'fruits', explique: ['Un jour sans soda, c’est un jour gagné.', 'Les 7 jours n’ont pas besoin de se suivre.'] },
  { id: 'fruits', g: 'sante', photo: 'legumes', nom: '7 jours de fruits et légumes', dit: '3 portions par jour, ou plus.', duree: '7 jours', n: 7, mot: 'jours', apres: 'maison', explique: ['Le jour compte à partir de 3 portions notées. L’idéal, c’est 5.', 'Les 7 jours n’ont pas besoin de se suivre.'] },
  { id: 'etire7', g: 'sante', photo: 'reveil', nom: 'S’étirer 7 jours', dit: 'Quelques minutes par jour.', duree: '7 jours', n: 7, mot: 'jours', apres: 'calme', explique: ['L’athlète te montre, tu fais comme lui.', 'Ça tire un peu, mais ça ne fait jamais mal.'] },
  { id: 'calme', g: 'sante', photo: 'calme', nom: '7 jours de calme', dit: '2 minutes pour respirer.', duree: '7 jours', n: 7, mot: 'jours', apres: 'bonnes', explique: ['Assieds-toi et suis le rond.', 'Une fois par jour, quand tu veux.'] },
  { id: 'bonnes', g: 'sante', photo: 'etoiles', nom: '3 bonnes choses', dit: 'Écris ce qui t’a plu aujourd’hui.', duree: '7 soirs', n: 7, mot: 'soirs', apres: 'etire7', explique: ['Trois petites choses, même toutes simples.', 'Personne d’autre ne les lit. Elles restent dans ton téléphone.'] },
  { id: 'nouveau', g: 'sante', photo: 'legumes', nom: 'Un goût nouveau', dit: 'Un fruit ou un légume jamais goûté.', duree: '4 semaines', n: 4, mot: 'goûts', apres: 'fruits', explique: ['Un nouveau par semaine.', 'Tu n’aimes pas ? Ça compte quand même. Tu as goûté.'] },
];
export const COURT = Object.fromEntries(COURTS.map(c => [c.id, c]));
// une série qui grandit : on part de la moitié de son record, et on garde ce départ
const MONTE = { cinquante: [5, 25, 50], squats: [10, 25, 40] };
export const commencer = (id, j = M.jour()) => { const g = MONTE[id]; E().courts[id] = { de: j, j: {}, ok: null, ...(g ? { b: Math.min(g[1], Math.max(g[0], Math.round(M.D(COURT[id].d).record / 2))) } : {}) }; M.garder(); }, arreter = id => { delete E().courts[id]; M.garder(); };
export const commence = id => !!E().courts[id];
export function etatCourt(id, auj = M.jour()) {
  const x = E().courts[id], C = COURT[id]; if (!x) return null; const fait = id === 'km' ? km(x.de, auj) : id === 'eau' ? COMPTES.eau.f(x.de, auj) : id === 'ecran' ? Object.keys(E().ecran).filter(j => j >= x.de && j <= auj).length : id === 'pas8' ? jours(x.de, auj).filter(j => (E().pas[j] || 0) >= 8000).length : id === 'fruits' ? jours(x.de, auj).filter(j => (E().fruits[j] || 0) >= 3).length : id === 'dehors' ? E().sorties.filter(s => s.j >= x.de && s.j <= auj && SPORTS[s.sp].f === 0).length : id === 'cinqsports' ? new Set(E().sorties.filter(s => s.j >= x.de && s.j <= auj).map(s => s.sp)).size : id === 'etire7' ? COMPTES.etire.f(x.de, auj) : id === 'bonnes' ? jours(x.de, auj).filter(bonnes).length : Object.keys(x.j).length, L = Object.keys(x.j).sort(), hier = M.ajout(auj, -1);
  const repos = ['planche', 'squats', 'chaise'].includes(id) ? !!x.j[hier] && !!x.j[M.ajout(auj, -2)] : ['traction', 'cinquante'].includes(id) ? !!x.j[hier] : false; return { ...x, id, C, fait: x.ok ? C.n : Math.min(fait, C.n), v: x.ok ? 1 : fait / C.n, auj: id === 'etire7' ? !!E().etires[auj] : id === 'bonnes' ? bonnes(auj) : id === 'nouveau' ? !!x.j[lundi(auj)] : !!x.j[auj], repos, dernier: L.at(-1) || null };
}
export const secPlanche = k => 20 + Math.round(100 * Math.min(19, k) / 19 / 5) * 5;   // 20 s, puis un peu plus à chaque fois, jusqu'à 120 s
export const nivTraction = k => [1, 1, 2, 2, 2, 3, 3, 3][Math.min(7, Math.floor(k / 3))];
export const noter = (id, j = M.jour(), v = 1) => { const x = E().courts[id]; if (x) { x.j[j] = v; M.garder(); } };
export const serieCourt = (id, k) => { const [, , but] = MONTE[id], b = E().courts[id]?.b || MONTE[id][0], n = COURT[id].n - 1; return Math.round(b + (but - b) * Math.min(k, n) / n); };
// des répétitions toutes simples, toujours en moins d'une minute
export const nomReps = d => ({ pompes: 'pompes', squats: 'squats', tractions: 'tractions', dips: 'dips', abdos: 'secondes' })[d];
export const repsChanson = k => 14 + 2 * Math.min(5, k);   // 6 chansons, de 14 à 24 squats
const BASE = { pompes: 'B', squats: 'S', tractions: 'T', dips: 'D' }, VITE = { pompes: 2.2, squats: 2.3, tractions: 4.4, dips: 2.6 };
export const serieDe = (d, n) => d === 'abdos' ? { d, temps: [['P', n]] } : { d, suite: BASE[d].repeat(n), tempo: Math.min(VITE[d], 54 / n), tempoFin: Math.min(VITE[d], 54 / n), tenir: 2 };
// la taille d'une série, selon le niveau : mieux vaut plusieurs petites séries bien faites
export const tailleSerie = d => { const n = M.D(d).niveau || 1; return d === 'abdos' ? Math.min(60, 20 + 5 * n) : d === 'tractions' ? Math.max(1, Math.min(10, n - 2)) : 5 * Math.min(4, Math.ceil(n / 2.5)); };
// ---------- une pompe de plus chaque jour, pendant un an ----------
// Rien n'est compté à part : ce sont les vraies pompes de chaque jour. Un jour raté ne recule pas, on refait le même nombre
export const AN = 365, somme = k => k * (k + 1) / 2, PALIERS = [7, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, AN];
export const partirAn = (j = M.jour()) => { E().an = { de: j, ok: null }; M.garder(); }, arreterAn = () => { E().an = null; M.garder(); };
export function etatAn(auj = M.jour()) {
  const x = E().an; if (!x) return null; let k = 0, la = false; for (let j = x.de, i = 0; j <= auj && k < AN && i < 4000; j = M.ajout(j, 1), i++) { la = (E().parJour[j]?.pompes || 0) > k; if (la) k++; if (j !== auj) la = false; }
  const but = la || k >= AN ? k : k + 1, fait = E().parJour[auj]?.pompes || 0; return { ...x, k, auj: la, but, fait, reste: la || k >= AN ? 0 : but - fait, v: k / AN, total: somme(k), palier: PALIERS.find(p => p > k) || AN };
}
// ---------- mes défis à moi : une chose par jour, pendant 7 à 100 jours ----------
const MIEN = { pompes: 'pompes', squats: 'squats', tractions: 'tractions', dips: 'dips', planche: 'abdos' };
export const litresDe = cl => `${(cl / 100).toLocaleString('fr-FR')} L`, discDe = q => MIEN[q] || null;
export const ditQuantite = (q, n) => q === 'eau' ? `${litresDe(n)} d’eau` : q === 'planche' ? `${dureeS(n)} de planche` : q === 'pas' ? `${nb(n)} pas` : q === 'pied' ? `${ditKm(n / 10)} à pied` : COMPTES[q].dit(n);
// un défi à soi peut demander plusieurs choses. Le nom reste court : deux choses, ou la première et le compte des autres
export const parties = x => [{ q: x.q, n: x.n, nom: x.nom }, ...(x.plus || [])], ditPartie = p => p.q === 'libre' ? p.nom : ditQuantite(p.q, p.n), doux = t => /^(?:\p{Lu}\p{Ll}|[ÀÉÊ]\p{Ll})/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
export function nomMien(x) { const P = parties(x).map(ditPartie), jour = x.sem || parties(x).some(p => p.q === 'libre') ? '' : ' par jour'; if (x.pl) return `${ditQuantite(x.q, x.pl.n)} de plus par ${x.pl.t === 7 ? 'semaine' : 'jour'}`; if (P.length === 1) return P[0] + jour; const t = [P[0], ...P.slice(1).map(doux)], long = t.slice(0, -1).join(', ') + ' et ' + t.at(-1) + jour; return long.length <= 44 ? long : `${P[0]} et ${P.length - 1} autre${P.length > 2 ? 's' : ''} chose${P.length > 2 ? 's' : ''}`; }
export const faitJour = (q, j = M.jour()) => q === 'pas' ? E().pas[j] || 0 : q === 'eau' ? E().boire[j] || 0 : q === 'pied' ? Math.round(km(j, j) * 10) : E().parJour[j]?.[MIEN[q]] || 0;
export const mien = id => E().miens.find(x => x.id === id);
export function creerMien(o, j = M.jour()) { const x = mienPropre(o); if (!x) return null; const m = { id: 'm' + Date.now().toString(36) + E().miens.length, ...x, de: j, j: {}, ok: null }; E().miens.push(m); M.garder(); return m.id; }
export const arreterMien = id => { E().miens = E().miens.filter(x => x.id !== id); M.garder(); };
// ce qu'il faut pour la première chose après k jours réussis, quand le défi monte petit à petit
const besoin = (x, k) => x.pl ? Math.min(CREER[x.q][1], x.n + x.pl.n * Math.floor(k / x.pl.t)) : x.n;
export function etatMien(x, auj = M.jour()) {
  const P = parties(x), L = (j, k) => P.map((p, i) => { const n = i ? p.n : besoin(x, k), a = p.q === 'libre' ? (x.j[j] >> i) & 1 : faitJour(p.q, j); return { ...p, i, n, a, ok: p.q === 'libre' ? !!a : a >= n, reste: p.q === 'libre' ? 0 : Math.max(0, n - a) }; }), bon = (j, k) => L(j, k).every(p => p.ok), lun = lundi(auj); let k = 0, hier = 0, sem = 0;
  for (const j of jours(x.de, auj)) { if (j === auj) hier = k; if (k < x.jours && bon(j, k)) { k++; if (j >= lun) sem++; } } const f = x.ok ? x.jours : k, T = L(auj, hier), une = T.find(p => !p.ok) || T[0];
  return { ...x, nomD: nomMien(x), fait: f, v: f / x.jours, auj: T.every(p => p.ok), P: T, une, a: une.a, reste: une.reste, semF: sem, fois: x.sem ? 'fois' : 'jour', dernier: x.pl ? besoin(x, x.jours - 1) : 0 };
}
const nu = t => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); export const meme = (a, b) => nu(a).includes(nu(b));
export const cocherMien = (x, i, j = M.jour()) => { const v = (x.j[j] || 0) ^ (1 << i); if (v) x.j[j] = v; else delete x.j[j]; M.garder(); };
// 3 petits défis à la fois, pas plus : mieux vaut en finir un que d'en commencer dix
export const MAX = 3, petits = () => [...COURTS.filter(c => E().courts[c.id] && !E().courts[c.id].ok).map(c => ({ t: 'court', id: c.id, nom: c.nom })), ...E().miens.filter(x => !x.ok).map(x => ({ t: 'mien', id: x.id, nom: nomMien(x) }))], plein = () => petits().length >= MAX;
// ---------- le défi du jour : 7 faits, un paquet ----------
export function defiJour(auj = M.jour()) { const J = defiAMoi(auj), n = E().defis.length, fait = E().defis.includes(auj); return { J, n, fait, ici: fait && n % 7 === 0 ? 7 : n % 7 }; }
// ---------- défier un ami : le défi tient dans un petit code, rien ne passe par un serveur ----------
export const codeDefi = c => c.t === 'an' ? 'defi-an' : c.t === 'court' ? `defi-c-${c.id}` : (x => x.plus || x.sem || x.pl ? `defi-x-${x.jours}-${x.sem || 0}-${x.pl ? x.pl.n : 0}${x.pl?.t === 7 ? 's' : 'j'}-${encodeURIComponent(parties(x).map(p => p.q === 'libre' ? 'libre~' + p.nom.replace(/ /g, '_') : `${p.q}~${p.n}`).join('~~'))}` : `defi-m-${x.q}-${x.n}-${x.jours}${x.q === 'libre' ? '-' + encodeURIComponent(x.nom.replace(/ /g, '_')) : ''}`)(mien(c.id));
export function decoderDefi(txt) {
  let t = String(txt || ''); try { t = decodeURIComponent(t); } catch {}
  const z = /defi-x-(\d{1,3})-(\d)-(\d{1,4})([js])-([^\n]{1,500})/.exec(t); if (z) { const P = z[5].split('~~').slice(0, 6).map(p => { const [q, v = ''] = p.split('~'); return q === 'libre' ? { q, nom: v.replace(/_/g, ' ') } : { q, n: parseInt(v, 10) }; }), o = mienPropre({ ...P[0], plus: P.slice(1), jours: +z[1], sem: +z[2], pl: +z[3] ? { n: +z[3], t: z[4] === 's' ? 7 : 1 } : null }); return o && !parties(o).some(p => refuse(p.nom)) ? { t: 'mien', o, nom: nomMien(o) } : null; }
  const m = /defi-(an(?![a-z])|c-([a-z0-9]{2,12})|m-([a-z]{2,10})-(\d{1,6})-(\d{1,3})(?:-([^\n]{1,120}))?)/.exec(t); if (!m) return null; if (m[1] === 'an') return { t: 'an', nom: 'Une pompe de plus' };
  if (m[2]) return Object.hasOwn(COURT, m[2]) ? { t: 'court', id: m[2], nom: COURT[m[2]].nom } : null; const o = mienPropre({ q: m[3], n: +m[4], jours: +m[5], nom: (m[6] || '').replace(/_/g, ' ') }); return o && !refuse(o.nom) ? { t: 'mien', o, nom: nomMien(o) } : null;
}
// ---------- ce qui vient d'être gagné : une seule fois chacun ----------
const don = c => { const K = E().cartes; if (K.recus[c]) return false; K.recus[c] = 1; K.paquets++; return true; };
// la carte rare du mois : une carte Lave, Or ou Légende qu'on n'a pas encore
export function carteRare(cle, rnd = Math.random) { const K = E().cartes; if (K.recus[cle]) return null; K.recus[cle] = 1; const L = CARTES.filter(c => c.r >= 3 && !K.a[c.id]); if (!L.length) { K.paquets++; return null; } const c = L[Math.floor(rnd() * L.length)]; K.a[c.id] = 1; return c; }
export function actualiser(auj = M.jour()) {
  const F = [], an = auj.slice(0, 4); if (E().anniv !== an && estAnniversaire(E().naissance, auj)) { E().anniv = an; const c = carteRare('anniv-' + an); F.push({ t: 'anniv', titre: 'Bon anniversaire !', texte: c ? 'Une carte rare, rien que pour toi.' : 'Un paquet de cartes, rien que pour toi.', carte: c }); }
  for (const m in E().mois) { const x = etatMois(m, auj); if (!x.ok && x.fait >= x.but) { E().mois[m].ok = auj; F.push({ t: 'mois', titre: defiMois(m).nom, texte: 'Tu es allé au bout. Une carte rare est à toi.', carte: carteRare('mois-' + m) }); } }
  for (const id in E().courts) { const x = etatCourt(id, auj); if (!x.ok && x.v >= 1) { E().courts[id].ok = auj; don(`court-${id}-${x.de}`); F.push({ t: 'court', id, titre: x.C.nom, texte: 'Défi réussi. Tu gagnes un paquet de cartes.' }); } }
  for (const x of E().miens) if (!x.ok && etatMien(x, auj).v >= 1) { x.ok = auj; don('mien-' + x.id); F.push({ t: 'mien', titre: 'Tu l’as fait', texte: `${nomMien(x)}, ${x.jours} ${x.sem ? 'fois' : x.jours > 1 ? 'jours' : 'jour'}. Tu gagnes un paquet de cartes.` }); }
  const A = etatAn(auj); if (A && !A.ok) { const P = PALIERS.filter(p => p <= A.k && p < AN && don('an-' + p)).at(-1); if (P) F.push({ t: 'an', titre: `${P} jours`, texte: `${nb(somme(P))} pompes depuis le départ. Tu gagnes un paquet de cartes.` }); if (A.k >= AN) { E().an.ok = auj; F.push({ t: 'an', titre: 'Un an !', texte: `365 jours, ${nb(somme(AN))} pompes. Une carte rare est à toi.`, carte: carteRare('an-fin') }); } }
  { const s = Math.floor(E().defis.length / 7); let g = 0; for (let i = 1; i <= s; i++) if (don('jour7-' + i)) g = i; if (g) F.push({ t: 'jour', titre: '7 défis du jour', texte: 'Tu gagnes un paquet de cartes. On repart pour 7.' }); }
  const r = etatRoute(auj); if (r) { let v = 0; for (let i = 1; i <= r.i; i++) if (don(`ville-${i}`)) v = i; if (v) F.push({ t: 'route', titre: VILLES[v][0], texte: v === VILLES.length - 1 ? 'Tu as traversé la France.' : `Tu es arrivé à ${VILLES[v][0]}. Tu gagnes un paquet de cartes.` }); if (r.v >= 1 && !E().route.ok) E().route.ok = auj; }
  const S = duelSemaine(auj); if (S.gagne && don('contre-' + S.l)) F.push({ t: 'contre', titre: 'Tu t’es dépassé', texte: 'Ta semaine bat la précédente. Tu gagnes un paquet de cartes.' });
  gains(F, don, carteRare, auj); if (F.length) M.garder(); return F;
}
