import { router } from 'expo-router';
import { dateCourte } from '../calcul/format';
import { useHeurio } from '../donnees/etat';
import { Bouton, Carte, Ecran, Lien, Texte } from '../ui/composants';

export default function Missions() {
  const { d, active } = useHeurio();
  const tri = [...d.missions].sort((a, b) => b.debut.localeCompare(a.debut));
  return (
    <Ecran>
      {tri.map((m) => (
        <Carte key={m.id}>
          <Lien titre={m.nom} detail={`${m.agence ? `${m.agence} · ` : ''}${m.fin ? `du ${dateCourte(m.debut)} au ${dateCourte(m.fin)}` : `en cours depuis le ${dateCourte(m.debut)}`}`}
            onPress={() => router.push({ pathname: '/mission', params: { id: m.id } })} />
        </Carte>
      ))}
      {active ? <Texte genre="doux">Pour commencer une nouvelle mission, ouvre celle en cours et termine-la. Ses heures seront gardées.</Texte>
        : <Bouton titre="Ajouter une mission" onPress={() => router.push('/mission')} />}
    </Ecran>
  );
}
