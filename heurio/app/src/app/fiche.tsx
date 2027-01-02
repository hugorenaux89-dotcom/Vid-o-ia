import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { comparerFiche, type Ecart } from '../calcul/bilan';
import { centiemes, duree, euros, lireCentiemes, lireDuree, majuscule, nomMois } from '../calcul/format';
import { calculerPaie } from '../calcul/paie';
import { moisDe } from '../calcul/temps';
import type { Fiche } from '../calcul/types';
import { useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Erreur, s, Texte } from '../ui/composants';

const CHAMPS = [
  ['normales', 'Heures normales', 'heures'], ['sup', 'Heures sup', 'heures'], ['brut', 'Brut total', 'euros'], ['ifm', 'Indemnité de fin de mission (IFM)', 'euros'], ['iccp', 'Indemnité de congés payés (ICCP)', 'euros'],
] as const;
type Cle = (typeof CHAMPS)[number][0];

function Comparaison({ e }: { e: Ecart }) {
  const dire = e.genre === 'heures' ? duree : euros;
  return (
    <View style={{ gap: 4 }}>
      <View style={s.rang}>
        <Texte genre="fort" style={{ flex: 1 }}>{e.nom}</Texte>
        <Texte genre="fort">{e.ok ? '✓ Identique' : `${dire(Math.abs(e.ecart))} ${e.ecart < 0 ? 'de moins' : 'de plus'}`}</Texte>
      </View>
      <Texte genre="doux">Ta fiche : {dire(e.fiche)} · Heurio : {dire(e.attendu)}</Texte>
    </View>
  );
}

export default function EcranFiche() {
  const { missionId, mois } = useLocalSearchParams<{ missionId: string; mois: string }>();
  const { d, jour, conditionsDe, ecrire } = useHeurio();
  const mission = d.missions.find((m) => m.id === missionId);
  const id = `${missionId}-${mois}`;
  const fiche = d.fiches.find((f) => f.id === id);
  const [t, setT] = useState<Record<Cle, string>>(() => Object.fromEntries(CHAMPS.map(([k, , genre]) => {
    const v = fiche?.[k] ?? null;
    return [k, v === null ? '' : genre === 'heures' ? duree(v) : centiemes(v)];
  })) as Record<Cle, string>);
  const [remonter, setRemonter] = useState(0);
  const [change, setChange] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  if (!mission || !/^\d{4}-\d{2}$/.test(mois ?? '')) return <Ecran><Texte>Cette fiche n’existe pas.</Texte></Ecran>;

  const paie = calculerPaie(mission, conditionsDe(mission.id), d.creneaux, mois);
  const ecarts = fiche && !change ? comparerFiche(paie, fiche) : [];
  const moins = ecarts.filter((e) => !e.ok && e.ecart < 0);
  const comparer = () => {
    const f = { id, missionId: mission.id, mois } as Fiche;
    for (const [k, nom, genre] of CHAMPS) {
      const v = t[k].trim() ? (genre === 'heures' ? lireDuree(t[k]) : lireCentiemes(t[k].replace('€', ''))) : null;
      if (t[k].trim() && v === null) return setErreur(`Vérifie « ${nom} ».`);
      f[k] = v;
    }
    if (CHAMPS.every(([k]) => f[k] === null)) return setErreur('Recopie au moins une ligne de ta fiche.');
    setErreur(null);
    if (ecrire([{ action: 'mettre', table: 'fiches', ligne: f }])) { setChange(false); setRemonter(remonter + 1); }
  };
  return (
    <Ecran remonter={remonter}>
      <View>
        <Texte genre="sous">{majuscule(nomMois(mois))}</Texte>
        <Texte genre="doux">{mission.nom}</Texte>
      </View>
      {mois >= moisDe(jour) ? <Texte>Ce mois n’est pas fini : attends la fin du mois pour une comparaison juste.</Texte> : null}
      {ecarts.length ? (
        <Carte>
          <Texte genre="sous">{ecarts.every((e) => e.ok) ? 'Tout correspond ✓' : moins.length ? 'Il y a un écart à vérifier' : 'Ta fiche indique plus que prévu'}</Texte>
          {ecarts.map((e) => <Comparaison key={e.nom} e={e} />)}
          {moins.length ? <Texte>Vérifie d’abord tes heures dans le calendrier, puis demande une explication à ton agence. L’écart peut aussi venir d’un accord d’entreprise ou d’un autre mode de calcul.</Texte> : null}
          <Texte genre="petit">Les différences d’une minute ou de moins d’un euro sont ignorées.</Texte>
        </Carte>
      ) : null}
      {paie.minutesSansTaux ? (
        <Carte>
          <Texte>Il manque ton taux horaire : seules les heures peuvent être comparées.</Texte>
          <Bouton genre="contour" titre="Ajouter mon taux horaire" onPress={() => router.push({ pathname: '/mission', params: { id: mission.id } })} />
        </Carte>
      ) : null}
      <Carte>
        <Texte genre="sous">Recopie ta fiche de paie</Texte>
        <Texte genre="doux">Laisse vide ce qui n’est pas écrit dessus. L’IFM et l’ICCP sont souvent payées seulement à la fin de la mission.</Texte>
        {CHAMPS.map(([k, nom, genre]) => (
          <Champ key={k} nom={nom} valeur={t[k]} onChange={(v) => { setErreur(null); setChange(true); setT({ ...t, [k]: v }); }} max={12}
            clavier={genre === 'heures' ? 'numbers-and-punctuation' : 'decimal-pad'} suffixe={genre === 'heures' ? undefined : '€'}
            exemple={genre === 'heures' ? '151,67 ou 151 h 40' : '0,00'} />
        ))}
        <Erreur>{erreur}</Erreur>
        <Bouton titre="Comparer" onPress={comparer} />
        {fiche ? <Bouton genre="danger" titre="Effacer cette fiche" onPress={() => { if (ecrire([{ action: 'oter', table: 'fiches', id }])) router.back(); }} /> : null}
      </Carte>
      <Texte genre="petit">Les heures sup d’une semaine à cheval sur deux mois sont comptées dans le mois où tombe le dimanche. Ton agence peut les compter autrement.</Texte>
      <Texte genre="fort">Estimation, ne remplace pas ta fiche de paie.</Texte>
    </Ecran>
  );
}
