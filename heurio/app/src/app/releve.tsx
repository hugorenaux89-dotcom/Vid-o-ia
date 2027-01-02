import { useState } from 'react';
import { envoyerFichier } from '../appareil/fichiers';
import { releveCsv, relevePdf } from '../calcul/documents';
import { duree, majuscule, nomMois } from '../calcul/format';
import { moisDe } from '../calcul/temps';
import { useHeurio } from '../donnees/etat';
import { Bouton, Carte, Champ, Ecran, Puces, Texte } from '../ui/composants';
import { avertir } from '../ui/dialogue';
import { useMinutesDuJour } from '../ui/journee';
import { ChoixMois } from '../ui/mois';

export default function Releve() {
  const { d, jour, active, paieDe } = useHeurio();
  const minutes = useMinutesDuJour();
  const [mois, setMois] = useState(moisDe(jour));
  const [missionId, setMissionId] = useState((active ?? d.missions[0]).id);
  const [nom, setNom] = useState('');
  const mission = d.missions.find((m) => m.id === missionId)!;
  const creneaux = d.creneaux.filter((c) => c.missionId === missionId && moisDe(c.date) === mois && c.date <= jour);
  const envoyer = async (type: 'pdf' | 'csv') => {
    const r = { nom: nom.trim(), mission, periode: majuscule(nomMois(mois)), creneaux, minutesSup: paieDe(mission, mois).minutesSup };
    try { await envoyerFichier(`heures-${mois}.${type}`, type === 'pdf' ? relevePdf(r) : releveCsv(r), type); }
    catch { avertir('Le fichier n’a pas pu être créé', 'Réessaie dans un instant.'); }
  };
  return (
    <Ecran>
      <ChoixMois mois={mois} onChange={setMois} />
      {d.missions.length > 1 ? <Puces nom="Mission" valeur={missionId} onChange={setMissionId} choix={d.missions.map((x) => [x.id, x.nom] as const)} /> : null}
      <Carte>
        <Texte genre="sous">{creneaux.length ? `${duree(minutes(creneaux))} sur ${new Set(creneaux.map((c) => c.date)).size} jour(s)` : 'Aucune heure ce mois-ci'}</Texte>
        <Texte genre="doux">Le relevé contient tes horaires, tes pauses et tes totaux par semaine. Il ne contient ni ton taux, ni ta paie.</Texte>
        <Champ nom="Ton nom" valeur={nom} onChange={setNom} exemple="Facultatif" max={60} aide="Écrit sur le PDF seulement. Il n’est pas enregistré." />
        <Bouton titre="Créer le PDF" desactive={!creneaux.length} onPress={() => envoyer('pdf')} />
        <Bouton genre="contour" titre="Fichier pour Excel" desactive={!creneaux.length} onPress={() => envoyer('csv')} />
      </Carte>
    </Ecran>
  );
}
