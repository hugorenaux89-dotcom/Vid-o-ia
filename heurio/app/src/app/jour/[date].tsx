import { useState } from 'react';
import { nomFerie } from '../../calcul/feries';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { dateLongue, heure, majuscule } from '../../calcul/format';
import { prevuLe } from '../../calcul/planning';
import { dateValide } from '../../calcul/temps';
import type { TypeJour } from '../../calcul/types';
import { useHeurio } from '../../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Puces, Texte } from '../../ui/composants';
import { ListeCreneaux, NOMS_JOUR } from '../../ui/journee';

export default function Journee() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const { d, ecrire } = useHeurio();
  const note = d.notes.find((x) => x.id === date)?.texte ?? '';
  const [texte, setTexte] = useState(note);
  if (!dateValide(date)) return <Ecran><Texte>Ce jour n’existe pas.</Texte></Ecran>;
  const creneaux = d.creneaux.filter((c) => c.date === date);
  const prevu = prevuLe(d, date);
  const ferie = nomFerie(date);
  const special = d.jours.find((j) => j.id === date)?.type ?? null;
  const marquer = (type: TypeJour) => ecrire([type === special ? { action: 'oter', table: 'jours', id: date } : { action: 'mettre', table: 'jours', ligne: { id: date, type } }]);
  return (
    <Ecran>
      <Stack.Screen options={{ title: majuscule(dateLongue(date)) }} />
      {ferie ? <Texte genre="sous">Jour férié : {ferie}</Texte> : null}
      <Carte>
        {creneaux.length ? <ListeCreneaux creneaux={creneaux} /> : prevu ? <Texte>Prévu : {heure(prevu.debut)} à {heure(prevu.fin)}. Cette journée s’ajoutera toute seule.</Texte> : <Texte>Aucune heure notée ce jour-là.</Texte>}
        <Bouton titre={creneaux.length ? 'Ajouter un autre créneau' : prevu ? 'Changer les horaires de ce jour' : 'Noter mes heures'} onPress={() => router.push({ pathname: '/creneau', params: { date } })} />
        {creneaux.length ? <Bouton genre="contour" titre="Copier cette journée" onPress={() => router.push({ pathname: '/copier', params: { date } })} /> : null}
      </Carte>
      {creneaux.length ? null : (
        <Carte>
          <Texte genre="sous">Pas travaillé ?</Texte>
          <Puces nom="Jour non travaillé" valeur={special} onChange={marquer} choix={Object.entries(NOMS_JOUR) as [TypeJour, string][]} />
          <Texte genre="petit">{special ? 'Touche encore la même case pour retirer la marque.' : 'Ce jour comptera 0 heure travaillée.'}</Texte>
        </Carte>
      )}
      <Carte>
        <Champ nom="Note" valeur={texte} onChange={setTexte} long max={2000} exemple="Nom du chef, adresse, travail fait…" />
        {texte !== note ? <Bouton titre="Enregistrer la note" onPress={() => ecrire([texte.trim() ? { action: 'mettre', table: 'notes', ligne: { id: date, texte: texte.trim() } } : { action: 'oter', table: 'notes', id: date }]) && setTexte(texte.trim())} /> : null}
      </Carte>
    </Ecran>
  );
}
