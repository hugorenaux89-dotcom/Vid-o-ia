import { nomFerie } from './feries';
import { ajouterJours, jourSemaine, lundiDe, minuteAbsolue, moisDe, type DateJour } from './temps';
import type { Conditions, Creneau, Extra, Mission } from './types';

/** Division entière arrondie au plus proche (0,5 vers le haut), sans nombre à virgule. */
export function diviser(n: number, d: number): number {
  return Math.floor((2 * n + d) / (2 * d));
}

export const dateFin = (c: Pick<Creneau, 'date' | 'debut' | 'fin'>): DateJour =>
  c.fin <= c.debut ? ajouterJours(c.date, 1) : c.date;

export function bornes(c: Pick<Creneau, 'date' | 'debut' | 'fin'>): [number, number] {
  return [minuteAbsolue(c.date, c.debut), minuteAbsolue(dateFin(c), c.fin)];
}

export function dureeTravaillee(c: Creneau, pausePayee: boolean): number {
  const [a, b] = bornes(c);
  return b - a - (pausePayee ? 0 : c.pause);
}

/** Renvoie un message clair, ou null si le créneau est valable. */
export function erreurCreneau(c: Creneau, autres: Creneau[]): string | null {
  if (c.debut === c.fin) return 'Le début et la fin sont identiques.';
  const [a, b] = bornes(c);
  if (b <= a) return 'Vérifie les heures : ce créneau est vide.';
  if (c.pause < 0 || c.pause >= b - a) return 'La pause est plus longue que le créneau.';
  for (const o of autres) {
    if (o.id === c.id) continue;
    const [x, y] = bornes(o);
    if (a < y && x < b) return 'Ces heures chevauchent un autre créneau déjà noté.';
  }
  return null;
}

interface Segment { date: DateJour; lundi: DateJour; debut: number; minutes: number; conditions: Conditions }

export function conditionsLe(liste: Conditions[], date: DateJour): Conditions {
  const tri = [...liste].sort((a, b) => a.depuis.localeCompare(b.depuis));
  return [...tri].reverse().find((c) => c.depuis <= date) ?? tri[0];
}

/**
 * Un créneau qui passe dimanche minuit est coupé en deux.
 * La pause est supposée au milieu du créneau : elle est retirée de la partie qui contient ce milieu.
 */
function segments(c: Creneau, mission: Mission, conditions: Conditions[]): Segment[] {
  const [a, b] = bornes(c);
  const cond = conditionsLe(conditions, c.date);
  const pause = mission.pausePayee ? 0 : c.pause;
  const lendemain = ajouterJours(c.date, 1);
  const minuit = minuteAbsolue(lendemain, 0);
  const lundi = lundiDe(c.date);
  if (b <= minuit || lundiDe(lendemain) === lundi) {
    return [{ date: c.date, lundi, debut: a, minutes: b - a - pause, conditions: cond }];
  }
  let m1 = minuit - a;
  let m2 = b - minuit;
  if ((a + b) / 2 < minuit) {
    const p = Math.min(pause, m1);
    m1 -= p;
    m2 -= pause - p;
  } else {
    const p = Math.min(pause, m2);
    m2 -= p;
    m1 -= pause - p;
  }
  return [
    { date: c.date, lundi, debut: a, minutes: m1, conditions: cond },
    { date: lendemain, lundi: lendemain, debut: minuit, minutes: m2, conditions: conditionsLe(conditions, lendemain) },
  ];
}

export type Supplement = 'nuit' | 'dimanche' | 'ferie';
/** Minutes de nuit, de dimanche et de jour férié, jour par jour. La pause est supposée au milieu du créneau. */
function supplements(c: Creneau, mission: Mission, cond: Conditions): { jour: DateJour; type: Supplement; minutes: number; majoration: number }[] {
  const [a, b] = bornes(c);
  const pause = mission.pausePayee ? 0 : c.pause;
  const p = Math.floor((a + b - pause) / 2);
  const commun = (x: number, y: number) => [[a, p], [p + pause, b]].reduce((t, [u, v]) => t + Math.max(0, Math.min(v, y) - Math.max(u, x)), 0);
  return [c.date, ajouterJours(c.date, 1)].flatMap((jour) => {
    const le = (m: number) => (m === 1440 ? minuteAbsolue(ajouterJours(jour, 1), 0) : minuteAbsolue(jour, m));
    const { nuitDebut: d, nuitFin: f } = cond;
    const nuit = d > f ? commun(le(0), le(f)) + commun(le(d), le(1440)) : commun(le(d), le(f));
    const tout = commun(le(0), le(1440));
    // Le 1er mai travaillé est payé double.
    const ferie = jour.endsWith('-05-01') ? Math.max(cond.majFerie, 10_000) : cond.majFerie;
    return [
      { jour, type: 'nuit' as const, minutes: nuit, majoration: cond.majNuit },
      { jour, type: 'dimanche' as const, minutes: jourSemaine(jour) === 6 ? tout : 0, majoration: cond.majDimanche },
      { jour, type: 'ferie' as const, minutes: nomFerie(jour) ? tout : 0, majoration: ferie },
    ].filter((x) => x.minutes && x.majoration);
  });
}

