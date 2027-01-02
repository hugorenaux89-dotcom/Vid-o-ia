import { dateValide, type DateJour } from '../calcul/temps';
import { lireSemaines, type Planning } from '../calcul/planning';
import { COTISATIONS_DEFAUT } from '../calcul/bilan';
import type { Agence, Conditions, Creneau, Extra, Fiche, JourSpecial, Mission, Modele, Note, Pointage } from '../calcul/types';

export interface Reglages {
  id: 'reglages';
  theme: 'auto' | 'clair' | 'sombre';
  rappelActif: boolean;
  rappelHeure: number;
  /** Jours du rappel, de lundi à dimanche : « 1111100 ». */
  rappelJours: string;
  /** Part du brut retirée pour estimer le net, en centièmes de pour cent. */
  cotisations: number;
  /** Taux du prélèvement à la source, en centièmes de pour cent. */
  impot: number;
  /** Objectif net du mois en centimes ; 0 sans objectif. */
  objectif: number;
  /** Montre « J'arrive / Je pars ». */
  pointage: boolean;
  /** Mission affichée quand il y en a plusieurs en cours ; vide pour la première. */
  mission: string;
  couleur: 'vert' | 'bleu' | 'violet' | 'bordeaux';
  /** Code à 4 chiffres ; vide sans code. Il n'est jamais mis dans une sauvegarde. */
  code: string;
  biometrie: boolean;
}
export const REGLAGES_DEFAUT: Reglages = { id: 'reglages', theme: 'auto', rappelActif: false, rappelHeure: 1140, rappelJours: '1111110', cotisations: COTISATIONS_DEFAUT, impot: 0, objectif: 0, pointage: false, mission: '', couleur: 'vert', code: '', biometrie: false };

export interface Donnees {
  missions: Mission[];
  conditions: Conditions[];
  creneaux: Creneau[];
  jours: JourSpecial[];
  plannings: Planning[];
  fiches: Fiche[];
  extras: Extra[];
  modeles: Modele[];
  pointages: Pointage[];
  notes: Note[];
  agences: Agence[];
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

export const donneesVides = (): Donnees => ({ missions: [], conditions: [], creneaux: [], jours: [], plannings: [], fiches: [], extras: [], modeles: [], pointages: [], notes: [], agences: [], reglages: [{ ...REGLAGES_DEFAUT }] });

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
type Nature = 'texte' | 'date' | 'date?' | 'minute' | 'entier' | 'entier?' | 'oui/non' | 'semaine' | 'mois' | 'long' | readonly string[];
export const COLONNES: { [T in Table]: Record<keyof Ligne<T>, Nature> } = {
  missions: { id: 'texte', nom: 'texte', agence: 'texte', debut: 'date', fin: 'date?', habitDebut: 'minute', habitFin: 'minute', habitPause: 'entier', pausePayee: 'oui/non', ifmDue: 'oui/non' },
  conditions: { id: 'texte', missionId: 'texte', depuis: 'date', taux: 'entier?', seuil1: 'entier', seuil2: 'entier', maj1: 'entier', maj2: 'entier', ifm: 'entier', iccp: 'entier', primeJour: 'entier', fraisJour: 'entier', majNuit: 'entier', majDimanche: 'entier', majFerie: 'entier', nuitDebut: 'minute', nuitFin: 'minute' },
  creneaux: { id: 'texte', missionId: 'texte', date: 'date', debut: 'minute', fin: 'minute', pause: 'entier' },
  jours: { id: 'date', type: ['repos', 'conge', 'maladie', 'ferie'] },
  plannings: { id: 'texte', depuis: 'date', jusquau: 'date?', rempli: 'date', semaine: 'semaine' },
  fiches: { id: 'texte', missionId: 'texte', mois: 'mois', normales: 'entier?', sup: 'entier?', brut: 'entier?', ifm: 'entier?', iccp: 'entier?' },
  extras: { id: 'texte', missionId: 'texte', date: 'date', type: ['prime', 'frais', 'acompte'], montant: 'entier', libelle: 'texte' },
  modeles: { id: 'texte', nom: 'texte', debut: 'minute', fin: 'minute', pause: 'entier' },
  pointages: { id: ['pointage'], missionId: 'texte', date: 'date', debut: 'minute' },
  notes: { id: 'date', texte: 'long' },
  agences: { id: 'texte', nom: 'texte', contact: 'texte', telephone: 'texte', email: 'texte' },
  reglages: { id: ['reglages'], theme: ['auto', 'clair', 'sombre'], rappelActif: 'oui/non', rappelHeure: 'minute', rappelJours: 'texte', cotisations: 'entier', impot: 'entier', objectif: 'entier', pointage: 'oui/non', mission: 'texte', couleur: ['vert', 'bleu', 'violet', 'bordeaux'], code: 'texte', biometrie: 'oui/non' },
};
export const TABLES = Object.keys(COLONNES) as Table[];

/** Ce que les sauvegardes plus anciennes n'ont pas : listes ajoutées ensuite, et valeurs des colonnes ajoutées ensuite. */
const LISTES_AJOUTEES: Table[] = ['plannings', 'fiches', 'extras', 'modeles', 'pointages', 'notes', 'agences'];
const { id: _i, theme: _t, rappelActif: _a, rappelHeure: _h, rappelJours: _j, ...REGLAGES_AJOUTES } = REGLAGES_DEFAUT;
const COLONNES_AJOUTEES: Partial<Record<Table, object>> = {
  reglages: REGLAGES_AJOUTES,
  conditions: { majNuit: 0, majDimanche: 0, majFerie: 0, nuitDebut: 1260, nuitFin: 360 },
};

function correct(v: unknown, n: Nature): boolean {
  if (typeof n !== 'string') return typeof v === 'string' && n.includes(v);
  if (n.endsWith('?') && v === null) return true;
  switch (n) {
    case 'texte': return typeof v === 'string' && v.length <= 200;
    case 'long': return typeof v === 'string' && v.length <= 2000;
    case 'semaine': return typeof v === 'string' && lireSemaines(v) !== null;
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
    let lignes = LISTES_AJOUTEES.includes(t) ? f.donnees[t] ?? [] : f.donnees[t];
    if (COLONNES_AJOUTEES[t] && Array.isArray(lignes)) lignes = lignes.map((l) => l && { ...COLONNES_AJOUTEES[t], ...l });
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
    || d.reglages[0].cotisations >= 10_000 || d.reglages[0].impot >= 10_000 || !/^(\d{4})?$/.test(d.reglages[0].code)
    || [...d.creneaux, ...d.conditions, ...d.fiches, ...d.extras, ...d.pointages].some((x) => !missions.has(x.missionId))
    || d.plannings.some((p) => !missions.has(p.id))
    || d.missions.some((m) => !avecConditions.has(m.id))) throw abimee();
  return d;
}
