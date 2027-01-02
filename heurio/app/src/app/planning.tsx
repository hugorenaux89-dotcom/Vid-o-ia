import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ajouterJours, lundiDe } from '../calcul/temps';
import { useHeurio } from '../donnees/etat';
import { Bouton, Ecran, Erreur, Texte } from '../ui/composants';
import { confirmer } from '../ui/dialogue';
import { EditeurPlanning, etatPlanning, planningDepuis } from '../ui/planning';

export default function EcranPlanning() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { d, active, jour, ecrire } = useHeurio();
  const m = d.missions.find((x) => x.id === id) ?? active ?? d.missions[0];
  const actuel = d.plannings.find((p) => p.id === m.id);
  const [e, setE] = useState(() => {
    // Un planning fini reprend au lendemain de sa fin ; sinon, au premier jour pas encore rempli.
    const suite = actuel && ajouterJours(actuel.jusquau && actuel.jusquau < actuel.rempli ? actuel.jusquau : actuel.rempli, 1);
    const lundi = lundiDe(jour);
    const depuis = suite ?? (m.debut > lundi ? m.debut : lundi);
    const r = etatPlanning(depuis, { debut: m.habitDebut, fin: m.habitFin, pause: m.habitPause }, actuel);
    return actuel?.jusquau && actuel.jusquau < jour ? { ...r, choix: 'mois' as const } : r;
  });
  const [erreur, setErreur] = useState<string | null>(null);

  const garder = () => {
    const r = planningDepuis(e, m.id);
    if (typeof r === 'string') return setErreur(r);
    const ok = ecrire([
      { action: 'mettre', table: 'plannings', ligne: r.planning },
      { action: 'mettre', table: 'missions', ligne: { ...m, debut: r.planning.depuis < m.debut ? r.planning.depuis : m.debut, habitDebut: r.habitude.debut, habitFin: r.habitude.fin, habitPause: r.habitude.pause } },
    ]);
    if (ok) router.back();
  };
  const arreter = async () => {
    if (await confirmer('Arrêter le planning ?', 'Les jours déjà remplis restent. Tu noteras les suivants toi-même.', 'Arrêter') && ecrire([{ action: 'oter', table: 'plannings', id: m.id }])) router.back();
  };
  return (
    <Ecran>
      <Texte>Heurio ajoute chaque journée toute seule, après ton heure de fin. Les jours déjà notés ne changent pas.</Texte>
      <EditeurPlanning e={e} onChange={(x) => { setErreur(null); setE(x); }} jour={jour} />
      <Erreur>{erreur}</Erreur>
      <Bouton titre="Enregistrer mon planning" onPress={garder} />
      {actuel ? <Bouton genre="danger" titre="Arrêter le planning" onPress={arreter} /> : null}
    </Ecran>
  );
}
