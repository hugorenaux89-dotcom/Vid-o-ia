import { Pressable, Text, View } from 'react-native';
import { heure } from '../calcul/format';
import { MODELES_DEFAUT } from '../calcul/outils';
import type { Modele } from '../calcul/types';
import { useHeurio } from '../donnees/etat';
import { s, Texte } from './composants';
import { useTheme } from './theme';

/** Horaires prêts à l'emploi : ceux de la personne, ou trois exemples courants. */
export function ChoixModele({ onChoix }: { onChoix: (m: Modele) => void }) {
  const { d } = useHeurio();
  const { c } = useTheme();
  return (
    <View style={{ gap: 8 }}>
      <Texte genre="fort">Modèles d’horaires</Texte>
      <View style={s.puces}>
        {(d.modeles.length ? d.modeles : MODELES_DEFAUT).map((m) => (
          <Pressable key={m.id} accessibilityRole="button" accessibilityLabel={`${m.nom}, ${heure(m.debut)} à ${heure(m.fin)}`} onPress={() => onChoix(m)}
            style={({ pressed }) => [s.puce, { borderColor: c.trait, backgroundColor: c.fond, paddingVertical: 6, opacity: pressed ? 0.6 : 1 }]}>
            <Text style={[s.fort, { color: c.texte }]}>{m.nom}</Text>
            <Text style={[s.petit, { color: c.doux }]}>{heure(m.debut)} à {heure(m.fin)}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
