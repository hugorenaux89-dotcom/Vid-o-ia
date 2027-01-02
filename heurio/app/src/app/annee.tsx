import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { detailNet } from '../calcul/bilan';
import { duree, euros } from '../calcul/format';
import { moisDe } from '../calcul/temps';
import { useHeurio } from '../donnees/etat';
import { Carte, Ecran, s, Texte } from '../ui/composants';
import { useEntree } from '../ui/entree';
import { BarresMois, Tuile } from '../ui/graphiques';
import { NOMS_JOUR } from '../ui/journee';
import { useTheme } from '../ui/theme';

export default function Annee() {
  const { d, jour, paieDe, reglages } = useHeurio();
  const { c } = useTheme();
  const entree = useEntree();
  const [an, setAn] = useState(Number(jour.slice(0, 4)));
  const [choisi, setChoisi] = useState(moisDe(jour));
  const mois = Array.from({ length: 12 }, (_, i) => {
    const m = `${an}-${String(i + 1).padStart(2, '0')}`;
    const p = d.missions.map((x) => paieDe(x, m));
    return {
      mois: m, brut: p.reduce((t, x) => t + x.totalBrut, 0), net: p.reduce((t, x) => t + detailNet(x, reglages).net, 0),
      minutes: p.reduce((t, x) => t + x.minutes, 0), sup: p.reduce((t, x) => t + x.minutesSup, 0),
    };
  });
  const somme = (k: 'brut' | 'net' | 'minutes' | 'sup') => mois.reduce((t, m) => t + m[k], 0);
  const jours = new Set(d.creneaux.filter((x) => x.date.startsWith(`${an}-`)).map((x) => x.date)).size;
  const absences = d.jours.filter((x) => x.id.startsWith(`${an}-`));
  const fleche = (signe: string, n: number, dit: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={dit} onPress={() => { setAn(an + n); setChoisi(`${an + n}${choisi.slice(4)}`); }} style={({ pressed }) => [s.pas, { borderColor: c.trait, minHeight: 52, width: 52, opacity: pressed ? 0.6 : 1 }]}>
      <Text style={[s.boutonGrand, { color: c.texte }]}>{signe}</Text>
    </Pressable>
  );
  return (
    <Ecran>
      <View style={s.rang}>{fleche('‹', -1, 'Année précédente')}<Texte genre="titre">{an}</Texte>{fleche('›', 1, 'Année suivante')}</View>
      <Carte>
        <Texte genre="doux">Brut estimé</Texte>
        <Texte style={{ fontSize: 38, lineHeight: 46, fontWeight: '800', letterSpacing: -1 }}>{euros(somme('brut'))}</Texte>
        <Texte>≈ {euros(somme('net'))} net avant impôt</Texte>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Tuile valeur={duree(somme('minutes'))} nom="travaillées" />
          <Tuile valeur={duree(somme('sup'))} nom="d’heures sup" sup={somme('sup') > 0} />
          <Tuile valeur={String(jours)} nom="jours travaillés" />
        </View>
        {absences.length ? <Texte genre="doux">{(Object.keys(NOMS_JOUR) as (keyof typeof NOMS_JOUR)[]).map((t) => [NOMS_JOUR[t], absences.filter((x) => x.type === t).length] as const).filter(([, n]) => n).map(([x, n]) => `${x} : ${n}`).join(' · ')}</Texte> : null}
      </Carte>
      <Carte>
        <Texte genre="sous">Mois par mois</Texte>
        <BarresMois mois={mois} choisi={choisi} onChange={setChoisi} entree={entree} initiales />
      </Carte>
      <Texte genre="petit">Estimation, ne remplace pas tes fiches de paie.</Texte>
    </Ecran>
  );
}
