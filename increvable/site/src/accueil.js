// Les petites cartes de l'accueil, toutes pareilles. Une carte qui ne sert pas aujourd'hui ne s'affiche pas.
import * as M from './memoire.js';
import * as Pas from './pas.js';
import * as Prog from './programme.js';
import * as S from './sante.js';
import { $, petite } from './ui.js';
import { bu, litres, ouvrirNutri, duJourRepas } from './repas.js';
import { forme, resumeForme } from './forme.js'; import { course } from './course.js'; import { questions } from './questions.js'; import { cartes } from './cartes.js';
const E = () => M.etat;
export const cartesAccueil = ({ avant = '' } = {}) => { const K = E().cartes.paquets, b = bu(M.jour()), k = E().reglages.eauBut, r = duJourRepas(M.jour()).length, n = S.note(), der = E().sorties.at(-1);
  return `<div class="petites">${K ? petite('pq', '<img src="defi/paquet.webp" width="520" height="760" alt="">', K > 1 ? `${K} paquets` : 'Un paquet', 'À ouvrir', null, 'vif') : ''}${petite('for', 'coeur', 'Ma forme', resumeForme(), n ? n.t / 100 : null, n ? '' : 'vif')}${Prog.cartesProg()}${petite('nut', 'pomme', 'Eau et repas', `${litres(b)} sur ${litres(k)}${r ? `, ${r} repas` : ''}`, b / k)}${Pas.carte()}${petite('cou', 'coureur', 'Course', der ? `${S.km(der.m)} km la dernière fois` : 'Course, marche, vélo')}${avant}${petite('que', 'bulle', 'Mes questions', 'Demande, je réponds')}</div>`; };
export function brancherCartes(refaire) { Prog.brancher(refaire); $('#nut').onclick = () => ouvrirNutri(); $('#for').onclick = () => forme(); $('#cou').onclick = () => course(); $('#que').onclick = () => questions(refaire); if ($('#pq')) $('#pq').onclick = () => cartes(); }