export type Palier = 0 | 1 | 2;
interface Part { jour: DateJour; lundi: DateJour; palier: Palier; minutes: number; conditions: Conditions }

/** Répartit les heures d'une mission, semaine par semaine, entre taux normal et heures sup. */
function repartir(mission: Mission, conditions: Conditions[], creneaux: Creneau[]): Part[] {
  const tous = creneaux
    .filter((c) => c.missionId === mission.id)
    .flatMap((c) => segments(c, mission, conditions))
    .sort((x, y) => x.debut - y.debut);
  const cumul = new Map<DateJour, number>();
  const parts: Part[] = [];
  for (const s of tous) {
    let fait = cumul.get(s.lundi) ?? 0;
    let reste = s.minutes;
    // Les seuils d'une semaine sont ceux en vigueur à la fin de cette semaine.
    const { seuil1, seuil2 } = conditionsLe(conditions, ajouterJours(s.lundi, 6));
    while (reste > 0) {
      const palier: Palier = fait < seuil1 ? 0 : fait < seuil2 ? 1 : 2;
      const place = palier === 0 ? seuil1 - fait : palier === 1 ? seuil2 - fait : reste;
      const minutes = Math.min(reste, place);
      parts.push({ jour: s.date, lundi: s.lundi, palier, minutes, conditions: s.conditions });
      fait += minutes;
      reste -= minutes;
    }
    cumul.set(s.lundi, fait);
  }
  return parts;
}

export interface Semaine { total: number; normales: number; sup: number }

export function totalSemaine(mission: Mission, conditions: Conditions[], creneaux: Creneau[], date: DateJour): Semaine {
  const lundi = lundiDe(date);
  // Le dimanche précédent compte : une nuit peut déborder sur ce lundi.
  const proches = creneaux.filter((c) => c.date >= ajouterJours(lundi, -1) && c.date <= ajouterJours(lundi, 6));
  const r = { total: 0, normales: 0, sup: 0 };
  for (const p of repartir(mission, conditions, proches)) {
    if (p.lundi !== lundi) continue;
    r.total += p.minutes;
    if (p.palier) r.sup += p.minutes;
    else r.normales += p.minutes;
  }
  return r;
}

export interface Journee { date: DateJour; total: number; sup: number }
/** Heures de chaque jour de la semaine, de lundi à dimanche. */
export function joursSemaine(mission: Mission, conditions: Conditions[], creneaux: Creneau[], date: DateJour): Journee[] {
  const lundi = lundiDe(date);
  const r = Array.from({ length: 7 }, (_, i): Journee => ({ date: ajouterJours(lundi, i), total: 0, sup: 0 }));
  const proches = creneaux.filter((c) => c.date >= ajouterJours(lundi, -1) && c.date <= r[6].date);
  for (const p of repartir(mission, conditions, proches)) {
    const j = r.find((x) => x.date === p.jour);
    if (!j) continue;
    j.total += p.minutes;
    if (p.palier) j.sup += p.minutes;
  }
  return r;
}

export interface LigneHeures { palier: Palier; minutes: number; taux: number; majoration: number; montant: number }
export interface LigneJours { jours: number; parJour: number; montant: number }
export interface LigneIndemnite { pourcent: number; base: number; montant: number }

export interface LigneSupplement { type: Supplement; minutes: number; taux: number; majoration: number; montant: number }

export interface Paie {
  minutes: number;
  minutesSup: number;
  /** Minutes dont le taux horaire n'est pas connu : elles ne sont pas comptées en euros. */
  minutesSansTaux: number;
  heures: LigneHeures[];
  primes: LigneJours[];
  frais: LigneJours[];
  supplements: LigneSupplement[];
  /** Primes, frais et acomptes ajoutés à la main sur la période. */
  extras: Extra[];
  totalAcomptes: number;
  /** Heures et primes, avant indemnités. */
  brut: number;
  ifm: LigneIndemnite[];
  iccp: LigneIndemnite[];
  totalBrut: number;
  totalFrais: number;
}

