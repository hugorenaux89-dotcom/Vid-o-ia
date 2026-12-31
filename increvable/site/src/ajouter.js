// Le bouton « + » de l'accueil : tout noter depuis un seul endroit.
import * as M from './memoire.js'; import * as Pas from './pas.js';
import { $, IR, boite, info, vib } from './ui.js';
import { noterRepas, bu, verser, litres, photoPrise } from './repas.js'; import { noterNuit } from './forme.js'; import { humeurPage } from './soin.js'; import { noterTension } from './tension.js'; import { carnet } from './carnet.js'; import { sports, choisirSports } from './course.js'; import { fiche } from './fiche.js';
const E = () => M.etat;
export const boutonPlus = () => `<button class="plus-f" id="plus" aria-label="Noter quelque chose">${IR.ajout}</button>`;
export function brancherPlus(refaire) { $('#plus').onclick = () => ajouter(refaire); }
export function ajouter(refaire) {
  vib(15); const L = [['repas', 'feuille', 'Un repas', () => noterRepas(refaire)], ['eau', 'goutte', '+ 25 cl d’eau', () => { verser(25); refaire(); info(`${litres(bu())} aujourd’hui.`); }], ['sport', 'coureur', 'Un sport', () => E().sports.length ? sports() : choisirSports()], ['salle', 'altere', 'La salle', () => carnet()], ['pas', 'pied', 'Mes pas', () => Pas.jamaisDemande() ? Pas.demander(refaire, { avant: refaire }) : Pas.ouvrir(refaire)], ['nuit', 'lune', 'Ma nuit', () => noterNuit(refaire)], ['humeur', 'visage', 'Mon humeur', () => humeurPage(refaire)], ['tension', 'tension', 'Ma tension', () => noterTension(refaire)], ['medoc', 'pilule', 'Médicament', () => fiche(refaire)]];
  const d = boite(`<div class="pile"><h2>Qu’est-ce que tu notes ?</h2><button class="btn" id="ph0">${IR.photo}Photo de mon repas</button><input type="file" id="f0" accept="image/*" capture="environment" aria-label="Photo du repas" hidden><div class="neuf-g">${L.map(([k, ic, n]) => `<button data-n="${k}"><span class="ic-c">${IR[ic]}</span>${n}</button>`).join('')}</div><button class="btn lien" data-non>Fermer</button></div>`);
  d.querySelector('#ph0').onclick = () => d.querySelector('#f0').click(); d.querySelector('#f0').onchange = e => { const x = e.target.files[0]; if (x) { d.addEventListener('close', () => photoPrise(x), { once: true }); d.close(); } };   // attendre la fermeture : la boîte suivante est la même
  d.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { d.close(); L.find(x => x[0] === b.dataset.n)[3](); });
}
