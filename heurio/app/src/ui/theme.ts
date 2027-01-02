import { useColorScheme } from 'react-native';
import { useHeurio } from '../donnees/etat';

const clair = {
  fond: '#F6F4EE', carte: '#FFFFFF', texte: '#0F3D33', doux: '#4F6A62', trait: '#DCDDD2', champ: '#F6F4EE',
  action: '#0F3D33', surAction: '#FFFFFF', danger: '#A3281C', piste: '#E4E6DC', anneau: '#0F3D33', barre: '#8FAAA1',
  heros: '#0F3D33', surHeros: '#FFFFFF', douxHeros: '#C4D6CF',
  jours: {
    repos: { fond: '#E9EBE2', encre: '#4F6A62' }, conge: { fond: '#E3EDF8', encre: '#1F66B0' },
    maladie: { fond: '#FBE7E1', encre: '#AD4218' }, ferie: { fond: '#F5E4F5', encre: '#7A2A7E' },
  },
};
export type Couleurs = typeof clair;
const sombre: Couleurs = {
  fond: '#0A1F1A', carte: '#12302A', texte: '#F1F5EF', doux: '#A9C0B8', trait: '#27483F', champ: '#0A1F1A',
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

export function useTheme(): { c: Couleurs; estSombre: boolean } {
  const { reglages } = useHeurio();
  const systeme = useColorScheme();
  const estSombre = reglages.theme === 'auto' ? systeme === 'dark' : reglages.theme === 'sombre';
  return { c: estSombre ? sombre : clair, estSombre };
}