const somme = (l: { montant: number }[]) => l.reduce((t, x) => t + x.montant, 0);

/** `periode` limite le calcul à un mois (AAAA-MM) ou à une semaine (date de son lundi) ; sans elle, toute la mission est comptée. */
export function calculerPaie(mission: Mission, conditions: Conditions[], creneaux: Creneau[], periode?: string, extras: Extra[] = []): Paie {
  const semaine = periode?.length === 10;
  const dedans = (jour: DateJour) => !periode || (semaine ? lundiDe(jour) : moisDe(jour)) === periode;
  const siennes = conditions.filter((c) => c.missionId === mission.id);
  const siens = creneaux.filter((c) => c.missionId === mission.id);
  const paie: Paie = {
    minutes: 0, minutesSup: 0, minutesSansTaux: 0, heures: [], primes: [], frais: [], supplements: [], extras: [], totalAcomptes: 0, brut: 0, ifm: [], iccp: [], totalBrut: 0, totalFrais: 0,
  };
  for (const p of repartir(mission, siennes, siens)) {
    // Heures normales : mois du jour travaillé. Heures sup : mois du dimanche de la semaine.
    const jour = p.palier ? ajouterJours(p.lundi, 6) : p.jour;
    if (!dedans(jour)) continue;
    paie.minutes += p.minutes;
    if (p.palier) paie.minutesSup += p.minutes;
    const { taux, maj1, maj2 } = p.conditions;
    if (taux === null) {
      paie.minutesSansTaux += p.minutes;
      continue;
    }
    const majoration = p.palier === 0 ? 0 : p.palier === 1 ? maj1 : maj2;
    const l = paie.heures.find((x) => x.palier === p.palier && x.taux === taux && x.majoration === majoration);
    if (l) l.minutes += p.minutes;
    else paie.heures.push({ palier: p.palier, minutes: p.minutes, taux, majoration, montant: 0 });
  }
  for (const l of paie.heures) l.montant = diviser(l.minutes * l.taux * (10_000 + l.majoration), 600_000);
  paie.heures.sort((a, b) => a.palier - b.palier || a.taux - b.taux);

  for (const c of siens) {
    const cond = conditionsLe(siennes, c.date);
    if (!cond?.taux) continue;
    const { taux } = cond;
    for (const x of supplements(c, mission, cond)) {
      if (!dedans(x.jour)) continue;
      const l = paie.supplements.find((y) => y.type === x.type && y.taux === taux && y.majoration === x.majoration);
      if (l) l.minutes += x.minutes;
      else paie.supplements.push({ type: x.type, minutes: x.minutes, taux, majoration: x.majoration, montant: 0 });
    }
  }
  for (const l of paie.supplements) l.montant = diviser(l.minutes * l.taux * l.majoration, 600_000);

  paie.extras = extras.filter((e) => e.missionId === mission.id && dedans(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  const extra = (type: Extra['type']) => somme(paie.extras.filter((e) => e.type === type));
  paie.totalAcomptes = extra('acompte');

  const jours = [...new Set(siens.map((c) => c.date))].filter(dedans).sort();
  const ajouter = (lignes: LigneJours[], parJour: number) => {
    if (!parJour) return;
    const l = lignes.find((x) => x.parJour === parJour);
    if (l) { l.jours += 1; l.montant += parJour; } else lignes.push({ jours: 1, parJour, montant: parJour });
  };
  for (const d of jours) {
    const c = conditionsLe(siennes, d);
    ajouter(paie.primes, c.primeJour);
    ajouter(paie.frais, c.fraisJour);
  }

  paie.brut = somme(paie.heures) + somme(paie.supplements) + somme(paie.primes) + extra('prime');
  paie.totalFrais = somme(paie.frais) + extra('frais');
  // Les indemnités suivent le dernier pourcentage connu sur la période.
  const fin = siennes.length ? conditionsLe(siennes, jours.at(-1) ?? mission.debut) : undefined;
  if (fin && paie.brut > 0) {
    if (mission.ifmDue && fin.ifm) paie.ifm.push({ pourcent: fin.ifm, base: paie.brut, montant: diviser(paie.brut * fin.ifm, 10_000) });
    const base = paie.brut + somme(paie.ifm);
    if (fin.iccp) paie.iccp.push({ pourcent: fin.iccp, base, montant: diviser(base * fin.iccp, 10_000) });
  }
  paie.totalBrut = paie.brut + somme(paie.ifm) + somme(paie.iccp);
  return paie;
}
