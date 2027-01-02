/** Dates au format « AAAA-MM-JJ » et heures en minutes depuis minuit. Tout est en entiers. */
export type DateJour = string;

const JOUR = 86_400_000;

export function numeroJour(d: DateJour): number {
  const [a, m, j] = d.split('-').map(Number);
  return Math.round(Date.UTC(a, m - 1, j) / JOUR);
}

export function dateDepuisNumero(n: number): DateJour {
  return new Date(n * JOUR).toISOString().slice(0, 10);
}

export const ajouterJours = (d: DateJour, n: number): DateJour => dateDepuisNumero(numeroJour(d) + n);

/** 0 = lundi, 6 = dimanche. */
export const jourSemaine = (d: DateJour): number => (((numeroJour(d) + 3) % 7) + 7) % 7;

export const lundiDe = (d: DateJour): DateJour => ajouterJours(d, -jourSemaine(d));

export const moisDe = (d: DateJour): string => d.slice(0, 7);

export function ajouterMois(mois: string, n: number): string {
  const [a, m] = mois.split('-').map(Number);
  const t = a * 12 + (m - 1) + n;
  return `${String(Math.floor(t / 12)).padStart(4, '0')}-${String((t % 12) + 1).padStart(2, '0')}`;
}

export function joursDuMois(mois: string): number {
  return numeroJour(`${ajouterMois(mois, 1)}-01`) - numeroJour(`${mois}-01`);
}

export function dateValide(d: unknown): d is DateJour {
  return typeof d === 'string' && /^(19|20)\d{2}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && dateDepuisNumero(numeroJour(d)) === d;
}

export function aujourdhui(maintenant = new Date()): DateJour {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${maintenant.getFullYear()}-${p(maintenant.getMonth() + 1)}-${p(maintenant.getDate())}`;
}

function dernierDimanche(mois: string): number {
  const fin = numeroJour(`${mois}-01`) + joursDuMois(mois) - 1;
  return fin - ((jourSemaine(dateDepuisNumero(fin)) + 1) % 7);
}

/**
 * Minute absolue (UTC) d'une heure de France métropolitaine.
 * Heure d'été : du dernier dimanche de mars à 2 h au dernier dimanche d'octobre à 3 h.
 */
export function minuteAbsolue(d: DateJour, minute: number): number {
  const n = numeroJour(d);
  const an = d.slice(0, 4);
  const mars = dernierDimanche(`${an}-03`);
  const octobre = dernierDimanche(`${an}-10`);
  // L'heure entre 2 h et 3 h n'existe pas ce jour-là : on la ramène à 3 h.
  const m = n === mars && minute >= 120 && minute < 180 ? 180 : minute;
  const ete = (n > mars || (n === mars && m >= 180)) && (n < octobre || (n === octobre && m < 180));
  return n * 1440 + m - (ete ? 120 : 60);
}
