import { View } from 'react-native';
import { duree, euros } from '../calcul/format';
import { diviser } from '../calcul/paie';
import { useHeurio } from '../donnees/etat';
import { Carte, Ecran, EtiquetteSup, s, Texte } from '../ui/composants';
import { useTheme } from '../ui/theme';

export default function Comparer() {
  const { d, paieDe } = useHeurio();
  const { c } = useTheme();
  const liste = d.missions.map((m) => {
    const p = paieDe(m);
    const payees = p.minutes - p.minutesSansTaux;
    return { m, p, jours: new Set(d.creneaux.filter((x) => x.missionId === m.id).map((x) => x.date)).size, heure: payees ? diviser(p.totalBrut * 60, payees) : 0 };
  }).sort((a, b) => b.heure - a.heure);
  const max = Math.max(1, ...liste.map((x) => x.heure));
  return (
    <Ecran>
      <Carte>
        <Texte genre="doux">Toutes tes missions</Texte>
        <Texte genre="titre">{duree(liste.reduce((t, x) => t + x.p.minutes, 0))} d’intérim</Texte>
        <Texte>{euros(liste.reduce((t, x) => t + x.p.totalBrut, 0))} brut estimés, sur {liste.length} mission{liste.length > 1 ? 's' : ''}.</Texte>
      </Carte>
      {liste.map(({ m, p, jours, heure }, i) => (
        <Carte key={m.id}>
          <View style={s.rang}>
            <Texte genre="sous" style={{ flex: 1 }}>{m.nom}</Texte>
            {i === 0 && liste.length > 1 && heure ? <Texte genre="fort">★ La mieux payée</Texte> : null}
          </View>
          {heure ? (
            <>
              <Texte><Texte genre="fort">{euros(heure)}</Texte> brut par heure, tout compris</Texte>
              <View style={{ height: 12, borderRadius: 4, backgroundColor: c.piste, overflow: 'hidden' }}><View style={{ height: 12, borderRadius: 4, width: `${(100 * heure) / max}%`, backgroundColor: c.anneau }} /></View>
            </>
          ) : <Texte genre="doux">{p.minutes ? 'Ajoute le taux horaire pour comparer.' : 'Aucune heure notée.'}</Texte>}
          <Texte genre="doux">{duree(p.minutes)} sur {jours} jour{jours > 1 ? 's' : ''} · {euros(p.totalBrut)} brut</Texte>
          {p.minutesSup ? <EtiquetteSup minutes={p.minutesSup} /> : null}
        </Carte>
      ))}
      <Texte genre="petit">Le montant par heure compte les heures sup, les majorations, les primes et les indemnités d’intérim, mais pas les frais remboursés.</Texte>
    </Ecran>
  );
}
