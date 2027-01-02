import { expect, it } from 'vitest';
import { detailNet } from '../src/calcul/bilan';
import { creerPdf, releveCsv, relevePdf } from '../src/calcul/documents';
import { nomFerie, paques } from '../src/calcul/feries';
import { copierJours } from '../src/calcul/outils';
import { calculerPaie } from '../src/calcul/paie';
import { aRemplir, ecrireSemaines, feriesARegler, lireSemaines, prevuLe, prevusLe } from '../src/calcul/planning';
import { minuteAbsolue } from '../src/calcul/temps';
import { CONDITIONS_DEFAUT, type Conditions, type Creneau, type Extra, type Mission } from '../src/calcul/types';

const m: Mission = { id: 'm', nom: 'Entrepôt (Nord)', agence: '=SOMME(1)', debut: '2026-01-01', fin: null, habitDebut: 480, habitFin: 960, habitPause: 0, pausePayee: false, ifmDue: false };
const k = (x: Partial<Conditions> = {}): Conditions[] => [{ id: 'c', missionId: 'm', depuis: '2026-01-01', ...CONDITIONS_DEFAUT, iccp: 0, taux: 1000, ...x }];
let n = 0;
const cr = (date: string, debut = 480, fin = 960, pause = 0, missionId = 'm'): Creneau => ({ id: `c${n++}`, missionId, date, debut, fin, pause });
const A = { debut: 300, fin: 780, pause: 30 };
const B = { debut: 780, fin: 1260, pause: 30 };
const plan = (x = {}) => ({ id: 'm', depuis: '2026-07-06', jusquau: null, rempli: '2026-07-05', semaine: ecrireSemaines([[A, A, A, A, A, null, null], [B, B, B, B, B, null, null]]), ...x });

