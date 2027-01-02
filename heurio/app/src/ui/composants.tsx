import { useEffect, useRef, useState, type ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View, type KeyboardTypeOptions, type ScrollViewInstance, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { duree, heure, lireHeure } from '../calcul/format';
import { useEntree } from './entree';
import { SUP, SUR_SUP, useTheme } from './theme';

/** L'écran revient en haut chaque fois que `remonter` change. */
export function Ecran({ children, haut = false, remonter = 0 }: { children: ReactNode; haut?: boolean; remonter?: number }) {
  const liste = useRef<ScrollViewInstance>(null);
  useEffect(() => { if (remonter) liste.current?.scrollTo({ y: 0, animated: true }); }, [remonter]);
  const { c } = useTheme();
  const bords: Edge[] = haut ? ['top', 'left', 'right'] : ['left', 'right', 'bottom'];
  return (
    <SafeAreaView edges={bords} style={{ flex: 1, backgroundColor: c.fond }}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView ref={liste} keyboardShouldPersistTaps="handled" contentContainerStyle={s.ecran}>{children}</ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type Genre = 'titre' | 'sous' | 'corps' | 'fort' | 'doux' | 'petit';
export function Texte({ genre = 'corps', style, children, ...r }: { genre?: Genre; style?: StyleProp<TextStyle>; children: ReactNode; accessibilityLiveRegion?: 'polite' }) {
  const { c } = useTheme();
  const entete = genre === 'titre' || genre === 'sous';
  return (
    <Text {...r} accessibilityRole={entete ? 'header' : undefined}
      style={[s[genre], { color: genre === 'doux' || genre === 'petit' ? c.doux : c.texte }, style]}>{children}</Text>
  );
}

export function Carte({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return <View style={[s.carte, { backgroundColor: c.carte, borderColor: c.trait }, style]}>{children}</View>;
}

export function Bouton({ titre, detail, onPress, genre = 'plein', desactive }: { titre: string; detail?: string; onPress: () => void; genre?: 'plein' | 'contour' | 'danger' | 'clair'; desactive?: boolean }) {
  const { c } = useTheme();
  const plein = genre === 'plein';
  const clair = genre === 'clair';
  const couleur = clair ? c.encre : plein ? c.surAction : genre === 'danger' ? c.danger : c.texte;
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!desactive }} disabled={desactive} onPress={onPress}
      style={({ pressed }) => [s.bouton, detail ? { minHeight: 84 } : null, {
        backgroundColor: clair ? '#FFFFFF' : plein ? c.action : 'transparent', borderColor: clair ? '#FFFFFF' : plein ? c.action : genre === 'danger' ? c.danger : c.trait,
        opacity: desactive ? 0.45 : pressed ? 0.75 : 1,
      }]}>
      <Text style={[detail ? s.boutonGrand : s.boutonTexte, { color: couleur }]}>{titre}</Text>
      {detail ? <Text style={[s.corps, { color: couleur }]}>{detail}</Text> : null}
    </Pressable>
  );
}

export function Puces<T extends string | number>({ choix, valeur, onChange, nom }: { choix: readonly (readonly [T, string])[]; valeur: T | null; onChange: (v: T) => void; nom: string }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={nom} style={s.puces}>
      {choix.map(([v, t]) => {
        const oui = v === valeur;
        return (
          <Pressable key={v} accessibilityRole="radio" accessibilityState={{ checked: oui }} aria-checked={oui} onPress={() => onChange(v)}
            style={[s.puce, { backgroundColor: oui ? c.action : c.carte, borderColor: oui ? c.action : c.trait }]}>
            <Text style={[s.corps, { color: oui ? c.surAction : c.texte, fontWeight: oui ? '700' : '400' }]}>{t}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Champ({ nom, valeur, onChange, aide, suffixe, clavier, exemple, onBlur, max = 80, secret, long }: {
  nom: string; valeur: string; onChange: (t: string) => void; aide?: string; suffixe?: string; clavier?: KeyboardTypeOptions; exemple?: string; onBlur?: () => void; max?: number; secret?: boolean; long?: boolean;
}) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <Texte genre="fort">{nom}</Texte>
      <View style={[s.champ, { borderColor: c.doux, backgroundColor: c.champ }]}>
        <TextInput accessibilityLabel={nom} value={valeur} onChangeText={onChange} onBlur={onBlur} keyboardType={clavier} maxLength={max} secureTextEntry={secret} multiline={long}
          placeholder={exemple} placeholderTextColor={c.doux} style={[s.saisie, { color: c.texte }, long && { minHeight: 96, textAlignVertical: 'top' }]} />
        {suffixe ? <Texte genre="doux">{suffixe}</Texte> : null}
      </View>
      {aide ? <Texte genre="petit">{aide}</Texte> : null}
    </View>
  );
}

/** Saisie d'heure : taper 730 ou 7h30, ou ajuster par quart d'heure. null tant que le texte n'est pas une heure. */
export function ChampHeure({ nom, valeur, onChange }: { nom: string; valeur: number | null; onChange: (v: number | null) => void }) {
  const { c } = useTheme();
  const [texte, setTexte] = useState<string | null>(null);
  const bouger = (n: number) => {
    setTexte(null);
    onChange(((valeur ?? 480) + n + 1440) % 1440);
  };
  const pas = (signe: string, n: number, dit: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={`${nom} : ${dit} de 15 minutes`} onPress={() => bouger(n)} style={({ pressed }) => [s.pas, { borderColor: c.trait, opacity: pressed ? 0.6 : 1 }]}>
      <Text style={[s.boutonGrand, { color: c.texte }]}>{signe}</Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 6 }}>
      <Texte genre="fort">{nom}</Texte>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {pas('−', -15, 'moins')}
        <TextInput accessibilityLabel={nom} value={texte ?? (valeur === null ? '' : heure(valeur))} keyboardType="number-pad" maxLength={5} selectTextOnFocus
          onChangeText={(t) => { setTexte(t); onChange(lireHeure(t)); }} onBlur={() => { if (valeur !== null) setTexte(null); }}
          style={[s.grosseHeure, { color: c.texte, borderColor: valeur === null ? c.danger : c.doux, backgroundColor: c.champ }]} />
        {pas('+', 15, 'plus')}
      </View>
      {valeur === null ? <Text style={[s.petit, { color: c.danger }]}>Écris une heure, par exemple 730 ou 7h30.</Text> : null}
    </View>
  );
}

const PAUSES = [0, 15, 20, 30, 45, 60];
export function ChampPause({ valeur, onChange }: { valeur: number; onChange: (v: number) => void }) {
  const liste = PAUSES.includes(valeur) ? PAUSES : [...PAUSES, valeur].sort((a, b) => a - b);
  return (
    <View style={{ gap: 8 }}>
      <Texte genre="fort">Pause</Texte>
      <Puces nom="Pause" valeur={valeur} onChange={onChange} choix={liste.map((m) => [m, m === 0 ? 'Aucune' : m < 60 ? `${m} min` : duree(m)] as const)} />
      <Champ nom="Autre durée de pause" valeur={valeur ? String(valeur) : ''} clavier="number-pad" suffixe="minutes" exemple="0" max={3}
        onChange={(t) => onChange(Number(t.replace(/\D/g, '')))} />
    </View>
  );
}

export function Interrupteur({ nom, aide, valeur, onChange }: { nom: string; aide?: string; valeur: boolean; onChange: (v: boolean) => void }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Texte genre="fort">{nom}</Texte>
        {aide ? <Texte genre="petit">{aide}</Texte> : null}
      </View>
      <Switch accessibilityLabel={nom} value={valeur} onValueChange={onChange} trackColor={{ true: '#4E8A78', false: c.trait }} thumbColor="#FFFFFF" />
    </View>
  );
}

export function Lien({ titre, detail, onPress }: { titre: string; detail?: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.lien, { opacity: pressed ? 0.6 : 1 }]}>
      <View style={{ flex: 1 }}>
        <Texte genre="fort">{titre}</Texte>
        {detail ? <Texte genre="doux">{detail}</Texte> : null}
      </View>
      <Svg width={12} height={20} viewBox="0 0 12 20"><Path d="M2 2l8 8-8 8" stroke={c.doux} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg>
    </Pressable>
  );
}

