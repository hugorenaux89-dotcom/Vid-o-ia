// Les trois fonctions de Ravigo + qui marchent dans le téléphone : les menus de la semaine, le bilan du mois, le style du personnage.
import * as M from './memoire.js';
import * as Plus from './abonnement.js';
import * as S from './sante.js';
import { ALIMENTS, FILTRES, RECETTES, quantite } from './aliments.js';
import { CLES, DISCIPLINES, NIVEAUX, compter } from './niveaux.js';
import { COULEUR } from './themes.js';
import { enAction } from './vues.js';
import { calme } from './seance.js';
import { $, $$, IR, boite, dateFr, esc, info, logo, montrer, pl, retour, rond, vib, vivre } from './ui.js';
const E = () => M.etat, maj = s => s[0].toUpperCase() + s.slice(1), hasard = g => () => { g = g * 16807 % 2147483647; return (g - 1) / 2147483646; };
// ---------- les menus : 7 jours, 3 repas, avec les recettes de l'appli. Jamais de calories imposées ----------
const lundiDe = j => M.ajout(j, -((M.semaine(j) + 6) % 7)), MOM = ['Matin', 'Midi', 'Soir'];
export function faireMenus(filtres, graine) {
  const h = hasard(1 + graine % 2147483646), bon = RECETTES.map((r, i) => i).filter(i => filtres.every(f => RECETTES[i].f[f])), L = [], vu = {};
  for (let j = 0; j < 7; j++) { const J = []; for (const s of [0, 1, 2]) { const C = bon.filter(i => RECETTES[i].m.includes(s) && !J.includes(i)); if (!C.length) { J.push(null); continue; } const note = i => (vu[i] || 0) * 10 + (L[j - 1]?.includes(i) ? 25 : 0) + h() * 6; const c = C.map(i => [note(i), i]).sort((a, b) => a[0] - b[0])[0][1]; vu[c] = (vu[c] || 0) + 1; J.push(c); } L.push(J); }
  return L;
}
export function menus(revenir, y = 0) {
  const auj = M.jour(), l = lundiDe(auj); let N = E().menus; if (!N || N.l !== l) { N = E().menus = { l, g: Math.floor(Math.random() * 1e9) + 1, n: N?.n || 1, L: faireMenus(E().filtres, Math.floor(Math.random() * 1e9)) }; M.garder(); }
  const refaire = () => { N.L = faireMenus(E().filtres, Math.floor(Math.random() * 1e9)); M.garder(); }, ici = () => menus(revenir, scrollY), id = (M.semaine(auj) + 6) % 7;
  montrer('menus', `<div class="page">${retour('Retour')}<h1>Mes menus</h1><p class="doux" style="margin:8px 0 14px">Semaine du ${dateFr(l, { day: 'numeric', month: 'long' })}. Touche un plat pour voir la recette.</p><div class="puces fil" role="group" aria-label="Filtres">${FILTRES.map(([k, n]) => `<button class="puce" data-f="${k}" aria-pressed="${E().filtres.includes(k)}">${n}</button>`).join('')}</div>
  ${N.L.map((J, j) => `<section class="carte menu-j ${j === id ? 'ici' : ''}"><h2>${maj(dateFr(M.ajout(l, j), { weekday: 'long' }))}${j === id ? '<small>Aujourd’hui</small>' : ''}</h2>${J.map((i, s) => `<div class="ligne"><button class="plat-m" data-r="${i ?? ''}" ${i === null ? 'disabled' : ''}><small>${MOM[s]}</small>${i === null ? 'Ce que tu veux' : RECETTES[i].n}</button><button class="retour sup-r" data-ch="${j}-${s}" aria-label="Changer ce plat">${IR.deux}</button></div>`).join('')}</section>`).join('')}
  <label class="ligne" style="margin-top:14px"><span>Pour combien de personnes ?</span><span class="pas-n"><button data-np="-1" aria-label="Une de moins">−</button><b>${N.n}</b><button data-np="1" aria-label="Une de plus">+</button></span></label>
  <div class="pile" style="margin-top:16px"><button class="btn" id="cs">Ma liste de courses</button><button class="btn second" id="re">Changer toute la semaine</button></div><p class="doux petit-p">Mange à ta faim : les quantités sont un point de départ. En cas d’allergie, vérifie les étiquettes.</p></div>`, { onglet: 'nutri' });
  if (y) scrollTo(0, y); $('#r').onclick = () => revenir(); $$('[data-f]').forEach(b => b.onclick = () => { const F = E().filtres, k = b.dataset.f, i = F.indexOf(k); i < 0 ? F.push(k) : F.splice(i, 1); refaire(); ici(); });
  $$('[data-r]').forEach(b => b.onclick = () => voirRecette(+b.dataset.r, N.n)); $$('[data-ch]').forEach(b => b.onclick = () => { const [j, s] = b.dataset.ch.split('-').map(Number), C = RECETTES.map((r, i) => i).filter(i => RECETTES[i].m.includes(s) && E().filtres.every(f => RECETTES[i].f[f]) && !N.L[j].includes(i)); if (!C.length) return info('Pas d’autre plat avec ces filtres.'); const a = N.L[j][s]; N.L[j][s] = C.find(i => i > (a ?? -1)) ?? C[0]; M.garder(); vib(10); ici(); });
  $$('[data-np]').forEach(b => b.onclick = () => { N.n = Math.min(6, Math.max(1, N.n + +b.dataset.np)); M.garder(); ici(); }); $('#re').onclick = () => { refaire(); menus(revenir); }; $('#cs').onclick = () => liste(() => menus(revenir));
}
function voirRecette(i, n) { const r = RECETTES[i]; boite(`<div class="pile"><h2>${r.n}</h2><p class="doux">${r.min} min, pour ${pl(n, 'personne')}</p><div>${r.ing.map(([x, q]) => `<p class="paire"><span>${ALIMENTS[x].n}</span><b>${quantite(ALIMENTS[x], q * n)}</b></p>`).join('')}</div><ol class="etapes-n">${r.et.map(t => `<li>${t}</li>`).join('')}</ol><button class="btn second" data-non>Fermer</button></div>`); }
function liste(revenir) {
  const N = E().menus, Q = {}; for (const J of N.L) for (const i of J) if (i !== null) for (const [x, q] of RECETTES[i].ing) Q[x] = (Q[x] || 0) + q * N.n; const A = N.a ??= [];
  montrer('menus', `<div class="page">${retour('Mes menus')}<h1>Ma liste</h1><p class="doux" style="margin:8px 0 14px">Pour 7 jours et ${pl(N.n, 'personne')}. Coche ce que tu as.</p><section class="carte">${Object.keys(Q).map(x => `<label class="ligne achat"><input type="checkbox" data-x="${x}" ${A.includes(+x) ? 'checked' : ''}><span>${ALIMENTS[x].n}<small>${quantite(ALIMENTS[x], Math.ceil(Q[x] * 2) / 2)}</small></span></label>`).join('')}</section><p class="doux petit-p">Riz, pâtes et lentilles : poids cuits.</p></div>`, { onglet: 'nutri' });
  $('#r').onclick = revenir; $$('[data-x]').forEach(e => e.onchange = () => { const x = +e.dataset.x; N.a = (N.a || []).filter(a => a !== x).concat(e.checked ? x : []); M.garder(); });
}
// ---------- le bilan du mois : ce qui a été fait, à côté du mois d'avant. Rien sur le corps ----------
export function calculMois(m) {   // m : '2027-01'
  const de = k => k.startsWith(m), somme = o => Object.entries(o).filter(([k]) => de(k)).reduce((s, [, n]) => s + n, 0), P = {}; for (const [j, o] of Object.entries(E().parJour)) if (de(j)) for (const [d, n] of Object.entries(o)) P[d] = (P[d] || 0) + n;
  const eau = Object.entries(E().boire).filter(([k]) => de(k)), nuits = Object.entries(E().nuits).filter(([k]) => de(k)).map(([, n]) => S.dormi(n)).filter(Boolean), logos = CLES.flatMap(d => Object.entries(M.D(d).gagnes).filter(([, j]) => typeof j === 'string' && de(j)).map(([n]) => [d, +n]));
  return { seances: E().jours.filter(de).length, P, eauJ: eau.filter(([, n]) => n >= E().reglages.eauBut).length, repas: Object.entries(E().repas).filter(([k]) => de(k)).reduce((s, [, L]) => s + new Set(L.map(x => x.s)).size, 0), pas: somme(E().pas), nuit: nuits.length ? Math.round(nuits.reduce((a, b) => a + b, 0) / nuits.length) : 0, logos, sports: Object.entries(E().sorties.filter(s => de(s.j)).reduce((o, x) => { const q = o[x.sp] ??= { sp: x.sp, m: 0, s: 0 }; q.m += x.m; q.s += x.s; return o; }, {})).map(([, q]) => q).sort((a, b) => b.s - a.s) };
}
const moisAvant = m => { const [a, b] = m.split('-').map(Number); return b === 1 ? `${a - 1}-12` : `${a}-${String(b - 1).padStart(2, '0')}`; };
export function bilanMois(revenir, m = M.jour().slice(0, 7)) {
  const x = calculMois(m), av = moisAvant(m), y = calculMois(av), [a, b] = m.split('-').map(Number), nj = new Date(a, b, 0).getDate(), nomM = k => dateFr(k + '-15', { month: 'long' }), cemois = m === M.jour().slice(0, 7), prem = [E().debut, ...E().jours, ...Object.keys(E().boire), ...Object.keys(E().repas)].filter(Boolean).sort()[0]?.slice(0, 7), ayait = y.seances + y.repas + y.eauJ > 0;
  const dif = (p, q) => !ayait ? '' : p > q ? `${p - q} de plus qu’en ${nomM(av)}` : p === q ? `Pareil qu’en ${nomM(av)}` : `${q} en ${nomM(av)}`;
  montrer('bilanm', `<div class="page">${retour('Retour')}<h1>${maj(nomM(m))}</h1><p class="doux" style="margin:6px 0 14px">${cemois ? 'Le mois en cours.' : 'Le mois en entier.'}</p>
  <section class="carte rond-l">${rond(x.seances / Math.max(1, Math.round(nj * .55)), COULEUR.sport, 104, 12, `<b>${x.seances}</b><small>${x.seances > 1 ? 'jours' : 'jour'}</small>`)}<div><b class="titre">${x.seances ? 'Jours de sport' : 'Ton mois commence'}</b><p class="doux">${x.seances ? dif(x.seances, y.seances) || 'C’est ton premier mois.' : 'Une séance, et le rond se remplit.'}</p></div></section>
  <div class="trois"><div class="tuile">${rond(x.eauJ / nj, COULEUR.eau, 64, 7, IR.goutte)}<b>${x.eauJ}</b><small>jours d’eau</small></div><div class="tuile">${rond(x.repas / (nj * 3), COULEUR.repas, 64, 7, IR.feuille)}<b>${x.repas}</b><small>repas notés</small></div><div class="tuile">${rond(x.nuit / 540, COULEUR.nuit, 64, 7, IR.lune)}<b>${x.nuit ? S.dureeDite(x.nuit) : '–'}</b><small>par nuit</small></div></div>
  <section class="carte" style="margin-top:14px"><h2>Mes mouvements</h2>${Object.keys(x.P).length || x.sports.length ? CLES.filter(d => x.P[d]).map(d => `<p class="paire"><span>${DISCIPLINES[d].nom}</span><b>${compter(d, 0, x.P[d])}</b></p>`).join('') : '<p class="doux">Rien de noté ce mois-ci.</p>'}${x.sports.map(q => `<p class="paire"><span>${esc(S.nomSport(q.sp))}</span><b>${S.dite(S.mesure(q))}</b></p>`).join('')}${x.pas ? `<p class="paire"><span>Pas</span><b>${x.pas.toLocaleString('fr-FR')}</b></p>` : ''}</section>
  ${x.logos.length ? `<section><h2>Logos gagnés</h2><div class="logos-m">${x.logos.slice(0, 12).map(([d, n]) => `<img src="${logo(d, n, true)}" width="96" height="96" alt="${NIVEAUX[n - 1].nom}, ${DISCIPLINES[d].nom}">`).join('')}</div></section>` : ''}
  <div class="deux" style="margin-top:18px"><button class="btn second" id="av" ${prem && av >= prem ? '' : 'disabled'}>${maj(nomM(av))}</button><button class="btn second" id="ap" ${cemois ? 'disabled' : ''}>${cemois ? 'Suivant' : maj(nomM(suivant(m)))}</button></div><button class="btn" id="pa" style="margin-top:12px" ${x.seances + x.repas + x.eauJ ? '' : 'disabled'}>Partager mon mois</button></div>`, { onglet: 'moi' });
  $('#r').onclick = () => revenir(); $('#av').onclick = () => bilanMois(revenir, av); $('#ap').onclick = () => bilanMois(revenir, suivant(m)); $('#pa').onclick = () => partagerMois({ titre: maj(dateFr(m + '-15', { month: 'long', year: 'numeric' })), L: [[String(x.seances), x.seances > 1 ? 'jours de sport' : 'jour de sport'], [String(x.eauJ), 'jours d’eau'], [String(x.repas), 'repas notés'], ...(x.logos.length ? [[String(x.logos.length), x.logos.length > 1 ? 'logos gagnés' : 'logo gagné']] : [])] });
}
const suivant = m => { const [a, b] = m.split('-').map(Number); return b === 12 ? `${a + 1}-01` : `${a}-${String(b + 1).padStart(2, '0')}`; };
let partagerMois = () => {}; export const surPartage = f => { partagerMois = f; };
// ---------- le style du personnage : 10 matières ----------
export const NOMS_STYLES = ['Statue', 'Pierre', 'Braise', 'Cuivre', 'Acier', 'Feu', 'Bronze', 'Chrome', 'Néon', 'Lave', 'Or'];
export function styles(revenir) {
  let n = Plus.style(), d = 'pompes'; const D = ['pompes', 'squats', 'tractions', 'abdos', 'dips'];
  montrer('styles', `<div class="page">${retour('Retour')}<h1>Le style du personnage</h1><div class="loupe-m st"><div class="vie" id="z"></div></div><p class="titre centre" id="nom" aria-live="polite">${NOMS_STYLES[n]}</p><div class="puces long" role="group" aria-label="Exercice" style="margin:12px 0">${D.map(k => `<button class="puce" data-d="${k}" aria-pressed="${k === d}">${DISCIPLINES[k].nom}</button>`).join('')}</div><div class="styles-g" role="group" aria-label="Style">${NOMS_STYLES.map((t, i) => `<button data-st="${i}" aria-pressed="${i === n}"><i class="st-${i}"></i><small>${t}</small></button>`).join('')}</div><p class="doux petit-p">Il change dans les séances et dans les démonstrations.</p></div>`, { onglet: 'moi' });
  $('#r').onclick = () => revenir(); let A, f = enAction(d, calme()); vivre($('#z'), 5, t => f(t), '', { fps: 40, douce: true }).then(x => { A = x; });
  $$('.puces [data-d]').forEach(b => b.onclick = () => { d = b.dataset.d; f = enAction(d, calme()); $$('.puces [data-d]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $$('[data-st]').forEach(b => b.onclick = () => { n = +b.dataset.st; Plus.choisirStyle(n); $('#nom').textContent = NOMS_STYLES[n]; $$('[data-st]').forEach(x => x.setAttribute('aria-pressed', x === b)); vib(12); A?.style(n); });
}
