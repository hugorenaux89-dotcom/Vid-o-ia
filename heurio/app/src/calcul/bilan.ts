import { calculerPaie, diviser, type Paie } from './paie';
import { prevusLe, type Planning } from './planning';
import { ajouterJours, joursDuMois, moisDe, type DateJour } from './temps';
import type { Conditions, Creneau, Fiche, JourSpecial, Mission } from './types';

/** Part du brut retirée par défaut pour estimer le net avant impôt, en centièmes de pour cent. */
export const COTISATIONS_DEFAUT = 2200;

/** Net estimé avant impôt. Les frais remboursés s'ajoutent sans cotisations. */
export const netEstime = (p: Pick<Paie, 'totalBrut' | 'totalFrais'>, cotisations: number): number =>
  diviser(p.totalBrut * (10_000 - cotisations), 10_000) + p.totalFrais;

/** Du brut à ce qui arrive sur le compte. Le prélèvement est calculé sur le net estimé, hors frais. */
export function detailNet(p: Pick<Paie, 'totalBrut' | 'totalFrais' | 'totalAcomptes'>, r: { cotisations: number; impot: number }) {
  const net = diviser(p.totalBrut * (10_000 - r.cotisations), 10_000);
  const impot = diviser(net * r.impot, 10_000);
  return { net, impot, frais: p.totalFrais, acomptes: p.totalAcomptes, verse: net - impot + p.totalFrais - p.totalAcomptes };
}

interface Base { missions: Mission[]; plannings: Planning[]; creneaux: Creneau[]; jours: JourSpecial[] }

/** Journées prévues par le planning et pas encore comptées, bornes comprises. */
export function creneauxPrevus(d: Base, du: DateJour, au: DateJour): Creneau[] {
  const r: Creneau[] = [];
  for (let date = du; date <= au; date = ajouterJours(date, 1)) {
    for (const p of prevusLe(d, date)) r.push({ ...p, id: `prevu-${date}-${p.missionId}`, date });
  }
  return r;
}

export interface Suite { faits: number; jours: number; brut: number; jusquau: DateJour; sansFin: boolean }

/** Ce qu'il reste à faire dans la mission. Sans date de fin, on s'arrête à la fin du mois. */
export function suiteMission(d: Base, mission: Mission, conditions: Conditions[], jour: DateJour): Suite | null {
  const planning = d.plannings.find((p) => p.id === mission.id);
  if (!planning) return null;
  const fins = [planning.jusquau, mission.fin].filter((x): x is DateJour => !!x).sort();
  const mois = moisDe(jour);
  const unAn = ajouterJours(jour, 366);
  const jusquau = fins.length ? (fins[0] < unAn ? fins[0] : unAn) : `${mois}-${joursDuMois(mois)}`;
  // La veille compte : une nuit commencée hier n'est peut-être pas encore ajoutée.
  const prevus = creneauxPrevus(d, ajouterJours(jour, -1), jusquau).filter((c) => c.missionId === mission.id);
  if (!prevus.length) return null;
  const siens = d.creneaux.filter((c) => c.missionId === mission.id);
  return {
    faits: new Set(siens.filter((c) => c.date <= jour).map((c) => c.date)).size,
    jours: prevus.length,
    brut: calculerPaie(mission, conditions, [...siens, ...prevus]).totalBrut - calculerPaie(mission, conditions, siens).totalBrut,
    jusquau, sansFin: !fins.length,
  };
}

export interface Ecart { nom: string; genre: 'heures' | 'euros'; attendu: number; fiche: number; ecart: number; ok: boolean }

/** Compare la fiche de paie recopiée avec le calcul de l'app. Les cases vides sont ignorées. */
export function comparerFiche(p: Paie, f: Fiche): Ecart[] {
  const total = (l: { montant: number }[]) => l.reduce((t, x) => t + x.montant, 0);
  const ifm = total(p.ifm);
  const iccp = total(p.iccp);
  const r: Ecart[] = [];
  const ajouter = (nom: string, genre: Ecart['genre'], attendu: number, fiche: number | null) => {
    if (fiche === null) return;
    const ecart = fiche - attendu;
    // Les fiches arrondissent : on ignore une minute ou moins d'un euro.
    r.push({ nom, genre, attendu, fiche, ecart, ok: genre === 'heures' ? Math.abs(ecart) <= 1 : Math.abs(ecart) < 100 });
  };
  ajouter('Heures normales', 'heures', p.minutes - p.minutesSup, f.normales);
  ajouter('Heures sup', 'heures', p.minutesSup, f.sup);
  if (!p.minutesSansTaux) {
    ajouter('IFM', 'euros', ifm, f.ifm);
    ajouter('ICCP', 'euros', iccp, f.iccp);
    // Le brut attendu ne contient que les indemnités présentes sur la fiche.
    ajouter('Brut total', 'euros', p.brut + (f.ifm === null ? 0 : ifm) + (f.iccp === null ? 0 : iccp), f.brut);
  }
  return r;
}
