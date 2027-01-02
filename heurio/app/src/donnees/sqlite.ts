import { COLONNES, donneesVides, TABLES, type Depot, type Donnees, type Operation, type Table } from './modele';

type Valeur = string | number | null;
/** Le strict nécessaire, pour pouvoir tester le même SQL sans téléphone. */
export interface Pilote {
  exec(sql: string): void;
  run(sql: string, valeurs: Valeur[]): void;
  all(sql: string): Record<string, Valeur>[];
  transaction(f: () => void): void;
}

/** Ne jamais modifier une migration publiée : en ajouter une à la fin. */
export const MIGRATIONS = [
  `CREATE TABLE missions (id TEXT PRIMARY KEY, nom TEXT NOT NULL, agence TEXT NOT NULL, debut TEXT NOT NULL, fin TEXT,
     habitDebut INTEGER NOT NULL, habitFin INTEGER NOT NULL, habitPause INTEGER NOT NULL, pausePayee INTEGER NOT NULL, ifmDue INTEGER NOT NULL);
   CREATE TABLE conditions (id TEXT PRIMARY KEY, missionId TEXT NOT NULL, depuis TEXT NOT NULL, taux INTEGER, seuil1 INTEGER NOT NULL, seuil2 INTEGER NOT NULL,
     maj1 INTEGER NOT NULL, maj2 INTEGER NOT NULL, ifm INTEGER NOT NULL, iccp INTEGER NOT NULL, primeJour INTEGER NOT NULL, fraisJour INTEGER NOT NULL);
   CREATE TABLE creneaux (id TEXT PRIMARY KEY, missionId TEXT NOT NULL, date TEXT NOT NULL, debut INTEGER NOT NULL, fin INTEGER NOT NULL, pause INTEGER NOT NULL);
   CREATE TABLE jours (id TEXT PRIMARY KEY, type TEXT NOT NULL);
   CREATE TABLE reglages (id TEXT PRIMARY KEY, theme TEXT NOT NULL, rappelActif INTEGER NOT NULL, rappelHeure INTEGER NOT NULL, rappelJours TEXT NOT NULL);`,
  `CREATE TABLE plannings (id TEXT PRIMARY KEY, depuis TEXT NOT NULL, jusquau TEXT, rempli TEXT NOT NULL, semaine TEXT NOT NULL);`,
  `CREATE TABLE fiches (id TEXT PRIMARY KEY, missionId TEXT NOT NULL, mois TEXT NOT NULL, normales INTEGER, sup INTEGER, brut INTEGER, ifm INTEGER, iccp INTEGER);
   ALTER TABLE reglages ADD COLUMN cotisations INTEGER NOT NULL DEFAULT 2200;`,
  `CREATE TABLE extras (id TEXT PRIMARY KEY, missionId TEXT NOT NULL, date TEXT NOT NULL, type TEXT NOT NULL, montant INTEGER NOT NULL, libelle TEXT NOT NULL);
   CREATE TABLE modeles (id TEXT PRIMARY KEY, nom TEXT NOT NULL, debut INTEGER NOT NULL, fin INTEGER NOT NULL, pause INTEGER NOT NULL);
   CREATE TABLE pointages (id TEXT PRIMARY KEY, missionId TEXT NOT NULL, date TEXT NOT NULL, debut INTEGER NOT NULL);
   CREATE TABLE notes (id TEXT PRIMARY KEY, texte TEXT NOT NULL);
   CREATE TABLE agences (id TEXT PRIMARY KEY, nom TEXT NOT NULL, contact TEXT NOT NULL, telephone TEXT NOT NULL, email TEXT NOT NULL);
   ALTER TABLE conditions ADD COLUMN majNuit INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE conditions ADD COLUMN majDimanche INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE conditions ADD COLUMN majFerie INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE conditions ADD COLUMN nuitDebut INTEGER NOT NULL DEFAULT 1260;
   ALTER TABLE conditions ADD COLUMN nuitFin INTEGER NOT NULL DEFAULT 360;
   ALTER TABLE reglages ADD COLUMN impot INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE reglages ADD COLUMN objectif INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE reglages ADD COLUMN pointage INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE reglages ADD COLUMN mission TEXT NOT NULL DEFAULT '';
   ALTER TABLE reglages ADD COLUMN couleur TEXT NOT NULL DEFAULT 'vert';
   ALTER TABLE reglages ADD COLUMN code TEXT NOT NULL DEFAULT '';
   ALTER TABLE reglages ADD COLUMN biometrie INTEGER NOT NULL DEFAULT 0;`,
];

export function depotSqlite(p: Pilote): Depot {
  const version = Number(p.all('PRAGMA user_version')[0].user_version);
  for (let v = version; v < MIGRATIONS.length; v++) {
    p.transaction(() => {
      p.exec(MIGRATIONS[v]);
      p.exec(`PRAGMA user_version = ${v + 1}`);
    });
  }
  const mettre = (t: Table, ligne: object) => {
    const cols = Object.keys(COLONNES[t]);
    const v = cols.map((c) => {
      const x = (ligne as Record<string, unknown>)[c];
      return typeof x === 'boolean' ? Number(x) : (x as Valeur);
    });
    p.run(`INSERT OR REPLACE INTO ${t} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`, v);
  };
  return {
    charger() {
      const d = {} as Record<Table, unknown[]>;
      for (const t of TABLES) {
        const nature = COLONNES[t] as Record<string, unknown>;
        d[t] = p.all(`SELECT * FROM ${t}`).map((l) =>
          Object.fromEntries(Object.keys(nature).map((c) => [c, nature[c] === 'oui/non' ? l[c] === 1 : l[c]])));
      }
      const r = d as unknown as Donnees;
      return r.reglages.length ? r : { ...r, reglages: donneesVides().reglages };
    },
    ecrire(ops: Operation[]) {
      p.transaction(() => {
        for (const op of ops) {
          if (op.action === 'mettre') mettre(op.table, op.ligne);
          else p.run(`DELETE FROM ${op.table} WHERE id = ?`, [op.id]);
        }
      });
    },
    remplacer(d: Donnees) {
      p.transaction(() => {
        for (const t of TABLES) {
          p.exec(`DELETE FROM ${t}`);
          for (const l of d[t]) mettre(t, l);
        }
      });
    },
  };
}
