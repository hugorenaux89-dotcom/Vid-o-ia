import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { dateLongue, duree, euros, JOURS, nomMois } from '../calcul/format';
import type { DateJour } from '../calcul/temps';
import type { TypeJour } from '../calcul/types';
import { Texte } from './composants';
import { SUP, useTheme } from './theme';

const DESSINS: Record<TypeJour, string> = {
  repos: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  conge: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  maladie: 'M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z',
  ferie: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
};
export function IconeJour({ type, taille = 16 }: { type: TypeJour; taille?: number }) {
  const { c } = useTheme();
  return <Svg width={taille} height={taille} viewBox="0 0 24 24"><Path d={DESSINS[type]} fill="none" stroke={c.jours[type].encre} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}

export function Tuile({ valeur, nom, sup = false }: { valeur: string; nom: string; sup?: boolean }) {
  const { c } = useTheme();
  return (
    <View accessible accessibilityLabel={`${nom} : ${valeur}`} style={{ flexGrow: 1, flexBasis: 92, borderRadius: 14, padding: 10, gap: 2, backgroundColor: sup ? SUP : c.fond }}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: 18, lineHeight: 25, fontWeight: '800', color: sup ? '#0F3D33' : c.texte }}>{valeur}</Text>
      <Text style={{ fontSize: 14, lineHeight: 18, color: sup ? '#0F3D33' : c.doux }}>{nom}</Text>
    </View>
  );
}

const COURTS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const H = 92;

/** Une barre par jour. En jaune, les heures sup ; en pointillés, ce qui est prévu. */
export function BarresSemaine({ jours, aujourdhui, entree }: { jours: { date: DateJour; total: number; sup: number; prevu: number }[]; aujourdhui: DateJour; entree: number }) {
  const { c } = useTheme();
  const max = Math.max(480, ...jours.map((j) => j.total + j.prevu));
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {jours.map((j, i) => {
        const auj = j.date === aujourdhui;
        const px = (m: number) => Math.round((m / max) * H * entree);
        const normales = j.total - j.sup;
        return (
          <View key={j.date} accessible accessibilityLabel={`${dateLongue(j.date)} : ${j.total ? duree(j.total) : j.prevu ? `prévu ${duree(j.prevu)}` : 'rien'}${j.sup ? `, dont ${duree(j.sup)} sup` : ''}`} style={{ flex: 1, minWidth: 0, alignItems: 'center', gap: 4 }}>
            <View style={{ height: H + 2, width: 22, justifyContent: 'flex-end', gap: 2 }}>
              {j.sup ? <View style={{ height: Math.max(3, px(j.sup)), backgroundColor: SUP, borderTopLeftRadius: 4, borderTopRightRadius: 4 }} /> : null}
              {normales ? <View style={{ height: px(normales), backgroundColor: c.anneau, borderTopLeftRadius: j.sup ? 0 : 4, borderTopRightRadius: j.sup ? 0 : 4 }} /> : null}
              {!j.total && j.prevu ? <View style={{ height: px(j.prevu), borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.doux, borderRadius: 4 }} /> : null}
              {!j.total && !j.prevu ? <View style={{ height: 3, borderRadius: 2, backgroundColor: c.piste }} /> : null}
            </View>
            <Text maxFontSizeMultiplier={1.3} style={{ fontSize: 14, fontWeight: auj ? '800' : '500', color: auj ? c.texte : c.doux, textDecorationLine: auj ? 'underline' : 'none' }}>{JOURS[i][0].toUpperCase()}</Text>
          </View>
        );
      })}
    </View>
  );
}

/** Brut estimé des derniers mois. Toucher une barre ouvre le mois. */
export function BarresMois({ mois, choisi, onChange, entree, initiales }: { mois: { mois: string; brut: number }[]; choisi: string; onChange: (m: string) => void; entree: number; initiales?: boolean }) {
  const { c } = useTheme();
  const max = Math.max(1, ...mois.map((m) => m.brut));
  const actuel = mois.find((m) => m.mois === choisi);
  return (
    <View style={{ gap: 12 }}>
      {actuel ? <Texte><Text style={{ fontWeight: '800' }}>{euros(actuel.brut)}</Text> en {nomMois(actuel.mois)}</Texte> : null}
      <View accessibilityRole="radiogroup" accessibilityLabel="Mois" style={{ flexDirection: 'row', gap: initiales ? 3 : 6 }}>
        {mois.map((m) => {
          const oui = m.mois === choisi;
          return (
            <Pressable key={m.mois} accessibilityRole="radio" accessibilityState={{ checked: oui }} aria-checked={oui} accessibilityLabel={`${nomMois(m.mois)}, ${euros(m.brut)} brut`} onPress={() => onChange(m.mois)}
              style={({ pressed }) => ({ flex: 1, minWidth: 0, alignItems: 'center', gap: 6, opacity: pressed ? 0.6 : 1 })}>
              <View style={{ height: 110, width: '100%', maxWidth: 34, justifyContent: 'flex-end' }}>
                <View style={{ height: m.brut ? Math.max(4, Math.round((m.brut / max) * 110 * entree)) : 3, backgroundColor: !m.brut ? c.piste : oui ? c.anneau : c.barre, borderTopLeftRadius: 4, borderTopRightRadius: 4 }} />
              </View>
              <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={{ fontSize: 13, fontWeight: oui ? '800' : '500', color: oui ? c.texte : c.doux, textDecorationLine: oui ? 'underline' : 'none' }}>{initiales ? COURTS[Number(m.mois.slice(5)) - 1][0].toUpperCase() : COURTS[Number(m.mois.slice(5)) - 1]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
