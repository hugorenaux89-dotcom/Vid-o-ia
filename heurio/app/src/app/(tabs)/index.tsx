import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { dateLongue, duree, heure, majuscule } from '../../calcul/format';
import { conditionsLe, totalSemaine } from '../../calcul/paie';
import { nouvelId, useHeurio } from '../../donnees/etat';
import { Anneau, Bouton, Carte, Ecran, Erreur, EtiquetteSup, Texte } from '../../ui/composants';
import { ListeCreneaux, NOMS_JOUR } from '../../ui/journee';

export default function Aujourdhui() {
  const { d, active, jour, conditionsDe, noter } = useHeurio();
  const [erreur, setErreur] = useState<string | null>(null);
  const dujour = d.creneaux.filter((c) => c.date === jour);
  const special = d.jours.find((j) => j.id === jour);

  if (!active) {
    return (
      <Ecran haut>
        <Texte genre="titre">Aucune mission en cours</Texte>
        <Texte>Ajoute ta prochaine mission pour noter tes heures. Tes anciennes heures sont toujours dans le calendrier.</Texte>
        <Bouton titre="Ajouter une mission" onPress={() => router.push('/mission')} />
      </Ecran>
    );
  }
  const conditions = conditionsDe(active.id);
  const sem = totalSemaine(active, conditions, d.creneaux, jour);
  const habitude = () => setErreur(noter({
    id: nouvelId(), missionId: active.id, date: jour, debut: active.habitDebut, fin: active.habitFin, pause: active.habitPause,
  }));
  const autres = () => router.push({ pathname: '/creneau', params: { date: jour } });

  return (
    <Ecran haut>
      <View>
        <Texte genre="titre">{majuscule(dateLongue(jour))}</Texte>
        <Texte genre="doux">{[active.nom, active.agence].filter(Boolean).join(' · ')}</Texte>
      </View>
      {dujour.length ? (
        <Carte>
          <Texte genre="sous">Journée notée ✓</Texte>
          <ListeCreneaux creneaux={dujour} />
          <Bouton genre="contour" titre="Ajouter un autre créneau" onPress={autres} />
        </Carte>
      ) : (
        <View style={{ gap: 12 }}>
          {special ? <Texte>Ce jour est marqué « {NOMS_JOUR[special.type]} ». Noter des heures retirera cette marque.</Texte> : null}
          <Bouton titre="Comme d’habitude" detail={`${heure(active.habitDebut)} à ${heure(active.habitFin)}${active.habitPause ? `, pause ${duree(active.habitPause).replace(/^0 h 0?(\d+)$/, '$1 min')}` : ''}`} onPress={habitude} />
          <Bouton genre="contour" titre="D’autres horaires" onPress={autres} />
          <Erreur>{erreur}</Erreur>
        </View>
      )}
      <Carte>
        <Texte genre="sous">Cette semaine</Texte>
        <Anneau normales={sem.normales} sup={sem.sup} objectif={conditionsLe(conditions, jour).seuil1}>
          <Texte style={{ fontSize: 34, lineHeight: 40, fontWeight: '800' }}>{duree(sem.total)}</Texte>
          {sem.sup ? <View><EtiquetteSup minutes={sem.sup} /></View> : <Texte genre="petit">sur {duree(conditionsLe(conditions, jour).seuil1)}</Texte>}
        </Anneau>
        {sem.total > 48 * 60 ? <Texte genre="petit">Tu dépasses 48 h cette semaine, la durée maximale habituelle.</Texte> : null}
      </Carte>
    </Ecran>
  );
}
