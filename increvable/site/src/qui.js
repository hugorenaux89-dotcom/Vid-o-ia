// Homme ou femme : le personnage choisi. Ses images sont rangées pareil, celles de la femme dans f/.
import * as M from './memoire.js';
export const quiEst = () => M.etat.reglages.corps === 'femme' ? 'femme' : 'homme';
export const im = f => (quiEst() === 'femme' ? 'f/' : '') + f;
// hors connexion, les images de la femme sont gardées aussi
export const garderImages = () => { if (quiEst() === 'femme') try { navigator.serviceWorker?.controller?.postMessage('femme'); } catch {} };
// les 55 petites images de mouvements tiennent dans une seule planche par personnage (outils/logos/planche.py)
const MVT = 'aboxe aedos aeepaule aepaules agenou ajambe ajambee amarche aouvre apresse atalons boxe cercles chat cote dbarres dloin dpres ecart ecuisse edos eepaule emollet epaules epoitrine fente genoux ggenoux gmur grimpeur hanches jambes marche oiseau ouvre pgenoux planche plente pmur pointe pompe pont presse ptable releve sappui schaise slent spetit squat talons telast tlente traction tsuspendu'.split(' ');
export const vigp = (c, cl = '') => { const i = MVT.indexOf(c); return i < 0 ? '' : `<i class="vigp ${cl}" style="background-image:url(${im('prog/mouvements.webp')});background-size:800% 700%;background-position:${(i % 8 / 7 * 100).toFixed(3)}% ${(Math.floor(i / 8) / 6 * 100).toFixed(3)}%"></i>`; };
