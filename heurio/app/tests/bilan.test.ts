import { expect, it } from 'vitest';
import { comparerFiche, netEstime, suiteMission } from '../src/calcul/bilan';
import { lireDuree } from '../src/calcul/format';
import { calculerPaie, joursSemaine, totalSemaine } from '../src/calcul/paie';
import { ecrireSemaine } from '../src/calcul/planning';
import { ajouterJours } from '../src/calcul/temps';
import { CONDITIONS_DEFAUT, type Conditions, type Creneau, type Fiche, type Mission } from '../src/calcul/types';

const m: Mission = { id: 'm', nom: 'A', agence: '', debut: '2026-06-01', fin: null, habitDebut: 480, habitFin: 960, habitPause: 0, pausePayee: false, ifmDue: true };
const k: Conditions[] = [{ id: 'c', missionId: 'm', depuis: '2026-01-01', ...CONDITIONS_DEFAUT, taux: 1400 }];
const cr = (date: string, debut = 480, fin = 1020): Creneau => ({ id: date, missionId: 'm', date, debut, fin, pause: 0 });
const semaine = (lundi: string) => [0, 1, 2, 3, 4].map((i) => cr(ajouterJours(lundi, i)));
const H = { debut: 480, fin: 1020, pause: 0 };
const planning = (jusquau: string | null) => ({ id: 'm', depuis: '2026-06-08', jusquau, rempli: '2026-06-12', semaine: ecrireSemaine([H, H, H, H, H, null, null]) });

it('paie d’une semaine : les semaines ne se mélangent pas', () => {
  const c = [...semaine('2026-06-08'), cr('2026-06-15')];
  expect(calculerPaie(m, k, c, '2026-06-08').totalBrut).toBe(81312);
  expect(calculerPaie(m, k, c, '2026-06-15').brut).toBe(9 * 1400);
});
it('les barres de la semaine donnent le même total que la semaine, nuit du dimanche comprise', () => {
  const c = [cr('2026-06-07', 1320, 360), ...semaine('2026-06-08'), cr('2026-06-14', 1320, 360)];
  const j = joursSemaine(m, k, c, '2026-06-10');
  const t = totalSemaine(m, k, c, '2026-06-10');
  expect([j.reduce((a, x) => a + x.total, 0), j.reduce((a, x) => a + x.sup, 0)]).toEqual([t.total, t.sup]);
  expect(j[0].total).toBe(6 * 60 + 9 * 60);
  expect(j[6].total).toBe(120);
});
it('net estimé : les frais s’ajoutent sans cotisations', () => {
  expect(netEstime({ totalBrut: 81312, totalFrais: 1000 }, 2200)).toBe(63423 + 1000);
});
it('suite de la mission', () => {
  const d = { missions: [m], plannings: [planning('2026-06-19')], creneaux: semaine('2026-06-08'), jours: [{ id: '2026-06-17', type: 'conge' as const }] };
  // 4 jours de 9 h : 35 h + 1 h sup : 507,50 + 50,75 + 55,83
  expect(suiteMission(d, m, k, '2026-06-13')).toEqual({ faits: 5, jours: 4, brut: 61408, jusquau: '2026-06-19', sansFin: false });
  expect(suiteMission({ ...d, plannings: [planning(null)] }, m, k, '2026-06-13')).toMatchObject({ jusquau: '2026-06-30', sansFin: true, jours: 11 });
  expect(suiteMission({ ...d, plannings: [] }, m, k, '2026-06-13')).toBeNull();
  expect(suiteMission(d, m, k, '2026-07-13')).toBeNull();
});
it('compare la fiche de paie', () => {
  const p = calculerPaie(m, k, semaine('2026-06-08'), '2026-06');
  const f: Fiche = { id: 'f', missionId: 'm', mois: '2026-06', normales: 2100, sup: 420, brut: 63000, ifm: null, iccp: null };
  expect(comparerFiche(p, f).map((e) => [e.nom, e.ecart, e.ok])).toEqual([['Heures normales', 0, true], ['Heures sup', -180, false], ['Brut total', -4200, false]]);
  expect(comparerFiche(p, { ...f, sup: 601, brut: 81250, ifm: 6720, iccp: 7392 }).every((e) => e.ok)).toBe(true);
  expect(comparerFiche(calculerPaie(m, [{ ...k[0], taux: null }], semaine('2026-06-08')), f).map((e) => e.genre)).toEqual(['heures', 'heures']);
});
it('lit les heures d’une fiche de paie', () => {
  expect(['151,67', '151 h 40', '151:40', '151', '45 min', '8 h', '8h75', 'abc'].map(lireDuree)).toEqual([9100, 9100, 9100, 9060, 45, 480, null, null]);
});
