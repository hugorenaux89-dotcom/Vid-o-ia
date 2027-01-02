import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { dateCourte, dateLongue, duree, heure, majuscule } from '../../calcul/format';
import { conditionsLe, totalSemaine } from '../../calcul/paie';
import { prevuLe } from '../../calcul/planning';
import { ajouterJours, lundiDe } from '../../calcul/temps';
import { nouvelId, useHeurio } from '../../donnees/etat';
import { Anneau, Bouton, Carte, Ecran, Erreur, EtiquetteSup, Texte } from '../../ui/composants';
import { ListeCreneaux, NOMS_JOUR, useMinutesDuJour } from '../../ui/journee';

export default function Aujourdhui() {
  const { d, active, jour, conditionsDe, noter, ecrire } = useHeurio();
  const minutes = useMinutesDuJour();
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
  const planning = d.plannings.find((p) => p.id === active.id);
  const fini = planning?.jusquau && planning.jusquau < jour ? planning.jusquau : null;
  const prevu = prevuLe(d, jour);
  const reste = Array.from({ length: 7 }, (_, i) => ajouterJours(lundiDe(jour), i)).reduce((t, date) => {
    const p = prevuLe(d, date);
    return p ? t + minutes([{ ...p, id: '', date }]) : t;
  }, 0);
  const versPlanning = () => router.push('/planning');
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
      ) : prevu ? (
        <Carte>
          <Texte genre="sous">Prévu aujourd’hui</Texte>
          <Texte style={{ fontSize: 28, lineHeight: 34, fontWeight: '800' }}>{heure(prevu.debut)} à {heure(prevu.fin)}</Texte>
          <Texte>Tu n’as rien à faire : ta journée s’ajoutera toute seule après {heure(prevu.fin)}.</Texte>
          <Bouton genre="contour" titre="Changer les horaires d’aujourd’hui" onPress={autres} />
          <Bouton genre="contour" titre="Je ne travaille pas aujourd’hui" onPress={() => ecrire([{ action: 'mettre', table: 'jours', ligne: { id: jour, type: 'repos' } }])} />
        </Carte>
      ) : planning && !fini ? (
        <Carte>
          <Texte genre="sous">{special ? NOMS_JOUR[special.type] : 'Pas de travail prévu aujourd’hui'}</Texte>
          <Bouton genre="contour" titre="Ajouter des heures" onPress={autres} />
          {special ? <Bouton genre="contour" titre="Annuler, je travaille" onPress={() => ecrire([{ action: 'oter', table: 'jours', id: jour }])} /> : null}
        </Carte>
      ) : (
        <View style={{ gap: 12 }}>
          {special ? <Texte>Ce jour est marqué « {NOMS_JOUR[special.type]} ». Noter des heures retirera cette marque.</Texte> : null}
          <Bouton titre="Comme d’habitude" detail={`${heure(active.habitDebut)} à ${heure(active.habitFin)}${active.habitPause ? `, pause ${duree(active.habitPause)}` : ''}`} onPress={habitude} />
          <Bouton genre="contour" titre="D’autres horaires" onPress={autres} />
          <Erreur>{erreur}</Erreur>
        </View>
      )}
      {planning && !fini ? null : (
        <Carte>
          <Texte genre="sous">{fini ? `Ton planning s’est arrêté le ${dateCourte(fini)}` : 'Ne note plus tes heures tous les jours'}</Texte>
          <Texte>{fini ? 'Prolonge-le pour que tes journées continuent à se remplir.' : 'Donne ton planning de la semaine, et Heurio remplit tes journées.'}</Texte>
          <Bouton titre={fini ? 'Prolonger mon planning' : 'Faire mon planning'} onPress={versPlanning} />
        </Carte>
      )}
      <Carte>
        <Texte genre="sous">Cette semaine</Texte>
        <Anneau normales={sem.normales} sup={sem.sup} objectif={conditionsLe(conditions, jour).seuil1}>
          <Texte style={{ fontSize: 34, lineHeight: 40, fontWeight: '800' }}>{duree(sem.total)}</Texte>
          {sem.sup ? <View><EtiquetteSup minutes={sem.sup} /></View> : <Texte genre="petit">sur {duree(conditionsLe(conditions, jour).seuil1)}</Texte>}
        </Anneau>
        {reste ? <Texte genre="doux" style={{ textAlign: 'center' }}>Encore {duree(reste)} prévues cette semaine</Texte> : null}
        {sem.total > 48 * 60 ? <Texte genre="petit">Tu dépasses 48 h cette semaine, la durée maximale habituelle.</Texte> : null}
      </Carte>
    </Ecran>
  );
}
