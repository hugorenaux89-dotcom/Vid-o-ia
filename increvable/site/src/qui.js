// Homme ou femme : le personnage choisi. Ses images sont rangées pareil, celles de la femme dans f/.
import * as M from './memoire.js';
export const quiEst = () => M.etat.reglages.corps === 'femme' ? 'femme' : 'homme';
export const im = f => (quiEst() === 'femme' ? 'f/' : '') + f;
// hors connexion, les images de la femme sont gardées aussi
export const garderImages = () => { if (quiEst() === 'femme') try { navigator.serviceWorker?.controller?.postMessage('femme'); } catch {} };
