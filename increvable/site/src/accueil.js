// « Ma journée » : des barres avec seulement ce que la personne a vraiment noté, et son humeur. Montrée dans « Ma santé ».
import * as M from './memoire.js';
import * as Pas from './pas.js';
import * as S from './sante.js';
import { $ } from './ui.js';
import { bu, litres } from './repas.js';
import { boutonsHumeur, brancherHumeur, humeurPage } from './soin.js';
const E = () => M.etat;
export const maJournee = () => { const j = M.jour(), nuit = S.dormi(S.nuitDe(j)), vise = S.viseNuit(E().profil?.age), b = bu(j), k = E().reglages.eauBut, p = Pas.faits(), o = Pas.objectif(), fait = E().jours.includes(j), repos = M.estRepos(j);
  return `<div class="bloc jauges-j"><h2>Ma journée</h2>${[['b-som', 'Sommeil', nuit ? S.dureeDite(nuit) : 'À noter', nuit / vise], ['b-sea', 'Séance', fait ? 'Faite' : repos ? 'Repos prévu' : 'À faire', fait ? 1 : 0], ['b-eau', 'Eau', `${litres(b)} sur ${litres(k)}`, b / k], ...(o ? [['b-pas', 'Pas', p ? `${p.toLocaleString('fr-FR')} sur ${o.toLocaleString('fr-FR')}` : 'À noter', p / o]] : [])].map(([c, n, t, x]) => `<div class="${c}"><p><b>${n}</b><span>${t}</span></p><i class="jauge" aria-hidden="true"><i style="width:${Math.round(Math.min(1, x) * 100)}%"></i></i></div>`).join('')}<div class="hum-j"><p><b>Mon humeur</b><button class="btn lien" id="hum">Ma semaine</button></p>${boutonsHumeur()}</div></div>`; };
export const brancherJournee = refaire => { brancherHumeur(); $('#hum').onclick = () => humeurPage(refaire); };
