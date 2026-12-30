// Les petites cartes de l'accueil, toutes pareilles. Une carte qui ne sert pas aujourd'hui ne s'affiche pas.
import * as M from './memoire.js';
import * as Pas from './pas.js';
import * as Prog from './programme.js';
import * as S from './sante.js';
import { $, petite } from './ui.js';
import { bu, litres, ouvrirNutri, duJourRepas } from './repas.js';
import { forme, resumeForme } from './forme.js'; import { course } from './course.js'; import { questions } from './questions.js'; import { cartes } from './cartes.js';
const E = () => M.etat;
// la journée en barres : seulement ce que la personne a vraiment noté
const maJournee = () => { const j = M.jour(), nuit = S.dormi(S.nuitDe(j)), vise = S.viseNuit(E().profil?.age), b = bu(j), k = E().reglages.eauBut, p = Pas.faits(), o = Pas.objectif(), fait = E().jours.includes(j), repos = M.estRepos(j);
  return `<div class="bloc jauges-j"><h2>Ma journée</h2>${[['b-som', 'Sommeil', nuit ? S.dureeDite(nuit) : 'À noter', nuit / vise], ['b-sea', 'Séance', fait ? 'Faite' : repos ? 'Repos prévu' : 'À faire', fait ? 1 : 0], ['b-eau', 'Eau', `${litres(b)} sur ${litres(k)}`, b / k], ...(o ? [['b-pas', 'Pas', p ? `${p.toLocaleString('fr-FR')} sur ${o.toLocaleString('fr-FR')}` : 'À noter', p / o]] : [])].map(([c, n, t, x]) => `<div class="${c}"><p><b>${n}</b><span>${t}</span></p><i class="jauge" aria-hidden="true"><i style="width:${Math.round(Math.min(1, x) * 100)}%"></i></i></div>`).join('')}</div>`; };
export const cartesAccueil = ({ avant = '' } = {}) => { const K = E().cartes.paquets, b = bu(M.jour()), k = E().reglages.eauBut, r = duJourRepas(M.jour()).length, n = S.note(), der = E().sorties.at(-1);
  return `${maJournee()}<div class="petites">${K ? petite('pq', '<img src="defi/paquet.webp" width="520" height="760" alt="">', K > 1 ? `${K} paquets` : 'Un paquet', 'À ouvrir', null, 'vif') : ''}${petite('for', 'coeur', 'Ma forme', resumeForme(), n ? n.t / 100 : null, n ? '' : 'vif')}${Prog.cartesProg()}${petite('nut', 'pomme', 'Eau et repas', `${litres(b)} sur ${litres(k)}${r ? `, ${r} repas` : ''}`, b / k)}${Pas.carte()}${petite('cou', 'coureur', 'Course', der ? `${S.km(der.m)} km la dernière fois` : 'Course, marche, vélo')}${avant}${petite('que', 'bulle', 'Mes questions', 'Demande, je réponds')}</div>`; };
export function brancherCartes(refaire) { Prog.brancher(refaire); $('#nut').onclick = () => ouvrirNutri(); $('#for').onclick = () => forme(); $('#cou').onclick = () => course(); $('#que').onclick = () => questions(refaire); if ($('#pq')) $('#pq').onclick = () => cartes(); }
