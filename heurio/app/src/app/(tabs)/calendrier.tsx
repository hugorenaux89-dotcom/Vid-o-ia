import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { dateLongue, duree, heure, JOURS, majuscule, nomMois } from '../../calcul/format';
import { creneauxPrevus } from '../../calcul/bilan';
import { nomFerie } from '../../calcul/feries';
import { totalSemaine } from '../../calcul/paie';
import { prevusLe } from '../../calcul/planning';
import { ajouterJours, jourSemaine, joursDuMois, moisDe } from '../../calcul/temps';
import { useHeurio } from '../../donnees/etat';
import { Carte, Ecran, EtiquetteSup, s, Texte } from '../../ui/composants';
import { NOMS_JOUR, useMinutesDuJour } from '../../ui/journee';
import { IconeJour, Tuile } from '../../ui/graphiques';
import type { TypeJour } from '../../calcul/types';
import { ChoixMois } from '../../ui/mois';
import { useTheme } from '../../ui/theme';

export default function Calendrier() {
  const { d, jour, conditionsDe, paieDe } = useHeurio();
  const { c } = useTheme();
  const minutes = useMinutesDuJour();
  const [mois, setMois] = useState(() => moisDe(jour));
  const premier = `${mois}-01`;
  const debut = ajouterJours(premier, -jourSemaine(premier));
  const nbSemaines = Math.ceil((jourSemaine(premier) + joursDuMois(mois)) / 7);
  const semaines = Array.from({ length: nbSemaines }, (_, i) => {
    const lundi = ajouterJours(debut, i * 7);
    const r = d.missions.map((m) => totalSemaine(m, conditionsDe(m.id), d.creneaux, lundi));
    return { lundi, total: r.reduce((t, x) => t + x.total, 0), sup: r.reduce((t, x) => t + x.sup, 0) };
  });
  const total = minutes(d.creneaux.filter((x) => moisDe(x.date) === mois));
  const sup = d.missions.reduce((t, m) => t + paieDe(m, mois).minutesSup, 0);
  const aVenir = minutes(creneauxPrevus(d, premier, `${mois}-${joursDuMois(mois)}`));
  const marques = d.jours.filter((x) => moisDe(x.id) === mois && !d.creneaux.some((k) => k.date === x.id));
  const types = (Object.keys(NOMS_JOUR) as TypeJour[]).map((t) => [t, marques.filter((x) => x.type === t).length] as const).filter(([, n]) => n);

  return (
    <Ecran haut>
      <ChoixMois mois={mois} onChange={setMois} />
      <View style={{ gap: 4 }}>
        <View style={st.semaine}>{JOURS.map((j) => <Text key={j} accessibilityLabel={j} style={[st.nom, { color: c.doux }]}>{j[0].toUpperCase()}</Text>)}</View>
        {semaines.map(({ lundi }) => (
          <View key={lundi} style={st.semaine}>
            {JOURS.map((_, i) => {
              const date = ajouterJours(lundi, i);
              if (moisDe(date) !== mois) return <View key={date} style={st.case} />;
              const m = minutes(d.creneaux.filter((x) => x.date === date));
              const special = d.jours.find((x) => x.id === date) ?? (nomFerie(date) ? { type: 'ferie' as const } : undefined);
              const note = d.notes.some((x) => x.id === date);
              const prevus = m ? [] : prevusLe(d, date);
              const prevu = prevus.length > 0;
              const minutesPrevues = minutes(prevus.map((x) => ({ ...x, id: '', date })));
              const court = (x: number) => heure(x).replace(/^0(\d)/, '$1').replace(':', 'h');
              const auj = date === jour;
              const dit = m ? duree(m) : special ? NOMS_JOUR[special.type] : prevu ? `prévu ${duree(minutesPrevues)}` : 'rien de noté';
              return (
                <Pressable key={date} accessibilityRole="button" accessibilityLabel={`${dateLongue(date)}, ${dit}${note ? ', avec une note' : ''}`} onPress={() => router.push({ pathname: '/jour/[date]', params: { date } })}
                  style={({ pressed }) => [st.case, { backgroundColor: m ? c.action : special ? c.jours[special.type].fond : c.carte, borderColor: auj ? c.texte : prevu ? c.doux : special ? c.jours[special.type].encre : c.trait, borderStyle: prevu && !auj ? 'dashed' : 'solid', borderWidth: auj ? 3 : prevu ? 1.5 : 1, opacity: pressed ? 0.6 : 1 }]}>
                  <Text maxFontSizeMultiplier={1.4} style={[st.numero, auj && { textDecorationLine: 'underline' }, { color: m ? c.surAction : c.texte }]}>{Number(date.slice(8))}{note ? ' •' : ''}</Text>
                  {!m && special ? <IconeJour type={special.type} taille={15} /> : null}
                  <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[st.heures, !m && special && { fontSize: 11, letterSpacing: -0.3 }, { color: m ? c.surAction : special ? c.jours[special.type].encre : c.doux }]}>{m ? court(m) : special ? NOMS_JOUR[special.type] : prevu ? court(minutesPrevues) : ' '}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      {d.notes.some((x) => moisDe(x.id) === mois) ? <Texte genre="petit">Un point • signale une note.</Texte> : null}
      {d.plannings.length ? <Texte genre="petit">En pointillés : prévu par ton planning, pas encore compté.</Texte> : null}
      <Carte>
        <Texte genre="sous">{duree(total)} en {nomMois(mois)}</Texte>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Tuile valeur={duree(aVenir)} nom="encore prévues" />
          <Tuile valeur={duree(sup)} nom="d’heures sup" sup={sup > 0} />
          <Tuile valeur={String(marques.length)} nom={marques.length > 1 ? 'absences' : 'absence'} />
        </View>
        {types.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {types.map(([t, n]) => (
              <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: c.jours[t].fond, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 }}>
                <IconeJour type={t} />
                <Text style={{ fontSize: 15, fontWeight: '600', color: c.jours[t].encre }}>{NOMS_JOUR[t]} : {n}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {semaines.filter((x) => x.total).map((x) => (
          <View key={x.lundi} style={s.rang}>
            <Texte>{majuscule(dateLongue(x.lundi)).replace('Lundi', 'Semaine du')}</Texte>
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              <Texte genre="fort">{duree(x.total)}</Texte>
              {x.sup ? <EtiquetteSup minutes={x.sup} /> : null}
            </View>
          </View>
        ))}
        {total ? null : <Texte genre="doux">Touche un jour pour noter tes heures.</Texte>}
      </Carte>
    </Ecran>
  );
}

const st = StyleSheet.create({
  semaine: { flexDirection: 'row', gap: 4 },
  nom: { flex: 1, textAlign: 'center', fontSize: 14, fontWeight: '700' },
  case: { flex: 1, minWidth: 0, minHeight: 60, borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 2 },
  numero: { fontSize: 17, fontWeight: '700' },
  heures: { fontSize: 12 },
});
