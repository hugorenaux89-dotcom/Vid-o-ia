import { expect, it } from 'vitest';
import { aRemplir, ecrireSemaine, lireSemaine, prevuLe, type Planning, type SemaineType } from '../src/calcul/planning';
import { minuteAbsolue } from '../src/calcul/temps';
import type { Creneau, JourSpecial, Mission } from '../src/calcul/types';

const H = { debut: 480, fin: 960, pause: 30 };
const SEMAINE: SemaineType = [H, H, H, H, H, null, null];
const m: Mission = { id: 'm', nom: 'A', agence: '', debut: '2026-06-01', fin: null, habitDebut: 480, habitFin: 960, habitPause: 30, pausePayee: false, ifmDue: true };
const p = (x: Partial<Planning> = {}): Planning => ({ id: 'm', depuis: '2026-06-08', jusquau: '2026-06-30', rempli: '2026-06-07', semaine: ecrireSemaine(SEMAINE), ...x });
const base = (x: Partial<Planning> = {}, creneaux: Creneau[] = [], jours: JourSpecial[] = [], mission = m) => ({ missions: [mission], plannings: [p(x)], creneaux, jours });
let n = 0;
const a = (d: ReturnType<typeof base>, jour: string, minute: number) => {
  const r = aRemplir(d, jour, minuteAbsolue(jour, minute), () => `i${n++}`);
  return { dates: r.creneaux.map((c) => c.date.slice(8)).join(' '), rempli: r.plannings[0]?.rempli, r };
};

it('remplit les jours terminés, pas la journée en cours', () => {
  expect(a(base(), '2026-06-10', 600)).toMatchObject({ dates: '08 09', rempli: '2026-06-09' });
  expect(a(base(), '2026-06-10', 960)).toMatchObject({ dates: '08 09 10', rempli: '2026-06-10' });
});
it('saute le week-end', () => {
  expect(a(base({ rempli: '2026-06-11' }), '2026-06-16', 1000).dates).toBe('12 15 16');
});
it('ne remplit pas deux fois et ne remet pas un jour effacé', () => {
  const d = base();
  const { r } = a(d, '2026-06-12', 1000);
  const apres = { ...d, creneaux: r.creneaux.filter((c) => c.date !== '2026-06-09'), plannings: r.plannings };
  expect(a(apres, '2026-06-12', 1010).r).toEqual({ creneaux: [], plannings: [] });
});
it('garde ce qui a été noté ou marqué à la main', () => {
  const c: Creneau = { id: 'x', missionId: 'm', date: '2026-06-08', debut: 600, fin: 700, pause: 0 };
  expect(a(base({}, [c], [{ id: '2026-06-09', type: 'maladie' }]), '2026-06-10', 1000).dates).toBe('10');
});
it('un repos marqué aujourd’hui peut être annulé', () => {
  expect(a(base({ rempli: '2026-06-09' }, [], [{ id: '2026-06-10', type: 'repos' }]), '2026-06-10', 1000).r.plannings).toEqual([]);
});
it('s’arrête au dernier jour du planning ou de la mission', () => {
  expect(a(base({ jusquau: '2026-06-09' }), '2026-06-20', 1000).dates).toBe('08 09');
  expect(a(base({ jusquau: null }, [], [], { ...m, fin: '2026-06-10' }), '2026-06-20', 1000).dates).toBe('08 09 10');
  expect(a(base({ jusquau: null }), '2026-06-20', 1000).dates).toBe('08 09 10 11 12 15 16 17 18 19');
});
it('travail de nuit : ajouté le lendemain matin', () => {
  const nuit = { semaine: ecrireSemaine(SEMAINE.map((h) => h && { debut: 1260, fin: 330, pause: 30 })) };
  expect(a(base(nuit), '2026-06-09', 300)).toMatchObject({ dates: '', rempli: undefined });
  expect(a(base(nuit), '2026-06-09', 330)).toMatchObject({ dates: '08', rempli: '2026-06-08' });
});
it('ce qui est prévu', () => {
  const d = base({ rempli: '2026-06-09' }, [], [{ id: '2026-06-12', type: 'conge' }]);
  const v = (j: string) => !!prevuLe(d, `2026-06-${j}`);
  expect(['09', '10', '12', '13', '30'].map(v)).toEqual([false, true, false, false, true]);
  expect(prevuLe(d, '2026-07-01')).toBeNull();
});
it('lit la semaine et refuse ce qui est faux', () => {
  expect(lireSemaine(ecrireSemaine(SEMAINE))).toEqual(SEMAINE);
  expect(['', '1,2', '480-480-0,,,,,,', '480-500-30,,,,,,', '480-9999-0,,,,,,'].map(lireSemaine)).toEqual([null, null, null, null, null]);
});
