import { Carte, Ecran, Texte } from '../ui/composants';

export default function Confidentialite() {
  return (
    <Ecran>
      <Carte>
        <Texte genre="sous">Tes données restent sur ton téléphone</Texte>
        <Texte>Tes missions, tes heures et ton salaire sont enregistrés dans l’app. Heurio n’a pas de compte, pas de serveur et pas de publicité.</Texte>
      </Carte>
      <Carte>
        <Texte genre="sous">Quand elles peuvent en sortir</Texte>
        <Texte>Le fichier de sauvegarde part seulement si tu le crées, vers l’endroit que tu choisis. Il contient toutes tes heures et ton taux horaire : garde-le dans un endroit sûr.</Texte>
        <Texte>Ton téléphone peut aussi inclure les données des apps dans sa propre sauvegarde, selon tes réglages iPhone ou Android.</Texte>
      </Carte>
      <Carte>
        <Texte genre="sous">Tout supprimer</Texte>
        <Texte>Dans Réglages, « Effacer toutes mes données » supprime tout ce que l’app a enregistré sur ce téléphone.</Texte>
      </Carte>
    </Ecran>
  );
}
