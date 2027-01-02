import { useColorScheme } from 'react-native';
import { useHeurio } from '../donnees/etat';

const clair = {
  fond: '#F6F4EE', carte: '#FFFFFF', texte: '#0F3D33', doux: '#4F6A62', trait: '#DCDDD2', champ: '#F6F4EE', encre: '#0F3D33',
  action: '#0F3D33', surAction: '#FFFFFF', danger: '#A3281C', piste: '#E4E6DC', anneau: '#0F3D33', barre: '#8FAAA1',
  heros: '#0F3D33', surHeros: '#FFFFFF', douxHeros: '#C4D6CF',
  jours: {
    repos: { fond: '#E9EBE2', encre: '#4F6A62' }, conge: { fond: '#E3EDF8', encre: '#1F66B0' },
    maladie: { fond: '#FBE7E1', encre: '#AD4218' }, ferie: { fond: '#F5E4F5', encre: '#7A2A7E' },
  },
};
export type Couleurs = typeof clair;
const sombre: Couleurs = {
  fond: '#0A1F1A', carte: '#12302A', texte: '#F1F5EF', doux: '#A9C0B8', trait: '#27483F', champ: '#0A1F1A', encre: '#0F3D33',
  action: '#F1F5EF', surAction: '#0F3D33', danger: '#FF9C8F', piste: '#1F4239', anneau: '#F1F5EF', barre: '#5E8477',
  heros: '#1D4F42', surHeros: '#F1F5EF', douxHeros: '#C4D6CF',
  jours: {
    repos: { fond: '#1F4239', encre: '#B5CAC2' }, conge: { fond: '#1B3A57', encre: '#A9CDF5' },
    maladie: { fond: '#4A2A20', encre: '#FFB9A0' }, ferie: { fond: '#4A2450', encre: '#EDB5F0' },
  },
};
/** Le jaune est réservé aux heures sup, toujours en fond avec un texte foncé. */
export const SUP = '#FFC233';
export const SUR_SUP = '#0F3D33';

/** Le fond et l'encre changent avec la couleur choisie ; le jaune et les couleurs des absences restent les mêmes. */
const PALETTES = {
  bleu: { encre: '#143A66', doux: '#4C6079', barre: '#8FA6C2', nuit: { fond: '#0B1828', carte: '#14263B', trait: '#2A4059', piste: '#1E3450', heros: '#214C80', doux: '#A9BCD2' } },
  violet: { encre: '#3F2A6B', doux: '#625A78', barre: '#A99BC8', nuit: { fond: '#15102A', carte: '#221A3D', trait: '#3B3060', piste: '#2F2650', heros: '#4B378A', doux: '#BDB3D6' } },
  bordeaux: { encre: '#6B1F36', doux: '#7A5A63', barre: '#C79BA8', nuit: { fond: '#200D14', carte: '#34171F', trait: '#552B37', piste: '#46212C', heros: '#7E2A44', doux: '#D6B3BC' } },
};
function teinter(couleur: keyof typeof PALETTES | 'vert', estSombre: boolean): Couleurs {
  const base = estSombre ? sombre : clair;
  if (couleur === 'vert') return base;
  const { encre, doux, barre, nuit } = PALETTES[couleur];
  return estSombre
    ? { ...base, ...nuit, champ: nuit.fond, surAction: encre, encre, barre: doux, douxHeros: '#DDE3EA' }
    : { ...base, encre, texte: encre, action: encre, anneau: encre, heros: encre, doux, barre, douxHeros: '#DDE3EA' };
}

export function useTheme(): { c: Couleurs; estSombre: boolean } {
  const { reglages } = useHeurio();
  const systeme = useColorScheme();
  const estSombre = reglages.theme === 'auto' ? systeme === 'dark' : reglages.theme === 'sombre';
  return { c: teinter(reglages.couleur, estSombre), estSombre };
}
