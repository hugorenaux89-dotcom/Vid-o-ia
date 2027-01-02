import { describe, expect, it } from 'vitest';
import { calculerPaie, dureeTravaillee, erreurCreneau, totalSemaine } from '../src/calcul/paie';
import { ajouterJours, jourSemaine, lundiDe } from '../src/calcul/temps';
import { CONDITIONS_DEFAUT, type Conditions, type Creneau, type Mission } from '../src/calcul/types';

const H = 60;
const mission: Mission = { id: 'm', nom: 'Entrepôt', agence: '', debut: '2026-01-01', fin: null, habitDebut: 480, habitFin: 960, habitPause: 0, pausePayee: false, ifmDue: true };
const cond = (x: Partial<Conditions> = {}): Conditions => ({ id: 'c', missionId: 'm', depuis: '2026-01-01', ...CONDITIONS_DEFAUT, taux: 1400, ...x });
let n = 0;
const cr = (date: string, debut: number, fin: number, pause = 0): Creneau => ({ id: String(n++), missionId: 'm', date, debut, fin, pause });
/** Jours de `heures` h à partir de 8 h. */
const jours = (premier: string, nb: number, minutes: number) => Array.from({ length: nb }, (_, i) => cr(ajouterJours(premier, i), 480, 480 + minutes));
const LUNDI = '2026-06-08';

describe('cas du cahier des charges', () => {
  it('45 h à 14 €', () => {
    const p = calculerPaie(mission, [cond()], jours(LUNDI, 5, 9 * H));
    expect(p.heures.map((l) => l.montant)).toEqual([49000, 14000, 4200]);
    expect([p.brut, p.ifm[0].montant, p.iccp[0].montant, p.totalBrut]).toEqual([67200, 6720, 7392, 81312]);
  });
  it('39 h à 12,50 €', () => {
    const p = calculerPaie(mission, [cond({ taux: 1250 })], [...jours(LUNDI, 4, 8 * H), cr('2026-06-12', 480, 480 + 7 * H)]);
    expect(p.heures.map((l) => l.montant)).toEqual([43750, 6250]);
    expect([p.brut, p.ifm[0].montant, p.iccp[0].montant, p.totalBrut]).toEqual([50000, 5000, 5500, 60500]);
  });
  it('35 h pile : aucune heure sup', () => {
    expect(totalSemaine(mission, [cond()], jours(LUNDI, 5, 7 * H), LUNDI)).toEqual({ total: 2100, normales: 2100, sup: 0 });
  });
  it('21 h 00 à 5 h 30 avec 30 min de pause : 8 h', () => {
    expect(dureeTravaillee(cr(LUNDI, 21 * H, 5.5 * H, 30), false)).toBe(480);
    expect(dureeTravaillee(cr(LUNDI, 21 * H, 5.5 * H, 30), true)).toBe(510);
  });
  it('dimanche 22 h à lundi 6 h : partagé entre deux semaines', () => {
    const c = [cr('2026-06-14', 22 * H, 6 * H)];
    expect(totalSemaine(mission, [cond()], c, '2026-06-14').total).toBe(120);
    expect(totalSemaine(mission, [cond()], c, '2026-06-15').total).toBe(360);
    c[0].pause = 30; // milieu à 2 h, donc pause le lundi
    expect(totalSemaine(mission, [cond()], c, '2026-06-14').total).toBe(120);
    expect(totalSemaine(mission, [cond()], c, '2026-06-15').total).toBe(330);
  });
  it('30 h puis 40 h : 5 h sup', () => {
    const p = calculerPaie(mission, [cond()], [...jours(LUNDI, 5, 6 * H), ...jours('2026-06-15', 5, 8 * H)]);
    expect([p.minutes, p.minutesSup]).toEqual([70 * H, 5 * H]);
  });
});

describe('changement d’heure', () => {
  const nuit = (d: string) => dureeTravaillee(cr(d, 21 * H, 5 * H), false);
  it('nuit ordinaire, printemps, automne', () => {
    expect([nuit('2026-03-21'), nuit('2026-03-28'), nuit('2026-10-24')]).toEqual([480, 420, 540]);
  });
  it('service du dimanche matin', () => {
    expect(dureeTravaillee(cr('2026-03-29', 0, 8 * H), false)).toBe(420);
    expect(dureeTravaillee(cr('2026-10-25', 0, 8 * H), false)).toBe(540);
    expect(dureeTravaillee(cr('2026-03-29', 105, 150), false)).toBe(15);
  });
});

