import { ajouterJours, type DateJour } from './temps';

const FIXES: Record<string, string> = {
  '01-01': 'Jour de l’an', '05-01': 'Fête du travail', '05-08': 'Victoire 1945', '07-14': 'Fête nationale',
  '08-15': 'Assomption', '11-01': 'Toussaint', '11-11': 'Armistice 1918', '12-25': 'Noël',
};

/** Dimanche de Pâques, calendrier grégorien. */
export function paques(an: number): DateJour {
  const a = an % 19;
  const b = Math.floor(an / 100);
  const c = an % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return `${an}-${String(Math.floor(n / 31)).padStart(2, '0')}-${String((n % 31) + 1).padStart(2, '0')}`;
}

/** Nom du jour férié national, ou null. L'Alsace et la Moselle en ont deux de plus, à marquer à la main. */
export function nomFerie(d: DateJour): string | null {
  const fixe = FIXES[d.slice(5)];
  if (fixe) return fixe;
  const mois = Number(d.slice(5, 7));
  if (mois < 3 || mois > 6) return null;
  const p = paques(Number(d.slice(0, 4)));
  return d === ajouterJours(p, 1) ? 'Lundi de Pâques' : d === ajouterJours(p, 39) ? 'Ascension' : d === ajouterJours(p, 50) ? 'Lundi de Pentecôte' : null;
}
