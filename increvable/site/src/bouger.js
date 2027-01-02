// « Bouger » : tout le sport en une page, cinq grandes affiches.
import * as M from './memoire.js';
import * as D from './defis.js';
import { $, montrer, tuileP, rangIc, enteteP } from './ui.js';
import { etirer } from './soin.js';
import { seances } from './app.js'; import { autres } from './annexes.js'; import { sports, choisirSports, course } from './course.js'; import { carnet } from './carnet.js'; import { defis, enCours } from './pagedefis.js';
import * as Prog from './programme.js';
const E = () => M.etat, mois = () => D.NOMS_MOIS[+D.moisPropose().slice(5, 7) - 1];
export const ouvrirSports = () => E().sports.length ? sports() : choisirSports();
// ---------- Bouger ----------
export function bouger() {
  const nl = M.nbLogos(), L = enCours(), lundi = M.ajout(M.jour(), -((M.semaine(M.jour()) + 6) % 7)), ns = E().sorties.filter(s => s.j >= lundi).length;
  const A = [
    { id: 'x-muscu', img: 'pompes', nom: 'Muscu chez toi', dit: nl ? `5 exercices. Déjà ${nl} logo${nl > 1 ? 's' : ''} sur 50` : '5 exercices, sans aller à la salle', g: true, go: () => seances() },
    { id: 'x-salle', img: 'salle', nom: 'En salle', dit: 'Note tes séries et tes kilos', go: () => carnet() },
    { id: 'x-course', img: 'course', nom: 'Courir', dit: 'Ton trajet, ou le plan 5 km', go: () => course(() => bouger(), 'course') },
    { id: 'x-sports', img: 'natation', nom: 'Tes sports', dit: ns ? `${ns} séance${ns > 1 ? 's' : ''} cette semaine` : 'Natation, tennis, foot, ta montre', go: () => ouvrirSports() },
    { id: 'x-defis', img: 'defis', nom: 'Défis', dit: L.length ? `${L.length} en cours` : `Celui ${/^[ao]/.test(mois()) ? 'd’' : 'de '}${mois()}, le boss…`, go: () => defis() },
  ];
  montrer('bouger', `<div class="page">${enteteP('Bouger')}<div class="mosaique">${A.map(tuileP).join('')}</div><section><h2>Pour t’aider</h2><div class="rangs">${Prog.rang('')}${rangIc('eti', 'etire', 'Étirements', 'Matin, soir, dos')}${rangIc('aut', 'eclair', 'Plus de séances', 'Défi du jour, mélange, duel…')}</div></section></div>`, { onglet: 'bouger' });
  A.forEach(({ id, go }) => { $('#' + id).onclick = go; }); Prog.lienRang(); $('#aut').onclick = autres; $('#eti').onclick = () => etirer();
}
