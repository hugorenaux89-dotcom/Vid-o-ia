import type { DateJour } from './temps';

export interface Mission {
  id: string;
  nom: string;
  agence: string;
  debut: DateJour;
  /** null tant que la mission est en cours. */
  fin: DateJour | null;
  habitDebut: number;
  habitFin: number;
  habitPause: number;
  pausePayee: boolean;
  ifmDue: boolean;
}

/** Conditions de paie valables à partir d'une date. Les anciennes restent pour les jours passés. */
export interface Conditions {
  id: string;
  missionId: string;
  depuis: DateJour;
  /** Taux horaire brut en centimes ; null s'il n'est pas encore connu. */
  taux: number | null;
  /** Durée hebdomadaire au taux normal, en minutes (35 h = 2100). */
  seuil1: number;
  /** Début du second palier, en minutes (43 h = 2580). */
  seuil2: number;
  /** Majorations et indemnités en centièmes de pour cent (25 % = 2500). */
  maj1: number;
  maj2: number;
  ifm: number;
  iccp: number;
  /** Prime brute et frais remboursés par jour travaillé, en centimes. */
  primeJour: number;
  fraisJour: number;
}

export interface Creneau {
  id: string;
  missionId: string;
  date: DateJour;
  debut: number;
  fin: number;
  pause: number;
}

export type TypeJour = 'repos' | 'conge' | 'maladie' | 'ferie';
export interface JourSpecial {
  /** La date sert d'identifiant. */
  id: DateJour;
  type: TypeJour;
}

/** Ce que la personne recopie de sa fiche de paie ; null pour une ligne absente. Heures en minutes, montants en centimes. */
export interface Fiche {
  /** « mission-AAAA-MM » : une fiche par mission et par mois. */
  id: string;
  missionId: string;
  mois: string;
  normales: number | null;
  sup: number | null;
  brut: number | null;
  ifm: number | null;
  iccp: number | null;
}

export const CONDITIONS_DEFAUT = {
  taux: null, seuil1: 2100, seuil2: 2580, maj1: 2500, maj2: 5000, ifm: 1000, iccp: 1000, primeJour: 0, fraisJour: 0,
} as const;
