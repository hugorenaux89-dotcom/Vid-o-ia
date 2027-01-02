import { ESSAI } from '../ui/essai';
import { Carte, Ecran, Texte } from '../ui/composants';

export default function Confidentialite() {
  if (ESSAI) {
    return (
      <Ecran>
        <Carte>
          <Texte genre="sous">Version d’essai</Texte>
          <Texte>Ici, tes missions, tes heures, ton taux horaire et tout ce que tu ajoutes (fiche de paie, notes, agences…) sont enregistrés dans l’espace privé de cette page, sur ton compte Claude. Une autre personne qui ouvrirait ce lien ne verrait pas tes heures.</Texte>
          <Texte>Dans la vraie application, tout restera sur ton téléphone.</Texte>
          <Texte>« Effacer toutes mes données », dans Réglages, vide ce qui est enregistré ici.</Texte>
        </Carte>
      </Ecran>
    );
  }
  return (
    <Ecran>
      <Carte>
        <Texte genre="sous">Tes données restent sur ton téléphone</Texte>
        <Texte>Tes missions, tes heures, ton salaire et tout ce que tu ajoutes (fiche de paie, notes, agences…) sont enregistrés dans l’app. Heurio n’a pas de compte, pas de serveur et pas de publicité.</Texte>
      </Carte>
      <Carte>
        <Texte genre="sous">Quand elles peuvent en sortir</Texte>
        <Texte>Le fichier de sauvegarde part seulement si tu le crées, vers l’endroit que tu choisis. Il contient toutes tes heures et les informations de ta paie : garde-le dans un endroit sûr.</Texte>
        <Texte>Ton téléphone peut aussi inclure les données des apps dans sa propre sauvegarde, selon tes réglages iPhone ou Android.</Texte>
      </Carte>
      <Carte>
        <Texte genre="sous">Tout supprimer</Texte>
        <Texte>Dans Réglages, « Effacer toutes mes données » supprime tout ce que l’app a enregistré sur ce téléphone.</Texte>
      </Carte>
    </Ecran>
  );
}
