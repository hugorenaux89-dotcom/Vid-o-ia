import { dateValide, type DateJour } from '../calcul/temps';
import { lireSemaine, type Planning } from '../calcul/planning';
import { COTISATIONS_DEFAUT } from '../calcul/bilan';
import type { Conditions, Creneau, Fiche, JourSpecial, Mission } from '../calcul/types';

export interface Reglages {
  id: 'reglages';
  theme: 'auto' | 'clair' | 'sombre';
  rappelActif: boolean;
  rappelHeure: number;
  /** Jours du rappel, de lundi à dimanche : « 1111100 ». */
  rappelJours: string;
  /** Part du brut retirée pour estimer le net, en centièmes de pour cent. */
  cotisations: number;
}
export const REGLAGES_DEFAUT: Reglages = { id: 'reglages', theme: 'auto', rappelActif: false, rappelHeure: 1140, rappelJours: '1111110', cotisations: COTISATIONS_DEFAUT };

export interface Donnees {
  missions: Mission[];
  conditions: Conditions[];
  creneaux: Creneau[];
  jours: JourSpecial[];
  plannings: Planning[];
  fiches: Fiche[];
  reglages: Reglages[];
}
export type Table = keyof Donnees;
export type Ligne<T extends Table = Table> = Donnees[T][number];

export type Operation =
  | { [T in Table]: { action: 'mettre'; table: T; ligne: Ligne<T> } }[Table]
  | { action: 'oter'; table: Table; id: string };

export interface Depot {
  charger(): Donnees;
  /** Tout est enregistré, ou rien. */
  ecrire(ops: Operation[]): void;
  remplacer(d: Donnees): void;
}

export const donneesVides = (): Donnees => ({ missions: [], conditions: [], creneaux: [], jours: [], plannings: [], fiches: [], reglages: [{ ...REGLAGES_DEFAUT }] });

export function appliquer(d: Donnees, ops: Operation[]): Donnees {
  const r: Record<Table, { id: string }[]> = { ...d };
  for (const op of ops) {
    const id = op.action === 'mettre' ? op.ligne.id : op.id;
    const sans = r[op.table].filter((l) => l.id !== id);
    r[op.table] = op.action === 'mettre' ? [...sans, op.ligne] : sans;
  }
  return r as unknown as Donnees;
}

/** Type de chaque colonne. Sert à SQLite et au contrôle des fichiers restaurés. */
type Nature = 'texte' | 'date' | 'date?' | 'minute' | 'entier' | 'entier?' | 'oui/non' | 'semaine' | 'mois' | readonly string[];
export const COLONNES: { [T in Table]: Record<keyof Ligne<T>, Nature> } = {
  missions: { id: 'texte', nom: 'texte', agence: 'texte', debut: 'date', fin: 'date?', habitDebut: 'minute', habitFin: 'minute', habitPause: 'entier', pausePayee: 'oui/non', ifmDue: 'oui/non' },
  conditions: { id: 'texte', missionId: 'texte', depuis: 'date', taux: 'entier?', seuil1: 'entier', seuil2: 'entier', maj1: 'entier', maj2: 'entier', ifm: 'entier', iccp: 'entier', primeJour: 'entier', fraisJour: 'entier' },
  creneaux: { id: 'texte', missionId: 'texte', date: 'date', debut: 'minute', fin: 'minute', pause: 'entier' },
  jours: { id: 'date', type: ['repos', 'conge', 'maladie', 'ferie'] },
  plannings: { id: 'texte', depuis: 'date', jusquau: 'date?', rempli: 'date', semaine: 'semaine' },
  fiches: { id: 'texte', missionId: 'texte', mois: 'mois', normales: 'entier?', sup: 'entier?', brut: 'entier?', ifm: 'entier?', iccp: 'entier?' },
  reglages: { id: ['reglages'], theme: ['auto', 'clair', 'sombre'], rappelActif: 'oui/non', rappelHeure: 'minute', rappelJours: 'texte', cotisations: 'entier' },
};
export const TABLES = Object.keys(COLONNES) as Table[];

function correct(v: unknown, n: Nature): boolean {
  if (typeof n !== 'string') return typeof v === 'string' && n.includes(v);
  if (n.endsWith('?') && v === null) return true;
  switch (n) {
    case 'texte': return typeof v === 'string' && v.length <= 200;
    case 'semaine': return typeof v === 'string' && lireSemaine(v) !== null;
    case 'mois': return typeof v === 'string' && v.length === 7 && dateValide(`${v}-01`);
    case 'date': case 'date?': return dateValide(v);
    case 'oui/non': return typeof v === 'boolean';
    case 'minute': return Number.isInteger(v) && (v as number) >= 0 && (v as number) < 1440;
    default: return Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 100_000_000;
  }
}

export function creerSauvegarde(d: Donnees, le: DateJour): string {
  return JSON.stringify({ application: 'heurio', version: 1, le, donnees: d }, null, 1);
}

/** Lit une sauvegarde. Lève une erreur lisible si le fichier n'est pas bon. */
export function lireSauvegarde(texte: string): Donnees {
  let f: any;
  try { f = JSON.parse(texte); } catch { throw new Error('Ce fichier n’est pas une sauvegarde Heurio.'); }
  if (f?.application !== 'heurio' || typeof f.donnees !== 'object' || !f.donnees) throw new Error('Ce fichier n’est pas une sauvegarde Heurio.');
  if (f.version !== 1) throw new Error('Cette sauvegarde vient d’une version plus récente. Mets Heurio à jour.');
  const abimee = () => new Error('Cette sauvegarde est abîmée. Rien n’a été changé.');
  const r: Record<string, unknown[]> = {};
  for (const t of TABLES) {
    // Les sauvegardes plus anciennes n'ont pas ces listes, ni le réglage des cotisations.
    let lignes = t === 'plannings' || t === 'fiches' ? f.donnees[t] ?? [] : f.donnees[t];
    if (t === 'reglages' && Array.isArray(lignes)) lignes = lignes.map((l) => l && { cotisations: COTISATIONS_DEFAUT, ...l });
    if (!Array.isArray(lignes)) throw abimee();
    const cols = Object.entries(COLONNES[t]) as [string, Nature][];
    r[t] = lignes.map((l: any) => {
      if (!l || cols.some(([c, n]) => !correct(l[c], n))) throw abimee();
      return Object.fromEntries(cols.map(([c]) => [c, l[c]]));
    });
    if (new Set(lignes.map((l: any) => l.id)).size !== lignes.length) throw abimee();
  }
  const d = r as unknown as Donnees;
  const missions = new Set(d.missions.map((m) => m.id));
  const avecConditions = new Set(d.conditions.map((c) => c.missionId));
  if (d.reglages.length !== 1 || !/^[01]{7}$/.test(d.reglages[0].rappelJours)
    || d.reglages[0].cotisations >= 10_000
    || [...d.creneaux, ...d.conditions, ...d.fiches].some((x) => !missions.has(x.missionId))
    || d.plannings.some((p) => !missions.has(p.id))
    || d.missions.some((m) => !avecConditions.has(m.id))) throw abimee();
  return d;
}
