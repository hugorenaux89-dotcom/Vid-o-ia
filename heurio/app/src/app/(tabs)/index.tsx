import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { dateCourte, dateLongue, duree, euros, heure, majuscule } from '../../calcul/format';
import { creneauxPrevus, detailNet, netEstime, suiteMission } from '../../calcul/bilan';
import { conditionsLe, joursSemaine, totalSemaine } from '../../calcul/paie';
import { feriesARegler, prevuLe } from '../../calcul/planning';
import { ajouterJours, jourSemaine, joursDuMois, lundiDe, moisDe, numeroJour } from '../../calcul/temps';
import { nouvelId, useHeurio } from '../../donnees/etat';
import { Anneau, Bouton, Carte, Ecran, Erreur, EtiquetteSup, Lien, Puces, Texte } from '../../ui/composants';
import { useEntree } from '../../ui/entree';
import { BarresSemaine, Tuile } from '../../ui/graphiques';
import { useTheme } from '../../ui/theme';
import { ListeCreneaux, NOMS_JOUR, useMinutesDuJour } from '../../ui/journee';

export default function Aujourdhui() {
  const { d, active, jour, conditionsDe, noter, ecrire, reglages, regler, actives, paieDe } = useHeurio();
  const { c } = useTheme();
  const entree = useEntree();
  const suite = useMemo(() => (active ? suiteMission(d, active, d.conditions.filter((x) => x.missionId === active.id), jour) : null), [d, active, jour]);
  const minutes = useMinutesDuJour();
  const [erreur, setErreur] = useState<string | null>(null);
  const dujour = d.creneaux.filter((c) => c.date === jour && (actives.length < 2 || c.missionId === active?.id));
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
  const prevu = prevuLe(d, jour, active.id);
  const lundi = lundiDe(jour);
  const tousPrevus = creneauxPrevus(d, lundi, ajouterJours(lundi, 6));
  const prevus = tousPrevus.filter((x) => x.missionId === active.id);
  const reste = minutes(prevus);
  const barres = joursSemaine(active, conditions, d.creneaux, jour).map((j) => ({ ...j, prevu: minutes(prevus.filter((x) => x.date === j.date)) }));
  const gain = paieDe(active, lundi);
  const gainFinal = paieDe(active, lundi, prevus);
  const sansTaux = conditionsLe(conditions, jour).taux === null;
  // La prochaine journée : demain si possible, sinon la première prévue dans les deux semaines.
  const demain = ajouterJours(jour, 1);
  const suivante = (() => {
    const marque = d.jours.find((j) => j.id === demain);
    for (let i = 1; i <= 14; i++) {
      const date = ajouterJours(jour, i);
      const x = d.creneaux.filter((k) => k.date === date && k.missionId === active.id).sort((a, b) => a.debut - b.debut)[0] ?? prevuLe(d, date, active.id);
      if (x) return `${date === demain ? 'Demain' : majuscule(dateLongue(date))} : ${heure(x.debut)} à ${heure(x.fin)}`;
      if (i === 1 && marque) return `Demain : ${NOMS_JOUR[marque.type].toLowerCase()}`;
    }
    return null;
  })();
  // La durée maximale se compte sur toutes les missions.
  const semaineEntiere = d.missions.reduce((t, m) => t + totalSemaine(m, conditionsDe(m.id), d.creneaux, jour).total, 0) + minutes(tousPrevus);
  const ferie = feriesARegler(d, jour).find((x) => x.missionId === active.id);
  const pointage = d.pointages[0];
  const maintenant = () => { const t = new Date(); return t.getHours() * 60 + t.getMinutes(); };
  const mois = moisDe(jour);
  const netMois = (plus: typeof prevus) => d.missions.reduce((t, m) => { const n = detailNet(paieDe(m, mois, plus), reglages); return t + n.net + n.frais; }, 0);
  const objectif = reglages.objectif ? { fait: netMois([]), fin: netMois(creneauxPrevus(d, `${mois}-01`, `${mois}-${joursDuMois(mois)}`)) } : null;
  const finMission = [planning?.jusquau, active.fin].filter((x): x is string => !!x).sort()[0];
  const avantFin = finMission ? numeroJour(finMission) - numeroJour(jour) : null;
  // Le bilan s'affiche le dimanche pour la semaine en cours, le lundi pour la précédente.
  const bilan = [0, 6].includes(jourSemaine(jour)) ? (() => {
    const l = jourSemaine(jour) ? lundi : ajouterJours(lundi, -7);
    const p = paieDe(active, l);
    return p.minutes ? { p, ecart: p.minutes - paieDe(active, ajouterJours(l, -7)).minutes } : null;
  })() : null;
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
      <Erreur>{erreur}</Erreur>
      {actives.length > 1 ? <Puces nom="Mission affichée" valeur={active.id} onChange={(mission) => regler({ mission })} choix={actives.map((m) => [m.id, m.nom] as const)} /> : null}
      {ferie ? (
        <Carte style={{ backgroundColor: c.jours.ferie.fond, borderColor: c.jours.ferie.encre }}>
          <Texte genre="sous">{majuscule(dateLongue(ferie.date))} : {ferie.nom}</Texte>
          <Texte>{ferie.date < jour ? 'As-tu travaillé ce jour férié ?' : 'Est-ce que tu travailles ce jour férié ?'}</Texte>
          <Bouton titre={`Oui, ${heure(ferie.debut)} à ${heure(ferie.fin)}`} onPress={() => setErreur(noter({ id: nouvelId(), missionId: active.id, date: ferie.date, debut: ferie.debut, fin: ferie.fin, pause: ferie.pause }))} />
          <Bouton genre="contour" titre="Non, c’est férié" onPress={() => ecrire([{ action: 'mettre', table: 'jours', ligne: { id: ferie.date, type: 'ferie' } }])} />
        </Carte>
      ) : null}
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
      {semaineEntiere > 48 * 60 ? (
        <Carte style={{ backgroundColor: c.jours.maladie.fond, borderColor: c.jours.maladie.encre }}>
          <Texte genre="sous">Attention : {duree(semaineEntiere)} cette semaine</Texte>
          <Texte>La durée maximale habituelle est de 48 h par semaine, toutes missions comprises.</Texte>
        </Carte>
      ) : null}
      {avantFin !== null && avantFin >= 0 && avantFin <= 3 ? (
        <Carte>
          <Texte genre="sous">{avantFin ? `Fin prévue dans ${avantFin} jour${avantFin > 1 ? 's' : ''}` : 'Dernier jour prévu'}</Texte>
          <Texte>Si tu continues, prolonge ton planning. Sinon, appelle ton agence pour la suite.</Texte>
          <Bouton genre="contour" titre="Prolonger" onPress={versPlanning} />
          {d.agences.length ? <Bouton genre="contour" titre="Mes agences" onPress={() => router.push('/agences')} /> : null}
        </Carte>
      ) : null}
      {pointage ? (
        <Carte>
          <Texte genre="sous">{pointage.date === jour ? 'Arrivée' : `Arrivée ${dateLongue(pointage.date)}`} à {heure(pointage.debut)}</Texte>
          <Bouton titre="Je pars" onPress={() => router.push({ pathname: '/creneau', params: {
            date: pointage.date, mission: pointage.missionId, debut: String(pointage.debut),
            // Départ oublié depuis plus d'un jour : l'heure est à remplir à la main.
            ...(pointage.date >= ajouterJours(jour, -1) ? { fin: String(maintenant()) } : {}),
          } })} />
          <Bouton genre="contour" titre="Annuler l’arrivée" onPress={() => ecrire([{ action: 'oter', table: 'pointages', id: 'pointage' }])} />
        </Carte>
      ) : reglages.pointage && !dujour.length ? (
        <Bouton titre="J’arrive" detail="Noter l’heure maintenant" onPress={() => ecrire([{ action: 'mettre', table: 'pointages', ligne: { id: 'pointage', missionId: active.id, date: jour, debut: maintenant() } }])} />
      ) : null}
      {pointage && !dujour.length ? null : dujour.length ? (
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
      </Carte>
      {bilan ? (
        <Carte>
          <Texte genre="sous">Bilan de ta semaine</Texte>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Tuile valeur={duree(bilan.p.minutes)} nom="travaillées" />
            <Tuile valeur={duree(bilan.p.minutesSup)} nom="d’heures sup" sup={bilan.p.minutesSup > 0} />
          </View>
          {bilan.p.totalBrut ? <Texte genre="fort">{euros(bilan.p.totalBrut)} brut estimés</Texte> : null}
          <Texte genre="doux">{bilan.ecart ? `${duree(Math.abs(bilan.ecart))} de ${bilan.ecart > 0 ? 'plus' : 'moins'} que la semaine d’avant.` : 'Autant que la semaine d’avant.'}</Texte>
        </Carte>
      ) : null}
      {objectif ? (
        <Carte>
          <Texte genre="sous">Objectif du mois : {euros(reglages.objectif)} net</Texte>
          <View accessible accessibilityLabel={`${Math.floor((100 * objectif.fait) / reglages.objectif)} % de l’objectif`} style={{ height: 14, borderRadius: 7, backgroundColor: c.piste, overflow: 'hidden' }}>
            <View style={{ height: 14, borderRadius: 7, width: `${Math.min(100, (100 * objectif.fait) / reglages.objectif) * entree}%`, backgroundColor: c.anneau }} />
          </View>
          <Texte>{objectif.fait >= reglages.objectif ? 'Objectif atteint ! ' : ''}Environ {euros(objectif.fait)} gagnés{objectif.fin > objectif.fait ? `, ${euros(objectif.fin)} à la fin du mois avec ton planning` : ''}.</Texte>
        </Carte>
      ) : null}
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
      <Carte><Lien titre="Tous les outils" detail="Simulateur, relevé PDF, primes, modèles…" onPress={() => router.push('/outils')} /></Carte>
      {sansTaux ? null : <Texte genre="petit">Montants estimés, indemnités d’intérim comprises. Ils ne remplacent pas ta fiche de paie.</Texte>}
    </Ecran>
  );
}
