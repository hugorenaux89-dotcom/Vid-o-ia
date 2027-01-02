import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { expect, it } from 'vitest';
import { duree, euros, heure, lireCentiemes, lireDate, lireDuree, lireHeure, pourcent, dateLongue } from '../src/calcul/format';
import { ecrireSemaine } from '../src/calcul/planning';
import { CONDITIONS_DEFAUT } from '../src/calcul/types';
import { appliquer, creerSauvegarde, donneesVides, lireSauvegarde, type Donnees, type Operation } from '../src/donnees/modele';
import { depotSqlite, MIGRATIONS, type Pilote } from '../src/donnees/sqlite';

const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
function pilote(chemin: string): Pilote & { close(): void } {
  const db = new DatabaseSync(chemin);
  return {
    exec: (s) => db.exec(s),
    run: (s, v) => { db.prepare(s).run(...v); },
    all: (s) => db.prepare(s).all().map((l: object) => ({ ...l })),
    transaction: (f) => { db.exec('BEGIN'); try { f(); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; } },
    close: () => db.close(),
  };
}
const ops: Operation[] = [
  { action: 'mettre', table: 'missions', ligne: { id: 'm', nom: "L'entrepôt", agence: 'A', debut: '2026-01-01', fin: null, habitDebut: 480, habitFin: 960, habitPause: 30, pausePayee: false, ifmDue: true } },
  { action: 'mettre', table: 'conditions', ligne: { id: 'c', missionId: 'm', depuis: '2026-01-01', ...CONDITIONS_DEFAUT } },
  { action: 'mettre', table: 'creneaux', ligne: { id: 'x', missionId: 'm', date: '2026-01-05', debut: 480, fin: 960, pause: 30 } },
  { action: 'mettre', table: 'jours', ligne: { id: '2026-01-06', type: 'repos' } },
  { action: 'mettre', table: 'fiches', ligne: { id: 'm-2026-01', missionId: 'm', mois: '2026-01', normales: 9100, sup: null, brut: 150000, ifm: null, iccp: 0 } },
  { action: 'mettre', table: 'extras', ligne: { id: 'e', missionId: 'm', date: '2026-01-07', type: 'acompte', montant: 20000, libelle: 'Virement' } },
  { action: 'mettre', table: 'modeles', ligne: { id: 'mo', nom: 'Matin', debut: 300, fin: 780, pause: 30 } },
  { action: 'mettre', table: 'pointages', ligne: { id: 'pointage', missionId: 'm', date: '2026-01-08', debut: 482 } },
  { action: 'mettre', table: 'notes', ligne: { id: '2026-01-05', texte: 'Chef : Léa' } },
  { action: 'mettre', table: 'agences', ligne: { id: 'a', nom: 'Agence', contact: '', telephone: '', email: '' } },
  { action: 'mettre', table: 'plannings', ligne: { id: 'm', depuis: '2026-01-05', jusquau: null, rempli: '2026-01-06', semaine: ecrireSemaine([{ debut: 480, fin: 960, pause: 30 }, null, null, null, null, null, null]) } },
];
const exemple = (): Donnees => appliquer(donneesVides(), ops);

