import { useLinking as origine } from '../node_modules/expo-router/build/fork/useLinking.native';

/**
 * Dans un navigateur, Expo prend chaque message reçu par la page pour un lien à ouvrir.
 * Le cadre de claude.ai en envoie, ce qui affichait « Unmatched Route ». La version d'essai n'ouvre aucun lien externe.
 */
const aucunLien = () => () => {};
export const useLinking = (ref, options) => origine(ref, { ...options, subscribe: aucunLien });
