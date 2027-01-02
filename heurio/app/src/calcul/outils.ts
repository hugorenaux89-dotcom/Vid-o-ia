import { erreurCreneau } from './paie';
import { ajouterJours, type DateJour } from './temps';
import type { Creneau, Modele } from './types';

export const MODELES_DEFAUT: Modele[] = [
  { id: 'matin', nom: 'Matin', debut: 300, fin: 780, pause: 30 },
  { id: 'apres-midi', nom: 'Après-midi', debut: 780, fin: 1260, pause: 30 },
  { id: 'nuit', nom: 'Nuit', debut: 1260, fin: 300, pause: 30 },
];

/** Copie `nombre` jours à partir de `source` vers `vers`. Les jours d'arrivée déjà remplis ou en conflit sont laissés tels quels. */
export function copierJours(creneaux: Creneau[], source: DateJour, vers: DateJour, nombre: number, id: () => string): { copies: Creneau[]; ignores: number } {
  const copies: Creneau[] = [];
  let ignores = 0;
  for (let i = 0; i < nombre; i++) {
    const date = ajouterJours(vers, i);
    const jour = creneaux.filter((c) => c.date === ajouterJours(source, i));
    if (!jour.length) continue;
    const nouveaux = jour.map((c) => ({ ...c, id: id(), date }));
    if (creneaux.some((c) => c.date === date) || nouveaux.some((c) => erreurCreneau(c, [...creneaux, ...copies]))) ignores++;
    else copies.push(...nouveaux);
  }
  return { copies, ignores };
}