it('les données restent après fermeture et réouverture', () => {
  const f = join(mkdtempSync(join(tmpdir(), 'heurio-')), 'a.db');
  const a = pilote(f);
  depotSqlite(a).ecrire(ops);
  a.close();
  const b = pilote(f);
  const d = depotSqlite(b);
  expect(d.charger()).toEqual(exemple());
  d.ecrire([{ action: 'oter', table: 'creneaux', id: 'x' }]);
  expect(d.charger().creneaux).toEqual([]);
  d.remplacer(exemple());
  expect(d.charger()).toEqual(exemple());
  b.close();
});
it('une écriture ratée n’enregistre rien', () => {
  const d = depotSqlite(pilote(':memory:'));
  const mauvaise = { action: 'mettre', table: 'creneaux', ligne: { id: 'y', missionId: 'm', date: null } } as unknown as Operation;
  expect(() => d.ecrire([ops[0], mauvaise])).toThrow();
  expect(d.charger().missions).toEqual([]);
});
it('sauvegarde puis restauration', () => {
  expect(lireSauvegarde(creerSauvegarde(exemple(), '2026-01-06'))).toEqual(exemple());
});
it('ouvre une sauvegarde faite avant les plannings', () => {
  const e = exemple();
  const avant = {
    missions: e.missions, creneaux: e.creneaux, jours: e.jours,
    conditions: e.conditions.map(({ majNuit, majDimanche, majFerie, nuitDebut, nuitFin, ...c }) => c),
    reglages: e.reglages.map(({ id, theme, rappelActif, rappelHeure, rappelJours }) => ({ id, theme, rappelActif, rappelHeure, rappelJours })),
  };
  expect(lireSauvegarde(JSON.stringify({ application: 'heurio', version: 1, donnees: avant }))).toEqual({ ...exemple(), plannings: [], fiches: [], extras: [], modeles: [], pointages: [], notes: [], agences: [] });
});
it('une base déjà installée reçoit la nouvelle table sans perdre ses données', () => {
  const p = pilote(':memory:');
  p.exec(MIGRATIONS[0]);
  p.exec('PRAGMA user_version = 1');
  p.run('INSERT INTO reglages VALUES (?, ?, ?, ?, ?)', ['reglages', 'sombre', 0, 1140, '1111110']);
  p.run('INSERT INTO jours VALUES (?, ?)', ['2026-01-06', 'repos']);
  const d = depotSqlite(p);
  expect([d.charger().jours.length, d.charger().plannings]).toEqual([1, []]);
  expect(d.charger().reglages[0]).toMatchObject({ theme: 'sombre', cotisations: 2200, couleur: 'vert', pointage: false });
});
it('refuse un mauvais fichier', () => {
  const avec = (f: (d: any) => void) => { const d = structuredClone(exemple()); f(d); return () => lireSauvegarde(creerSauvegarde(d, '')); };
  expect(() => lireSauvegarde('bonjour')).toThrow(/pas une sauvegarde/);
  expect(() => lireSauvegarde('null')).toThrow(/pas une sauvegarde/);
  expect(avec((d) => { d.creneaux[0].debut = -5; })).toThrow(/abîmée/);
  expect(avec((d) => { d.creneaux[0].date = '2026-02-31'; })).toThrow(/abîmée/);
  expect(avec((d) => { d.creneaux[0].missionId = 'autre'; })).toThrow(/abîmée/);
  expect(avec((d) => { d.conditions = []; })).toThrow(/abîmée/);
  expect(avec((d) => { d.plannings[0].semaine = '1,2'; })).toThrow(/abîmée/);
  expect(avec((d) => { d.reglages = []; })).toThrow(/abîmée/);
});
it('lit et écrit à la française', () => {
  expect(['7', '730', '7h30', '07:30', '1730', '24', '25', '7h60', 'x'].map(lireHeure)).toEqual([420, 450, 450, 450, 1050, 0, null, null, null]);
  expect(['12,5', '12.50', '12', '1,234', ''].map(lireCentiemes)).toEqual([1250, 1250, 1200, null, null]);
  expect(duree(30)).toBe('30 min');
  expect([duree(510), duree(480), heure(450), euros(123456705), euros(5), pourcent(2500), pourcent(1250)]).toEqual(['8 h 30', '8 h', '07:30', '1\u202f234\u202f567,05\u00a0€', '0,05\u00a0€', '25\u00a0%', '12,5\u00a0%']);
  expect([lireDate('1/6/2026'), lireDate('01062026'), lireDate('31/02/2026')]).toEqual(['2026-06-01', '2026-06-01', null]);
  expect(dateLongue('2026-06-01')).toBe('lundi 1er juin');
});
