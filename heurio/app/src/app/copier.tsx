import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { dateCourte, dateLongue, lireDate } from '../calcul/format';
import { copierJours } from '../calcul/outils';
import { ajouterJours, dateValide, lundiDe } from '../calcul/temps';
import { nouvelId, useHeurio } from '../donnees/etat';
import type { Operation } from '../donnees/modele';
import { Bouton, Carte, Ecran, Erreur, Puces, Texte } from '../ui/composants';
import { ChampDate } from '../ui/date';
import { avertir } from '../ui/dialogue';

export default function Copier() {
  const p = useLocalSearchParams<{ date?: string }>();
  const { d, jour, ecrire } = useHeurio();
  const depart = dateValide(p.date) ? p.date : jour;
  const [quoi, setQuoi] = useState<'jour' | 'semaine'>(p.date ? 'jour' : 'semaine');
  const [source, setSource] = useState(dateCourte(depart));
  const [vers, setVers] = useState(dateCourte(ajouterJours(depart, p.date ? 1 : 7)));
  const [erreur, setErreur] = useState<string | null>(null);
  const caler = (x: string | null) => (x && quoi === 'semaine' ? lundiDe(x) : x);
  const a = caler(lireDate(source));
  const b = caler(lireDate(vers));
  const copier = () => {
    if (!a || !b) return setErreur('Écris les dates comme 15/06/2026.');
    if (a === b) return setErreur('Choisis deux dates différentes.');
    const { copies, ignores } = copierJours(d.creneaux, a, b, quoi === 'jour' ? 1 : 7, nouvelId);
    if (!copies.length) return setErreur(ignores ? 'Les jours d’arrivée ont déjà des heures. Rien n’a été changé.' : 'Il n’y a aucune heure à copier.');
    const jours = [...new Set(copies.map((c) => c.date))];
    const ops: Operation[] = [
      ...copies.map((ligne): Operation => ({ action: 'mettre', table: 'creneaux', ligne })),
      ...jours.map((id): Operation => ({ action: 'oter', table: 'jours', id })),
    ];
    if (!ecrire(ops)) return;
    avertir('C’est copié', `${jours.length} jour${jours.length > 1 ? 's' : ''} ajouté${jours.length > 1 ? 's' : ''}.${ignores ? ` ${ignores} déjà rempli${ignores > 1 ? 's' : ''}, laissé${ignores > 1 ? 's' : ''} tel${ignores > 1 ? 's' : ''} quel${ignores > 1 ? 's' : ''}.` : ''}`);
    router.back();
  };
  return (
    <Ecran>
      <Carte>
        <Puces nom="Que copier" valeur={quoi} onChange={setQuoi} choix={[['jour', 'Une journée'], ['semaine', 'Une semaine']]} />
        <ChampDate nom="Copier" valeur={source} onChange={(t) => { setErreur(null); setSource(t); }} aide={quoi === 'semaine' && a ? `Semaine du ${dateLongue(a)}` : undefined} />
        <ChampDate nom="Vers" valeur={vers} onChange={(t) => { setErreur(null); setVers(t); }} aide={quoi === 'semaine' && b ? `Semaine du ${dateLongue(b)}` : undefined} />
        <Texte genre="doux">Les jours qui ont déjà des heures ne changent pas.</Texte>
      </Carte>
      <Erreur>{erreur}</Erreur>
      <Bouton titre="Copier les heures" onPress={copier} />
    </Ecran>
  );
}
