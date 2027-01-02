import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { centiemes, dateCourte, lireCentiemes, lireDate } from '../calcul/format';
import { conditionsLe } from '../calcul/paie';
import { CONDITIONS_DEFAUT, type Conditions, type Mission } from '../calcul/types';
import { nouvelId, useHeurio } from '../donnees/etat';
import type { Operation } from '../donnees/modele';
import { Bouton, Carte, Champ, ChampHeure, ChampPause, Ecran, Erreur, Interrupteur, Texte } from '../ui/composants';
import { ChampDate } from '../ui/date';
import { confirmer } from '../ui/dialogue';

const PAYE = ['taux', 'seuil1', 'seuil2', 'maj1', 'maj2', 'ifm', 'iccp', 'primeJour', 'fraisJour', 'majNuit', 'majDimanche', 'majFerie'] as const;
type Cle = (typeof PAYE)[number];

export default function EcranMission() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { d, jour, conditionsDe, ecrire } = useHeurio();
  const existante = d.missions.find((m) => m.id === id);
  const historique = existante ? conditionsDe(existante.id) : [];
  const actuelles = historique.length ? conditionsLe(historique, '9999-12-31') : null;

  const [m, setM] = useState<Mission>(existante ?? { id: nouvelId(), nom: '', agence: '', debut: jour, fin: null, habitDebut: 480, habitFin: 960, habitPause: 30, pausePayee: false, ifmDue: true });
  const [hd, setHd] = useState<number | null>(m.habitDebut);
  const [hf, setHf] = useState<number | null>(m.habitFin);
  const [debut, setDebut] = useState(dateCourte(m.debut));
  const [fin, setFin] = useState(m.fin ? dateCourte(m.fin) : '');
  const [depuis, setDepuis] = useState(dateCourte(jour));
  const [nuit, setNuit] = useState<{ nuitDebut: number | null; nuitFin: number | null }>(() => { const { nuitDebut, nuitFin } = actuelles ?? CONDITIONS_DEFAUT; return { nuitDebut, nuitFin }; });
  const [plus, setPlus] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [t, setT] = useState<Record<Cle, string>>(() => {
    const c = actuelles ?? CONDITIONS_DEFAUT;
    return Object.fromEntries(PAYE.map((k) => {
      const v = c[k];
      if (v === null || ((k === 'primeJour' || k === 'fraisJour') && !v)) return [k, ''];
      return [k, centiemes(k.startsWith('seuil') ? Math.round((v * 100) / 60) : v)];
    })) as Record<Cle, string>;
  });

  const lire = (): Omit<Conditions, 'id' | 'missionId' | 'depuis'> | null => {
    const r = {} as Record<Cle, number | null>;
    for (const k of PAYE) {
      const facultatif = k === 'taux' || k === 'primeJour' || k === 'fraisJour';
      const v = !t[k].trim() && facultatif ? (k === 'taux' ? null : 0) : lireCentiemes(t[k]);
      if (v === null && k !== 'taux') return null;
      if (k === 'taux' && t.taux.trim() && !v) return null;
      r[k] = k.startsWith('seuil') ? Math.round((v! * 60) / 100) : v;
    }
    if (nuit.nuitDebut === null || nuit.nuitFin === null) return null;
    return { ...r, ...nuit } as Omit<Conditions, 'id' | 'missionId' | 'depuis'>;
  };
  const lues = lire();
  const change = !!actuelles && !!lues && [...PAYE, 'nuitDebut' as const, 'nuitFin' as const].some((k) => lues[k] !== actuelles[k]);
  // Sans taux jusque-là, rien n'a été calculé : le nouveau taux vaut pour toute la mission.
  const demanderDate = change && actuelles?.taux !== null;

  const enregistrer = () => {
    const dd = lireDate(debut);
    const df = fin.trim() ? lireDate(fin) : null;
    const dc = lireDate(depuis);
    if (!m.nom.trim()) return setErreur('Donne un nom à ta mission.');
    if (hd === null || hf === null || hd === hf) return setErreur('Vérifie tes horaires habituels.');
    if (m.habitPause >= (hf - hd + 1440) % 1440) return setErreur('La pause est plus longue que la journée.');
    if (!dd) return setErreur('Écris la date de début comme 15/06/2026.');
    if (fin.trim() && !df) return setErreur('Écris la date de fin comme 15/06/2026.');
    if (df && df < dd) return setErreur('La fin est avant le début.');
    if (!lues) return setErreur('Vérifie les montants et les pourcentages : deux chiffres au plus après la virgule.');
    if (lues.seuil2 < lues.seuil1) return setErreur('Le deuxième palier doit commencer après le premier.');
    if (demanderDate && (!dc || dc < dd)) return setErreur('Écris à partir de quand la nouvelle paie s’applique, après le début de la mission.');

    const ops: Operation[] = [{ action: 'mettre', table: 'missions', ligne: { ...m, nom: m.nom.trim(), agence: m.agence.trim(), debut: dd, fin: df, habitDebut: hd, habitFin: hf } }];
    if (!actuelles) ops.push({ action: 'mettre', table: 'conditions', ligne: { ...lues, id: nouvelId(), missionId: m.id, depuis: dd } });
    else if (demanderDate) {
      // Les conditions prévues à partir de cette date, ou après, sont remplacées.
      for (const c of historique) if (c.depuis >= dc!) ops.push({ action: 'oter', table: 'conditions', id: c.id });
      ops.push({ action: 'mettre', table: 'conditions', ligne: { ...lues, id: nouvelId(), missionId: m.id, depuis: dc! } });
    } else if (change) ops.push({ action: 'mettre', table: 'conditions', ligne: { ...actuelles, ...lues } });
    if (!ecrire(ops)) return;
    if (existante) router.back();
    else router.replace({ pathname: '/planning', params: { id: m.id } });
  };

  const supprimer = async () => {
    const nb = d.creneaux.filter((c) => c.missionId === m.id).length;
    if (!(await confirmer('Supprimer cette mission ?', nb ? `Ses ${nb} créneau(x) d’heures seront aussi supprimés.` : 'Aucune heure n’est notée pour cette mission.', 'Supprimer'))) return;
    const ok = ecrire([
      { action: 'oter', table: 'missions', id: m.id },
      { action: 'oter', table: 'plannings', id: m.id },
      ...historique.map((c): Operation => ({ action: 'oter', table: 'conditions', id: c.id })),
      ...d.extras.filter((x) => x.missionId === m.id).map((x): Operation => ({ action: 'oter', table: 'extras', id: x.id })),
      ...d.pointages.filter((x) => x.missionId === m.id).map((x): Operation => ({ action: 'oter', table: 'pointages', id: x.id })),
      ...d.fiches.filter((f) => f.missionId === m.id).map((f): Operation => ({ action: 'oter', table: 'fiches', id: f.id })),
      ...d.creneaux.filter((c) => c.missionId === m.id).map((c): Operation => ({ action: 'oter', table: 'creneaux', id: c.id })),
    ]);
    if (ok && d.missions.length > 1) router.back();
  };
  const nombre = (k: Cle, nom: string, suffixe: string, aide?: string) =>
    <Champ nom={nom} valeur={t[k]} onChange={(v) => setT({ ...t, [k]: v })} suffixe={suffixe} aide={aide} clavier="decimal-pad" exemple="0" max={9} />;

  return (
    <Ecran>
      <Stack.Screen options={{ title: existante ? 'Ma mission' : 'Nouvelle mission' }} />
      <Carte>
        <Champ nom="Nom de la mission" valeur={m.nom} onChange={(nom) => setM({ ...m, nom })} exemple="Entrepôt, usine, chantier…" />
        <Champ nom="Agence d’intérim" valeur={m.agence} onChange={(agence) => setM({ ...m, agence })} exemple="Facultatif" />
        <ChampDate nom="Début" valeur={debut} onChange={setDebut} />
        <ChampDate nom="Fin" valeur={fin} onChange={setFin} exemple="Vide si en cours" />
        {existante && !fin ? <Bouton genre="contour" titre="Terminer aujourd’hui" onPress={() => setFin(dateCourte(jour))} /> : null}
      </Carte>
      <Carte>
        <Texte genre="sous">Horaires habituels</Texte>
        <Texte genre="doux">{existante ? 'Ils sont proposés quand tu ajoutes des heures à la main.' : 'Tu choisiras tes jours juste après.'}</Texte>
        <ChampHeure nom="Début de journée" valeur={hd} onChange={setHd} />
        <ChampHeure nom="Fin de journée" valeur={hf} onChange={setHf} />
        <ChampPause valeur={m.habitPause} onChange={(habitPause) => setM({ ...m, habitPause })} />
        {existante ? <Bouton genre="contour" titre="Voir mon planning" onPress={() => router.push({ pathname: '/planning', params: { id: m.id } })} /> : null}
        <Interrupteur nom="Pause payée" aide="Vaut pour toute la mission, jours passés compris." valeur={m.pausePayee} onChange={(pausePayee) => setM({ ...m, pausePayee })} />
      </Carte>
      <Carte>
        <Texte genre="sous">Paie</Texte>
        {nombre('taux', 'Taux horaire brut', '€ / h', 'Il est écrit sur ton contrat de mission.')}
        {nombre('primeJour', 'Primes brutes par jour', '€', 'Elles comptent dans le calcul des indemnités.')}
        {nombre('fraisJour', 'Panier et trajet par jour', '€', 'Frais remboursés, ajoutés à part.')}
        <Texte genre="fort">Majorations</Texte>
        <Texte genre="petit">Regarde ton contrat : elles dépendent de l’entreprise. Chaque pourcentage s’ajoute au taux de base, en plus des heures sup.</Texte>
        {nombre('majNuit', 'Heures de nuit', '% en plus')}
        {lues?.majNuit || Number(t.majNuit.replace(',', '.')) ? (
          <>
            <ChampHeure nom="La nuit commence à" valeur={nuit.nuitDebut} onChange={(nuitDebut) => setNuit({ ...nuit, nuitDebut })} />
            <ChampHeure nom="La nuit finit à" valeur={nuit.nuitFin} onChange={(nuitFin) => setNuit({ ...nuit, nuitFin })} />
          </>
        ) : null}
        {nombre('majDimanche', 'Dimanche', '% en plus')}
        {nombre('majFerie', 'Jours fériés', '% en plus', 'Le 1er mai travaillé est toujours compté double.')}
        <Interrupteur nom="Indemnité de fin de mission (IFM)" aide="Désactive-la si elle n’est pas due : CDI juste après dans l’entreprise, départ avant la fin, contrat saisonnier." valeur={m.ifmDue} onChange={(ifmDue) => setM({ ...m, ifmDue })} />
        <Bouton genre="contour" titre={plus ? 'Masquer les pourcentages' : 'Modifier les pourcentages'} onPress={() => setPlus(!plus)} />
        {plus ? (
          <>
            <Texte genre="doux">Ce sont les règles habituelles. Ton entreprise peut avoir un accord différent.</Texte>
            {nombre('seuil1', 'Heures sup au-delà de', 'h / semaine')}
            {nombre('maj1', 'Premier palier', '% en plus')}
            {nombre('seuil2', 'Deuxième palier au-delà de', 'h / semaine')}
            {nombre('maj2', 'Deuxième palier', '% en plus')}
            {nombre('ifm', 'Indemnité de fin de mission', '%')}
            {nombre('iccp', 'Indemnité de congés payés (ICCP)', '%')}
          </>
        ) : null}
        {demanderDate ? <ChampDate nom="Nouvelle paie à partir du" valeur={depuis} onChange={setDepuis} aide="Les jours d’avant gardent l’ancienne paie." /> : null}
      </Carte>
      <Erreur>{erreur}</Erreur>
      <Bouton titre="Enregistrer" onPress={enregistrer} />
      {existante ? <Bouton genre="danger" titre="Supprimer la mission" onPress={supprimer} /> : null}
    </Ecran>
  );
}
