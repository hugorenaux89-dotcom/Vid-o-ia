// Les pages des défis pour jouer : bingo, mystère, dés, pyramide, en famille, tour Eiffel et saison. Une seule chose à faire par page, écrite en grand.
import * as M from './memoire.js';
import * as D from './defis.js';
import * as J from './jeux.js';
import { $, $$, I, IR, pl, dateFr, info, montrer, retour, boite, vib, bruit, rond, photo, grande, enQuittant, ESSAI } from './ui.js';
import { COULEUR } from './themes.js';
import { DISCIPLINES } from './niveaux.js';
import { eclats } from './vie.js';
import { calme } from './seance.js';
import * as Son from './son.js';
import { garde, etirer } from './soin.js'; import { respirer } from './forme.js'; import { mots } from './mots.js'; import * as Pas from './pas.js';
import { defis, chemin, brancherRetour, arreterBoite, revoirDefis } from './pagedefis.js';
import { serie, prochaine, petite, noterEau, noterFruits, lancerJour, PRUDENT } from './defisplus.js';
const E = () => M.etat, nb = n => n.toLocaleString('fr-FR');
// ce qu'on fait pour une petite chose : lancer la série, noter, ou cocher soi-même
export function agir(c, page, reste, fini) {
  const re = () => { page(); revoirDefis(); }, P = J.PETITS[c.id]; if (P.d) { const n = prochaine(P.d, Math.max(1, reste)); return [`Faire ${D.ditQuantite(c.id, n)}`, () => serie(P.d, n, 'Défi', page)]; }
  return { eau: ['Noter mon eau', () => noterEau(re)], pas: ['Noter mes pas', () => Pas.jamaisDemande() ? Pas.demander(re, { avant: page }) : Pas.ouvrir(re)], fruits: ['Noter mes fruits et légumes', () => noterFruits(re)], jour: ['Faire le défi du jour', lancerJour], etire: ['M’étirer', () => etirer(re)], bonnes: ['Les écrire', () => mots(re)], calme: ['Respirer 2 minutes', () => respirer({ revenir: re, duree: 120, fait: fini })] }[c.id] || null;
}
// ---------- le bingo de la semaine ----------
export function pageBingo() {
  const B = J.bingo(), L = B.lignes.length;
  montrer('bingo', `<div class="page">${chemin()}<h1>Bingo de la semaine</h1><p class="doux">${B.plein ? 'Grille pleine. Bravo !' : L ? `${pl(L, 'ligne')}. Et si tu remplissais tout ?` : 'Finis une ligne pour gagner un paquet.'}</p>
  <div class="bingo" role="group" aria-label="${B.nb} cases faites sur 9">${B.g.map((c, i) => `<button data-c="${i}" class="${c.ok ? 'ok' : ''} ${B.dedans.has(i) ? 'lig-b' : ''}" ${c.libre ? `aria-pressed="${c.ok}"` : ''}>${c.ok ? IR.ok : IR[c.ic]}<span>${c.t}</span></button>`).join('')}</div>
  <p class="centre gros-l" style="margin-top:20px">${B.nb} sur 9</p><p class="doux centre">${B.reste > 1 ? `Nouvelle grille dans ${B.reste} jours.` : 'Dernier jour. Nouvelle grille demain.'}</p>
  <ul class="regles court-r"><li>Touche une case pour la cocher ou pour voir quoi faire.</li><li>Une ligne dans tous les sens : un paquet de cartes.</li><li>La grille entière : un deuxième paquet.</li></ul></div>`, { onglet: 'defis' });
  brancherRetour(); $$('[data-c]').forEach(b => b.onclick = () => { const c = B.g[+b.dataset.c], y = scrollY, page = () => { pageBingo(); scrollTo(0, y); }; if (c.libre && c.id !== 'calme') { J.cocherBingo(c.id); vib(25); bruit('pierre', .4); page(); return revoirDefis(); } laCase(c, page); });
}
function laCase(c, page) {
  const lun = D.lundi(), f = J.PETITS[c.id].d ? J.faitEntre(c.id, lun, M.jour()) : 0, A = agir(c, page, c.n - f, () => { if (!J.bingo().g.find(x => x.id === c.id)?.ok) J.cocherBingo(c.id); }), d = boite(`<div class="pile"><h2>${c.t}</h2><p class="doux">${c.ok ? 'C’est fait pour cette semaine.' : J.PETITS[c.id].d ? f ? `Tu en as fait ${D.ditQuantite(c.id, f)}. En plusieurs fois, ça compte.` : 'Dans la semaine, en plusieurs fois si tu veux.' : 'Un seul jour suffit.'}</p>${A && !c.ok ? `<button class="btn" id="ag">${A[0]}</button>` : ''}${c.libre ? `<button class="btn second" id="co">${c.ok ? 'Décocher' : 'Je l’ai fait'}</button>` : ''}<button class="btn lien" data-non>Fermer</button></div>`);
  if (d.querySelector('#ag')) d.querySelector('#ag').onclick = () => { d.close(); A[1](); }; if (d.querySelector('#co')) d.querySelector('#co').onclick = () => { d.close(); J.cocherBingo(c.id); vib(25); page(); revoirDefis(); };
}
// ---------- le défi mystère ----------
export function pageMystere(neuf) {
  regler(); const Y = J.mystere(), A = Y.accepte && !Y.ok ? agir(Y, () => pageMystere(), Y.n - Y.fait, () => J.finirMystere()) : null;
  montrer('mystere', `<div class="page">${chemin()}<h1>Défi mystère</h1><div class="myst ${Y.accepte ? 'vue' : ''} ${neuf && !calme() ? 'tourne' : ''} ${Y.ok ? 'ok' : ''}">${Y.accepte ? `${Y.ok ? IR.ok : IR[Y.ic]}<b>${Y.t}</b>` : '<b class="quoi">?</b>'}</div>
  ${Y.ok ? '<p class="centre gros-l">C’est fait !</p><p class="doux centre">Une nouvelle carte t’attend demain.</p>' : Y.accepte ? `${Y.fait ? `<p class="doux centre">Encore ${D.ditQuantite(Y.id, Math.max(1, Y.n - Y.fait))}.</p>` : ''}${A ? `<button class="btn" id="ag">${A[0]}</button>` : ''}${Y.libre ? `<button class="btn ${A ? 'second' : ''}" id="ok" ${A ? 'style="margin-top:12px"' : ''}>Je l’ai fait</button>` : ''}` : '<p class="doux centre">Tu acceptes d’abord. Tu découvres après.</p><button class="btn" id="go">J’accepte</button>'}
  <div class="carte cinq-m"><div class="seg" role="img" aria-label="${Y.ici} sur ${J.PAR_MYST}">${Array.from({ length: J.PAR_MYST }, (_, i) => `<i class="${i < Y.ici ? 'ok' : ''}"></i>`).join('')}</div><p class="doux">${Y.ici === J.PAR_MYST ? 'Ton paquet est gagné.' : `Encore ${J.PAR_MYST - Y.ici} avant un paquet de cartes.`}</p></div>
  <ul class="regles court-r"><li>Un seul par jour, toujours faisable.</li><li>Pas envie ? Pas grave. Il y en aura un autre demain.</li></ul></div>`, { onglet: 'defis' });
  brancherRetour(); if ($('#go')) $('#go').onclick = () => { J.accepter(); bruit('grave', .5); vib([25, 40, 80]); pageMystere(true); }; if ($('#ag')) $('#ag').onclick = A[1]; if ($('#ok')) $('#ok').onclick = () => { J.finirMystere(); Son.accord(); vib(40); pageMystere(); eclats(50); revoirDefis(); };
}
// une chose notée ailleurs peut finir le défi mystère : on regarde avant de dessiner la page
const regler = () => { const x = E().myst; if (!x || x.ok || x.j !== M.jour() || J.libre(x.id) || !(J.PETITS[x.id].d ? J.mystere().fait >= x.n : J.PETITS[x.id].vu(x.j))) return; J.finirMystere(); setTimeout(revoirDefis, 400); };
// ---------- lance le dé ----------
let jet = null;
const deux = x => `<div class="des" aria-live="polite"><span class="de" id="de1">${x ? `<img src="${photo(x.d, 1)}" alt=""><b>${DISCIPLINES[x.d].nom}</b>` : '<b class="quoi">?</b>'}</span><span class="de" id="de2"><b class="quoi">${x ? x.n : '?'}</b></span></div>`;
export function pageDes() {
  const S = J.desFaits(), dit = jet && D.ditQuantite(jet.d === 'abdos' ? 'planche' : jet.d, jet.n);
  montrer('des', `<div class="page">${chemin()}<h1>Lance les dés</h1>${deux(jet)}${jet ? `<p class="centre gros-l" id="dit">${dit}</p><button class="btn" id="go">Je le fais</button><button class="btn second" id="re" style="margin-top:12px">Relancer</button>` : '<p class="doux centre">Un dé choisit l’exercice. L’autre choisit combien.</p><button class="btn" id="re">Lancer</button>'}
  <div class="carte cinq-m"><div class="seg" role="img" aria-label="${S.ici} jours sur 7">${Array.from({ length: 7 }, (_, i) => `<i class="${i < S.ici ? 'ok' : ''}"></i>`).join('')}</div><p class="doux">${S.ici === 7 ? 'Ton paquet est gagné.' : S.fait ? `Ton jour compte déjà. Encore ${7 - S.ici} avant un paquet.` : `Joue ${7 - S.ici} ${7 - S.ici > 1 ? 'jours' : 'jour'} pour gagner un paquet.`}</p></div>
  <ul class="regles court-r"><li>Le nombre s’adapte à ton niveau.</li><li>Tu peux jouer autant que tu veux. Un jour compte une fois.</li></ul>${PRUDENT}</div>`, { onglet: 'defis' });
  brancherRetour(); $('#re').onclick = () => { const x = J.lancerDes(); if (!x) return info('Tu as mal quelque part : repose-toi aujourd’hui.'); rouler(x); }; if ($('#go')) $('#go').onclick = () => serie(jet.d, jet.n, 'Lance les dés', pageDes, () => { J.noterDes(); jet = null; });
}
function rouler(x) { bruit('pierre', .5); vib([15, 40, 15, 40, 30]); if (calme()) { jet = x; return pageDes(); } $$('.de').forEach(e => e.classList.add('roule')); $('#re').disabled = true; if ($('#go')) $('#go').disabled = true; const t = setTimeout(() => { jet = x; bruit('grave', .5); const y = scrollY; pageDes(); scrollTo(0, y); }, 700); enQuittant(() => clearTimeout(t)); }
// ---------- la pyramide ----------
let choix = null; const QUI_PYR = ['squats', 'pompes', 'dips', 'tractions'];
export function pagePyramide() {
  const X = J.pyramide(); if (X) return gravir(X); const L = QUI_PYR.filter(d => J.faces().includes(d)); if (!choix || !L.includes(choix.d)) choix = L.length ? { d: L[0], h: J.conseilPyr(L[0]) } : null; const c = choix, r = c && E().pyr.r[c.d];
  montrer('pyramide', `<div class="page">${chemin()}<h1>La pyramide</h1><p class="doux">1, puis 2, puis 3… jusqu’au sommet. Et tu redescends.</p>${!c ? '<p class="carte mess">Tu as mal quelque part. Garde la pyramide pour plus tard.</p>' : `${dessin(c.h, -1)}<h2 class="t-l">Quoi ?</h2><div class="puces quatre" role="group" aria-label="Quoi">${L.map(d => `<button class="puce" data-d="${d}" aria-pressed="${d === c.d}">${DISCIPLINES[d].nom}</button>`).join('')}</div>
  <h2 class="t-l">Jusqu’à combien ?</h2><div class="puces quatre" role="group" aria-label="Hauteur">${J.HAUTEURS.map(h => `<button class="puce" data-h="${h}" aria-pressed="${h === c.h}">${h}</button>`).join('')}</div><p class="doux petit-t">${J.totalPyr(c.h)} ${D.nomReps(c.d)} en tout.${c.h === J.conseilPyr(c.d) ? ' C’est bien pour ton niveau.' : ''}${r ? ` Ton record : ${r}.` : ''}</p><button class="btn" id="go">Commencer</button>`}
  <ul class="regles court-r"><li>Tu souffles entre deux marches, aussi longtemps que tu veux.</li><li>Chaque nouveau sommet : un paquet de cartes.</li></ul>${PRUDENT}</div>`, { onglet: 'defis' });
  const re = () => { const y = scrollY; pagePyramide(); scrollTo(0, y); }; brancherRetour(); $$('[data-d]').forEach(b => b.onclick = () => { choix = { d: b.dataset.d, h: J.conseilPyr(b.dataset.d) }; re(); }); $$('[data-h]').forEach(b => b.onclick = () => { c.h = +b.dataset.h; re(); }); if ($('#go')) $('#go').onclick = () => garde([c.d], () => { J.partirPyr(c.d, c.h); bruit('pierre', .6); pagePyramide(); });
}
const dessin = (h, k) => `<div class="pyr" role="img" aria-label="${k < 0 ? `Pyramide de ${h}` : `Marche ${k + 1} sur ${2 * h - 1}`}">${Array.from({ length: 2 * h - 1 }, (_, i) => `<i style="height:${(100 * J.marchePyr(h, i) / h).toFixed(1)}%" class="${i < k ? 'ok' : i === k ? 'ici' : ''}"></i>`).join('')}</div>`;
function gravir(X) {
  const un = X.n > 1 ? D.nomReps(X.d) : { pompes: 'pompe', squats: 'squat', tractions: 'traction', dips: 'dip' }[X.d];
  montrer('pyramide', `<div class="page">${chemin()}<p class="doux centre">Marche ${X.k + 1} sur ${X.total}</p><h1 class="pyr-n">${X.n}<small>${un}</small></h1>${dessin(X.h, X.k)}<button class="btn" id="ok">C’est fait</button><p class="doux centre petit-t">${X.k ? 'Souffle un peu avant de continuer.' : 'Fais-les, puis touche « C’est fait ».'}</p><button class="btn lien" id="stop">Arrêter ici</button></div>`, { onglet: 'defis' });
  brancherRetour(); $('#ok').onclick = () => { const fini = J.monterPyr(); vib(fini ? [40, 60, 160] : 25); bruit(fini ? 'grave' : 'pierre', fini ? .9 : .4); if (!fini) return pagePyramide(); Son.accord(); montrer('pyramide', `<div class="page plein">${grande({ d: X.d, h: 'h1', sur: `Pyramide de ${X.h}`, titre: 'Au sommet !', dit: `${J.totalPyr(X.h)} ${D.nomReps(X.d)}, et te voilà en bas.` })}<div class="pile pousse"><button class="btn" id="a">Continuer</button></div></div>`); $('#a').onclick = () => defis(); eclats(90); revoirDefis(); };
  $('#stop').onclick = () => { J.arreterPyr(); info('Ce que tu as fait compte quand même.'); pagePyramide(); };
}
// ---------- en famille ----------
let F = { n: 3, q: 'squats', t: 0 };
export function pageFamille() {
  F.t = 0; const S = J.FAMILLE[F.q], tot = F.n * J.TOURS * S[1];
  montrer('famille', `<div class="page">${chemin()}<h1>En famille</h1><p class="doux">Un seul téléphone. Chacun son tour, et tout s’additionne.</p><h2 class="t-l">Vous êtes combien ?</h2><div class="puces cinq-p" role="group" aria-label="Combien">${[2, 3, 4, 5, 6].map(n => `<button class="puce" data-n="${n}" aria-pressed="${n === F.n}">${n}</button>`).join('')}</div><h2 class="t-l">Vous faites quoi ?</h2><div class="puces quatre" role="group" aria-label="Quoi">${Object.entries(J.FAMILLE).map(([k, [t]]) => `<button class="puce" data-q="${k}" aria-pressed="${k === F.q}">${t}</button>`).join('')}</div>
  <p class="doux petit-t">${F.q === 'surprise' ? `${J.TOURS} tours chacun, jamais la même chose.` : `${J.TOURS} tours de ${S[1]}${F.q === 'planche' ? ' secondes' : ''} chacun. Ensemble : ${D.ditQuantite(F.q, tot)}.`}</p><button class="btn" id="go">C’est parti</button><ul class="regles court-r"><li>Personne ne perd. On gagne ensemble.</li><li>Chacun fait à son rythme, même un peu moins.</li><li>Une fois par mois, un paquet de cartes.</li></ul></div>`, { onglet: 'defis' });
  const re = () => { const y = scrollY; pageFamille(); scrollTo(0, y); }; brancherRetour(); $$('[data-n]').forEach(b => b.onclick = () => { F.n = +b.dataset.n; re(); }); $$('[data-q]').forEach(b => b.onclick = () => { F.q = b.dataset.q; re(); }); $('#go').onclick = () => { bruit('pierre', .6); tour(Math.floor(Math.random() * 9)); };
}
function tour(dec) {
  const max = F.n * J.TOURS, j = F.t % F.n, S = J.FAMILLE[F.q], quoi = F.q === 'surprise' ? J.SURPRISES[(F.t * 4 + dec) % J.SURPRISES.length] : F.q === 'planche' ? `${S[1]} secondes de planche` : `${S[1]} ${F.q}`;
  montrer('famille', `<div class="page plein centre">${retour('Arrêter')}<p class="doux" style="margin-top:8vh">${j ? `Joueur ${j + 1}, à toi` : 'Joueur 1, à toi'}</p><h1 aria-live="polite" class="fam-q">${quoi}</h1><p class="doux">${F.q === 'planche' || /seconde/.test(quoi) ? 'Les autres comptent à voix haute.' : 'Les autres encouragent.'}</p><div class="pile pousse"><i class="barre" aria-hidden="true"><i style="width:${(100 * F.t / max).toFixed(1)}%"></i></i><p class="doux">Tour ${Math.floor(F.t / F.n) + 1} sur ${J.TOURS}</p><button class="btn" id="ok">C’est fait</button></div></div>`);
  $('#r').onclick = () => pageFamille(); $('#ok').onclick = () => { if (!j && F.q !== 'surprise') M.ajouter(F.q === 'planche' ? 'abdos' : F.q, S[1]); F.t++; vib(25); bruit('pierre', .4); if (F.t < max) return tour(dec); J.finirFamille(); Son.accord(); montrer('famille', `<div class="page plein">${grande({ d: 'sports', h: 'h1', sur: `${F.n} joueurs`, titre: 'Bravo à tous', dit: F.q === 'surprise' ? `${max} petits défis, ensemble.` : `Ensemble : ${D.ditQuantite(F.q, max * S[1])}.` })}<p class="doux petit-t">Seul ce que fait le joueur 1 compte dans ta progression.</p><div class="pile pousse"><button class="btn" id="a">Encore une partie</button><button class="btn lien" id="b">Terminer</button></div></div>`); $('#a').onclick = () => pageFamille(); $('#b').onclick = () => defis(); eclats(90); revoirDefis(); };
}
// ---------- la tour Eiffel ----------
const Y_T = m => 318 - m * .94, SILH = 'M100 4 103 34 107 58 113 130 124 210 139 264 178 318 148 318C143 292 122 279 100 279S57 292 52 318L22 318 61 264 76 210 87 130 93 58 97 34Z';
const laTour = T => { const y = Y_T(T.metres); return `<svg class="tour-e" viewBox="0 0 300 330" role="img" aria-label="${nb(T.m)} marches sur ${nb(1665)}"><defs><clipPath id="ct"><rect x="0" y="${y.toFixed(1)}" width="200" height="${(330 - y).toFixed(1)}"/></clipPath></defs>${['', 'url(#ct)'].map((c, i) => `<g ${c ? `clip-path="${c}"` : ''} class="${i ? 'plein-t' : 'vide-t'}"><path d="${SILH}"/><rect x="88" y="54" width="24" height="7" rx="2"/><rect x="70" y="206" width="60" height="8" rx="2"/><rect x="54" y="260" width="92" height="9" rx="2"/></g>`).join('')}${J.NIVEAUX_T.map(([t, n, h], i) => `<text x="196" y="${(Y_T(h) + 5).toFixed(0)}" class="${T.i > i ? 'ok' : ''}">${t}</text>`).join('')}<circle cx="100" cy="${y.toFixed(1)}" r="8"/></svg>`; };
export function pageTour() {
  const T = J.etatTour(), ici = () => pageTour();
  montrer('tour', `<div class="page">${chemin()}${!T ? `${grande({ d: 'paris', h: 'h1', sur: `${nb(1665)} marches`, titre: 'Monte la tour Eiffel', dit: 'Avec les escaliers de tous les jours.', bouton: '<button class="btn" id="com">Commencer</button>' })}` : `<h1>La tour Eiffel</h1><div class="carte tour-c">${laTour(T)}</div><p class="centre gros-l">${T.ok ? 'Tu es au sommet !' : `${nb(T.m)} ${T.m > 1 ? 'marches' : 'marche'}`}</p><p class="doux centre">${T.ok ? `${nb(1665)} marches, un étage après l’autre.` : `Encore ${pl(Math.ceil(T.reste / J.MARCHES), 'étage')} avant ${['le 1er étage', 'le 2e étage', 'le sommet'][T.i]} de la tour.`}</p>${T.ok ? '<button class="btn" id="enc">Recommencer</button>' : '<button class="btn" id="not">J’ai pris l’escalier</button>'}`}
  <ul class="regles court-r"><li>Chez toi, à l’école, au travail : chaque étage monté compte ${J.MARCHES} marches.</li><li>1er étage à 327 marches, 2e étage à 674, sommet à ${nb(1665)}.</li><li>Un paquet de cartes à chaque étage de la tour. Au sommet, une carte rare.</li></ul><p class="doux petit-t">Tiens la rampe, et monte à ton rythme.</p>${T && !T.ok ? '<button class="btn lien" id="stop">Arrêter ce défi</button>' : ''}</div>`, { onglet: 'defis' });
  const partir = () => { J.partirTour(); bruit('pierre', .6); vib([25, 30, 60]); ici(); }; brancherRetour(); if ($('#com')) $('#com').onclick = partir; if ($('#enc')) $('#enc').onclick = partir; if ($('#not')) $('#not').onclick = () => petite('Combien d’étages ?', T.auj ? `Déjà ${pl(T.auj, 'étage')} aujourd’hui.` : 'Ceux que tu viens de monter.', [[1, '+ 1'], [2, '+ 2'], [3, '+ 3'], [5, '+ 5'], [10, '+ 10'], ...(T.auj ? [[-1, '− 1']] : [])], n => { J.noterEtages(n); ici(); revoirDefis(); });
  if ($('#stop')) $('#stop').onclick = () => arreterBoite('Arrêter ce défi ?', 'Tes marches seront effacées. Le reste ne bouge pas.', () => { J.arreterTour(); defis('grands'); });
}
// ---------- le défi de saison ----------
export function pageSaison() {
  const S = J.laSaison(), x = J.etatSaison(), n = x ? x.n : J.butSaison(), q = S.q.replace(/\d+/, n).replace(/(\b1) jours/, '$1 jour'), fin = dateFr(S.fin, { day: 'numeric', month: 'long' });
  montrer('saison', `<div class="page">${chemin()}${grande({ d: S.photo || S.d, h: 'h1', sur: `Jusqu’au ${fin}`, titre: S.nom, dit: S.dit, bouton: x ? '' : `<button class="btn" id="com">Je participe</button>` })}${x ? `<div class="carte rond-l">${rond(x.v, COULEUR.sport, 92, 11, `<b>${x.fait}</b>`, 'r-saison')}<div><b class="titre">${x.fait} sur ${pl(x.n, 'jour')}</b><p class="doux">${x.ok ? 'Réussi. Ta carte rare est dans ton album.' : x.auj ? 'C’est compté pour aujourd’hui.' : 'Aujourd’hui, ça compte encore.'}</p></div></div>` : ''}
  <ul class="regles court-r"><li>Le but : ${q[0].toLowerCase() + q.slice(1)} avant le ${fin}.</li><li>${S.explique}</li><li>Les jours n’ont pas besoin de se suivre.</li><li>Au bout, une carte rare.</li></ul>${x && !x.ok ? '<button class="btn lien" id="stop">Arrêter ce défi</button>' : ''}</div>`, { onglet: 'defis' });
  brancherRetour(); if ($('#com')) $('#com').onclick = () => { J.partirSaison(); bruit('pierre', .6); vib([25, 30, 60]); pageSaison(); revoirDefis(); }; if ($('#stop')) $('#stop').onclick = () => arreterBoite('Arrêter ce défi ?', 'Ton avancée dans ce défi sera effacée. Le reste ne bouge pas.', () => { J.arreterSaison(S.cle); defis('grands'); });
}
// ---------- tenir un temps, sans athlète : la chaise contre le mur ----------
export function tenir({ nom, sec, dit, aide, fini, revenir }) {
  Son.reveiller(); let t0 = 0, vit = true, bip = -1; montrer('tenir', `<div class="page plein centre">${retour('Arrêter')}<h1>${nom}</h1><p class="doux">${dit}</p><div class="tenir">${rond(.001, COULEUR.sport, 230, 20, `<b id="tr" role="timer">${sec}</b><small id="mo">secondes</small>`)}</div><ul class="regles court-r">${aide.map(t => `<li>${t}</li>`).join('')}</ul><div class="pile pousse"><button class="btn" id="go">C’est parti</button></div></div>`); enQuittant(() => { vit = false; });
  const fin = ok => { vit = false; ok ? fini() : (info('Pas grave. Tu recommences quand tu veux.'), revenir()); }; $('#r').onclick = () => fin(false); if (ESSAI) window.__tenir = { avancer: s => { t0 -= s * 1000; } };
  $('#go').onclick = () => { if (t0) return fin(false); t0 = performance.now(); $('#go').textContent = 'J’arrête'; $('#go').classList.add('second'); (function pas() { if (!vit) return; const t = (performance.now() - t0) / 1000 - 5, r = Math.ceil(t < 0 ? -t : sec - t); if (t >= sec) { vib([60, 40, 160]); Son.accord(); return fin(true); } $('#tr').textContent = r; $('#mo').textContent = t < 0 ? 'mets-toi en place' : 'tiens bon'; $('.tenir .cer').style.setProperty('--v', Math.max(0, t / sec).toFixed(3)); if (r !== bip) { bip = r; if (r <= 3) { vib(20); bruit('pierre', .3); } } requestAnimationFrame(pas); })(); };
}
