import { nomFerie } from './feries';
import { bornes, erreurCreneau } from './paie';
import { ajouterJours, jourSemaine, lundiDe, numeroJour, type DateJour } from './temps';
import type { Creneau, JourSpecial, Mission, Pointage } from './types';

export interface Horaires { debut: number; fin: number; pause: number }
/** De lundi à dimanche ; null pour un jour non travaillé. */
export type SemaineType = (Horaires | null)[];

export interface Planning {
  /** Identifiant de la mission : un seul planning par mission. */
  id: string;
  depuis: DateJour;
  /** Dernier jour prévu ; null s'il continue sans date de fin. */
  jusquau: DateJour | null;
  /** Dernier jour déjà traité. Un jour traité n'est plus jamais rempli, même si on efface ses heures. */
  rempli: DateJour;
  /** « 480-960-30 » pour chaque jour, séparés par des virgules ; vide si non travaillé.
   * Plusieurs semaines séparées par « ; » s'alternent, en commençant par celle de `depuis`. */
  semaine: string;
}

export const ecrireSemaine = (s: SemaineType): string => s.map((h) => (h ? `${h.debut}-${h.fin}-${h.pause}` : '')).join(',');

export function lireSemaine(t: string): SemaineType | null {
  const jours = t.split(',');
  if (jours.length !== 7) return null;
  const r: SemaineType = [];
  for (const j of jours) {
    if (!j) { r.push(null); continue; }
    const m = /^(\d{1,4})-(\d{1,4})-(\d{1,4})$/.exec(j);
    if (!m) return null;
    const h = { debut: Number(m[1]), fin: Number(m[2]), pause: Number(m[3]) };
    if (h.debut > 1439 || h.fin > 1439 || erreurHoraires(h)) return null;
    r.push(h);
  }
  return r;
}

export const SEMAINES_MAX = 4;
export const ecrireSemaines = (l: SemaineType[]): string => l.map(ecrireSemaine).join(';');
export function lireSemaines(t: string): SemaineType[] | null {
  const l = t.split(';').map(lireSemaine);
  return l.length <= SEMAINES_MAX && l.every((x) => x) ? (l as SemaineType[]) : null;
}
/** Rang de la semaine d'une date dans l'alternance. */
export const rangSemaine = (depuis: DateJour, date: DateJour, nombre: number): number =>
  ((((numeroJour(lundiDe(date)) - numeroJour(lundiDe(depuis))) / 7) % nombre) + nombre) % nombre;

export function erreurHoraires(h: Horaires): string | null {
  if (h.debut === h.fin) return 'Le début et la fin sont identiques.';
  return h.pause >= (h.fin - h.debut + 1440) % 1440 ? 'La pause est plus longue que la journée.' : null;
}

function horairesDuJour(p: Planning, m: Mission, date: DateJour): Horaires | null {
  if (date < p.depuis || (p.jusquau && date > p.jusquau) || (m.fin && date > m.fin)) return null;
  const l = lireSemaines(p.semaine);
  return l?.[rangSemaine(p.depuis, date, l.length)][jourSemaine(date)] ?? null;
}

interface Base { missions: Mission[]; plannings: Planning[]; creneaux: Creneau[]; jours: JourSpecial[]; pointages?: Pointage[] }

const noteCeJour = (d: Base, missionId: string, date: DateJour) => d.creneaux.some((c) => c.missionId === missionId && c.date === date);

/** Ce qui est prévu un jour pas encore rempli, une ligne par mission. Un jour férié attend une réponse : voir `feriesARegler`. */
export function prevusLe(d: Base, date: DateJour): (Horaires & { missionId: string })[] {
  if (d.jours.some((j) => j.id === date) || nomFerie(date)) return [];
  return d.plannings.flatMap((p) => {
    const m = d.missions.find((x) => x.id === p.id);
    const h = m && date > p.rempli && !noteCeJour(d, p.id, date) ? horairesDuJour(p, m, date) : null;
    if (!h) return [];
    const proches = d.creneaux.filter((c) => c.date >= ajouterJours(date, -1) && c.date <= ajouterJours(date, 1));
    return erreurCreneau({ ...h, id: '', missionId: p.id, date }, proches) ? [] : [{ ...h, missionId: p.id }];
  });
}
export const prevuLe = (d: Base, date: DateJour, missionId?: string) => prevusLe(d, date).find((x) => !missionId || x.missionId === missionId) ?? null;

export interface FerieARegler extends Horaires { date: DateJour; nom: string; missionId: string }
/** Jours fériés prévus au planning, du mois passé aux deux semaines à venir, sans réponse. */
export function feriesARegler(d: Base, jour: DateJour): FerieARegler[] {
  const r: FerieARegler[] = [];
  for (let i = -31; i <= 14; i++) {
    const date = ajouterJours(jour, i);
    const nom = nomFerie(date);
    if (!nom || d.jours.some((j) => j.id === date)) continue;
    for (const p of d.plannings) {
      const m = d.missions.find((x) => x.id === p.id);
      const h = m && !noteCeJour(d, p.id, date) ? horairesDuJour(p, m, date) : null;
      if (h) r.push({ ...h, date, nom, missionId: p.id });
    }
  }
  return r;
}

/**
 * Journées terminées à ajouter, et plannings avancés d'autant.
 * Une journée est ajoutée quand son heure de fin est passée. Ce qui a été noté ou marqué à la main est gardé.
 * `maintenant` est en minutes depuis 1970 (UTC).
 */
export function aRemplir(d: Base, jour: DateJour, maintenant: number, id: () => string): { creneaux: Creneau[]; plannings: Planning[] } {
  const creneaux: Creneau[] = [];
  const plannings: Planning[] = [];
  for (const p of d.plannings) {
    const m = d.missions.find((x) => x.id === p.id);
    if (!m) continue;
    let rempli = p.rempli;
    while (rempli < jour) {
      const date = ajouterJours(rempli, 1);
      // Journée pointée en direct : elle sera ajoutée au départ.
      if (d.pointages?.some((x) => x.date === date && x.missionId === m.id)) break;
      const h = nomFerie(date) ? null : horairesDuJour(p, m, date);
      const pris = d.jours.some((j) => j.id === date) || noteCeJour(d, m.id, date);
      if (h && !pris) {
        const c: Creneau = { id: id(), missionId: m.id, date, debut: h.debut, fin: h.fin, pause: h.pause };
        if (bornes(c)[1] > maintenant) break;
        if (!erreurCreneau(c, [...d.creneaux, ...creneaux])) creneaux.push(c);
      } else if (date === jour && !noteCeJour(d, m.id, date)) break; // repos du jour : on peut encore changer d'avis
      rempli = date;
    }
    if (rempli !== p.rempli) plannings.push({ ...p, rempli });
  }
  return { creneaux, plannings };
}
