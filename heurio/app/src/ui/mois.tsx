import { Pressable, Text, View } from 'react-native';
import { majuscule, nomMois } from '../calcul/format';
import { ajouterMois } from '../calcul/temps';
import { s, Texte } from './composants';
import { useTheme } from './theme';

export function ChoixMois({ mois, onChange }: { mois: string; onChange: (m: string) => void }) {
  const { c } = useTheme();
  const fleche = (signe: string, n: number, dit: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={dit} onPress={() => onChange(ajouterMois(mois, n))} style={({ pressed }) => [s.pas, { borderColor: c.trait, minHeight: 52, width: 52, opacity: pressed ? 0.6 : 1 }]}>
      <Text style={[s.boutonGrand, { color: c.texte }]}>{signe}</Text>
    </Pressable>
  );
  return (
    <View style={s.rang}>
      {fleche('‹', -1, 'Mois précédent')}
      <Texte genre="sous" style={{ flex: 1, textAlign: 'center' }}>{majuscule(nomMois(mois))}</Texte>
      {fleche('›', 1, 'Mois suivant')}
    </View>
  );
}
