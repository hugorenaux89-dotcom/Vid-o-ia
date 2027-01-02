// Les défis pour jouer, sans écran : le bingo de la semaine, le défi mystère, les dés, la pyramide, en famille, la tour Eiffel et le défi de saison. Rien n'est perdu quand on rate un jour, et tout reste dans le téléphone.
import * as M from './memoire.js';
import * as D from './defis.js';
import { graine } from './plus.js';
import { bloque } from './bien.js';
import { SPORTS } from './sports.js';
import { HAUTEURS } from './defispropres.js'; export { HAUTEURS };
const E = () => M.etat, nb = n => n.toLocaleString('fr-FR');
const jours = (a, b) => { const L = []; for (let j = a; j <= b && L.length < 400; j = M.ajout(j, 1)) L.push(j); return L; }, melange = (L, r) => { const T = [...L]; for (let i = T.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [T[i], T[k]] = [T[k], T[i]]; } return T; };
// ---------- les petites choses à faire : « vu » quand l'appli le compte toute seule, sinon on coche soi-même ----------
export const PETITS = {
  pompes: { ic: 'muscle', d: 'pompes' }, squats: { ic: 'muscle', d: 'squats' }, planche: { ic: 'muscle', d: 'abdos' },
  eau: { ic: 'goutte', t: 'Boire 1,5 L', vu: j => (E().boire[j] || 0) >= 150 }, pas: { ic: 'pied', t: '6 000 pas', vu: j => (E().pas[j] || 0) >= 6000 }, fruits: { ic: 'pomme', t: '3 fruits et légumes', vu: j => (E().fruits[j] || 0) >= 3 },
  jour: { ic: 'eclair', t: 'Le défi du jour', vu: j => E().defis.includes(j) }, etire: { ic: 'etire', t: 'S’étirer', vu: j => !!E().etires[j] }, bonnes: { ic: 'plume', t: '3 bonnes choses', vu: j => bonnes(j) },
  marche: { ic: 'route', t: 'Marcher 30 minutes' }, calme: { ic: 'air', t: 'Respirer 2 minutes' }, escalier: { ic: 'chemin', t: 'Prendre l’escalier' }, dehors: { ic: 'soleil', t: '10 minutes dehors' }, maison: { ic: 'marmite', t: 'Cuisiner un repas' }, merci: { ic: 'bulle', t: 'Dire merci' }, appel: { ic: 'tel2', t: 'Appeler un proche' },
  range: { ic: 'boite', t: 'Ranger sa chambre' }, danse: { ic: 'note', t: 'Danser sur une chanson' }, lire: { ic: 'livre', t: 'Lire 10 pages' }, rire: { ic: 'visage', t: 'Faire rire quelqu’un' }, pied: { ic: 'calme', t: '30 secondes sur un pied' }, soda: { ic: 'verre', t: 'Un jour sans soda' }, ecran: { ic: 'lune', t: 'Un soir sans téléphone' },
};
const AUTOS = ['eau', 'pas', 'fruits', 'jour', 'etire', 'bonnes'], LIBRES = ['marche', 'calme', 'escalier', 'dehors', 'maison', 'merci', 'appel', 'range', 'danse', 'lire', 'rire', 'pied', 'soda', 'ecran'], EFFORT = ['pompes', 'squats', 'planche'];
export const bonnes = j => (E().mots.bon[j] || []).filter(Boolean).length >= 3;
export const libre = id => LIBRES.includes(id), titreDe = (id, n) => PETITS[id].d ? D.ditQuantite(id, n) : PETITS[id].t;
export const faitEntre = (id, a, b) => jours(a, b).reduce((n, j) => n + (E().parJour[j]?.[PETITS[id].d] || 0), 0);
const vu = (id, n, a, b) => PETITS[id].d ? faitEntre(id, a, b) >= n : PETITS[id].vu ? jours(a, b).some(PETITS[id].vu) : false;
// ---------- le bingo de la semaine : 9 cases, nouvelles chaque lundi ----------
const LIGNES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function tirer(s) { const r = graine('bingo ' + s), e = melange(EFFORT.filter(x => !bloque(PETITS[x].d)), r).slice(0, 2).map(x => [x, 2 * D.tailleSerie(PETITS[x].d)]), a = melange(D.defiJour(s).J ? AUTOS : AUTOS.filter(x => x !== 'jour'), r).slice(0, 3).map(x => [x, 1]), l = melange(LIBRES, r).slice(0, 9 - e.length - a.length).map(x => [x, 1]); return melange([...e, ...a, ...l], r); }
export function bingo(auj = M.jour()) {
  const s = D.lundi(auj); if (E().bingo?.s !== s) E().bingo = { s, g: tirer(s), c: {} }; const B = E().bingo, g = B.g.map(([id, n]) => ({ id, n, t: titreDe(id, n), ic: PETITS[id].ic, libre: libre(id), ok: libre(id) ? !!B.c[id] : vu(id, n, s, auj) }));
  const L = LIGNES.filter(l => l.every(i => g[i].ok)); return { s, g, nb: g.filter(x => x.ok).length, lignes: L, dedans: new Set(L.flat()), plein: L.length === 8, reste: M.joursEntre(auj, M.ajout(s, 6)) };
}
export const cocherBingo = id => { const c = bingo().g && E().bingo.c; if (c[id]) delete c[id]; else c[id] = 1; M.garder(); };
// ---------- le défi mystère : on accepte d'abord, on découvre après. Un par jour, 5 réussis font un paquet ----------
export const PAR_MYST = 5;
export function mystere(auj = M.jour()) { const x = E().myst, f = x?.f || 0, la = x?.j === auj ? x : null, ok = !!la?.ok; return { f, ok, accepte: !!la, ici: ok && f % PAR_MYST === 0 ? PAR_MYST : f % PAR_MYST, ...(la ? { id: la.id, n: la.n, t: titreDe(la.id, la.n), ic: PETITS[la.id].ic, libre: libre(la.id), fait: PETITS[la.id].d ? Math.max(0, faitEntre(la.id, auj, auj) - la.b) : 0 } : {}) }; }
export function accepter(auj = M.jour()) { const r = graine('mystère ' + auj), L = [...EFFORT.filter(x => !bloque(PETITS[x].d)), ...AUTOS, ...LIBRES].filter(x => !['jour', 'soda', 'ecran', 'pas'].includes(x) && !(PETITS[x].vu && PETITS[x].vu(auj))), id = L[Math.floor(r() * L.length)], d = PETITS[id].d; E().myst = { j: auj, id, n: d ? D.tailleSerie(d) : 1, b: d ? faitEntre(id, auj, auj) : 0, ok: 0, f: E().myst?.f || 0 }; M.garder(); return mystere(auj); }
export function finirMystere() { const x = E().myst; if (!x || x.ok || x.j !== M.jour()) return; x.ok = 1; x.f++; M.garder(); }
// ---------- les dés : l'exercice et le nombre au hasard. 7 jours joués font un paquet ----------
export const faces = () => { const L = ['pompes', 'squats', 'abdos', 'dips', 'tractions'].filter(d => M.possible(d) && !bloque(d) && (M.D(d).niveau || !['dips', 'tractions'].includes(d))); return L; };
export const nombreDe = (d, k) => { const n = M.D(d).niveau || 1; return d === 'abdos' ? 10 * k : d === 'tractions' ? Math.max(1, Math.round(k * n / 10)) : k * (n <= 3 ? 2 : n <= 6 ? 3 : 4); };
export function lancerDes(r = Math.random) { const L = faces(); if (!L.length) return null; const d = L[Math.floor(r() * L.length)], k = 1 + Math.floor(r() * 6); return { d, k, n: nombreDe(d, k) }; }
export const desFaits = (auj = M.jour()) => { const n = E().des.length, fait = E().des.includes(auj); return { n, fait, ici: fait && n % 7 === 0 ? 7 : n % 7 }; }, noterDes = (auj = M.jour()) => { if (!E().des.includes(auj)) E().des.push(auj); M.garder(); };
// ---------- la pyramide : 1, 2, 3… jusqu'au sommet, puis on redescend. Le total est le carré du sommet ----------
export const marchePyr = (h, k) => k < h ? k + 1 : 2 * h - 1 - k, totalPyr = h => h * h, conseilPyr = d => { const n = M.D(d).niveau || 1; return d === 'tractions' ? 4 : n <= 3 ? 4 : n <= 5 ? 6 : n <= 7 ? 8 : 10; };
export const pyramide = (auj = M.jour()) => { const x = E().pyr; return x.j === auj && x.k < 2 * x.h - 1 ? { ...x, n: marchePyr(x.h, x.k), total: 2 * x.h - 1 } : null; };
export const partirPyr = (d, h, auj = M.jour()) => { Object.assign(E().pyr, { d, h, k: 0, j: auj }); M.garder(); };
export function monterPyr() { const x = E().pyr; M.ajouter(x.d, marchePyr(x.h, x.k)); x.k++; const fini = x.k >= 2 * x.h - 1; if (fini) x.r[x.d] = Math.max(x.r[x.d] || 0, x.h); M.marquer(); return fini; }
export const arreterPyr = () => { E().pyr.j = null; M.garder(); };
// ---------- en famille : chacun son tour, et tout s'additionne. Personne n'est comparé ----------
export const TOURS = 3, FAMILLE = { squats: ['Squats', 8], pompes: ['Pompes', 5], planche: ['Planche', 15], surprise: ['Surprise', 0] }, SURPRISES = ['8 squats', '5 pompes, genoux au sol si tu veux', '10 sauts sur place', '15 secondes de planche', '10 secondes sur un pied', '10 montées de genoux', 'Danse 15 secondes', '5 squats au ralenti', 'Touche tes pieds 5 fois'];
export const finirFamille = (auj = M.jour()) => { E().fam = auj.slice(0, 7); M.marquer(); };
// ---------- la tour Eiffel : les marches viennent du site de la tour. Un étage d'immeuble, à peu près 18 marches ----------
export const MARCHES = 18, NIVEAUX_T = [['1er étage', 327, 57], ['2e étage', 674, 115], ['Le sommet', 1665, 276]];
export const partirTour = (j = M.jour()) => { E().tour = { de: j, j: {}, ok: null }; M.garder(); }, arreterTour = () => { E().tour = null; M.garder(); };
export const noterEtages = (n, auj = M.jour()) => { const T = E().tour; if (!T) return; const v = Math.min(200, Math.max(0, (T.j[auj] || 0) + n)); if (v) T.j[auj] = v; else delete T.j[auj]; M.garder(); };
export function etatTour(auj = M.jour()) { const T = E().tour; if (!T) return null; const haut = NIVEAUX_T[2][1], et = Object.values(T.j).reduce((a, b) => a + b, 0), m = Math.min(haut, et * MARCHES), i = NIVEAUX_T.filter(x => m >= x[1]).length, a = NIVEAUX_T[i - 1] || ['', 0, 0], b = NIVEAUX_T[i]; return { ...T, m, et, i, vers: b, reste: b ? b[1] - m : 0, v: m / haut, metres: b ? a[2] + (b[2] - a[2]) * (m - a[1]) / (b[1] - a[1]) : a[2], auj: T.j[auj] || 0 }; }
// ---------- le défi de saison : cinq dans l'année, chacun sa carte rare ----------
const fois = f => (a, b) => jours(a, b).filter(f).length, bouge = j => E().jours.includes(j) || E().sorties.some(x => x.j === j), dehors = j => (E().pas[j] || 0) >= 6000 || E().sorties.some(x => x.j === j && SPORTS[x.sp].f === 0);
export const SAISONS = [
  { id: 'hiver', de: '01-01', a: '02-28', nom: 'Défi de l’hiver', d: 'defis', n: 20, q: 'Bouger 20 jours', dit: 'Il fait froid ? On bouge quand même.', f: fois(bouge), explique: 'Le jour compte dès que tu notes une séance ou un sport.' },
  { id: 'printemps', de: '03-01', a: '05-31', nom: 'Défi du printemps', photo: 'marche', n: 20, q: 'Sortir 20 jours', dit: 'Les beaux jours reviennent. Dehors !', f: fois(dehors), explique: 'Le jour compte avec une sortie dehors, ou 6 000 pas.' },
  { id: 'ete', de: '06-01', a: '08-31', nom: 'Défi de l’été', photo: 'eau', n: 30, q: 'Bien boire 30 jours', dit: 'Il fait chaud. Bois assez.', f: (a, b) => D.compte('eau').f(a, b), explique: 'Le jour compte quand ton eau est au bout.' },
  { id: 'rentree', de: '09-01', a: '11-30', nom: 'Défi de la rentrée', photo: 'legumes', n: 25, q: '25 jours de fruits et légumes', dit: 'On reprend les bonnes habitudes.', f: fois(j => (E().fruits[j] || 0) >= 3), explique: 'Le jour compte à partir de 3 portions notées.' },
  { id: 'noel', de: '12-01', a: '12-31', nom: 'Défi de Noël', photo: 'nuit', n: 12, q: 'Bouger 12 jours', dit: 'Une petite séance entre deux fêtes.', f: fois(bouge), explique: 'Le jour compte dès que tu notes une séance ou un sport.' },
];
export const laSaison = (auj = M.jour()) => { const S = SAISONS.findLast(s => auj.slice(5) >= s.de), an = auj.slice(0, 4), fin = S.id === 'hiver' ? M.ajout(an + '-03-01', -1) : an + '-' + S.a; return { ...S, cle: an + '-' + S.id, debut: an + '-' + S.de, fin, reste: M.joursEntre(auj, fin) }; };
// arrivé en cours de saison : le but est réduit aux jours qui restent
export const butSaison = (auj = M.jour()) => { const S = laSaison(auj), t = M.joursEntre(S.debut, S.fin); return S.reste > t * .8 ? S.n : Math.max(1, Math.min(S.reste, Math.round(S.n * S.reste / t))); };
export const partirSaison = (auj = M.jour()) => { E().saisons[laSaison(auj).cle] = { de: auj, n: butSaison(auj), ok: null }; M.garder(); }, arreterSaison = cle => { delete E().saisons[cle]; M.garder(); };
export function etatSaison(auj = M.jour()) { const S = laSaison(auj), x = E().saisons[S.cle]; if (!x) return null; const fait = x.ok ? x.n : Math.min(x.n, S.f(x.de, auj)); return { ...S, ...x, fait, v: fait / x.n, auj: S.f(auj, auj) > 0 }; }
// une saison finie juste avant minuit compte aussi le lendemain
const saisonsPretes = auj => Object.entries(E().saisons).filter(([, x]) => !x.ok).map(([cle, x]) => ({ cle, x, S: laSaison(x.de) })).filter(({ x, S }) => S.f(x.de, auj < S.fin ? auj : S.fin) >= x.n);
// ---------- ce qui vient d'être gagné ----------
export function gains(F, don, carteRare, auj) {
  const s = E().bingo?.s; if (s) { const B = bingo(s === D.lundi(auj) ? auj : M.ajout(s, 6)); if (B.lignes.length && don('bingo-' + s)) F.push({ t: 'bingo', titre: 'Bingo !', texte: 'Une ligne est finie. Tu gagnes un paquet de cartes.' }); if (B.plein && don('bingo9-' + s)) F.push({ t: 'bingo', titre: 'Grille pleine !', texte: 'Les 9 cases de la semaine. Tu gagnes un deuxième paquet.' }); }
  const Y = E().myst; if (Y && !Y.ok && !libre(Y.id) && (PETITS[Y.id].d ? faitEntre(Y.id, Y.j, Y.j) - Y.b >= Y.n : PETITS[Y.id].vu(Y.j))) { Y.ok = 1; Y.f++; M.garder(); }
  const serie = (cle, n, titre) => { let g = 0; for (let i = 1; i <= n; i++) if (don(cle + i)) g = i; if (g) F.push({ t: 'jeu', titre, texte: 'Tu gagnes un paquet de cartes. On repart à zéro.' }); }; serie('myst-', Math.floor((Y?.f || 0) / PAR_MYST), `${PAR_MYST} défis mystère`); serie('des-', Math.floor(E().des.length / 7), '7 jours de dés');
  for (const d in E().pyr.r) { const h = E().pyr.r[d]; if (don(`pyr-${d}-${h}`)) F.push({ t: 'pyr', titre: `Pyramide de ${h}`, texte: `${totalPyr(h)} ${D.nomReps(d)}, jusqu’au sommet et retour. Tu gagnes un paquet de cartes.` }); }
  if (E().fam && don('fam-' + E().fam)) F.push({ t: 'fam', titre: 'Bravo à tous', texte: 'Le défi en famille du mois est fait. Tu gagnes un paquet de cartes.' });
  const T = etatTour(auj); if (T && !T.ok) { let v = 0; for (let i = 1; i <= Math.min(2, T.i); i++) if (don(`tour-${T.de}-${i}`)) v = i; if (v) F.push({ t: 'tour', titre: NIVEAUX_T[v - 1][0], texte: `${nb(NIVEAUX_T[v - 1][1])} marches. Tu gagnes un paquet de cartes.` }); if (T.i >= 3) { E().tour.ok = auj; F.push({ t: 'tour', titre: 'Le sommet !', texte: `${nb(NIVEAUX_T[2][1])} marches. Une carte rare est à toi.`, carte: carteRare(`tour-${T.de}-3`) }); } }
  for (const { cle, x, S } of saisonsPretes(auj)) { x.ok = auj; F.push({ t: 'saison', titre: S.nom, texte: 'Réussi. Une carte rare est à toi.', carte: carteRare('saison-' + cle) }); }
}
