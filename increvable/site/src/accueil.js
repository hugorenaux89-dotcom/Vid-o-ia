// L'accueil : ma semaine, la chose à faire maintenant en grand, puis le fil de ma journée, dans l'ordre. Tout vient de ce que la personne note.
import * as M from './memoire.js';
import * as Pas from './pas.js';
import * as S from './sante.js';
import { $, $$, I, IR, pl, dateFr, boite, montrer, vib, info, rond, photo, pastille, imPaquet, esc, hautDroit } from './ui.js';
import { COULEUR } from './themes.js';
import { sommeil, noterNuit } from './forme.js';
import { bu, litres, duJourRepas, ouvrirNutri, noter, verser } from './repas.js';
import { boutonsHumeur, brancherHumeur, humeurPage, carteMal, mauxPage } from './soin.js';
import { humeur, HUMEURS } from './bien.js'; import { venue } from './maintenant.js';
import { enCours, voirDefi, feterAccueil } from './pagedefis.js'; import { defiJour } from './defis.js'; import { lancerJour, ditJour } from './defisplus.js';
import { paquet } from './cartes.js';
import { rappelsHtml, brancherRappels } from './fiche.js';
const E = () => M.etat, maj = s => s[0].toUpperCase() + s.slice(1), nb = n => n.toLocaleString('fr-FR');
// ---------- « Ma journée », dans « Santé » ----------
export const maJournee = () => { const j = M.jour(), nuit = S.dormi(S.nuitDe(j)), vise = S.viseNuit(E().profil?.age), b = bu(j), k = E().reglages.eauBut, p = Pas.faits(), o = Pas.objectif(), fait = E().jours.includes(j), repos = M.estRepos(j);
  return `<div class="bloc jauges-j"><h2>Ma journée</h2>${[['b-som', 'Sommeil', nuit ? S.dureeDite(nuit) : 'À noter', nuit / vise], ['b-sea', 'Séance', fait ? 'Faite' : repos ? 'Repos prévu' : 'À faire', fait ? 1 : 0], ['b-eau', 'Eau', `${litres(b)} sur ${litres(k)}`, b / k], ...(o ? [['b-pas', 'Pas', p ? `${nb(p)} sur ${nb(o)}` : 'À noter', p / o]] : [])].map(([c, n, t, x]) => `<div class="${c}"><p><b>${n}</b><span>${t}</span></p><i class="jauge" aria-hidden="true"><i style="width:${Math.round(Math.min(1, x) * 100)}%"></i></i></div>`).join('')}<div class="hum-j"><p><b>Mon humeur</b><button class="btn lien" id="hum">Ma semaine</button></p>${boutonsHumeur()}</div></div>`; };
