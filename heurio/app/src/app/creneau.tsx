import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { dateLongue, duree, majuscule } from '../calcul/format';
import { dureeTravaillee, erreurCreneau } from '../calcul/paie';
import { prevuLe } from '../calcul/planning';
import { dateValide } from '../calcul/temps';
import { nouvelId, useHeurio } from '../donnees/etat';
import { Bouton, Carte, ChampHeure, ChampPause, Ecran, Erreur, Puces, Texte } from '../ui/composants';
import { ChoixModele } from '../ui/modeles';
import { confirmer } from '../ui/dialogue';

export default function EcranCreneau() {
  const { date, id, debut: arrivee, fin: depart, mission: choisie } = useLocalSearchParams<{ date: string; id?: string; debut?: string; fin?: string; mission?: string }>();
  const { d, active, noter, ecrire } = useHeurio();
  const existant = d.creneaux.find((c) => c.id === id);
  const prevu = existant ? null : prevuLe(d, date, choisie ?? active?.id) ?? prevuLe(d, date);
  const minute = (t?: string) => (t && /^\d{1,4}$/.test(t) && Number(t) < 1440 ? Number(t) : undefined);
  const possibles = d.missions.filter((m) => m.debut <= date && (!m.fin || m.fin >= date));
  const defaut = d.missions.find((m) => m.id === existant?.missionId) ?? d.missions.find((m) => m.id === choisie) ?? d.missions.find((m) => m.id === prevu?.missionId) ?? possibles.find((m) => m.id === active?.id) ?? possibles[0] ?? active ?? d.missions[0];
  const [missionId, setMissionId] = useState(defaut.id);
  const [debut, setDebut] = useState<number | null>(existant?.debut ?? minute(arrivee) ?? prevu?.debut ?? defaut.habitDebut);
  const [fin, setFin] = useState<number | null>(existant?.fin ?? minute(depart) ?? prevu?.fin ?? defaut.habitFin);
  const [pause, setPause] = useState(existant?.pause ?? prevu?.pause ?? defaut.habitPause);
  const [cle] = useState(() => existant?.id ?? nouvelId());
  const [erreur, setErreur] = useState<string | null>(null);
  if (!dateValide(date)) return <Ecran><Texte>Ce jour n’existe pas.</Texte></Ecran>;

  const mission = d.missions.find((m) => m.id === missionId) ?? defaut;
  const c = debut !== null && fin !== null ? { id: cle, missionId: mission.id, date, debut, fin, pause } : null;
  const probleme = c ? erreurCreneau(c, d.creneaux) : null;
  const garder = () => {
    if (!c) return;
    const e = noter(c);
    if (e) return setErreur(e);
    if (arrivee !== undefined) ecrire([{ action: 'oter', table: 'pointages', id: 'pointage' }]);
    router.back();
  };
  const supprimer = async () => {
    if (existant && await confirmer('Supprimer ce créneau ?', 'Ces heures ne seront plus comptées.', 'Supprimer') && ecrire([{ action: 'oter', table: 'creneaux', id: existant.id }])) router.back();
  };
  return (
    <Ecran>
      <Stack.Screen options={{ title: majuscule(dateLongue(date)) }} />
      {d.missions.length > 1 ? <Puces nom="Mission" valeur={mission.id} onChange={setMissionId} choix={d.missions.map((m) => [m.id, m.nom] as const)} /> : null}
      <Carte>
        <ChoixModele onChoix={(x) => { setDebut(x.debut); setFin(x.fin); setPause(x.pause); }} />
        <ChampHeure nom="Début" valeur={debut} onChange={setDebut} />
        <ChampHeure nom="Fin" valeur={fin} onChange={setFin} />
        {c && fin! < debut! ? <Texte genre="petit">La fin est comptée le lendemain.</Texte> : null}
        <ChampPause valeur={pause} onChange={setPause} />
      </Carte>
      {c && !probleme ? <Texte genre="sous" style={{ textAlign: 'center' }}>{duree(dureeTravaillee(c, mission.pausePayee))} de travail{mission.pausePayee && pause ? ', pause payée' : ''}</Texte> : null}
      <Erreur>{probleme ?? erreur}</Erreur>
      <Bouton titre="Enregistrer" desactive={!c || !!probleme} onPress={garder} />
      {existant ? <Bouton genre="danger" titre="Supprimer" onPress={supprimer} /> : null}
    </Ecran>
  );
}