describe('règles', () => {
  it('semaine à cheval : les heures sup vont au mois du dimanche', () => {
    const c = jours('2026-06-29', 5, 9 * H); // 2 jours en juin, 3 en juillet
    const juin = calculerPaie(mission, [cond()], c, '2026-06');
    const juillet = calculerPaie(mission, [cond()], c, '2026-07');
    expect([juin.minutes, juin.minutesSup]).toEqual([18 * H, 0]);
    expect([juillet.minutes, juillet.minutesSup]).toEqual([27 * H, 10 * H]);
    expect(juin.brut + juillet.brut).toBe(calculerPaie(mission, [cond()], c).brut);
  });
  it('un nouveau taux ne change pas les jours passés', () => {
    const p = calculerPaie(mission, [cond(), cond({ id: 'd', depuis: '2026-06-10', taux: 1500 })], jours(LUNDI, 3, 7 * H));
    expect(p.heures.map((l) => [l.taux, l.minutes, l.montant])).toEqual([[1400, 840, 19600], [1500, 420, 10500]]);
  });
  it('les primes entrent dans la base des indemnités, pas les frais', () => {
    const p = calculerPaie(mission, [cond({ taux: 1000, primeJour: 500, fraisJour: 700 })], jours(LUNDI, 2, 7 * H));
    expect([p.brut, p.ifm[0].montant, p.iccp[0].montant, p.totalBrut, p.totalFrais]).toEqual([15000, 1500, 1650, 18150, 1400]);
  });
  it('deux créneaux le même jour ne donnent qu’une prime', () => {
    const p = calculerPaie(mission, [cond({ primeJour: 500 })], [cr(LUNDI, 480, 720), cr(LUNDI, 780, 1020)]);
    expect(p.primes[0].jours).toBe(1);
  });
  it('sans IFM', () => {
    const p = calculerPaie({ ...mission, ifmDue: false }, [cond()], jours(LUNDI, 1, 10 * H));
    expect([p.ifm.length, p.totalBrut]).toEqual([0, 15400]);
  });
  it('sans taux : heures comptées, aucun euro inventé', () => {
    const p = calculerPaie(mission, [cond({ taux: null })], jours(LUNDI, 1, 8 * H));
    expect([p.minutes, p.minutesSansTaux, p.totalBrut]).toEqual([480, 480, 0]);
  });
  it('arrondit la ligne, pas chaque jour', () => {
    const p = calculerPaie(mission, [cond({ taux: 1001 })], jours(LUNDI, 3, 10));
    expect(p.heures[0].montant).toBe(501); // 30 min à 10,01 € = 5,005 €
  });
  it('majorations personnalisées', () => {
    const p = calculerPaie(mission, [cond({ taux: 1000, maj1: 1000 })], jours(LUNDI, 5, 8 * H));
    expect(p.heures[1].montant).toBe(5500);
  });
  it('refuse chevauchements, pauses trop longues et créneaux vides', () => {
    const a = cr(LUNDI, 22 * H, 6 * H);
    expect(erreurCreneau(cr('2026-06-09', 5 * H, 12 * H), [a])).toMatch(/chevauchent/);
    expect(erreurCreneau(cr('2026-06-09', 6 * H, 12 * H), [a])).toBeNull();
    expect(erreurCreneau(a, [a])).toBeNull();
    expect(erreurCreneau(cr(LUNDI, 480, 510, 30), [])).toMatch(/pause/);
    expect(erreurCreneau(cr(LUNDI, 480, 480), [])).toMatch(/identiques/);
  });
  it('calendrier', () => {
    expect([jourSemaine('2026-06-08'), jourSemaine('2026-06-14'), jourSemaine('1969-12-29')]).toEqual([0, 6, 0]);
    expect(lundiDe('2027-01-02')).toBe('2026-12-28');
  });
});
