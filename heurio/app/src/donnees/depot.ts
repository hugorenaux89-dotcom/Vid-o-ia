import { openDatabaseSync } from 'expo-sqlite';
import type { Depot } from './modele';
import { depotSqlite } from './sqlite';

export function ouvrirDepot(): Depot {
  const db = openDatabaseSync('heurio.db');
  return depotSqlite({
    exec: (sql) => db.execSync(sql),
    run: (sql, v) => { db.runSync(sql, v); },
    all: (sql) => db.getAllSync(sql),
    transaction: (f) => db.withTransactionSync(f),
  });
}
