// Le programme de 8 semaines : règles pures, sans écran. Une même réponse donne toujours la même séance.
import { DOUX, ECHELLES, echelleDe } from './mouvements.js';
export const BUTS = { perte: ['Perdre du poids', 'Tout le corps, du souffle et de la marche'], muscle: ['Prendre du muscle', 'Des mouvements lents et plus durs'], forme: ['Être en forme et avoir du souffle', 'Moitié souffle, moitié force'], reprise: ['Reprendre en douceur', 'Debout, court et doux'], souple: ['Être plus souple', 'Étirements et mobilité'], pompe: ['Réussir ma première pompe', 'Une marche après l’autre'], traction: ['Réussir ma première traction', 'Dos, bras et prise des mains'] };
export const SAIT = { pompes: 'Pompes', squats: 'Squats', tractions: 'Tractions', gainage: 'Planche (gainage)' }, NIVS = ['Pas encore', 'Quelques-uns', 'Facile'];
export const GENES = { g: 'Genoux', d: 'Dos', e: 'Épaules', p: 'Poignets', s: 'Vite essoufflé', a: 'Je préfère rester assis' };
export const MATERIEL = { mur: 'Un mur libre', chaise: 'Une chaise solide', table: 'Une table solide', elastique: 'Un élastique', barre: 'Une barre de traction', barres: 'Des barres parallèles' };
export const ETAPES8 = ['Départ', 'Base', 'Montée', 'Solide'], SEMAINES = 8, JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
export const etape8 = sem => Math.min(3, Math.floor((sem - 1) / 2)), ordre = L => [...L].sort((a, b) => (a || 7) - (b || 7));
const borne = (x, a, b) => Math.min(b, Math.max(a, x)), hasard = g => () => { g = Math.imul(g ^ g >>> 15, 2246822507) + 0x6d2b79f5 | 0; g ^= g >>> 13; return (g >>> 0) / 4294967296; };
export const doux = R => R.sante === true || R.but === 'reprise', assis = R => R.gene.includes('a');
// un exercice est-il permis à cette personne ? Rien de ce qu'elle dit ne pas savoir faire, rien qui touche une gêne.
export function permis(P, c) {
  const M = DOUX[c], R = P.rep; if (!M || P.exclus.includes(c)) return false; if (R.gene.some(x => M.non.includes(x))) return false; if (assis(R) !== !!M.assis) return false; if (M.mat && !R.mat.includes(M.mat)) return false; if (M.saut && (R.calme || R.sante || R.but === 'reprise')) return false;
  if (M.sait && R.sait[M.sait[0]] < M.sait[1] && !acquis(P, c)) return false; if (R.sante && !(M.g === 'mob' || M.g === 'etire' || M.leger)) return false; return true;
}
// une marche gagnée grâce au programme ouvre la suivante, même si la personne ne savait pas la faire au départ
const acquis = (P, c) => { const e = echelleDe(c); return !!e && P.rep.sait[e === 'dips' ? 'pompes' : e] !== undefined && (P.crans[e] || 0) + depart(P, e) >= ECHELLES[e].indexOf(c); };
export function depart(P, e) { const s = P.rep.sait[e === 'dips' ? 'pompes' : e] ?? 0; return { pompes: [0, 2, 4], squats: [0, 2, 3], tractions: [0, 1, 3], gainage: [0, 1, 2], dips: [-9, 0, 1] }[e][s]; }
export function marcheDe(P, e, sem = P.sem) {   // la marche de l'échelle à faire maintenant : la plus proche en dessous, sinon juste au-dessus
  const L = ECHELLES[e], but = P.rep.but, plus = (but === 'pompe' && e === 'pompes') || (but === 'traction' && e === 'tractions') ? etape8(sem) : etape8(sem) >= 2 ? 1 : 0, s = P.rep.sait[e === 'dips' ? 'pompes' : e] ?? 0;
  const max = s === 0 && but !== 'pompe' && but !== 'traction' ? L.length - 2 : L.length - 1, v = Math.min(max, depart(P, e) + plus + (P.crans[e] || 0)); if (v < -3) return null;
  const libre = c => { const M = DOUX[c], R = P.rep; return !P.exclus.includes(c) && !R.gene.some(x => M.non.includes(x)) && !assis(R) && (!M.mat || R.mat.includes(M.mat)) && !R.sante; };
  for (let i = Math.max(0, v); i >= 0; i--) if (libre(L[i])) return L[i]; for (let i = Math.max(0, v) + 1; i <= Math.min(L.length - 2, Math.max(0, v) + 2); i++) if (libre(L[i])) return L[i]; return null;
}
// ---------- la semaine ----------
export const ZONES = { tout: ['Tout le corps', 'Un peu de tout chaque semaine'], haut: ['Surtout le haut du corps', 'Bras, épaules, pectoraux et dos'], bas: ['Surtout les jambes et les fessiers', 'Squats, fentes et ponts'] };
export const aZone = R => !R.sante && ['perte', 'muscle', 'forme'].includes(R.but);
const FOYERS = { perte: ['bas', 'souffle', 'haut'], muscle: ['haut', 'bas', 'tire'], forme: ['souffle', 'haut', 'bas'], reprise: ['debout', 'mob', 'souffle'], souple: ['mob', 'souple', 'mob'], pompe: ['pompe', 'bas', 'pompe'], traction: ['traction', 'bas', 'traction'] };
export const NOMF = { bas: 'Jambes et fesses', haut: 'Haut du corps', tire: 'Dos et bras', souffle: 'Souffle', debout: 'Tout debout', mob: 'Mobilité', souple: 'Étirements', pompe: 'Vers la première pompe', traction: 'Vers la première traction', assis: 'Assis' };
export const DUR = { bas: ['bas'], haut: ['pousse', 'dips', 'tire'], tire: ['tire'], pompe: ['pousse'], traction: ['tire'] };
export const memesMuscles = (a, b) => (DUR[a] || []).some(x => (DUR[b] || []).includes(x));
export function foyers(R) {   // un foyer par jour choisi ; jamais les mêmes muscles deux jours de suite, dimanche-lundi compris
  if (R.sante) return R.jours.map((_, i) => ['mob', 'souple'][i % 2]); const J = ordre(R.jours).map(x => x || 7), F = aZone(R) && R.zone === 'haut' ? ['haut', 'bas', 'haut'] : aZone(R) && R.zone === 'bas' ? ['bas', 'haut', 'bas'] : FOYERS[R.but], suit = (a, b) => (b - a + 7) % 7 === 1, L = [];
  const special = ['pompe', 'traction'].includes(R.but); let i = 0;
  J.forEach((j, k) => { const avant = k && suit(J[k - 1], j) ? L[k - 1] : null, apres = k === J.length - 1 && k && suit(j, J[0]) ? L[0] : null, va = f => !(avant && memesMuscles(avant, f)) && !(apres && memesMuscles(apres, f)); let C = special ? [F[0], 'bas', 'souffle'] : [0, 1, 2].map(x => F[(i + x) % 3]).concat('souffle', 'mob'); if (special && L.filter(x => x === F[0]).length >= 3) C = ['bas', 'souffle', 'mob']; const f = C.find(va) || 'mob'; L.push(f); i++; });
  return L;
}
// combien de temps : effort et repos selon l'étape, le but, l'essoufflement et le ressenti
export function rythme(P, sem = P.sem) {
  const R = P.rep, e = etape8(sem), c = P.cran; let eff = 25 + e * 5 + c * 5, rep = 25 - e * 2; if (R.but === 'muscle') rep += 10; if (R.but === 'reprise' || R.sante) { eff -= 5; rep += 5; } if (R.but === 'souple') rep = 10; if (c > 2) rep -= (c - 2) * 3;
  eff = borne(eff, 20, 50); rep = borne(rep, 10, 40); if (R.gene.includes('s')) { eff = 20; rep = 40; } return { eff, rep };
}
const melanger = (L, r) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
function candidats(P, foyer, sem, r) {   // exercices de la séance, dans l'ordre : on alterne les familles pour laisser les muscles souffler
  const R = P.rep, ok = c => permis(P, c), tous = Object.keys(DOUX).filter(ok), de = (...g) => melanger(tous.filter(c => g.includes(DOUX[c].g) && !echelleDe(c)), r), m = e => { const c = marcheDe(P, e, sem); return c ? [c] : []; };
  const S = de('souffle').sort((a, b) => R.but === 'reprise' ? !!DOUX[b].leger - !!DOUX[a].leger : 0), G = [...m('gainage'), ...de('gainage')], B = [...m('squats'), ...de('bas')], H = [...m('pompes'), ...m('dips')], T = m('tractions'), O = de('mob'), E = de('etire');
  if (R.sante) return tisser(foyer === 'souple' ? [E, O] : [O, E, S.filter(c => DOUX[c].leger)]);
  if (assis(R)) { const A = de('pousse'); return tisser(R.but === 'souple' ? [E, O, S] : foyer === 'souffle' ? [S, B, O, A] : foyer === 'bas' ? [B, S, O] : [A, B, S, O]); }
  const suspendu = R.but === 'traction' && !R.gene.includes('e') && R.mat.includes('barre') && !P.exclus.includes('tsuspendu') ? ['tsuspendu'] : [], hautDoux = de('mob').filter(c => ['presse', 'ouvre', 'cercles'].includes(c));
  return { bas: () => tisser([B, S, G]), haut: () => tisser([H.concat(hautDoux), T.length ? T.concat(G) : G, S]), tire: () => tisser([T.concat(['ouvre'].filter(ok)), G, S]), souffle: () => tisser([S, G.slice(0, 2), S.slice(2)]), debout: () => tisser([S, O, B.filter(c => DOUX[c].leger || echelleDe(c))]), mob: () => tisser([O, E, G.filter(c => DOUX[c].leger)]), souple: () => tisser([E, O]), pompe: () => tisser([m('pompes'), G, m('pompes').length ? [plusBas(P, 'pompes', sem)].filter(Boolean).concat(hautDoux) : hautDoux]), traction: () => tisser([T.length ? T : ['ouvre'].filter(ok), G, suspendu.concat(['ouvre', 'epaules'].filter(ok))]) }[foyer]();
}
const plusBas = (P, e, sem) => { const c = marcheDe(P, e, sem), L = ECHELLES[e]; for (let i = L.indexOf(c) - 1; i >= 0; i--) if (permis(P, L[i])) return L[i]; return null; };
const tisser = P => { const L = [], n = Math.max(...P.map(x => x.length), 0); for (let i = 0; i < n; i++) for (const p of P) if (p[i] && !L.includes(p[i])) L.push(p[i]); return L; };
// une séance complète : échauffement, exercices, retour au calme
export function seance(P, sem = P.sem, num = P.num, { foyer = null, essai = 0 } = {}) {
  const R = P.rep, F = foyers(R), f = foyer || F[num - 1], r = hasard(sem * 7919 + num * 104729 + essai * 31 + (P.tour || 0) * 17), { eff, rep } = rythme(P, sem), A = assis(R), ok = c => permis(P, c);
  const ech = R.temps === 5 ? 60 : R.temps === 10 ? 75 : 120, court = P.court ? .7 : 1, total = R.temps * 60 * court, budget = total - ech - 60 - 10;
  let L = candidats(P, f, sem, r).map(c => P.rempl[c] && ok(P.rempl[c]) ? P.rempl[c] : c).filter((c, i, T) => T.indexOf(c) === i); if (L.length < 3) L = tisser([L, Object.keys(DOUX).filter(c => ok(c) && ['souffle', 'mob', 'etire'].includes(DOUX[c].g) && (!echelleDe(c)))]);
  if (essai) { const t = L.slice(1), d = essai % Math.max(1, t.length); L = [L[0], ...t.slice(d), ...t.slice(0, d)]; }
  const places = Math.max(3, Math.floor((budget + rep) / (eff + rep + .2))), k = borne(places <= 5 ? places : Math.ceil(places / 2), Math.min(3, L.length), Math.min(8, L.length)), choix = L.slice(0, k), items = [];
  const lent = R.but === 'muscle' ? 1.25 : 1; for (let i = 0; i < places; i++) { const c = choix[i % k], M = DOUX[c]; items.push({ c, s: M.max ? Math.min(M.max, eff) : eff, r: i ? rep : 10, partie: 1, lent: M.neg || M.g === 'souffle' ? 1 : lent }); }
  const chaud = (A ? ['aepaules', 'amarche', 'aouvre', 'atalons'] : ['marche', 'epaules', 'hanches', 'cercles', 'pointe', 'ouvre', 'cote']).filter(c => ok(c)), nE = Math.max(3, Math.round(ech / 15.7)), W = []; const ch = melanger(chaud.slice(1), r); for (let i = 0; i < nE; i++) W.push({ c: i ? ch[(i - 1) % ch.length] : chaud[0], s: 15, partie: 0 });
  const et = melanger(Object.keys(DOUX).filter(c => ok(c) && DOUX[c].g === 'etire'), r), re = et.length ? et : ['aouvre', 'ouvre', 'epaules', 'aepaules'].filter(ok), Z = re.slice(0, 3).map((c, i) => ({ c, s: 20, r: i ? 0 : 6, partie: 2 })); if (Z.length === 1) Z[0].s = 40; else if (Z.length === 2) Z.forEach(z => { z.s = 28; });
  return { sem, num, foyer: f, items: [...W, ...items, ...Z], exos: choix, tours: Math.ceil(places / k), eff, rep, minutes: Math.max(1, Math.round((W.reduce((a, x) => a + x.s + .7, 0) + items.reduce((a, x) => a + x.s + x.r + .4, 0) + Z.reduce((a, x) => a + x.s + (x.r || 0) + .7, 0)) / 60)) };
}
const signe = S => S.exos.join();
export function laSeance(P, sem = P.sem, num = P.num, o = {}) {   // jamais deux fois exactement la même séance dans la semaine
  const deja = []; for (let n = 1; n < num; n++) { let S, e = 0; do S = seance(P, sem, n, { essai: e }); while (deja.includes(signe(S)) && ++e < 14); deja.push(signe(S)); }
  let S, e = 0; do S = seance(P, sem, num, { ...o, essai: e }); while (deja.includes(signe(S)) && ++e < 14); return S;
}
// par quoi remplacer un exercice : même famille d'abord, puis une famille voisine
export const remplacants = (P, c) => { const g = DOUX[c].g, V = { pousse: ['pousse', 'dips', 'mob'], dips: ['pousse', 'mob'], tire: ['tire', 'gainage', 'mob'], bas: ['bas', 'souffle'], gainage: ['gainage', 'mob'], souffle: ['souffle', 'bas'], mob: ['mob', 'etire'], etire: ['etire', 'mob'] }[g]; const niv = x => { const e = echelleDe(x); if (!e) return true; const m = marcheDe(P, e); return m && ECHELLES[e].indexOf(x) <= ECHELLES[e].indexOf(m); }; return V.flatMap(v => Object.keys(DOUX).filter(x => x !== c && DOUX[x].g === v && permis(P, x) && niv(x))).slice(0, 6); };
// ---------- après la séance : une seule chose change, et on dit pourquoi ----------
export const nouveau = (rep, jour, prec = null) => ({ id: 'p' + jour.replace(/-/g, ''), rep, debut: jour, tour: prec ? (prec.tour || 0) + 1 : 0, sem: 1, num: 1, cran: prec ? prec.cran + 1 : 0, crans: prec ? { ...prec.crans } : {}, facile: 0, court: 0, exclus: prec ? [...prec.exclus] : [], rempl: {}, bouge: [], faits: [], marche: prec ? [...prec.marche] : [], msg: '', reprise: '', fini: null });
export function noter(P, { jour, avis, complet, sec, S }) {   // avis : -1 trop dur, 0 bien, 1 trop facile
  const R = P.rep, court = P.court; P.faits.push({ j: jour, s: P.sem, n: P.num, a: avis, c: complet ? 1 : 0, t: Math.round(sec), f: S.foyer, x: S.exos.length }); P.court = 0; let msg = ''; const ech = [...new Set(S.exos.map(echelleDe).filter(Boolean))];
  if (avis > 0) { P.facile++; if (P.facile >= 2) { P.facile = 0; const e = ech.find(x => { const c = marcheDe(P, x), t = { ...P, crans: { ...P.crans, [x]: (P.crans[x] || 0) + 1 } }; return c && marcheDe(t, x) !== c && ECHELLES[x].indexOf(marcheDe(t, x)) > ECHELLES[x].indexOf(c); }), y = rythme(P); if (y.eff >= 40 && e || R.gene.includes('s') && e) { const a = marcheDe(P, e); P.crans[e] = (P.crans[e] || 0) + 1; msg = `Tu as trouvé ça facile deux fois. ${DOUX[a].nom} devient : ${DOUX[marcheDe(P, e)].nom.toLowerCase()}.`; } else if (P.cran < 5 && !R.gene.includes('s')) { P.cran++; const z = rythme(P); msg = z.eff > y.eff ? `Tu as trouvé ça facile deux fois : ${z.eff - y.eff} secondes de plus par exercice.` : z.rep < y.rep ? `Tu as trouvé ça facile deux fois : ${y.rep - z.rep} secondes de repos en moins.` : 'Tu es au maximum du programme. Bravo.'; } else msg = 'Tu es au maximum du programme. Bravo.'; } else msg = 'Noté. Encore une fois « Trop facile », et la suite devient plus dure.'; }
  else { P.facile = 0; if (avis < 0) { const y = rythme(P); if (P.cran > -3) P.cran--; const z = rythme(P); if (z.eff < y.eff) msg = `C’était dur : ${y.eff - z.eff} secondes de moins par exercice.`; else { const e = ech.find(x => { const c = marcheDe(P, x), t = { ...P, crans: { ...P.crans, [x]: (P.crans[x] || 0) - 1 } }; return c && ECHELLES[x].indexOf(marcheDe(t, x)) < ECHELLES[x].indexOf(c) && marcheDe(t, x); }); if (e) { const a = marcheDe(P, e); P.crans[e] = (P.crans[e] || 0) - 1; msg = `C’était dur. ${DOUX[a].nom} devient : ${DOUX[marcheDe(P, e)].nom.toLowerCase()}.`; } else { P.court = 1; msg = 'C’était dur : la prochaine séance est plus courte.'; } } } else msg = court ? 'Bien. La prochaine séance reprend sa durée normale.' : 'Parfait. On garde le même rythme.'; }
  if (!complet) { P.court = 1; if (avis >= 0) msg = 'Tu t’es arrêté avant la fin : la prochaine séance est plus courte.'; }
  const n = R.jours.length; if (++P.num > n) { P.num = 1; P.sem++; } if (P.sem > SEMAINES) { P.sem = SEMAINES; P.num = n; P.fini = jour; } P.msg = msg; return msg;
}
const ecart = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export function reprendre(P, auj) {   // après une absence : même semaine, sans reproche ; plus de 2 semaines : un peu plus bas
  if (P.fini) return ''; const d = P.faits.at(-1)?.j || P.debut, n = ecart(d, auj); if (n <= 7 || P.reprise > d) return ''; P.reprise = auj; P.facile = 0; if (n > 14) { P.cran = Math.max(-3, P.cran - 1); P.num = 1; return P.msg = 'Content de te revoir. On reprend un peu plus bas, puis on remonte.'; }
  P.num = 1; return P.msg = 'Content de te revoir. On reprend la même semaine, tranquillement.';
}
// ---------- quel jour ----------
const plus = (s, n) => { const [a, m, d] = s.split('-').map(Number), x = new Date(a, m - 1, d + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }, joursem = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d).getDay(); };
export const prevu = (P, j) => { const v = P.bouge.find(b => b[1] === j); if (v) return true; if (P.bouge.some(b => b[0] === j)) return false; return P.rep.jours.includes(joursem(j)); };
export const faitLe = (P, j) => P.faits.some(f => f.j === j);
export function prochaine(P, auj) { for (let i = faitLe(P, auj) ? 1 : 0; i < 15; i++) { const j = plus(auj, i); if (prevu(P, j)) return j; } return auj; }
export function duJourProg(P, auj) {   // la séance à faire, avec une version douce si hier a déjà travaillé les mêmes muscles
  const h = P.faits.find(f => f.j === plus(auj, -1)), S = laSeance(P); if (h && memesMuscles(h.f, S.foyer)) { const T = laSeance(P, P.sem, P.num, { foyer: 'mob' }); T.adouci = 'Hier, tu as travaillé les mêmes muscles. Aujourd’hui, on fait plus doux.'; return T; } return S;
}
export function deplacer(P, de, a) { const L = P.bouge.filter(b => b[0] !== de && b[1] !== de && b[0] >= plus(de, -20)), o = P.bouge.find(b => b[1] === de)?.[0] || de; if (o !== a) L.push([o, a]); P.bouge = L; }
export const libres = (P, de, auj) => [...Array(7)].map((_, i) => plus(auj, i)).filter(j => j !== de && !prevu(P, j) && !faitLe(P, j));
export function resume(R) { const L = [`${R.jours.length} jours par semaine, ${R.temps} minutes`, BUTS[R.but][0], ...(aZone(R) && R.zone && R.zone !== 'tout' ? [ZONES[R.zone][0]] : []), R.sante ? 'Mobilité douce seulement' : R.calme ? 'Sans sauts, sans bruit' : R.but === 'reprise' || R.gene.some(x => 'gesa'.includes(x)) ? 'Sans sauts' : 'Avec quelques sauts'], g = R.gene.filter(x => 'gdep'.includes(x)).map(x => GENES[x].toLowerCase()); L.push(R.gene.includes('a') ? 'Tout se fait assis' : g.length ? `${g.length > 1 ? g.slice(0, -1).join(', ') + ' et ' + g.at(-1) : g[0]} ménagé${g.length === 1 && g[0] === 'dos' ? '' : g.length === 1 && g[0] === 'épaules' ? 'es' : 's'}`.replace(/^./, x => x.toUpperCase()) : R.gene.includes('s') ? 'Efforts courts, longs repos' : 'Tout le corps, sans gêne'); return L; }
// ---------- ce qui est gardé dans le téléphone, vérifié à chaque ouverture ----------
const dat = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) ? s : null, ent = (x, a, b, d = a) => Number.isFinite(+x) ? borne(Math.round(+x), a, b) : d;
export function repPropre(o) { if (!o || !BUTS[o.but]) return null; const J = Array.isArray(o.jours) ? ordre([...new Set(o.jours.filter(x => Number.isInteger(x) && x >= 0 && x < 7))]).slice(0, 5) : []; if (J.length < 2) return null; return { but: o.but, sait: Object.fromEntries(Object.keys(SAIT).map(k => [k, ent(o.sait?.[k], 0, 2)])), gene: Object.keys(GENES).filter(k => Array.isArray(o.gene) && o.gene.includes(k)), mat: Object.keys(MATERIEL).filter(k => Array.isArray(o.mat) && o.mat.includes(k)), jours: J, temps: [5, 10, 15].includes(o.temps) ? o.temps : 10, calme: o.calme !== false, sante: o.sante === true, zone: ZONES[o.zone] ? o.zone : 'tout' }; }
export function progPropre(o) {
  const rep = repPropre(o?.rep), debut = dat(o?.debut); if (!rep || !debut) return null; const P = nouveau(rep, debut); if (/^p[\d-]{6,14}$/.test(o.id)) P.id = o.id; P.tour = ent(o.tour, 0, 50); P.sem = ent(o.sem, 1, SEMAINES); P.num = ent(o.num, 1, rep.jours.length); P.cran = ent(o.cran, -3, 9, 0); for (const e in ECHELLES) { const v = ent(o.crans?.[e], -5, 5, 0); if (v) P.crans[e] = v; } P.facile = ent(o.facile, 0, 1); P.court = o.court ? 1 : 0; P.exclus = (Array.isArray(o.exclus) ? o.exclus : []).filter(c => DOUX[c]).slice(0, 40); for (const c in o.rempl || {}) if (DOUX[c] && DOUX[o.rempl[c]]) P.rempl[c] = o.rempl[c];
  P.bouge = (Array.isArray(o.bouge) ? o.bouge : []).filter(b => Array.isArray(b) && dat(b[0]) && dat(b[1])).map(b => [b[0], b[1]]).slice(-20); P.faits = (Array.isArray(o.faits) ? o.faits : []).filter(f => f && dat(f.j)).map(f => ({ j: f.j, s: ent(f.s, 1, 8), n: ent(f.n, 1, 5), a: ent(f.a, -1, 1, 0), c: f.c ? 1 : 0, t: ent(f.t, 0, 4000), f: NOMF[f.f] ? f.f : 'mob', x: ent(f.x, 0, 8) })).slice(-60); P.marche = [...new Set((Array.isArray(o.marche) ? o.marche : []).filter(dat))].sort().slice(-400); P.msg = typeof o.msg === 'string' ? o.msg.slice(0, 200) : ''; P.reprise = dat(o.reprise) || ''; P.fini = dat(o.fini); return P;
}
