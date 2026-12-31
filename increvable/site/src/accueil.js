// « Aujourd'hui » : la séance du jour en grand avec sa photo, puis mes chiffres, mon défi et ma semaine. Tout vient de ce que la personne note.
import * as M from './memoire.js';
import * as Pas from './pas.js';
import * as S from './sante.js';
import { $, $$, I, IR, pl, dateFr, boite, montrer, vib, rond, photo, pastille, imPaquet, esc } from './ui.js';
import { COULEUR } from './themes.js';
import { logoSvg } from './marque.js';
import { sommeil, noterNuit } from './forme.js';
import { bu, litres, duJourRepas, ouvrirNutri } from './repas.js';
import { boutonsHumeur, brancherHumeur, humeurPage, carteMal, mauxPage } from './soin.js';
import { venue } from './maintenant.js';
import { enCours, voirDefi, feterAccueil } from './pagedefis.js';
import { paquet } from './cartes.js';
import { boutonPlus, brancherPlus } from './ajouter.js'; import { rappelsHtml, brancherRappels } from './fiche.js';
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
export const semaineHtml = (auj = M.jour()) => `<div class="sem-r" role="group" aria-label="Ma semaine">${laSemaine(auj).map((j, i) => { const x = jourPlein(j, auj), fut = j > auj; return `<button data-jr="${j}" class="${j === auj ? 'auj' : ''}" ${fut ? 'disabled' : ''} aria-label="${dateFr(j, { weekday: 'long' })} : ${fut ? 'à venir' : `${Math.round(x.v * 100)} % rempli`}"><small>${'LMMJVSD'[i]}</small><b>${+j.slice(8)}</b><i class="barre" aria-hidden="true"><i style="width:${fut ? 0 : (x.v * 100).toFixed(0)}%"></i></i></button>`; }).join('')}</div>`;
export function unJour(j) {
  const x = jourPlein(j), L = [['seance', 'Sport', x.sport ? 'Fait' : x.repos ? 'Repos prévu' : 'Pas noté', x.sport || x.repos ? 1 : 0, COULEUR.sport, IR.eclair], ['eau', 'Eau', `${litres(x.cl)} sur ${litres(E().reglages.eauBut)}`, x.eau, COULEUR.eau, IR.goutte], ['repas', 'Repas', `${x.nr} sur 3`, x.nr / 3, COULEUR.repas, IR.feuille]];
  boite(`<div class="pile"><h2>${maj(dateFr(j, { weekday: 'long', day: 'numeric', month: 'long' }))}</h2><div class="trois3">${L.map(([, n, t, v, c, i]) => `<div>${rond(v, c, 58, 7, i)}<b>${n}</b><small>${t}</small></div>`).join('')}</div><p class="doux centre">La barre du jour se remplit avec ces trois choses.</p><button class="btn second" data-non>Fermer</button></div>`);
}
// ---------- mes chiffres du jour : on touche, on note ----------
export const chiffresJour = () => { const auj = M.jour(), x = jourPlein(auj), p = Pas.faits(), o = Pas.objectif(), n = S.dormi(S.nuitDe(auj)); return `<div class="vals">${[['t-rep', `${x.nr} sur 3`, 'Repas', x.nr / 3], ['t-eau', litres(x.cl), 'Eau', x.eau], ['t-nuit', n ? S.dureeDite(n) : '–', 'Sommeil', n / S.viseNuit(E().profil?.age)], ['t-pas', p || o ? nb(p) : '–', 'Pas', o ? p / o : p ? 1 : 0]].map(([id, a, b, v]) => `<button id="${id}"><b>${a}</b><small>${b}</small><i class="barre" aria-hidden="true"><i style="width:${(100 * Math.min(1, v || 0)).toFixed(1)}%"></i></i></button>`).join('')}</div>`; };
export function brancherChiffres(refaire) { $('#t-eau').onclick = $('#t-rep').onclick = () => ouvrirNutri(); $('#t-nuit').onclick = () => S.nuitDe(M.jour()) ? sommeil() : noterNuit(refaire); $('#t-pas').onclick = () => Pas.jamaisDemande() ? Pas.demander(refaire, { avant: refaire }) : Pas.ouvrir(() => { const y = scrollY; refaire(); scrollTo(0, y); }); }
// la carte du défi en cours : ce qui est fait et ce qu'il reste
const carteDefi = c => c ? `<button class="defi-c" id="dc"><span class="pic">${IR.drapeau}</span><span><b>${esc(c.nom)}</b><i class="barre" aria-hidden="true"><i style="width:${(100 * Math.min(1, c.v)).toFixed(1)}%"></i></i><small>${c.dit}</small></span></button>` : `<button class="defi-c" id="dc"><span class="pic">${IR.drapeau}</span><span><b>Choisis un défi</b><small>Court ou long, à ton rythme.</small></span>${I.plus}</button>`;
// ---------- la page : toujours le même ordre ----------
// now : { t, p, b, go, autre, ph } ; d : l'exercice du jour, pour la photo ; reste : ce qui vient en dessous (règles d'un long défi)
export function pageAccueil({ now, d, avant = '', reste = '', refaire }) {
  const K = E().cartes, auj = M.jour(), c = enCours()[0], { neuf } = venue(auj), t = now.t.length; if (neuf) { E().ouvert.vu = 1; M.garder(); }
  montrer('jour', `<div class="page maison"><header class="haut-j"><span class="marque-r">${logoSvg(28)}Ravigo</span>${pastille()}</header>
  <section class="jour-u"><p class="jour-d">${maj(dateFr(auj, { weekday: 'long', day: 'numeric', month: 'long' }))}</p><h1 class="${t > 14 ? 'long' : t > 9 ? 'moyen' : ''}">${now.t}</h1><p class="jour-s">${now.p}</p>
  ${now.img ? `<div class="jour-o"><img src="${now.img}" alt=""></div>` : `<img class="jour-p" src="${photo(now.ph || d)}" width="1000" height="900" alt="">`}</section>
  <button class="btn" id="go">${now.b}</button>${now.autre ? `<button class="btn lien" id="autre">${now.autre[0]}</button>` : ''}
  ${chiffresJour()}${avant}${rappelsHtml()}${carteMal()}${K.paquets && !now.img ? `<button class="defi-c" id="pq"><img class="pic-i" src="${imPaquet()}" width="700" height="1018" alt=""><span><b>${pl(K.paquets, 'paquet')} à ouvrir</b><small>3 cartes dans chaque paquet.</small></span>${I.plus}</button>` : ''}${carteDefi(c)}${reste}<section><h2>Ma semaine</h2>${semaineHtml(auj)}</section></div>${boutonPlus()}`, { onglet: 'jour' });
  brancherPlus(refaire); brancherRappels(refaire); $('#go').onclick = now.go; if (now.autre) $('#autre').onclick = now.autre[1]; $('#dc').onclick = () => voirDefi(c); if ($('#pq')) $('#pq').onclick = () => paquet(); if ($('#mal')) $('#mal').onclick = () => mauxPage(refaire); $('#fla').onclick = laFlamme; $$('[data-jr]').forEach(b => b.onclick = () => { vib(10); unJour(b.dataset.jr); }); brancherChiffres(refaire); feterAccueil();
}
export function laFlamme() { const s = M.serie(), d = boite(`<div class="pile centre"><h2>${s ? `${pl(s, 'jour')} d’affilée` : 'Ta flamme t’attend'}</h2><p>${s ? 'Un jour de repos prévu ne l’éteint pas.' : 'Fais une séance : elle s’allume.'}</p><button class="btn" id="vd">Voir les défis</button><button class="btn lien" data-non>Fermer</button></div>`); d.querySelector('#vd').onclick = () => { d.close(); voirDefi(null); }; }

