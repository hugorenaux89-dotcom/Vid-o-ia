import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { dateCourte, dateLongue, JOURS, lireDate } from '../calcul/format';
import { ajouterJours, aujourdhui, jourSemaine, joursDuMois, moisDe } from '../calcul/temps';
import { Champ, s } from './composants';
import { ChoixMois } from './mois';
import { useTheme } from './theme';

/** Date à taper (15/06/2026) ou à choisir dans un calendrier. */
export function ChampDate({ nom, valeur, onChange, aide, exemple = 'JJ/MM/AAAA' }: { nom: string; valeur: string; onChange: (t: string) => void; aide?: string; exemple?: string }) {
  const { c } = useTheme();
  const [ouvert, setOuvert] = useState(false);
  const choisie = lireDate(valeur);
  const [mois, setMois] = useState(() => moisDe(choisie ?? aujourdhui()));
  const premier = `${mois}-01`;
  const vides = jourSemaine(premier);
  const nb = joursDuMois(mois);
  const cases = Array.from({ length: Math.ceil((vides + nb) / 7) * 7 }, (_, i) => (i < vides || i >= vides + nb ? null : ajouterJours(premier, i - vides)));
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
        <View style={{ flex: 1, minWidth: 0 }}><Champ nom={nom} valeur={valeur} onChange={onChange} clavier="numbers-and-punctuation" max={10} exemple={exemple} /></View>
        <Pressable accessibilityRole="button" accessibilityLabel={`${ouvert ? 'Fermer' : 'Ouvrir'} le calendrier, ${nom}`} accessibilityState={{ expanded: ouvert }} aria-expanded={ouvert}
          onPress={() => { if (!ouvert) setMois(moisDe(choisie ?? aujourdhui())); setOuvert(!ouvert); }}
          style={({ pressed }) => [s.pas, { width: 54, minHeight: 54, borderColor: c.doux, backgroundColor: ouvert ? c.action : 'transparent', opacity: pressed ? 0.6 : 1 }]}>
          <Svg width={24} height={24} viewBox="0 0 24 24"><Path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4" stroke={ouvert ? c.surAction : c.texte} strokeWidth={2.2} strokeLinecap="round" fill="none" /></Svg>
        </Pressable>
      </View>
      {aide ? <Text style={[s.petit, { color: c.doux }]}>{aide}</Text> : null}
      {ouvert ? (
        <View style={{ gap: 4, borderWidth: 1, borderColor: c.trait, borderRadius: 16, padding: 10 }}>
          <ChoixMois mois={mois} onChange={setMois} />
          {Array.from({ length: cases.length / 7 }, (_, l) => (
            <View key={l} style={{ flexDirection: 'row', gap: 2 }}>
              {JOURS.map((j, i) => {
                const date = cases[l * 7 + i];
                if (!date) return <View key={j} style={{ flex: 1 }} />;
                const oui = date === choisie;
                return (
                  <Pressable key={j} accessibilityRole="button" accessibilityLabel={`Choisir ${dateLongue(date)}`} accessibilityState={{ selected: oui }}
                    onPress={() => { onChange(dateCourte(date)); setOuvert(false); }}
                    style={({ pressed }) => ({ flex: 1, minHeight: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: oui ? c.action : 'transparent', opacity: pressed ? 0.6 : 1 })}>
                    <Text maxFontSizeMultiplier={1.4} style={{ fontSize: 16, fontWeight: oui ? '800' : '500', color: oui ? c.surAction : i > 4 ? c.doux : c.texte }}>{Number(date.slice(8))}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
