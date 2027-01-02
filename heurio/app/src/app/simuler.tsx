import { useState } from 'react';
import { creneauxPrevus, netEstime } from '../calcul/bilan';
import { dateCourte, dateLongue, duree, euros, lireDate } from '../calcul/format';
import { conditionsLe, dureeTravaillee, erreurCreneau } from '../calcul/paie';
import { ajouterJours, jourSemaine, lundiDe } from '../calcul/temps';
import { useHeurio } from '../donnees/etat';
import { Carte, ChampHeure, ChampPause, Ecran, Erreur, Puces, Texte } from '../ui/composants';
import { ChampDate } from '../ui/date';
import { ChoixModele } from '../ui/modeles';

export default function Simuler() {
  const { d, jour, active, conditionsDe, paieDe, reglages } = useHeurio();
  const [missionId, setMissionId] = useState((active ?? d.missions[0]).id);
  const m = d.missions.find((x) => x.id === missionId)!;
  const [date, setDate] = useState(dateCourte(ajouterJours(jour, (5 - jourSemaine(jour) + 7) % 7)));
  const [debut, setDebut] = useState<number | null>(m.habitDebut);
  const [fin, setFin] = useState<number | null>(m.habitFin);
  const [pause, setPause] = useState(m.habitPause);
  const le = lireDate(date);
  const c = le && debut !== null && fin !== null ? { id: 'simulation', missionId, date: le, debut, fin, pause } : null;
  const probleme = c ? erreurCreneau(c, d.creneaux) : null;
  const sansTaux = le ? conditionsLe(conditionsDe(m.id), le).taux === null : false;
  let resultat = null;
  if (c && !probleme && !sansTaux) {
    const lundi = lundiDe(c.date);
    const semaine = creneauxPrevus(d, lundi, ajouterJours(lundi, 6)).filter((x) => x.missionId === m.id);
    const autres = semaine.filter((x) => x.date !== c.date);
    const avant = paieDe(m, undefined, autres);
    const apres = paieDe(m, undefined, [...autres, c]);
    resultat = {
      brut: apres.totalBrut - avant.totalBrut,
      net: netEstime(apres, reglages.cotisations) - netEstime(avant, reglages.cotisations),
      sup: apres.minutesSup - avant.minutesSup,
      remplace: autres.length < semaine.length,
    };
  }
  return (
    <Ecran>
      {resultat ? (
        <Carte>
          <Texte genre="doux">Travailler le {dateLongue(le!)} te rapporterait</Texte>
          <Texte style={{ fontSize: 38, lineHeight: 46, fontWeight: '800', letterSpacing: -1 }}>≈ {euros(resultat.net)} net</Texte>
          <Texte>{euros(resultat.brut)} brut pour {duree(dureeTravaillee(c!, m.pausePayee))}{resultat.sup ? `, dont ${duree(resultat.sup)} d’heures sup sur la semaine` : ''}.</Texte>
          <Texte genre="petit">{resultat.remplace ? 'Ce jour est déjà dans ton planning : voici ce qu’il vaut avec ces horaires. ' : ''}Calcul fait avec ton planning de la semaine. Rien n’est enregistré.</Texte>
        </Carte>
      ) : null}
      {sansTaux ? <Texte>Ajoute d’abord ton taux horaire dans Réglages, Mes missions.</Texte> : null}
      <Carte>
        {d.missions.length > 1 ? <Puces nom="Mission" valeur={missionId} onChange={setMissionId} choix={d.missions.map((x) => [x.id, x.nom] as const)} /> : null}
        <ChampDate nom="Jour" valeur={date} onChange={setDate} />
        <ChoixModele onChoix={(x) => { setDebut(x.debut); setFin(x.fin); setPause(x.pause); }} />
        <ChampHeure nom="Début" valeur={debut} onChange={setDebut} />
        <ChampHeure nom="Fin" valeur={fin} onChange={setFin} />
        <ChampPause valeur={pause} onChange={setPause} />
        <Erreur>{probleme}</Erreur>
      </Carte>
    </Ecran>
  );
}