export const brancherJournee = refaire => { brancherHumeur(); $('#hum').onclick = () => humeurPage(refaire); };
// ---------- un jour = trois parts : le sport (ou le repos prévu), l'eau, les repas ----------
export function jourPlein(j, auj = M.jour()) {
  const deb = [E().debut, ...Object.keys(E().boire), ...Object.keys(E().repas)].filter(Boolean).sort()[0], sport = E().jours.includes(j) || E().sorties.some(s => s.j === j), repos = !sport && M.estRepos(j) && !!deb && j >= deb && j <= auj, eau = Math.min(1, bu(j) / E().reglages.eauBut), nr = new Set(duJourRepas(j).filter(x => x.s < 3).map(x => x.s)).size;
  return { sport, repos, eau, nr, cl: bu(j), v: ((sport || repos ? 1 : 0) + eau + nr / 3) / 3 };
}
export const laSemaine = (auj = M.jour()) => { const l = M.ajout(auj, -((M.semaine(auj) + 6) % 7)); return Array.from({ length: 7 }, (_, i) => M.ajout(l, i)); };
export const semaineHtml = (auj = M.jour()) => `<div class="sem-r" role="group" aria-label="Ma semaine">${laSemaine(auj).map((j, i) => { const x = jourPlein(j, auj), fut = j > auj; return `<button data-jr="${j}" class="${j === auj ? 'auj' : ''}" ${fut ? 'disabled' : ''} aria-label="${dateFr(j, { weekday: 'long' })} : ${fut ? 'à venir' : `${Math.round(x.v * 100)} % rempli`}"><small>${'LMMJVSD'[i]}</small><span><i style="height:${fut ? 0 : (x.v * 100).toFixed(0)}%"></i><b>${+j.slice(8)}</b></span></button>`; }).join('')}</div>`;
export function unJour(j) {
  const x = jourPlein(j), L = [['seance', 'Sport', x.sport ? 'Fait' : x.repos ? 'Repos prévu' : 'Pas noté', x.sport || x.repos ? 1 : 0, COULEUR.sport, IR.eclair], ['eau', 'Eau', `${litres(x.cl)} sur ${litres(E().reglages.eauBut)}`, x.eau, COULEUR.eau, IR.goutte], ['repas', 'Repas', `${x.nr} sur 3`, x.nr / 3, COULEUR.repas, IR.feuille]];
  boite(`<div class="pile"><h2>${maj(dateFr(j, { weekday: 'long', day: 'numeric', month: 'long' }))}</h2><div class="trois3">${L.map(([, n, t, v, c, i]) => `<div>${rond(v, c, 58, 7, i)}<b>${n}</b><small>${t}</small></div>`).join('')}</div><p class="doux centre">La barre du jour se remplit avec ces trois choses.</p><button class="btn second" data-non>Fermer</button></div>`);
}
// ---------- le fil : ce qu'il reste à faire, dans l'ordre de la journée ----------
// h : à partir de quelle heure on le propose. Avant, la ligne attend dans « Plus tard »
function leFil(refaire, auj) {
  const x = jourPlein(auj), n = S.dormi(S.nuitDe(auj)), o = Pas.objectif(), p = Pas.faits(), L = duJourRepas(auj), hu = humeur(), mange = s => L.filter(r => r.s === s).map(r => r.n.replace(/, [^,]*$/, '')).join(', '), ici = f => () => { const y = scrollY; f(); scrollTo(0, y); };
  const repas = (s, t, h) => ({ id: 't-rep' + s, h, ic: 'feuille', t, dit: mange(s) ? esc(mange(s)) : 'Pas encore noté', ok: !!mange(s), act: 'Noter', go: () => noter(refaire, s), voir: ouvrirNutri });
  const marche = () => Pas.jamaisDemande() ? Pas.demander(refaire, { avant: refaire }) : Pas.ouvrir(ici(refaire));
  return [
    { id: 't-nuit', h: 0, ic: 'lune', t: 'Ma nuit', dit: n ? S.dureeDite(n) : 'Combien de temps tu as dormi ?', ok: !!n, act: 'Noter', go: () => noterNuit(refaire), voir: () => S.nuitDe(auj) ? sommeil() : noterNuit(refaire) },
    repas(0, 'Petit-déjeuner', 0),
    { id: 't-eau', h: 0, ic: 'goutte', t: 'Boire', dit: `${litres(x.cl)} sur ${litres(E().reglages.eauBut)}`, v: x.eau, ok: x.eau >= 1, act: '+ 25 cl', go: () => { verser(25); vib(15); ici(refaire)(); $('#t-eau .act')?.focus({ preventScroll: true }); }, voir: ouvrirNutri },
    repas(1, 'Déjeuner', 11),
    { id: 't-pas', h: 0, ic: 'pied', t: 'Marcher', dit: Pas.jamaisDemande() ? 'Choisis ton nombre de pas' : o ? `${nb(p)} sur ${nb(o)} pas` : p ? `${nb(p)} pas` : 'Note tes pas du jour', v: o ? Math.min(1, p / o) : 0, ok: o ? p >= o : p > 0, act: Pas.jamaisDemande() ? 'Choisir' : 'Noter', go: marche, voir: marche },
    repas(2, 'Dîner', 18),
    { id: 't-hum', h: 17, ic: 'visage', t: 'Mon humeur', dit: hu === undefined ? 'Un seul bouton à toucher' : HUMEURS[hu][0], ok: hu !== undefined, act: 'Noter', go: () => humeurPage(refaire), voir: () => humeurPage(refaire) },
  ];
}
const ligneF = f => `<li class="${f.ok ? 'ok' : ''}" id="${f.id}"><button class="va"><span class="ic-c ${f.v && !f.ok ? 'part' : ''}" ${f.v && !f.ok ? `style="--v:${Math.round(f.v * 100)}"` : ''}>${f.ok ? IR.ok : IR[f.ic]}</span><span><b>${f.t}</b><small>${f.dit}</small></span></button><button class="act" aria-label="${f.ok ? 'Voir' : f.act}, ${f.t}">${f.ok ? 'Voir' : f.act}</button></li>`;
function filHtml(F, sport, repos) {
  const h = new Date().getHours(), reste = F.filter(f => !f.ok), tot = [...F.map(f => f.ok), sport || repos], n = tot.filter(Boolean).length, now = reste.filter(f => h >= f.h), tard = reste.filter(f => h < f.h), faits = F.filter(f => f.ok), pli = (id, t, L) => L.length ? `<details class="pli fil-p" id="${id}"><summary class="rang"><span><b>${t}</b><small>${L.map(f => f.t).join(', ')}</small></span>${I.plus}</summary><ul class="fil">${L.map(ligneF).join('')}</ul></details>` : '';
  return `<section class="jour-f"><div class="fil-t"><h2>Ma journée</h2><span aria-live="polite">${n} sur ${tot.length}</span></div><div class="seg" aria-hidden="true">${tot.map((_, i) => `<i class="${i < n ? 'ok' : ''}"></i>`).join('')}</div>${now.length ? `<ul class="fil">${now.map(ligneF).join('')}</ul>` : `<p class="carte mess">${tard.length ? 'Rien d’autre pour l’instant.' : 'Tout est noté. Belle journée !'}</p>`}${pli('tard', 'Plus tard', tard)}${pli('faits', 'Déjà fait', faits)}</section>`;
}
// la carte du défi en cours : ce qui est fait et ce qu'il reste
const carteDefi = c => c ? `<button class="defi-c" id="dc"><span class="pic">${IR.drapeau}</span><span><b>${esc(c.nom)}</b><i class="barre" aria-hidden="true"><i style="width:${(100 * Math.min(1, c.v)).toFixed(1)}%"></i></i><small>${c.dit}</small></span></button>` : `<button class="defi-c" id="dc"><span class="pic">${IR.drapeau}</span><span><b>Choisis un défi</b><small>Court ou long, à ton rythme.</small></span>${I.plus}</button>`;
// ---------- la page : toujours le même ordre ----------
// now : { t, p, b, go, autre, ph } ; d : l'exercice du jour, pour la photo ; reste : ce qui vient en dessous (règles d'un long défi)
export function pageAccueil({ now, d, avant = '', reste = '', refaire }) {
  const K = E().cartes, auj = M.jour(), c = enCours()[0], { neuf } = venue(auj), t = now.t.length, x = jourPlein(auj), F = leFil(refaire, auj), J = defiJour(auj), dj = J.J && !J.fait && E().jours.length ? J : null; if (neuf) { E().ouvert.vu = 1; M.garder(); }
  montrer('jour', `<div class="page maison"><header class="haut-j"><p>${maj(dateFr(auj, { weekday: 'long' }))}<small>${dateFr(auj, { day: 'numeric', month: 'long' })}</small></p>${pastille()}${hautDroit()}</header>
  ${semaineHtml(auj)}
  <section class="une jour-u">${now.img ? `<div class="une-o"><img src="${now.img}" alt=""></div>` : `<img class="une-p" src="${photo(now.ph || d)}" width="960" height="1200" alt="">`}<div class="une-t"><small>Maintenant</small><h1 class="${t > 10 ? 'long' : ''}">${now.t}</h1><p>${now.p}</p><button class="btn" id="go">${now.b}</button></div></section>
  ${now.autre ? `<button class="btn lien" id="autre">${now.autre[0]}</button>` : ''}
  ${avant}${rappelsHtml()}${carteMal()}${filHtml(F, x.sport, x.repos)}
  <section>${reste ? '' : '<h2>Mes défis</h2>'}${K.paquets && !now.img ? `<button class="defi-c" id="pq"><img class="pic-i" src="${imPaquet()}" width="700" height="1018" alt=""><span><b>${pl(K.paquets, 'paquet')} à ouvrir</b><small>3 cartes dans chaque paquet.</small></span>${I.plus}</button>` : ''}${dj ? `<button class="defi-c" id="dj"><span class="pic">${IR.eclair}</span><span><b>Défi du jour : ${dj.J.dit.toLowerCase()}</b><small>${ditJour(dj)}</small></span>${I.plus}</button>` : ''}${carteDefi(c)}</section>${reste}</div>`, { onglet: 'jour' });
  brancherRappels(refaire); $('#go').onclick = now.go; if (now.autre) $('#autre').onclick = now.autre[1]; $('#dc').onclick = () => voirDefi(c); if (dj) $('#dj').onclick = lancerJour; if ($('#pq')) $('#pq').onclick = () => paquet(); if ($('#mal')) $('#mal').onclick = () => mauxPage(refaire); $('#fla').onclick = laFlamme; $$('[data-jr]').forEach(b => b.onclick = () => { vib(10); unJour(b.dataset.jr); });
  for (const f of F) { const e = $('#' + f.id); if (e) { $('.va', e).onclick = f.voir; $('.act', e).onclick = f.ok ? f.voir : f.go; } } feterAccueil();
}
export function laFlamme() { const s = M.serie(), d = boite(`<div class="pile centre"><h2>${s ? `${pl(s, 'jour')} d’affilée` : 'Ta flamme t’attend'}</h2><p>${s ? 'Un jour de repos prévu ne l’éteint pas.' : 'Fais une séance : elle s’allume.'}</p><button class="btn" id="vd">Voir les défis</button><button class="btn lien" data-non>Fermer</button></div>`); d.querySelector('#vd').onclick = () => { d.close(); voirDefi(null); }; }

