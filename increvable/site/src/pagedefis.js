// L'onglet Défis : le défi du mois en grand, puis tous les autres sur le même modèle : une image, un nom, un but, une durée. Et une page par défi.
import * as M from './memoire.js';
import * as D from './defis.js';
import * as Q from './defi90.js';
import * as Bien from './bien.js';
import { PROGRAMMES } from './donnees90.js';
import { DISCIPLINES } from './niveaux.js';
import { $, $$, I, IR, pl, esc, dateFr, info, montrer, retour, rentrer, boite, vib, bruit, rond, pastille, entete, grande, ligneI, imPaquet, enQuittant } from './ui.js';
import { im } from './qui.js';
import { COULEUR } from './themes.js';
import { bloc } from './plus.js';
import { enchainer } from './sequence.js';
import { DOUX } from './mouvements.js';
import { lancerSeance } from './seance.js';
import { eclats } from './vie.js';
import * as Son from './son.js';
import { programme, exercice, seances, ctxSeance } from './app.js';
import { defi, lancerLong } from './jour.js';
import { garde, etirer } from './soin.js';
import { course } from './course.js'; import { ouvrirNutri } from './repas.js'; import * as Pas from './pas.js';
import { face, paquet } from './cartes.js'; import { laFlamme } from './accueil.js';
const E = () => M.etat, nb = n => n.toLocaleString('fr-FR'), photo = p => `ciel/v-${p}.webp`, maj = s => s[0].toUpperCase() + s.slice(1);
const montant = (c, n) => c.dit(n) + (c.mot ? ' ' + c.mot : '');
// ---------- ce qui est en cours : le mois d'abord, puis les courts, la route et les longs ----------
export function enCours(auj = M.jour()) {
  const L = [], m = D.cleMois(auj), ms = [m, D.suivant(m)].map(k => D.etatMois(k, auj)).filter(x => x && !x.ok);
  for (const x of ms) L.push({ t: 'mois', id: x.m, nom: D.defiMois(x.m).nom, v: x.v, dit: x.avenir ? `Il commence le ${dateFr(x.de, { day: 'numeric', month: 'long' })}.` : `${x.c.dit(x.fait).replace(/\u00a0?\s?(pompe|squat|traction|répétition|dip|pas|km|jour)\S*$/, '') || 0} sur ${montant(x.c, x.but)}. Encore ${x.c.dit(x.reste).replace(/ (pompe|squat|traction|répétition|dip|pas|jour)\S*$/, '')}.` });
  for (const C of D.COURTS) { const x = D.etatCourt(C.id, auj); if (x && !x.ok) L.push({ t: 'court', id: C.id, nom: C.nom, v: x.v, dit: `${ditFait(x)} sur ${C.n} ${C.mot}.` }); }
  const r = D.etatRoute(auj); if (r && !r.ok) L.push({ t: 'route', nom: 'Traversée de la France', v: r.v, dit: r.vers ? `${r.ici[0]}. Encore ${D.ditKm(r.reste)} jusqu’à ${r.vers[0]}.` : 'Tu es arrivé.' });
  for (const g of Q.actifs()) { const n = Q.numero(g, auj), st = Q.statut(g, auj); L.push({ t: 'long', id: g.id, nom: g.nom, v: g.sansFin ? (n % 7 || (n ? 7 : 0)) / 7 : n / g.duree, dit: st === 'attente' ? `Départ le ${dateFr(g.depart, { day: 'numeric', month: 'long' })}.` : st === 'pause' ? 'En pause.' : g.sansFin ? `Jour ${n}, sans fin.` : `Jour ${n} sur ${g.duree}.` }); }
  return L;
}
const ditFait = x => x.id === 'km' ? x.fait.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) : Math.floor(x.fait);
export function voirDefi(c) { if (!c) return defis(); if (c.t === 'mois') return pageMois(c.id); if (c.t === 'court') return pageCourt(c.id); if (c.t === 'route') return pageRoute(); E().actif = c.id; M.garder(); defi(); }
// ---------- l'onglet ----------
let partie = 'sport'; const PARTIES = [['sport', 'Sport'], ['marche', 'Marcher'], ['sante', 'Santé'], ['long', 'Longs']];
const IMG_LONG = { complet: { d: 'pompes' }, premier: { d: 'squats' }, sansmat: { d: 'abdos' }, tractions: { d: 'tractions' }, abdos: { d: 'abdos' }, sommeil: { photo: 'etoiles' }, etudiant: { d: 'dips' }, retour: { photo: 'legumes' } };
const vue = o => o.photo ? { img: photo(o.photo) } : { d: o.d };
export function defis(p, y) {
  if (p) partie = p; const auj = M.jour(), F = D.actualiser(auj), m = D.moisPropose(auj), DM = D.defiMois(m), x = D.etatMois(m, auj), B = D.leBoss(auj), L = enCours(auj).filter(c => c.t !== 'mois'), S = D.duelSemaine(auj), r = D.etatRoute(auj), n = E().cartes.paquets;
  const court = C => { const e = D.etatCourt(C.id, auj); return ligneI({ attr: `data-c="${C.id}"`, ...vue(C), nom: C.nom, dit: C.dit, duree: e ? e.ok ? 'Réussi' : `${ditFait(e)} sur ${C.n} ${C.mot}` : C.duree, b: e ? e.v : undefined, cl: e?.ok ? 'fini' : '' }); };
  const LISTES = {
    sport: () => [court(D.COURT.planche), court(D.COURT.traction), ligneI({ id: 'boss', d: B.d, nom: 'Boss du dimanche', dit: '60 secondes. Il revient plus fort.', duree: B.ouvert ? 'Il est là aujourd’hui' : B.battu ? 'Battu cette semaine' : B.dans === 1 ? 'Demain' : `Dans ${B.dans} jours` }), ligneI({ id: 'contre', d: 'dips', nom: 'Toi contre toi', dit: 'Bats ta semaine d’avant.', duree: S.gagne ? 'Gagné cette semaine' : 'Chaque semaine' })],
    marche: () => [ligneI({ id: 'route', img: photo('route'), nom: 'Traversée de la France', dit: 'De Lille à Marseille, à pied.', duree: r ? `${D.ditKm(r.km)} sur ${D.ditKm(D.VILLES.at(-1)[1])}` : 'Ville par ville', b: r ? r.v : undefined }), court(D.COURT.km)],
    sante: () => ['eau', 'reveil', 'ecran', 'maison'].map(i => court(D.COURT[i])),
    long: () => PROGRAMMES.map(P => ligneI({ attr: `data-l="${P.id}"`, ...vue(IMG_LONG[P.id]), nom: P.nom, dit: P.dit + '.', duree: P.duree === 90 ? '3 mois, ou sans fin' : `${P.duree} jours` })).concat(ligneI({ attr: 'data-l="mien"', d: 'dips', nom: 'Mon défi à moi', dit: 'Choisis tes habitudes, une par une.', duree: 'Comme tu veux' })),
  };
  montrer('defis', `<div class="page">${entete('<h1>Défis</h1>', pastille())}
  ${grande({ d: DM.d || 'squats', cl: 'cote h-' + (DM.d || 'photo'), sur: x?.ok ? `${DM.nom} : réussi` : m > D.cleMois(auj) ? DM.nom : 'Le défi du mois', titre: x ? montant(DM, x.but) : montant(DM, D.butReduit(DM.buts[1], m, auj)), dit: x?.ok ? 'Ta carte rare est dans ton album.' : x ? x.avenir ? `Il commence le ${dateFr(x.de, { day: 'numeric', month: 'long' })}.` : `Encore ${montant(x.c, x.reste)}.` : 'Une carte rare à gagner', image: DM.d ? '' : `<img class="affiche toute" src="${photo(DM.photo)}" alt="">`, bouton: `${x && !x.ok && !x.avenir ? `<i class="barre" aria-hidden="true"><i style="width:${(100 * Math.min(1, x.v)).toFixed(1)}%"></i></i>` : ''}<button class="blanc" id="mois">${x ? 'Voir' : 'Je participe'}</button>` })}
  ${n ? `<button class="defi-c" id="pq"><img class="pic-i" src="${imPaquet()}" width="700" height="1018" alt=""><span><b>${pl(n, 'paquet')} à ouvrir</b><small>3 cartes dans chaque paquet.</small></span>${I.plus}</button>` : ''}
  ${L.length ? `<h2 class="t-l">En cours</h2>${L.map((c, i) => `<button class="defi-c" data-en="${i}"><span class="pic">${IR[c.t === 'route' ? 'carte' : c.t === 'long' ? 'mur' : 'drapeau']}</span><span><b>${esc(c.nom)}</b><i class="barre" aria-hidden="true"><i style="width:${(100 * Math.min(1, c.v)).toFixed(1)}%"></i></i><small>${c.dit}</small></span></button>`).join('')}` : ''}
  <h2 class="t-l">Choisis ton défi</h2><div class="puces quatre" role="group" aria-label="Quel genre de défi">${PARTIES.map(([k, t]) => `<button class="puce" data-p="${k}" aria-pressed="${k === partie}">${t}</button>`).join('')}</div><div class="ligs">${LISTES[partie]().join('')}</div>
  ${Q.archives().length ? `<button class="btn lien" id="arch">Mes défis finis</button>` : ''}</div>`, { onglet: 'defis' });
  if (y) scrollTo(0, y); $('#fla').onclick = laFlamme; $('#mois').onclick = () => pageMois(m); $$('[data-en]').forEach(b => b.onclick = () => voirDefi(L[b.dataset.en])); $$('[data-p]').forEach(b => b.onclick = () => defis(b.dataset.p, scrollY)); $$('[data-c]').forEach(b => b.onclick = () => pageCourt(b.dataset.c)); $$('[data-l]').forEach(b => b.onclick = () => lancerLong(b.dataset.l));
  if ($('#boss')) $('#boss').onclick = pageBoss; if ($('#contre')) $('#contre').onclick = pageContre; if ($('#route')) $('#route').onclick = pageRoute; if ($('#arch')) $('#arch').onclick = () => { E().actif = ''; defi(true); }; if ($('#pq')) $('#pq').onclick = () => paquet(); if (F.length) feterDefis(F);
}
// ce qui vient d'être gagné, l'un après l'autre
export async function feterDefis(F) {
  for (const f of F) { const s = f.t === 'court' && D.COURT[D.COURT[f.id].apres]; bruit('grave', .9); bruit('metal', .4, { dans: .1 }); vib([40, 50, 120]); const d = boite(`<div class="pile centre gagne-d">${f.carte ? `<span class="c-gagne">${face(f.carte, { grand: true })}</span>` : `<img src="${imPaquet()}" width="700" height="1018" alt="" class="pq-g">`}<h2>${f.titre}</h2><p>${f.texte}</p>${s ? `<button class="btn" id="suiv">Le suivant : ${s.nom}</button><button class="btn lien" data-non>Plus tard</button>` : '<button class="btn" data-non>Continuer</button>'}</div>`); setTimeout(() => d.open && eclats(90, d, .3), 120); let va = false; if (s) d.querySelector('#suiv').onclick = () => { va = true; d.close(); }; await new Promise(r => d.addEventListener('close', r, { once: true })); if (va) return pageCourt(s.id); }
}
// sur l'accueil : seulement si rien d'autre n'est ouvert, sinon ce sera pour la prochaine fois
export const feterAccueil = () => { const z = $('.maison'); setTimeout(() => { if (z?.isConnected && !document.getElementById('boite').open) revoirDefis(); }, 900); };
const revoirDefis = () => { const F = D.actualiser(); if (F.length) feterDefis(F); };
const chemin = t => retour(t || 'Défis'), brancherRetour = () => { $('#r').onclick = () => rentrer(); };
// ---------- le défi du mois ----------
export function pageMois(m = D.moisPropose(), change = false) {
  const auj = M.jour(), x = D.etatMois(m, auj), DM = D.defiMois(m), libre = !x || change, c = x ? x.c : DM, choix = x && change ? x.t : 1;
  montrer('mois', `<div class="page">${chemin()}<h1>${DM.nom}</h1>${libre ? `<p class="doux" style="margin:8px 0 18px">Choisis ta taille. Chaque séance compte toute seule, et tu peux te reposer.</p><div class="tailles" role="group" aria-label="Taille du défi">${DM.buts.map((b, t) => { const r = D.butReduit(b, m, x?.de || auj); return `<button data-ta="${t}" aria-pressed="${t === choix}"><b>${montant(DM, r)}</b><small>${D.TAILLES[t]}</small></button>`; }).join('')}</div><p class="note">${IR.cartes || IR.cadeau}<span>Au bout, une carte rare que tu n’as pas encore. ${!x && m === D.cleMois(auj) && +auj.slice(8) > 2 ? 'Le but est réduit aux jours qui restent.' : ''}</span></p><button class="btn" id="go">${change ? 'Garder' : 'Je participe'}</button>`
    : `<div class="carte rond-g">${rond(x.v, COULEUR.sport, 190, 18, `<b>${x.c.dit(x.fait).replace(/ (pompe|squat|traction|répétition|dip|pas|jour)\S*$/, '')}</b><small>sur ${x.c.dit(x.but)}</small>`, 'r-mois')}</div><p class="centre gros-l">${x.ok ? 'Tu es allé au bout.' : x.avenir ? `Il commence le ${dateFr(x.de, { day: 'numeric', month: 'long' })}.` : `Encore ${montant(c, x.reste)}.`}</p><p class="doux centre">${x.ok ? 'Ta carte rare est dans ton album.' : x.avenir ? 'Tu es inscrit.' : `Il reste ${pl(x.nj, 'jour')}. Environ ${x.c.dit(x.parJour)} par jour, avec 2 jours de repos par semaine.`}</p>${x.ok ? `<button class="btn" id="tous">Choisir un autre défi</button>` : `${x.avenir ? '' : `<button class="btn" id="agir">${ACTION[x.q][0]}</button>`}<button class="btn lien" id="taille">Changer la taille</button>`}`}
  <h2 class="t-l">Toute l’année</h2><div class="douze">${Array.from({ length: 12 }, (_, i) => { const k = `${m.slice(0, 4)}-${String(i + 1).padStart(2, '0')}`, d = D.defiMois(k), e = E().mois[k]; return `<div class="${e?.ok ? 'ok' : k === D.cleMois(auj) ? 'ici' : ''}"><b>${maj(D.NOMS_MOIS[i])}</b><small>${montant(d, d.buts[1])}</small>${e?.ok ? I.coche : ''}</div>`; }).join('')}</div></div>`, { onglet: 'defis' });
  brancherRetour(); if (libre) { let t = choix; $$("[data-ta]").forEach(b => b.onclick = () => { t = +b.dataset.ta; $$("[data-ta]").forEach(y => y.setAttribute('aria-pressed', y === b)); vib(15); }); $('#go').onclick = () => { if (x) D.changerTaille(m, t); else D.participer(m, t); bruit('pierre', .6); vib([25, 30, 60]); pageMois(m); if (!x) eclats(40); revoirDefis(); }; }
  if ($('#agir')) $('#agir').onclick = ACTION[x.q][1]; if ($('#taille')) $('#taille').onclick = () => pageMois(m, true); if ($('#tous')) $('#tous').onclick = () => defis();
}
const ACTION = { ...Object.fromEntries(['pompes', 'squats', 'tractions', 'dips'].map(d => [d, [`Faire des ${d}`, () => exercice(d)]])), planche: ['Faire ma planche', () => exercice('abdos')], km: ['Noter une sortie', () => course(() => pageMois(), 'pied')], pas: ['Noter mes pas', () => Pas.jamaisDemande() ? Pas.demander(() => pageMois(), { avant: () => pageMois() }) : Pas.ouvrir(() => pageMois())], eau: ['Noter mon eau', () => ouvrirNutri()], bouge: ['Choisir un exercice', () => rentrerExos()], tout: ['Choisir un exercice', () => rentrerExos()], etire: ['M’étirer', () => etirer(() => pageMois())] };
const rentrerExos = () => seances();
// ---------- le boss du dimanche ----------
export function pageBoss() {
  const B = D.leBoss(), quand = B.dans === 1 ? 'demain' : `dans ${B.dans} jours`;
  montrer('boss', `<div class="page">${chemin()}${grande({ d: B.d, cl: 'haut-h h-' + B.d, sur: 'Boss du dimanche', titre: B.nom, dit: `${DISCIPLINES[B.d].nom}, 60 secondes`, bouton: `<i class="barre vie-b" aria-hidden="true"><i style="width:100%"></i></i><button class="blanc" id="go">${B.ouvert ? 'L’affronter' : 'M’entraîner contre lui'}</button>` })}
  <p class="gros-l centre">${B.ouvert ? 'Il est là, toute la journée.' : B.battu ? 'Celui de la semaine est battu. Lui arrive dimanche.' : `Il arrive ${quand}.`}</p>
  <div class="trois deux3"><div class="tuile"><b>${B.v}</b><small>boss battu${B.v > 1 ? 's' : ''}</small></div><div class="tuile"><b>${B.niv}</b><small>son niveau, sur 10</small></div></div>
  <ul class="regles court-r"><li>Tu gagnes : un paquet de cartes, et le prochain sera plus fort.</li><li>Tu perds : tu recommences quand tu veux. Rien n’est perdu.</li></ul></div>`, { onglet: 'defis' });
  brancherRetour(); $('#go').onclick = () => { const vrai = B.ouvert; programme(B.O, { apres: r => finBoss(B, vrai, r) }); };
}
function finBoss(B, vrai, { ok, par, encore }) {
  const garderReps = part => { for (const [d, n] of Object.entries(par)) M.ajouter(d, Math.floor(n * part)); M.garder(); };
  if (!ok) { garderReps(1); return perdu(); } demanderTout(() => { garderReps(1); if (vrai) D.battreBoss(); gagne(); }, () => { garderReps(.7); perdu(); });
  function gagne() { Son.accord(); bruit('grave', 1); vib([60, 40, 160]); montrer('boss', `<div class="page plein centre fin-b">${grande({ d: B.d, cl: 'haut-h h-' + B.d, sur: vrai ? 'Boss du dimanche' : 'Entraînement', titre: vrai ? 'Battu' : 'Bien joué', dit: vrai ? `${B.nom} est tombé.` : `Reviens dimanche pour affronter ${B.nom}.`, bouton: '<i class="barre vie-b vide" aria-hidden="true"><i></i></i>' })}${vrai ? `<img class="pq-g" src="${imPaquet()}" width="700" height="1018" alt=""><p class="gros-l">Un paquet de cartes pour toi.</p>` : ''}<div class="pile pousse"><button class="btn" id="ok">Continuer</button></div></div>`); eclats(vrai ? 120 : 50); $('#ok').onclick = () => { defis('sport'); }; }
  function perdu() { montrer('boss', `<div class="page plein centre fin-b">${grande({ d: B.d, cl: 'haut-h h-' + B.d, sur: 'Boss du dimanche', titre: 'Pas encore', dit: 'Il a tenu bon. Tu ne perds rien.', bouton: '<i class="barre vie-b reste" aria-hidden="true"><i></i></i>' })}<div class="pile pousse"><button class="btn" id="re">Recommencer</button><button class="btn lien" id="ok">Plus tard</button></div></div>`); $('#re').onclick = encore; $('#ok').onclick = () => defis('sport'); }
}
function demanderTout(oui, non) { montrer('bilan', '<div class="page plein"><h1>Tu as tout fait ?</h1><p class="doux" style="margin-top:12px">Sois honnête : c’est ton parcours.</p><div class="pile pousse"><button class="btn" id="oui">Oui, tout</button><button class="btn second" id="non">Pas tout</button></div></div>'); $('#oui').onclick = oui; $('#non').onclick = non; }
// ---------- la traversée de la France ----------
const COTE = '2.38,51.03 1.85,50.95 1.6,50.72 1.55,50.2 1.08,49.93 .1,49.5 -.25,49.3 -1.25,49.35 -1.27,49.68 -1.94,49.72 -1.8,49.35 -1.6,48.83 -1.5,48.63 -2.02,48.65 -2.75,48.55 -3.1,48.87 -4,48.72 -4.78,48.5 -4.5,48.3 -4.73,48.04 -4.35,47.8 -3.4,47.7 -3.1,47.5 -2.7,47.5 -2.3,47.25 -2.1,46.95 -1.8,46.5 -1.2,46.2 -1.1,45.6 -.75,45.3 -1.15,45.5 -1.25,44.65 -1.55,43.48 -1.77,43.37 -.75,42.95 0,42.7 .7,42.85 1.5,42.6 2,42.4 3.17,42.43 3.05,42.9 3.15,43.15 3.5,43.28 4,43.53 4.6,43.37 5.3,43.28 5.95,43.07 6.4,43.1 6.7,43.25 7.28,43.68 7.52,43.78 7,44.2 6.9,44.7 6.9,45 7.1,45.35 6.85,45.85 6.8,46.4 6.05,46.2 6.1,46.6 6.5,47 7,47.35 7.55,47.57 7.8,48.6 8.2,48.97 7.4,49.15 6.7,49.2 6.3,49.5 5.8,49.55 5.1,49.65 4.85,50.15 4.2,49.97 4.1,50.3 3.6,50.4 3.2,50.75 2.6,50.9', CORSE = '9.4,43 9.55,42.1 9.2,41.4 8.6,41.9 8.6,42.4 9.3,42.7';
const xy = (lo, la) => [((lo + 5) * 27.5).toFixed(1), ((51.25 - la) * 40).toFixed(1)], trait = s => 'M' + s.split(' ').map(p => xy(...p.split(',').map(Number)).join(' ')).join('L') + 'Z';
function carteFrance(k) {
  const P = D.VILLES.map(([n, d, la, lo]) => [n, d, ...xy(lo, la).map(Number)]), i = P.findLastIndex(v => k >= v[1]), a = P[i], b = P[i + 1], f = b ? (k - a[1]) / (b[1] - a[1]) : 0, moi = b ? [a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f] : [a[2], a[3]], fait = P.slice(0, i + 1).map(v => `${v[2]} ${v[3]}`).concat(`${moi[0].toFixed(1)} ${moi[1].toFixed(1)}`).join('L');
  return `<svg class="france" viewBox="-6 -8 418 414" role="img" aria-label="${D.ditKm(k)} depuis Lille"><path class="terre" d="${trait(COTE)}"/><path class="terre" d="${trait(CORSE)}"/><path class="rte" d="M${P.map(v => `${v[2]} ${v[3]}`).join('L')}"/><path class="fait" d="M${fait}"/>${P.map((v, j) => `<circle class="${j <= i ? 'ok' : ''}" cx="${v[2]}" cy="${v[3]}" r="5"/>`).join('')}${[[0, 'start', 12, 4], [3, 'end', -12, 4], [8, 'end', -12, 4], [12, 'end', -12, 10]].map(([j, s, dx, dy]) => `<text x="${P[j][2] + dx}" y="${P[j][3] + dy}" text-anchor="${s}">${P[j][0]}</text>`).join('')}<circle class="moi" cx="${moi[0]}" cy="${moi[1]}" r="10"/></svg>`;
}
export function pageRoute() {
  const r = D.etatRoute(), k = r?.km || 0, fin = D.VILLES.at(-1)[1];
  montrer('route', `<div class="page">${chemin()}<h1>Traversée de la France</h1><p class="doux" style="margin:8px 0 14px">De Lille à Marseille, avec tes vrais kilomètres.</p><div class="carte france-c">${carteFrance(k)}</div>
  ${r ? `<p class="gros-l centre">${r.vers ? `Encore ${D.ditKm(r.reste)} jusqu’à ${r.vers[0]}.` : 'Tu as traversé la France.'}</p><p class="doux centre">${D.ditKm(k)} sur ${nb(fin)}</p><button class="btn" id="go">Noter une sortie</button><button class="btn second" id="pas" style="margin-top:12px">Noter mes pas</button>` : '<button class="btn" id="part">Je pars de Lille</button>'}
  <h2 class="t-l">Les villes</h2><ol class="villes">${D.VILLES.map(([n, d], i) => `<li class="${r && k >= d ? 'ok' : ''}"><i>${r && k >= d ? I.coche : ''}</i><b>${n}</b><span>${d ? `${nb(d)} km` : 'Départ'}</span></li>`).join('')}</ol><p class="doux petit-t">Distances arrondies. Tes sorties à pied et tes pas comptent, sans compter deux fois le même jour. 1 000 pas, c’est environ 700 mètres. Chaque ville donne un paquet de cartes.</p>${r ? '<button class="btn lien" id="stop">Arrêter la traversée</button>' : ''}</div>`, { onglet: 'defis' });
  brancherRetour(); if ($('#part')) $('#part').onclick = () => { D.partirRoute(); vib([25, 30, 60]); pageRoute(); revoirDefis(); }; if ($('#go')) $('#go').onclick = () => course(() => pageRoute(), 'pied'); if ($('#pas')) $('#pas').onclick = () => Pas.jamaisDemande() ? Pas.demander(() => { pageRoute(); revoirDefis(); }, { avant: pageRoute }) : Pas.ouvrir(() => { pageRoute(); revoirDefis(); });
  if ($('#stop')) $('#stop').onclick = () => arreterBoite('Arrêter la traversée ?', 'Tes sorties restent notées. Tu repartiras de Lille.', () => { E().route = null; M.garder(); defis('marche'); });
}
const arreterBoite = (t, p, f) => { const d = boite(`<div class="pile"><h2>${t}</h2><p>${p}</p><button class="btn" data-non>Je continue</button><button class="btn second" id="oui">Arrêter</button></div>`); d.querySelector('#oui').onclick = () => { d.close(); f(); }; };
// ---------- toi contre toi ----------
export function pageContre() {
  const S = D.duelSemaine(), max = Math.max(10, ...S.b, ...S.a.map(x => x || 0)), J = 'LMMJVSD', reste = Math.max(0, S.sb + 1 - S.sa);
  montrer('contre', `<div class="page">${chemin()}<h1>Toi contre toi</h1><p class="doux" style="margin:8px 0 16px">Ta semaine contre celle d’avant.</p>
  <div class="carte duo-s"><div>${rond(S.sb ? S.sa / S.sb : S.sa ? 1 : 0, COULEUR.sport, 116, 12, `<b>${nb(S.sa)}</b>`, 'r-contre')}<b>Cette semaine</b></div><div>${rond(S.sb ? 1 : 0, '#a9a19c', 116, 12, `<b>${nb(S.sb)}</b>`)}<b>Semaine d’avant</b></div></div>
  <p class="gros-l centre">${S.gagne ? 'Gagné. Tu t’es dépassé.' : S.sb ? `Encore ${pl(reste, 'point')} pour te battre.` : 'Fais ton premier score cette semaine.'}</p>
  <button class="btn" id="go">Faire une séance</button>
  <h2 class="t-l">Jour par jour</h2><div class="carte barres7" role="img" aria-label="Points par jour, cette semaine et la semaine d’avant">${S.a.map((v, i) => `<div><span><i class="av" style="height:${(100 * S.b[i] / max).toFixed(1)}%"></i><i style="height:${(100 * (v || 0) / max).toFixed(1)}%"></i></span><small>${J[i]}</small></div>`).join('')}<p><i></i>Cette semaine <i class="av"></i>Semaine d’avant</p></div>
  <p class="doux petit-t">1 point par répétition, 1 point pour 2 secondes de planche, 10 points par kilomètre à pied, 1 point par minute des autres sports. Un petit peu plus suffit : garde tes jours de repos.</p></div>`, { onglet: 'defis' });
  brancherRetour(); $('#go').onclick = rentrerExos;
}
// ---------- un défi court ----------
const EVEIL = ['marche', 'cercles', 'epaules', 'hanches', 'spetit', 'marche'];
export function pageCourt(id) {
  const C = D.COURT[id], auj = M.jour(), x = D.etatCourt(id, auj), k = x ? Object.keys(x.j).length : 0, re = () => { pageCourt(id); revoirDefis(); }, soir = new Date().getHours() < 15 ? M.ajout(auj, -1) : auj, barre = id !== 'traction' || E().materiel.barre;
  const A = !x ? null : x.ok ? null : { planche: x.auj ? null : [x.repos ? 'La faire quand même' : `Planche de ${D.secPlanche(k)} secondes`, () => faire({ nom: C.nom, dit: `${D.secPlanche(k)} secondes`, niveau: 3, blocs: [{ d: 'abdos', temps: [['P', D.secPlanche(k)]] }] })], traction: x.auj ? null : [x.repos ? 'La faire quand même' : `Séance ${k + 1} sur ${C.n}`, () => { const n = D.nivTraction(k); faire({ nom: C.nom, dit: ['', 'Suspendu', 'Descentes lentes', 'Tes premières tractions'][n], niveau: Math.max(2, n), blocs: [bloc('tractions', n, n === 1 ? 20 : 36)] }); }], km: ['Noter une sortie', () => course(() => pageCourt(C.id), 'pied')], eau: ['Noter mon eau', () => ouvrirNutri()], reveil: x.auj ? null : ['Commencer, 3 minutes', eveil], ecran: [E().ecran[soir] ? 'C’est noté' : soir === auj ? 'J’ai réussi ce soir' : 'J’ai réussi hier soir', () => { if (E().ecran[soir]) delete E().ecran[soir]; else E().ecran[soir] = 1; M.garder(); vib(25); re(); }], maison: x.auj ? null : ['J’ai cuisiné aujourd’hui', () => { D.noter(id); vib(25); bruit('pierre', .5); re(); }] }[id];
  const dit = !x ? '' : x.ok ? 'Réussi. Bravo.' : x.auj ? 'C’est fait pour aujourd’hui.' : x.repos ? 'Repos aujourd’hui. Tes muscles se renforcent.' : id === 'ecran' && E().ecran[soir] ? 'C’est fait pour ce soir.' : id === 'km' ? `Encore ${D.ditKm(Math.max(0, 100 - x.fait))}.` : `Encore ${C.n - x.fait} ${C.mot}.`, suivant = D.COURT[C.apres];
  montrer('court', `<div class="page">${chemin()}${grande({ d: C.d || 'squats', cl: `haut-h h-${C.d || 'photo'}`, sur: C.duree, titre: C.nom, dit: C.dit, image: C.photo ? `<img class="affiche toute" src="${photo(C.photo)}" alt="">` : '' })}
  ${x ? `<div class="carte rond-l">${rond(x.v, COULEUR.sport, 92, 11, `<b>${ditFait(x)}</b>`, 'r-court')}<div><b class="titre">${ditFait(x)} sur ${C.n} ${C.mot}</b><p class="doux">${dit}</p></div></div>` : ''}
  ${!barre && !x?.ok ? '<p class="carte mess">Il te faut une barre de traction solide.</p><button class="btn" id="bar">J’ai une barre</button>' : !x ? '<button class="btn" id="com">Commencer ce défi</button>' : x.ok ? `<button class="btn" id="suiv">Le suivant : ${suivant.nom}</button><button class="btn second" id="re" style="margin-top:12px">Le refaire</button>` : A ? `<button class="btn ${x.repos || id === 'ecran' && E().ecran[soir] ? 'second' : ''}" id="agir">${A[0]}</button>` : ''}
  <ul class="regles court-r">${C.explique.map(t => `<li>${t}</li>`).join('')}</ul>${['planche', 'traction'].includes(id) ? '<p class="doux petit-t">Arrête-toi si tu as mal. Avec une blessure ou un doute, demande à un médecin.</p>' : ''}${x && !x.ok ? '<button class="btn lien" id="stop">Arrêter ce défi</button>' : ''}</div>`, { onglet: 'defis' });
  brancherRetour(); if ($('#com')) $('#com').onclick = () => { D.commencer(id); bruit('pierre', .6); vib([25, 30, 60]); re(); }; if ($('#bar')) $('#bar').onclick = () => { E().materiel.barre = true; M.garder(); pageCourt(id); }; if ($('#agir')) $('#agir').onclick = A[1]; if ($('#suiv')) $('#suiv').onclick = () => pageCourt(suivant.id); if ($('#re')) $('#re').onclick = () => { D.commencer(id); re(); };
  if ($('#stop')) $('#stop').onclick = () => arreterBoite('Arrêter ce défi ?', 'Ton avancée dans ce défi sera effacée. Le reste ne bouge pas.', () => { D.arreter(id); defis(C.g); });
  function faire(O) { programme(O, { apres: ({ ok, par }) => { const g = p => { for (const [d, n] of Object.entries(par)) M.ajouter(d, Math.floor(n * p)); M.garder(); }; if (!ok) { g(1); M.marquer(); info('Ça compte quand même. Tu referas la même.'); return pageCourt(id); } demanderTout(() => { g(1); M.marquer(); D.noter(id); Son.accord(); re(); eclats(50); }, () => { g(.7); M.marquer(); info('Pas grave. Tu referas la même.'); pageCourt(id); }); } }); }
  function eveil() { const X = Bien.exclus(), L = EVEIL.filter(c => DOUX[c] && !X.includes(c)); if (L.length < 3) return info('Tu as mal quelque part : garde ce réveil pour plus tard.'); Son.reveiller(); const s = Math.round((180 - 6 * (L.length - 1)) / L.length), sq = enchainer(L.map((c, i) => ({ c, s, r: i ? 6 : 0 })), { niveau: 2 }); garde(L, () => lancerSeance(ctxSeance, { sq, n: 2, titre: 'Réveil actif', sous: '3 minutes', image: im('prog/logo-depart.webp'), fini: (f, ok) => { if (ok || f > 90) { M.marquer(); D.noter(id); Son.accord(); re(); eclats(40); } else { info('Pas grave. Tu peux recommencer.'); pageCourt(id); } } })); }
}