it('jours fériés', () => {
  expect([2024, 2025, 2026, 2027].map(paques)).toEqual(['2024-03-31', '2025-04-20', '2026-04-05', '2027-03-28']);
  expect(['2026-04-06', '2026-05-14', '2026-05-25', '2026-07-14', '2026-12-25', '2026-07-13'].map(nomFerie)).toEqual(['Lundi de Pâques', 'Ascension', 'Lundi de Pentecôte', 'Fête nationale', 'Noël', null]);
});
it('un jour férié prévu attend une réponse et n’est pas compté', () => {
  const d = { missions: [m], plannings: [plan()], creneaux: [] as Creneau[], jours: [] };
  const r = aRemplir(d, '2026-07-16', minuteAbsolue('2026-07-16', 1300), () => `x${n++}`);
  expect(r.creneaux.map((c) => c.date.slice(8)).join(' ')).toBe('06 07 08 09 10 13 15 16');
  const apres = { ...d, creneaux: r.creneaux, plannings: r.plannings };
  expect(feriesARegler(apres, '2026-07-16')).toMatchObject([{ date: '2026-07-14', nom: 'Fête nationale', debut: 780 }]);
  expect(feriesARegler({ ...apres, jours: [{ id: '2026-07-14', type: 'ferie' }] }, '2026-07-16')).toEqual([]);
  expect(feriesARegler({ ...apres, creneaux: [...r.creneaux, cr('2026-07-14')] }, '2026-07-16')).toEqual([]);
});
it('les semaines s’alternent', () => {
  const d = { missions: [m], plannings: [plan()], creneaux: [], jours: [] };
  expect(['2026-07-06', '2026-07-13', '2026-07-20', '2026-07-27'].map((x) => prevuLe(d, x)?.debut)).toEqual([300, 780, 300, 780]);
  // Départ en milieu de semaine : la première semaine reste celle du départ.
  expect(prevuLe({ ...d, plannings: [plan({ depuis: '2026-07-08' })] }, '2026-07-13')?.debut).toBe(780);
  expect(lireSemaines(Array(5).fill(',,,,,,').join(';'))).toBeNull();
});
it('deux missions en même temps', () => {
  const m2 = { ...m, id: 'n' };
  const d = { missions: [m, m2], plannings: [plan(), plan({ id: 'n', semaine: ecrireSemaines([[B, A, null, null, null, null, null]]) })], creneaux: [cr('2026-07-06', 300, 780, 0)], jours: [] };
  expect(prevusLe(d, '2026-07-06').map((x) => x.missionId)).toEqual(['n']);
  // Mêmes horaires sur les deux missions : une seule peut être remplie.
  expect(aRemplir(d, '2026-07-08', minuteAbsolue('2026-07-08', 0), () => `y${n++}`).creneaux.map((c) => c.date.slice(8) + c.missionId)).toEqual(['07m', '06n']);
});
it('le pointage en cours bloque le remplissage', () => {
  const d = { missions: [m], plannings: [plan()], creneaux: [], jours: [], pointages: [{ id: 'pointage' as const, missionId: 'm', date: '2026-07-07', debut: 305 }] };
  const r = aRemplir(d, '2026-07-08', minuteAbsolue('2026-07-08', 1300), () => `z${n++}`);
  expect([r.creneaux.length, r.plannings[0].rempli]).toEqual([1, '2026-07-06']);
});
it('majorations de nuit, du dimanche et de jour férié', () => {
  const c = k({ majNuit: 2500, majDimanche: 5000, majFerie: 10000 });
  const s = (l: Creneau[]) => calculerPaie(m, c, l).supplements.map((x) => [x.type, x.minutes, x.montant]);
  expect(s([cr('2026-07-06', 1200, 420)])).toEqual([['nuit', 540, 2250]]); // 20 h à 7 h : 21 h à 6 h
  expect(s([cr('2026-07-06', 1260, 360, 60)])).toEqual([['nuit', 480, 2000]]);
  expect(s([cr('2026-07-11', 1200, 120)])).toEqual([['nuit', 300, 1250], ['dimanche', 120, 1000]]); // samedi 20 h à dimanche 2 h
  expect(s([cr('2026-07-14')])).toEqual([['ferie', 480, 8000]]);
  expect(calculerPaie(m, k(), [cr('2026-07-06', 1260, 360)]).supplements).toEqual([]);
  // 1er mai : payé double même sans réglage.
  expect(calculerPaie(m, k(), [cr('2026-05-01')]).brut).toBe(16000);
  // Nuit du changement d'heure d'octobre : une heure de plus.
  expect(s([cr('2026-10-24', 1260, 360)])[0]).toEqual(['nuit', 600, 2500]);
});
it('primes, frais et acomptes ponctuels', () => {
  const x = (type: Extra['type'], montant: number, date = '2026-07-06'): Extra => ({ id: type + date, missionId: 'm', date, type, montant, libelle: '' });
  const p = calculerPaie(m, k({ iccp: 1000 }), [cr('2026-07-06')], '2026-07', [x('prime', 2000), x('frais', 1500), x('acompte', 5000), x('prime', 9999, '2026-08-01')]);
  expect([p.brut, p.totalBrut, p.totalFrais, p.totalAcomptes]).toEqual([10000, 11000, 1500, 5000]);
  expect(detailNet(p, { cotisations: 2200, impot: 500 })).toEqual({ net: 8580, impot: 429, frais: 1500, acomptes: 5000, verse: 4651 });
});
it('copie une semaine sans toucher aux jours déjà remplis', () => {
  const l = [cr('2026-07-06'), cr('2026-07-07'), cr('2026-07-14', 600, 700)];
  const r = copierJours(l, '2026-07-06', '2026-07-13', 7, () => `w${n++}`);
  expect([r.copies.map((c) => c.date), r.ignores]).toEqual([['2026-07-13'], 1]);
});
it('relevé PDF et tableau', () => {
  const r = { nom: 'Zoé', mission: m, periode: 'Juillet 2026', creneaux: Array.from({ length: 70 }, (_, i) => cr(`2026-07-${String((i % 28) + 1).padStart(2, '0')}`, 480, 960, 30)), minutesSup: 60 };
  const p = relevePdf(r);
  expect(/^[\x00-\x7f]*$/.test(p)).toBe(true);
  expect(p).toContain('Zo\\351');
  expect(p).toContain('Entrep\\364t \\(Nord\\)');
  // Chaque adresse de la table pointe bien sur son objet.
  [...p.matchAll(/^(\d{10}) 00000 n $/gm)].forEach((x, i) => expect(p.slice(Number(x[1])).startsWith(`${i + 1} 0 obj`)).toBe(true));
  expect(creerPdf([{ cases: [[50, 'a']] }])).toContain('/Count 1');
  const c = releveCsv(r).split('\r\n');
  expect(c[1]).toBe('01/07/2026;mercredi;"Entrepôt (Nord)";"\'=SOMME(1)";08:00;16:00;30;7,50');
});
