import { useColorScheme } from 'react-native';
import { useHeurio } from '../donnees/etat';

const clair = {
  fond: '#F6F4EE', carte: '#FFFFFF', texte: '#0F3D33', doux: '#4F6A62', trait: '#DCDDD2', champ: '#F6F4EE',
  action: '#0F3D33', surAction: '#FFFFFF', danger: '#A3281C', piste: '#E4E6DC', anneau: '#0F3D33',
};
export type Couleurs = typeof clair;
const sombre: Couleurs = {
  fond: '#0A1F1A', carte: '#12302A', texte: '#F1F5EF', doux: '#A9C0B8', trait: '#27483F', champ: '#0A1F1A',
  action: '#F1F5EF', surAction: '#0F3D33', danger: '#FF9C8F', piste: '#1F4239', anneau: '#F1F5EF',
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
