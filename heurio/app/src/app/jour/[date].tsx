import { router, Stack, useLocalSearchParams } from 'expo-router';
import { dateLongue, majuscule } from '../../calcul/format';
import { dateValide } from '../../calcul/temps';
import type { TypeJour } from '../../calcul/types';
import { useHeurio } from '../../donnees/etat';
import { Bouton, Carte, Ecran, Puces, Texte } from '../../ui/composants';
import { ListeCreneaux, NOMS_JOUR } from '../../ui/journee';

export default function Journee() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const { d, ecrire } = useHeurio();
  if (!dateValide(date)) return <Ecran><Texte>Ce jour n’existe pas.</Texte></Ecran>;
  const creneaux = d.creneaux.filter((c) => c.date === date);
  const special = d.jours.find((j) => j.id === date)?.type ?? null;
  const marquer = (type: TypeJour) => ecrire([type === special ? { action: 'oter', table: 'jours', id: date } : { action: 'mettre', table: 'jours', ligne: { id: date, type } }]);
  return (
    <Ecran>
      <Stack.Screen options={{ title: majuscule(dateLongue(date)) }} />
      <Carte>
        {creneaux.length ? <ListeCreneaux creneaux={creneaux} /> : <Texte>Aucune heure notée ce jour-là.</Texte>}
        <Bouton titre={creneaux.length ? 'Ajouter un autre créneau' : 'Noter mes heures'} onPress={() => router.push({ pathname: '/creneau', params: { date } })} />
      </Carte>
      {creneaux.length ? null : (
        <Carte>
          <Texte genre="sous">Pas travaillé ?</Texte>
          <Puces nom="Jour non travaillé" valeur={special} onChange={marquer} choix={Object.entries(NOMS_JOUR) as [TypeJour, string][]} />
          <Texte genre="petit">{special ? 'Touche encore la même case pour retirer la marque.' : 'Ce jour comptera 0 heure travaillée.'}</Texte>
        </Carte>
      )}
    </Ecran>
  );
}
