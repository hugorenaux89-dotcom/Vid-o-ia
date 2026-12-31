// « Explorer » : tout ce que l'appli sait faire, en cinq chapitres avec leur photo, et une recherche.
import * as M from './memoire.js';
import * as D from './defis.js';
import { $, $$, IR, I, montrer, rayon, rangIc } from './ui.js';
import { fonctions, sansAccent, toutVoir } from './soin.js';
import { seances } from './app.js'; import { sports, choisirSports } from './course.js'; import { ouvrirNutri } from './repas.js'; import { forme } from './forme.js'; import { defis } from './pagedefis.js';
const E = () => M.etat, mois = () => D.NOMS_MOIS[+D.moisPropose().slice(5, 7) - 1];
export const ouvrirSports = () => E().sports.length ? sports() : choisirSports();
const CHAPITRES = () => [
  ['x-muscu', 'pompes', 'Muscu', 'Cinq exercices, un programme, ton carnet de salle', () => seances()],
  ['x-sports', 'sports', 'Sports', 'Course, natation, tennis et ta montre', ouvrirSports],
  ['x-repas', 'repas', 'Repas', 'Photo, calories, eau, recettes, vitamines', () => ouvrirNutri()],
  ['x-sante', 'sante', 'Santé', 'Sommeil, humeur, douleurs, fiche santé', () => forme()],
  ['x-defis', 'defis', 'Défis', `Celui ${/^[ao]/.test(mois()) ? 'd’' : 'de '}${mois()}, le boss, la France à pied`, () => defis()],
];
export function explorer() {
  const L = CHAPITRES(), F = fonctions(() => explorer()).flatMap(([t, l]) => l.map(x => [t, ...x]));
  montrer('explorer', `<div class="page expl"><h1>Explorer</h1><label class="cherche"><span class="cache">Chercher</span>${IR.loupe}<input class="champ" id="ch" type="search" placeholder="Chercher : sommeil, dos, eau" autocomplete="off"></label>
  <div class="liste-p" id="ray">${L.map(([id, img, nom, dit]) => rayon({ id, img, nom, dit })).join('')}</div><button class="btn lien" id="tou">Voir toutes les pages</button>
  <div id="tr" hidden><div class="rangs">${F.map(([, ic, n, d], i) => rangIc(`f-${i}`, ic, n, d)).join('')}</div><p class="doux" id="rn" hidden>Rien trouvé. Essaie un autre mot.</p></div></div>`, { onglet: 'explorer' });
  L.forEach(([id, , , , go]) => { $('#' + id).onclick = go; }); $('#tou').onclick = () => toutVoir(() => explorer());
  F.forEach(([t, , n, d, go, mots], i) => { const e = $(`#f-${i}`); e.dataset.m = sansAccent(`${n} ${d} ${mots} ${t}`); e.onclick = go; });
  $('#ch').oninput = e => { const q = sansAccent(e.target.value.trim()); let n = 0; $('#ray').hidden = $('#tou').hidden = !!q; $('#tr').hidden = !q; if (!q) return; $$('#tr .rang').forEach(x => { const ok = q.split(/\s+/).every(m => x.dataset.m.includes(m)); x.hidden = !ok; n += ok; }); $('#rn').hidden = !!n; };
}