export function EtiquetteSup({ minutes }: { minutes: number }) {
  return <Text style={s.sup}>{duree(minutes)} sup</Text>;
}

export function Erreur({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return children ? <Text accessibilityLiveRegion="polite" accessibilityRole="alert" style={[s.fort, { color: c.danger }]}>{children}</Text> : null;
}

/** L'anneau du logo : il se remplit avec les heures normales, puis le jaune arrive avec les heures sup. */
export function Anneau({ normales, sup, objectif, children }: { normales: number; sup: number; objectif: number; children: ReactNode }) {
  const { c } = useTheme();
  const entree = useEntree();
  const R = 88;
  const tour = 2 * Math.PI * R;
  const echelle = Math.max(objectif, normales + sup, 1);
  const a = (normales / echelle) * tour * entree;
  const b = (sup / echelle) * tour * entree;
  const arc = (longueur: number, depart: number, couleur: string) => longueur > 0
    ? <Circle cx={104} cy={104} r={R} fill="none" stroke={couleur} strokeWidth={22} strokeDasharray={`${longueur} ${tour}`} strokeDashoffset={-depart} transform="rotate(-90 104 104)" /> : null;
  return (
    <View style={{ width: 232, height: 232, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={232} height={232} viewBox="0 0 208 208" style={StyleSheet.absoluteFill}>
        <Circle cx={104} cy={104} r={R} fill="none" stroke={c.piste} strokeWidth={22} />
        {arc(a, 0, c.anneau)}
        {arc(b, a, SUP)}
      </Svg>
      {children}
    </View>
  );
}

export const s = StyleSheet.create({
  ecran: { padding: 20, paddingBottom: 40, gap: 20, width: '100%', maxWidth: 620, alignSelf: 'center' },
  titre: { fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -0.5 },
  sous: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  corps: { fontSize: 17, lineHeight: 24 },
  fort: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  doux: { fontSize: 16, lineHeight: 22 },
  petit: { fontSize: 14, lineHeight: 20 },
  carte: { borderRadius: 20, borderWidth: 1, padding: 18, gap: 14 },
  bouton: { minHeight: 56, borderRadius: 18, borderWidth: 2, paddingHorizontal: 18, paddingVertical: 10, alignItems: 'center', justifyContent: 'center' },
  boutonTexte: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  boutonGrand: { fontSize: 24, lineHeight: 30, fontWeight: '800', textAlign: 'center' },
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  puce: { minHeight: 48, minWidth: 48, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  champ: { minHeight: 54, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  saisie: { flex: 1, minWidth: 0, fontSize: 18, paddingVertical: 12 },
  pas: { width: 60, minHeight: 60, borderWidth: 1.5, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  grosseHeure: { flex: 1, minWidth: 0, minHeight: 60, borderWidth: 1.5, borderRadius: 14, textAlign: 'center', fontSize: 28, fontWeight: '800', fontVariant: ['tabular-nums'] },
  lien: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 12 },
  sup: { alignSelf: 'flex-start', backgroundColor: SUP, color: SUR_SUP, fontSize: 16, fontWeight: '800', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9, overflow: 'hidden' },
  rang: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
});
