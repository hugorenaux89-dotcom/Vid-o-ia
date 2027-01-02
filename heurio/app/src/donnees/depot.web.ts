import { appliquer, creerSauvegarde, donneesVides, lireSauvegarde, type Depot, type Donnees } from './modele';

/** Version navigateur, pour essayer l'app sur ordinateur. Le téléphone utilise SQLite. */
export function ouvrirDepot(): Depot {
  const cle = 'heurio';
  const charger = () => {
    const t = localStorage.getItem(cle);
    return t ? lireSauvegarde(t) : donneesVides();
  };
  const garder = (d: Donnees) => localStorage.setItem(cle, creerSauvegarde(d, ''));
  return { charger, ecrire: (ops) => garder(appliquer(charger(), ops)), remplacer: garder };
}
