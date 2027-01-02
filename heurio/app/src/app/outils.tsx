import { router, type Href } from 'expo-router';
import { useHeurio } from '../donnees/etat';
import { Carte, Ecran, Interrupteur, Lien, Texte } from '../ui/composants';

const GROUPES: [string, [string, string, Href][]][] = [
  ['Argent', [
    ['Primes, frais et acomptes', 'Avec le calcul des kilomètres', '/extras'],
    ['Simulateur', 'Si je travaille samedi, je gagne combien ?', '/simuler'],
    ['Comparer mes missions', 'Laquelle paie le mieux ?', '/comparer'],
    ['Bilan de l’année', 'Heures, gains et absences', '/annee'],
  ]],
  ['Horaires', [
    ['Copier une journée ou une semaine', 'Vers une autre date', '/copier'],
    ['Modèles d’horaires', 'Matin, après-midi, nuit ou les tiens', '/modeles'],
  ]],
  ['Documents et contacts', [
    ['Relevé d’heures', 'En PDF ou pour Excel', '/releve'],
    ['Carnet d’agences', 'Noms, téléphones et e-mails', '/agences'],
  ]],
];

export default function Outils() {
  const { reglages, regler } = useHeurio();
  return (
    <Ecran>
      {GROUPES.map(([nom, liens]) => (
        <Carte key={nom}>
          <Texte genre="sous">{nom}</Texte>
          {liens.map(([titre, detail, lien]) => <Lien key={titre} titre={titre} detail={detail} onPress={() => router.push(lien)} />)}
        </Carte>
      ))}
      <Carte>
        <Interrupteur nom="J’arrive / Je pars" aide="Ajoute un bouton sur la page Aujourd’hui pour noter tes heures en direct." valeur={reglages.pointage} onChange={(pointage) => regler({ pointage })} />
      </Carte>
    </Ecran>
  );
}
