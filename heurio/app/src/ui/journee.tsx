import { router } from 'expo-router';
import { dateFin, dureeTravaillee } from '../calcul/paie';
import { duree, heure } from '../calcul/format';
import type { Creneau, TypeJour } from '../calcul/types';
import { useHeurio } from '../donnees/etat';
import { Lien, Texte } from './composants';

export const NOMS_JOUR: Record<TypeJour, string> = { repos: 'Repos', conge: 'Congé', maladie: 'Maladie', ferie: 'Férié' };

export function useMinutesDuJour() {
  const { d } = useHeurio();
  const payees = new Map(d.missions.map((m) => [m.id, m.pausePayee]));
  return (liste: Creneau[]) => liste.reduce((t, c) => t + dureeTravaillee(c, payees.get(c.missionId) ?? false), 0);
}

export function ListeCreneaux({ creneaux }: { creneaux: Creneau[] }) {
  const { d } = useHeurio();
  const minutes = useMinutesDuJour();
  const total = minutes(creneaux);
  return (
    <>
      {[...creneaux].sort((a, b) => a.debut - b.debut).map((c) => (
        <Lien key={c.id} titre={`${heure(c.debut)} à ${heure(c.fin)}${dateFin(c) !== c.date ? ' (lendemain)' : ''}`}
          detail={[duree(minutes([c])), c.pause ? `pause ${c.pause} min` : '', d.missions.length > 1 ? d.missions.find((m) => m.id === c.missionId)?.nom : ''].filter(Boolean).join(' · ')}
          onPress={() => router.push({ pathname: '/creneau', params: { date: c.date, id: c.id } })} />
      ))}
      {creneaux.length > 1 ? <Texte genre="fort">Total du jour : {duree(total)}</Texte> : null}
      {total > 600 ? <Texte genre="petit">Plus de 10 h ce jour-là, la durée maximale habituelle.</Texte> : null}
    </>
  );
}
