import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { dateCourte, dateLongue, duree, euros, heure, majuscule } from '../../calcul/format';
import { creneauxPrevus, netEstime, suiteMission } from '../../calcul/bilan';
import { calculerPaie, conditionsLe, joursSemaine, totalSemaine } from '../../calcul/paie';
import { prevuLe } from '../../calcul/planning';
import { ajouterJours, lundiDe } from '../../calcul/temps';
import { nouvelId, useHeurio } from '../../donnees/etat';
import { Anneau, Bouton, Carte, Ecran, Erreur, EtiquetteSup, Texte } from '../../ui/composants';
import { useEntree } from '../../ui/entree';
import { BarresSemaine } from '../../ui/graphiques';
import { useTheme } from '../../ui/theme';
import { ListeCreneaux, NOMS_JOUR, useMinutesDuJour } from '../../ui/journee';

export default function Aujourdhui() {
  const { d, active, jour, conditionsDe, noter, ecrire, reglages } = useHeurio();
  const { c } = useTheme();
  const entree = useEntree();
  const suite = useMemo(() => (active ? suiteMission(d, active, d.conditions.filter((x) => x.missionId === active.id), jour) : null), [d, active, jour]);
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
  const lundi = lundiDe(jour);
  const prevus = creneauxPrevus(d, lundi, ajouterJours(lundi, 6)).filter((x) => x.missionId === active.id);
  const reste = minutes(prevus);
  const barres = joursSemaine(active, conditions, d.creneaux, jour).map((j) => ({ ...j, prevu: minutes(prevus.filter((x) => x.date === j.date)) }));
  const gain = calculerPaie(active, conditions, d.creneaux, lundi);
  const gainFinal = calculerPaie(active, conditions, [...d.creneaux, ...prevus], lundi);
  const sansTaux = conditionsLe(conditions, jour).taux === null;
  // La prochaine journée : demain si possible, sinon la première prévue dans les deux semaines.
  const demain = ajouterJours(jour, 1);
  const suivante = (() => {
    const marque = d.jours.find((j) => j.id === demain);
    for (let i = 1; i <= 14; i++) {
      const date = ajouterJours(jour, i);
      const x = d.creneaux.filter((k) => k.date === date).sort((a, b) => a.debut - b.debut)[0] ?? prevuLe(d, date);
      if (x) return `${date === demain ? 'Demain' : majuscule(dateLongue(date))} : ${heure(x.debut)} à ${heure(x.fin)}`;
      if (i === 1 && marque) return `Demain : ${NOMS_JOUR[marque.type].toLowerCase()}`;
    }
    return null;
  })();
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
      <View style={{ backgroundColor: c.heros, borderRadius: 24, padding: 20, gap: 4 }}>
        <Text accessibilityRole="header" style={{ fontSize: 17, lineHeight: 24, fontWeight: '600', color: c.douxHeros }}>{sansTaux ? 'Travaillé cette semaine' : 'Gagné cette semaine'}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={{ fontSize: 46, lineHeight: 54, fontWeight: '800', letterSpacing: -1.5, color: c.surHeros }}>{sansTaux ? duree(sem.total) : euros(gain.totalBrut)}</Text>
        {sansTaux ? (
          <>
            <Text style={{ fontSize: 16, lineHeight: 22, color: c.douxHeros, marginBottom: 10 }}>Ajoute ton taux horaire pour voir ce que tu gagnes.</Text>
            <Bouton genre="clair" titre="Ajouter mon taux horaire" onPress={() => router.push({ pathname: '/mission', params: { id: active.id } })} />
          </>
        ) : (
          <>
            <Text style={{ fontSize: 17, lineHeight: 24, color: c.surHeros }}>brut estimé, environ {euros(netEstime(gain, reglages.cotisations))} net</Text>
            {prevus.length ? <Text style={{ fontSize: 16, lineHeight: 22, color: c.douxHeros }}>Semaine complète : {euros(gainFinal.totalBrut)} brut</Text> : null}
          </>
        )}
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
      {suivante ? (
        <Carte style={{ gap: 2 }}>
          <Texte genre="doux">Ensuite</Texte>
          <Texte genre="sous">{suivante}</Texte>
        </Carte>
      ) : null}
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
        <BarresSemaine jours={barres} aujourdhui={jour} entree={entree} />
        {reste ? <Texte genre="doux" style={{ textAlign: 'center' }}>Encore {duree(reste)} prévues cette semaine</Texte> : null}
        {sem.total > 48 * 60 ? <Texte genre="petit">Tu dépasses 48 h cette semaine, la durée maximale habituelle.</Texte> : null}
      </Carte>
      {suite ? (
        <Carte>
          <Texte genre="sous">Ta mission</Texte>
          {suite.sansFin ? null : (
            <View accessible accessibilityLabel={`${suite.faits} jours faits sur ${suite.faits + suite.jours}`} style={{ height: 14, borderRadius: 7, backgroundColor: c.piste, overflow: 'hidden' }}>
              <View style={{ height: 14, borderRadius: 7, width: `${(100 * suite.faits * entree) / (suite.faits + suite.jours)}%`, backgroundColor: c.anneau }} />
            </View>
          )}
          <Texte>Encore <Texte genre="fort">{suite.jours} jour{suite.jours > 1 ? 's' : ''} de travail</Texte> jusqu’au {dateCourte(suite.jusquau)}{suite.brut ? <>, soit environ <Texte genre="fort">{euros(Math.round(suite.brut / 1000) * 1000).replace(',00', '')} brut</Texte> à venir</> : null}.</Texte>
          {suite.sansFin ? <Texte genre="petit">Ton planning n’a pas de date de fin : ce calcul s’arrête à la fin du mois.</Texte> : <Texte genre="petit">{suite.faits} jour{suite.faits > 1 ? 's' : ''} déjà fait{suite.faits > 1 ? 's' : ''}.</Texte>}
        </Carte>
      ) : null}
      {sansTaux ? null : <Texte genre="petit">Montants estimés, indemnités d’intérim comprises. Ils ne remplacent pas ta fiche de paie.</Texte>}
    </Ecran>
  );
}
