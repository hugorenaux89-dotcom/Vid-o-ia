import { appliquer, creerSauvegarde, donneesVides, lireSauvegarde, type Depot, type Donnees } from './modele';

interface Stockage { lire(): string | null; garder(t: string): void }

/** Version navigateur. La page d'essai (essai/index.html) fournit son propre stockage ; le téléphone utilise SQLite. */
export const stockageEssai = (globalThis as { heurioEssai?: Stockage }).heurioEssai;

export function ouvrirDepot(): Depot {
  const stockage: Stockage = stockageEssai ?? {
    lire: () => localStorage.getItem('heurio'),
    garder: (t) => localStorage.setItem('heurio', t),
  };
  const charger = () => {
    const t = stockage.lire();
    return t ? lireSauvegarde(t) : donneesVides();
  };
  const garder = (d: Donnees) => stockage.garder(creerSauvegarde(d, ''));
  return { charger, ecrire: (ops) => garder(appliquer(charger(), ops)), remplacer: garder };
}
