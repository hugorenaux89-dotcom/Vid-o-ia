import { dateValide, jourSemaine, type DateJour } from './temps';

const p2 = (n: number) => String(n).padStart(2, '0');

/** 510 → « 8 h 30 » */
export function duree(min: number): string {
  if (min > 0 && min < 60) return `${min} min`;
  return min % 60 ? `${Math.floor(min / 60)} h ${p2(min % 60)}` : `${Math.floor(min / 60)} h`;
}
/** 510 → « 08:30 » */
export const heure = (min: number): string => `${p2(Math.floor(min / 60))}:${p2(min % 60)}`;

/** Accepte 7, 730, 7h30, 07:30, 1730. */
export function lireHeure(t: string): number | null {
  const s = t.trim().toLowerCase().replace(/\s/g, '');
  const m = /^(\d{1,2})(?:[h:.,](\d{2})?)?$/.exec(s) ?? /^(\d{1,2})(\d{2})$/.exec(s);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (min > 59 || h > 24 || (h === 24 && min)) return null;
  return (h % 24) * 60 + min;
}

/** Durée d'une fiche de paie : 151,67 (centièmes d'heure), 151 h 40, 151:40 ou 45 min. */
export function lireDuree(t: string): number | null {
  const s = t.toLowerCase().replace(/\s/g, '');
  const min = /^(\d{1,4})min$/.exec(s);
  if (min) return Number(min[1]);
  const m = /^(\d{1,4})[h:](\d{2})?$/.exec(s);
  if (m) return Number(m[2] ?? 0) < 60 ? Number(m[1]) * 60 + Number(m[2] ?? 0) : null;
  const c = lireCentiemes(s);
  return c === null ? null : Math.round((c * 60) / 100);
}

export function euros(centimes: number): string {
  const e = String(Math.floor(centimes / 100)).replace(/\B(?=(\d{3})+$)/g, '\u202f');
  return `${e},${p2(centimes % 100)}\u00a0€`;
}
/** Lit un nombre français à deux décimales au plus et le renvoie en centièmes. */
export function lireCentiemes(t: string): number | null {
  const m = /^(\d{1,6})(?:[.,](\d{0,2}))?$/.exec(t.replace(/\s/g, ''));
  return m ? Number(m[1]) * 100 + Number((m[2] ?? '').padEnd(2, '0')) : null;
}
/** 1250 → « 12,50 » ; 2500 → « 25 » */
export const centiemes = (n: number): string => (n % 100 ? `${Math.floor(n / 100)},${p2(n % 100)}` : String(n / 100));
export const pourcent = (n: number): string => `${centiemes(n).replace(/(,\d)0$/, '$1')}\u00a0%`;

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function dateLongue(d: DateJour): string {
  const j = Number(d.slice(8));
  return `${JOURS[jourSemaine(d)]} ${j === 1 ? '1er' : j} ${MOIS[Number(d.slice(5, 7)) - 1]}`;
}
export const nomMois = (m: string): string => `${MOIS[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}`;
export const dateCourte = (d: DateJour): string => d.split('-').reverse().join('/');
export function lireDate(t: string): DateJour | null {
  const m = /^(\d{1,2})[/.\- ]?(\d{1,2})[/.\- ]?(\d{4})$/.exec(t.trim());
  const d = m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : null;
  return dateValide(d) ? d : null;
}
